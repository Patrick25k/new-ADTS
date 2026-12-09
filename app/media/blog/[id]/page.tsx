"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin, Mail } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface BlogPost {
  id: string
  title: string
  content: string
  excerpt: string
  category: string
  coverImageUrl: string
  authorName: string
  publishedAt: string
  createdAt: string
  date: string
  featured: boolean
}

export default function BlogPostPage() {
  const params = useParams()
  const router = useRouter()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadPost = async () => {
      try {
        const postId = params.id as string
        if (!postId) {
          setError("Post not found")
          return
        }

        const response = await fetch(`/api/blogs/${postId}`)
        
        if (!response.ok) {
          if (response.status === 404) {
            setError("Post not found")
          } else {
            setError("Failed to load post")
          }
          return
        }

        const data = await response.json()
        setPost(data.post)
      } catch (error) {
        console.error("Failed to load blog post", error)
        setError("Failed to load post")
      } finally {
        setIsLoading(false)
      }
    }

    loadPost()
  }, [params.id])

  const handleShare = (platform: string) => {
    if (!post) return

    const url = window.location.href
    const text = `Check out this article: ${post.title}`

    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank')
        break
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank')
        break
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank')
        break
      case 'email':
        window.open(`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(text + '\n\n' + url)}`, '_blank')
        break
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <section className="relative flex min-h-[360px] items-end bg-ink">
          <div className="site-container pb-14 pt-24">
            <div className="max-w-3xl animate-pulse">
              <div className="mb-5 h-6 w-32 rounded bg-white/15"></div>
              <div className="h-12 w-3/4 rounded bg-white/15"></div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="site-container">
            <div className="mx-auto max-w-3xl animate-pulse space-y-6">
              <div className="h-8 w-3/4 rounded bg-muted"></div>
              <div className="space-y-3">
                <div className="h-4 rounded bg-muted"></div>
                <div className="h-4 rounded bg-muted"></div>
                <div className="h-4 w-5/6 rounded bg-muted"></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="min-h-screen">
        <section className="relative flex min-h-[360px] items-end bg-ink text-white">
          <div className="site-container pb-14 pt-24">
            <div className="max-w-3xl">
              <span className="rule-gold mb-6" aria-hidden />
              <h1 className="t-display mb-5">Post Not Found</h1>
              <p className="text-base text-white/80 md:text-[1.0625rem]">The blog post you're looking for doesn't exist or has been removed.</p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="site-container">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 rounded-lg bg-muted px-6 py-3 text-foreground/70">
                  <ArrowLeft className="h-4 w-4" />
                  {error || "Post not found"}
                </div>
              </div>
              <Link href="/media/blog" className="btn btn-primary">
                <ArrowLeft className="h-4 w-4" />
                Back to Blog
              </Link>
            </div>
          </div>
        </section>
      </div>
    )
  }

  const shareButtons = [
    { key: "facebook", label: "Share on Facebook", Icon: Facebook },
    { key: "twitter", label: "Share on Twitter", Icon: Twitter },
    { key: "linkedin", label: "Share on LinkedIn", Icon: Linkedin },
    { key: "email", label: "Share via Email", Icon: Mail },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section with Cover Image */}
      <section className="relative isolate flex min-h-[420px] items-end overflow-hidden bg-ink text-white md:min-h-[520px]">
        {post.coverImageUrl && (
          <Image
            src={post.coverImageUrl}
            alt={post.title}
            fill
            sizes="100vw"
            className="-z-20 object-cover"
            priority
          />
        )}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/30"></div>

        <div className="site-container pb-12 pt-24 md:pb-16">
          <div className="max-w-4xl">
            <Link
              href="/media/blog"
              className="mb-8 inline-flex items-center gap-2 rounded-md bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>

            <div className="mb-5 flex flex-wrap gap-2">
              <span className="inline-block rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">
                {post.category}
              </span>
              {post.featured && (
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                  ⭐ Featured
                </span>
              )}
            </div>

            <h1 className="t-display mb-6 text-balance">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-white/85">
              <div className="flex items-center gap-2">
                <User className="h-5 w-5" />
                <span>{post.authorName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span>{post.date}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section">
        <div className="site-container">
          <div className="mx-auto max-w-3xl">
            {/* Article Meta */}
            <div className="mb-12 border-b border-border pb-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4 text-sm text-foreground/60">
                  <span className="flex items-center gap-1.5">
                    <User className="h-4 w-4" />
                    {post.authorName}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    {post.date}
                  </span>
                </div>

                {/* Share Buttons */}
                <div className="flex items-center gap-2">
                  <span className="mr-1 flex items-center gap-1.5 text-sm text-foreground/60">
                    <Share2 className="h-4 w-4" aria-hidden />
                    Share:
                  </span>
                  {shareButtons.map(({ key, label, Icon }) => (
                    <button
                      key={key}
                      onClick={() => handleShare(key)}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink transition-colors hover:cursor-pointer hover:border-primary hover:bg-primary hover:text-white"
                      title={label}
                      aria-label={label}
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Excerpt */}
            {post.excerpt && (
              <div className="mb-10">
                <div className="t-lead border-l-4 border-gold pl-6 italic text-ink/80">
                  {post.excerpt}
                </div>
              </div>
            )}

            {/* Main Content */}
            <div
              className="rich-text blog-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Tags/Categories */}
            <div className="mt-14 border-t border-border pt-8">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-foreground/60">Category:</span>
                <span className="pill text-sm">
                  {post.category}
                </span>
              </div>
            </div>

            {/* Back to Blog Button */}
            <div className="mt-12 text-center">
              <Link href="/media/blog" className="btn btn-primary">
                <ArrowLeft className="h-4 w-4" />
                Back to Blog
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
