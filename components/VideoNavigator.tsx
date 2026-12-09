"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface VideoItem {
  id: string
  title: string
  description: string
  youtubeUrl: string
  category: string
  status: string
  featured: boolean
  duration: string
  views: number
  likes: number
  comments: number
  date: string
}

interface VideoNavigatorProps {
  videos: VideoItem[]
}

function extractYouTubeId(url: string): string | null {
  if (!url) return null

  try {
    const parsed = new URL(url.trim())

    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.slice(1) || null
    }

    if (parsed.hostname.includes("youtube.com")) {
      const v = parsed.searchParams.get("v")
      if (v) return v
    }

    return null
  } catch {
    return null
  }
}

export default function VideoNavigator({ videos }: VideoNavigatorProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const currentVideo = videos[currentIndex]
  const youtubeId = currentVideo ? extractYouTubeId(currentVideo.youtubeUrl) : null

  const goToPrevious = () => {
    setCurrentIndex((prev) => prev === 0 ? videos.length - 1 : prev - 1)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % videos.length)
  }

  if (videos.length === 0) {
    return (
      <div className="rounded-2xl bg-sand px-6 py-16 text-center">
        <p className="text-base text-muted-foreground md:text-[1.0625rem]">
          No published videos available at the moment. Please check back later.
        </p>
      </div>
    )
  }

  return (
    <div>
      {/* Video Player */}
      {youtubeId ? (
        <>
          <div className="aspect-video w-full overflow-hidden rounded-2xl bg-ink shadow-[0_30px_60px_-30px_rgba(11,28,48,0.55)]">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${youtubeId}`}
              title={currentVideo.title}
              frameBorder="0"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </>
      ) : (
        <div className="rounded-2xl bg-sand px-6 py-16 text-center">
          <p className="text-base text-muted-foreground md:text-[1.0625rem]">
            Video not available. Please try another video.
          </p>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        {youtubeId && (
          <div className="max-w-3xl">
            <h2 className="t-h2 text-ink">
              {currentVideo.title}
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/75">
              {currentVideo.description}
            </p>
          </div>
        )}

        {/* Navigation */}
        {videos.length > 1 && (
          <div className="flex shrink-0 items-center gap-3">
            <button
              onClick={goToPrevious}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink transition-colors hover:cursor-pointer hover:border-primary hover:bg-brand-blue-soft"
              aria-label="Previous video"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <p className="min-w-28 text-center text-sm font-medium text-muted-foreground">
              Video {currentIndex + 1} of {videos.length}
            </p>
            <button
              onClick={goToNext}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink transition-colors hover:cursor-pointer hover:border-primary hover:bg-brand-blue-soft"
              aria-label="Next video"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
