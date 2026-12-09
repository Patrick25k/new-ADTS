"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Pause, Play } from "lucide-react"
import { cn } from "@/lib/utils"

/** Background video supplied by ADTS Rwanda */
const HERO_VIDEO_ID = "rwVO60Mck7s"
/** The background video must always begin at exactly 2:00 */
const HERO_VIDEO_START = 120
/** Give up on the video (and keep the photographs) if it is not playing by then */
const HERO_VIDEO_TIMEOUT_MS = 10000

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
  const [videoVisible, setVideoVisible] = useState(false)
  const [paused, setPaused] = useState(false)

  const sectionRef = useRef<HTMLElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<YTPlayer | null>(null)
  const userPausedRef = useRef(false)

  // Decide on the client whether to load the background video.
  // Skipped for reduced-motion users and data-saver connections; the
  // photo slideshow is shown instead.
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const saveData = Boolean((navigator as any).connection?.saveData)
    if (reduceMotion || saveData) return

    // Defer the third-party player until the page is idle so it never
    // competes with the first paint.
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
    let revealed = false
    let player: YTPlayer | null = null

    const fail = () => {
      if (revealed) return
      cancelled = true
      try {
        player?.destroy()
      } catch {
        // ignore
      }
      playerRef.current = null
      setVideoEnabled(false) // keep the photographs
    }

    const timeout = window.setTimeout(fail, HERO_VIDEO_TIMEOUT_MS)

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

              if (e.data === PLAYING && !revealed) {
                // Only reveal once playback is genuinely at/after 2:00.
                if (e.target.getCurrentTime() < HERO_VIDEO_START - 0.5) {
                  e.target.seekTo(HERO_VIDEO_START, true)
                  return
                }
                revealed = true
                window.clearTimeout(timeout)
                window.setTimeout(() => !cancelled && setVideoVisible(true), 350)
              }

              // Loop back to 2:00, never to the beginning of the video.
              if (e.data === ENDED) {
                e.target.seekTo(HERO_VIDEO_START, true)
                e.target.playVideo()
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
      window.clearTimeout(timeout)
      try {
        player?.destroy()
      } catch {
        // ignore
      }
      playerRef.current = null
    }
  }, [videoEnabled])

  // Pause the video while the hero is off-screen to save CPU and data.
  useEffect(() => {
    if (!videoVisible || !sectionRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        const player = playerRef.current
        if (!player || userPausedRef.current) return
        if (entry.isIntersecting) player.playVideo()
        else player.pauseVideo()
      },
      { threshold: 0.05 },
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [videoVisible])

  // Photo slideshow (fallback and initial frame)
  useEffect(() => {
    if (videoVisible) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(timer)
  }, [videoVisible])

  const togglePlayback = useCallback(() => {
    const player = playerRef.current
    if (!player) return
    if (paused) {
      player.playVideo()
      userPausedRef.current = false
    } else {
      player.pauseVideo()
      userPausedRef.current = true
    }
    setPaused((p) => !p)
  }, [paused])

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex h-[calc(100svh-112px)] min-h-[520px] max-h-[820px] items-end overflow-hidden bg-ink text-white"
      aria-label="Introduction"
    >
      {/* Fallback / initial photographs */}
      {heroImages.map((image, index) => (
        <div
          key={image.url}
          className={cn(
            "absolute inset-0 -z-30 transition-opacity duration-1000",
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

      {/* Background video (YouTube IFrame API) */}
      {videoEnabled && (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 -z-20 overflow-hidden transition-opacity duration-[1500ms]",
            videoVisible ? "opacity-100" : "opacity-0",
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
        <div className="max-w-2xl animate-rise">
          <span className="rule-gold mb-6" aria-hidden />
          <h1 className="t-display text-white">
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

      {/* Controls */}
      <div className="absolute bottom-6 right-5 z-10 flex items-center gap-3 sm:right-8">
        {!videoVisible &&
          heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={cn(
                "h-1.5 rounded-full transition-all hover:cursor-pointer",
                index === currentSlide ? "w-8 bg-gold" : "w-4 bg-white/50 hover:bg-white/80",
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        {videoVisible && (
          <button
            type="button"
            onClick={togglePlayback}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-ink/40 text-white backdrop-blur transition-colors hover:cursor-pointer hover:bg-ink/70"
            aria-label={paused ? "Play background video" : "Pause background video"}
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        )}
      </div>
    </section>
  )
}
