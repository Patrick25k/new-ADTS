"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

/** Background video supplied by ADTS Rwanda */
const HERO_VIDEO_ID = "rwVO60Mck7s"
/** The background video must always begin at exactly 2:00 */
const HERO_VIDEO_START = 120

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

function HeadlineText() {
  return (
    <>
      TRANSFORMING LIVES, <span className="text-gold">EMPOWERING COMMUNITIES</span>
    </>
  )
}

export function HeroSlider() {
  const [videoEnabled, setVideoEnabled] = useState(false)
  const [videoVisible, setVideoVisible] = useState(false)

  const sectionRef = useRef<HTMLElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<YTPlayer | null>(null)

  // Load the background video on the client once the page is idle, so the
  // third-party player never competes with the first paint. Visitors who
  // have asked their system to reduce motion get the plain brand background.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const w = window as any
    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(() => setVideoEnabled(true), { timeout: 1000 })
      return () => w.cancelIdleCallback?.(id)
    }
    const t = window.setTimeout(() => setVideoEnabled(true), 400)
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
      cancelled = true
      try {
        player?.destroy()
      } catch {
        // ignore
      }
      playerRef.current = null
      setVideoVisible(false)
      setVideoEnabled(false) // keep the plain brand background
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

              if (e.data === PLAYING && !revealed) {
                // Only reveal once playback is genuinely at/after 2:00, so
                // the player's poster, spinner and title are never seen.
                if (e.target.getCurrentTime() < HERO_VIDEO_START - 0.5) {
                  e.target.seekTo(HERO_VIDEO_START, true)
                  return
                }
                revealed = true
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
      try {
        player?.destroy()
      } catch {
        // ignore
      }
      playerRef.current = null
    }
  }, [videoEnabled])

  // Pause the video while the hero is scrolled out of view to save CPU and
  // data; it resumes automatically when the hero comes back into view.
  useEffect(() => {
    if (!videoVisible || !sectionRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        const player = playerRef.current
        if (!player) return
        if (entry.isIntersecting) player.playVideo()
        else player.pauseVideo()
      },
      { threshold: 0.05 },
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [videoVisible])

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex h-[calc(100svh-112px)] min-h-[480px] items-center overflow-hidden bg-ink text-white"
      aria-label="Introduction"
    >
      {/* Background video (YouTube IFrame API) */}
      {videoEnabled && (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 -z-10 overflow-hidden transition-opacity duration-[1500ms]",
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

      {/* Content */}
      <div className="w-full py-16 md:py-20">
        {/* Headline: continuous right-to-left marquee. The second group is a
            visual duplicate for a seamless loop and is hidden from assistive
            technology, so the heading is announced once. */}
        <h1 className="marquee hero-text-shadow t-display text-white">
          <span className="marquee-track">
            <span className="marquee-group">
              <span className="px-8 md:px-14">
                <HeadlineText />
              </span>
              <span className="h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden />
            </span>
            <span className="marquee-group" aria-hidden="true">
              <span className="px-8 md:px-14">
                <HeadlineText />
              </span>
              <span className="h-2 w-2 shrink-0 rounded-full bg-gold" />
            </span>
          </span>
        </h1>

        <div className="site-container animate-rise">
          <p className="hero-text-shadow mx-auto mt-6 max-w-xl text-center text-[1.0625rem] leading-relaxed text-white text-pretty md:text-lg">
            ADTS envisages cohesive, just and prosperous world
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
