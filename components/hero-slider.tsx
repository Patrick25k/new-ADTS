"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

/** Background video supplied by ADTS Rwanda */
const HERO_VIDEO_ID = "rwVO60Mck7s"
/** The background video must always begin at exactly 2:00 */
const HERO_VIDEO_START = 120
/** How long the video is shown before the photographs return */
const VIDEO_PHASE_MS = 20000
/** How long each photograph is shown */
const SLIDE_MS = 5000
/** Cross-fade duration between photographs and video */
const FADE_MS = 1500

const heroImages = [
  {
    url: "/images/image_28.jpeg",
    alt: "Graduation",
  },
  {
    url: "/images/image_8.jpeg",
    alt: "Women empowerment program",
  },
  {
    url: "/images/image_16.jpeg",
    alt: "Children education program",
  },
  {
    url: "/images/image_20.jpeg",
    alt: "Community development",
  },
]

/* ------------------------------------------------------------------ */
/* YouTube IFrame Player API loader (loaded once, on demand)           */
/* ------------------------------------------------------------------ */
type YTPlayer = {
  playVideo(): void
  pauseVideo(): void
  mute(): void
  seekTo(seconds: number, allowSeekAhead: boolean): void
  getCurrentTime(): number
  getIframe(): HTMLIFrameElement
  destroy(): void
}

let ytApiPromise: Promise<any> | null = null

function loadYouTubeApi(): Promise<any> {
  const w = window as any
  if (w.YT?.Player) return Promise.resolve(w.YT)
  if (ytApiPromise) return ytApiPromise

  ytApiPromise = new Promise((resolve, reject) => {
    const previous = w.onYouTubeIframeAPIReady
    w.onYouTubeIframeAPIReady = () => {
      previous?.()
      resolve(w.YT)
    }
    const script = document.createElement("script")
    script.src = "https://www.youtube.com/iframe_api"
    script.async = true
    script.onerror = () => {
      ytApiPromise = null
      reject(new Error("YouTube IFrame API failed to load"))
    }
    document.head.appendChild(script)
  })
  return ytApiPromise
}

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [videoEnabled, setVideoEnabled] = useState(false)
  /** The player is playing from 2:00 and can be shown */
  const [videoReady, setVideoReady] = useState(false)
  /** Which background is currently on screen */
  const [phase, setPhase] = useState<"images" | "video">("images")

  const sectionRef = useRef<HTMLElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<YTPlayer | null>(null)
  const phaseRef = useRef(phase)
  const inViewRef = useRef(true)
  phaseRef.current = phase

  // Load the background video on the client once the page is idle, so the
  // third-party player never competes with the first paint. Visitors who
  // prefer reduced motion or save data keep the photographs only.
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const saveData = Boolean((navigator as any).connection?.saveData)
    if (reduceMotion || saveData) return

    const w = window as any
    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(() => setVideoEnabled(true), { timeout: 1500 })
      return () => w.cancelIdleCallback?.(id)
    }
    const t = window.setTimeout(() => setVideoEnabled(true), 600)
    return () => window.clearTimeout(t)
  }, [])

  // Create the player through the YouTube IFrame API so the start
  // position is enforced programmatically (a URL timestamp alone is not
  // honoured reliably, and native looping restarts from 0:00).
  useEffect(() => {
    if (!videoEnabled || !hostRef.current) return

    let cancelled = false
    let ready = false
    let player: YTPlayer | null = null

    const fail = () => {
      cancelled = true
      try {
        player?.destroy()
      } catch {
        // ignore
      }
      playerRef.current = null
      setVideoReady(false)
      setPhase("images")
      setVideoEnabled(false) // photographs only
    }

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !hostRef.current) return

        player = new YT.Player(hostRef.current, {
          host: "https://www.youtube-nocookie.com",
          videoId: HERO_VIDEO_ID,
          width: "100%",
          height: "100%",
          playerVars: {
            autoplay: 1,
            mute: 1,
            start: HERO_VIDEO_START,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: (e: { target: YTPlayer }) => {
              if (cancelled) return
              const iframe = e.target.getIframe()
              iframe.setAttribute("tabindex", "-1")
              iframe.setAttribute("aria-hidden", "true")
              iframe.title = "ADTS Rwanda background video"

              e.target.mute()
              e.target.seekTo(HERO_VIDEO_START, true)
              e.target.playVideo()
            },
            onStateChange: (e: { data: number; target: YTPlayer }) => {
              if (cancelled) return
              const { PLAYING, ENDED } = YT.PlayerState

              if (e.data === PLAYING && !ready) {
                // Only show the video once playback is genuinely at/after
                // 2:00, so the player's poster and spinner are never seen.
                if (e.target.getCurrentTime() < HERO_VIDEO_START - 0.5) {
                  e.target.seekTo(HERO_VIDEO_START, true)
                  return
                }
                ready = true
                window.setTimeout(() => {
                  if (cancelled) return
                  setVideoReady(true)
                  setPhase("video")
                }, 350)
              }

              // Loop back to 2:00, never to the beginning of the video.
              if (e.data === ENDED) {
                e.target.seekTo(HERO_VIDEO_START, true)
                if (phaseRef.current === "video" && inViewRef.current) e.target.playVideo()
              }
            },
            onError: fail,
          },
        }) as YTPlayer

        playerRef.current = player
        if (process.env.NODE_ENV !== "production") {
          ;(window as any).__adtsHeroPlayer = player
        }
      })
      .catch(fail)

    return () => {
      cancelled = true
      try {
        player?.destroy()
      } catch {
        // ignore
      }
      playerRef.current = null
    }
  }, [videoEnabled])

  // Alternate the backgrounds: the video plays for VIDEO_PHASE_MS, then each
  // photograph is shown once, then the video returns. Until the video is
  // ready (or if it never loads) the photographs simply keep rotating.
  useEffect(() => {
    if (phase === "video") {
      const t = window.setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % heroImages.length)
        setPhase("images")
      }, VIDEO_PHASE_MS)
      return () => window.clearTimeout(t)
    }

    let shown = 1
    const timer = window.setInterval(() => {
      if (videoReady && shown >= heroImages.length) {
        setPhase("video")
        return
      }
      shown += 1
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, SLIDE_MS)
    return () => window.clearInterval(timer)
  }, [phase, videoReady])

  // Play the video while it is on screen; pause it (after the fade) while
  // the photographs are showing, to save CPU and data.
  useEffect(() => {
    const player = playerRef.current
    if (!player || !videoReady) return
    if (phase === "video") {
      if (inViewRef.current) player.playVideo()
      return
    }
    const t = window.setTimeout(() => playerRef.current?.pauseVideo(), FADE_MS + 100)
    return () => window.clearTimeout(t)
  }, [phase, videoReady])

  // Pause the video while the hero is scrolled out of view.
  useEffect(() => {
    if (!videoReady || !sectionRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting
        const player = playerRef.current
        if (!player) return
        if (entry.isIntersecting && phaseRef.current === "video") player.playVideo()
        else if (!entry.isIntersecting) player.pauseVideo()
      },
      { threshold: 0.05 },
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [videoReady])

  const showVideo = videoReady && phase === "video"

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex h-[calc(100svh-112px)] min-h-[520px] max-h-[820px] items-end overflow-hidden bg-ink text-white"
      aria-label="Introduction"
    >
      {/* Photographs */}
      {heroImages.map((image, index) => (
        <div
          key={image.url}
          className={cn(
            "absolute inset-0 -z-30 transition-opacity duration-[1500ms] ease-in-out",
            index === currentSlide ? "opacity-100" : "opacity-0",
          )}
        >
          <Image
            src={image.url}
            alt={image.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ))}

      {/* Background video (YouTube IFrame API), cross-fades over the photographs */}
      {videoEnabled && (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 -z-20 overflow-hidden transition-opacity duration-[1500ms] ease-in-out",
            showVideo ? "opacity-100" : "opacity-0",
          )}
          style={{ containerType: "size" }}
        >
          <div
            className="absolute left-1/2 top-1/2"
            style={{
              width: "max(100cqw, 177.78cqh)",
              height: "max(100cqh, 56.25cqw)",
              // Slight over-scale crops the player chrome at the edges
              transform: "translate(-50%, -50%) scale(1.18)",
            }}
          >
            <div ref={hostRef} className="h-full w-full" />
          </div>
        </div>
      )}

      {/* Legibility overlays */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/25"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/35 to-transparent"
      />

      {/* Content */}
      <div className="site-container relative pb-16 pt-24 md:pb-24">
        <div className="max-w-2xl">
          <span className="rule-gold mb-6" aria-hidden />
          <h1 className="t-display animate-headline text-white">
            TRANSFORMING LIVES, <span className="text-gold">EMPOWERING COMMUNITIES</span>
          </h1>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-white/85 text-pretty md:text-lg">
            ADTS envisages cohesive, just and prosperous world
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/about" className="btn btn-gold">
              Learn More <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/get-involved" className="btn btn-outline-light">
              Get Involved
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
