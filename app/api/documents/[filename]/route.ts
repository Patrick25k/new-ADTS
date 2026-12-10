import { NextRequest, NextResponse } from 'next/server'
import { stat } from 'fs/promises'
import { resolve, relative, isAbsolute, sep } from 'path'
import { existsSync, createReadStream } from 'fs'
import { Readable } from 'stream'

export const runtime = 'nodejs'

// Configuration
const UPLOAD_DIR = process.env.UPLOAD_DIR || 'storage/uploads/documents'

/**
 * The requested PDF does not exist on disk. Browsers (e.g. a visitor who
 * opened a report link) get a short readable page; other clients keep the
 * JSON error.
 */
function fileNotFound(request: NextRequest) {
  const accept = request.headers.get("accept") || ""
  if (!accept.includes("text/html")) {
    return NextResponse.json({ error: "File not found" }, { status: 404 })
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Document unavailable | ADTS Rwanda</title>
<style>
  body { margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #faf6ef; color: #0b1c30; font-family: "Times New Roman", Times, serif; padding: 24px; box-sizing: border-box; }
  main { max-width: 480px; text-align: center; background: #fff; border: 1px solid #e7e1d6; border-radius: 16px; padding: 40px 32px; }
  span { display: block; width: 48px; height: 3px; margin: 0 auto 20px; background: #f5a90a; }
  h1 { font-weight: normal; font-size: 26px; margin: 0 0 12px; }
  p { font-size: 16px; line-height: 1.6; margin: 0 0 28px; color: #3a4a5c; }
  a { display: inline-block; background: #0f4c8a; color: #fff; text-decoration: none; font-weight: bold; font-size: 15px; padding: 12px 22px; border-radius: 8px; }
  a:hover { background: #0c3f73; }
</style>
</head>
<body>
<main>
  <span aria-hidden="true"></span>
  <h1>Document unavailable</h1>
  <p>This document is not available at the moment. Please try again later or contact ADTS Rwanda.</p>
  <a href="/publications/reports">Back to Reports</a>
</main>
</body>
</html>`

  return new NextResponse(html, {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  })
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    const { filename } = await params

    // Validate filename (prevent path traversal). A bare ".." with no
    // separator can't escape the upload directory, and separators are
    // rejected outright below, so this only blocks real traversal attempts
    // (the resolved-path containment check further down is the real guard).
    if (!filename || filename.includes('/') || filename.includes('\\')) {
      return NextResponse.json({ error: 'Invalid filename' }, { status: 400 })
    }

    const uploadDirPath = resolve(process.cwd(), UPLOAD_DIR)
    const filePath = resolve(uploadDirPath, filename)

    // Ensure requested file is contained within the upload directory
    const relativePath = relative(uploadDirPath, filePath)
    if (
      relativePath === '..' ||
      relativePath.startsWith('..' + sep) ||
      isAbsolute(relativePath)
    ) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    let resolvedFilePath = filePath

    if (!existsSync(resolvedFilePath)) {
      const publicFallbackPath = resolve(process.cwd(), 'public/uploads/documents', filename)
      const publicRelativePath = relative(uploadDirPath, publicFallbackPath)
      if (
        publicRelativePath !== '..' &&
        !publicRelativePath.startsWith('..' + sep) &&
        !isAbsolute(publicRelativePath) &&
        existsSync(publicFallbackPath)
      ) {
        resolvedFilePath = publicFallbackPath
      } else {
        return fileNotFound(request)
      }
    }

    const stats = await stat(resolvedFilePath)
    const fileSize = stats.size

    const headers = new Headers()
    headers.set('Content-Type', 'application/pdf')
    headers.set('Content-Disposition', 'inline') // Display in browser
    headers.set('Cache-Control', 'private, max-age=3600') // Cache for 1 hour
    headers.set('Accept-Ranges', 'bytes')

    // Browser PDF viewers commonly use Range requests to load a large PDF
    // progressively; without honoring them, larger files can fail to render.
    const range = request.headers.get('range')
    if (range) {
      const match = /bytes=(\d*)-(\d*)/.exec(range)
      const start = match?.[1] ? parseInt(match[1], 10) : 0
      const end = match?.[2] ? parseInt(match[2], 10) : fileSize - 1

      if (
        !match ||
        Number.isNaN(start) ||
        Number.isNaN(end) ||
        start > end ||
        end >= fileSize
      ) {
        headers.set('Content-Range', `bytes */${fileSize}`)
        return new NextResponse(null, { status: 416, headers })
      }

      headers.set('Content-Range', `bytes ${start}-${end}/${fileSize}`)
      headers.set('Content-Length', String(end - start + 1))

      const nodeStream = createReadStream(resolvedFilePath, { start, end })
      const webStream = Readable.toWeb(nodeStream) as unknown as ReadableStream

      return new NextResponse(webStream, { status: 206, headers })
    }

    headers.set('Content-Length', String(fileSize))
    const nodeStream = createReadStream(resolvedFilePath)
    const webStream = Readable.toWeb(nodeStream) as unknown as ReadableStream

    return new NextResponse(webStream, { status: 200, headers })

  } catch (error: any) {
    console.error('Document serve error:', error)

    return NextResponse.json({ error: 'Failed to serve document' }, { status: 500 })
  }
}