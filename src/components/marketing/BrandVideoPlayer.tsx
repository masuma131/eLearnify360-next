'use client'

import Image from 'next/image'
import {
  Captions,
  CaptionsOff,
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

type Props = {
  src: string
  poster: string
  posterAlt: string
  captions?: string
  title: string
  // Shown on the end screen next to "Watch again".
  cta?: { label: string; href: string }
}

const HIDE_AFTER_MS = 2500

const formatTime = (s: number) => {
  if (!Number.isFinite(s) || s < 0) s = 0
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${sec.toString().padStart(2, '0')}`
}

// Branded video player: poster with a play button until the visitor asks for
// it, then custom frosted controls, styled captions, keyboard shortcuts, and
// an end screen that leads to the discovery call.
export default function BrandVideoPlayer({
  src,
  poster,
  posterAlt,
  captions,
  title,
  cta,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [buffered, setBuffered] = useState(0)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(1)
  const [captionsOn, setCaptionsOn] = useState(true)
  const [cue, setCue] = useState('')
  const [fullscreen, setFullscreen] = useState(false)
  const [controlsVisible, setControlsVisible] = useState(true)

  // ── Controls auto-hide while playing ────────────────────────────────
  const showControls = useCallback(() => {
    setControlsVisible(true)
    if (hideTimer.current) clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) {
        setControlsVisible(false)
      }
    }, HIDE_AFTER_MS)
  }, [])

  useEffect(
    () => () => {
      if (hideTimer.current) clearTimeout(hideTimer.current)
    },
    []
  )

  useEffect(() => {
    if (!playing) setControlsVisible(true)
  }, [playing])

  // ── Captions: render the active cue ourselves so it matches the brand ──
  // The browser's own captions must stay hidden or they show up twice. Phones
  // can switch them back on by themselves (iOS follows the system caption
  // setting), so watch for that rather than hiding them only once. The one
  // exception is the iPhone's native full screen player, which can't show ours.
  const captionsOnRef = useRef(captionsOn)
  useEffect(() => {
    captionsOnRef.current = captionsOn
  }, [captionsOn])

  useEffect(() => {
    const video = videoRef.current
    const track = video?.textTracks[0]
    if (!video || !track || !captions) return
    let nativeFullscreen = false

    const keepHidden = () => {
      if (!nativeFullscreen && track.mode !== 'hidden') track.mode = 'hidden'
    }
    const onCue = () => {
      const active = track.activeCues?.[0] as VTTCue | undefined
      setCue(active ? active.text : '')
    }
    const onNativeEnter = () => {
      nativeFullscreen = true
      track.mode = captionsOnRef.current ? 'showing' : 'hidden'
    }
    const onNativeExit = () => {
      // Keep whatever the visitor chose in the iPhone's own captions menu
      setCaptionsOn(track.mode === 'showing')
      nativeFullscreen = false
      keepHidden()
    }

    keepHidden()
    track.addEventListener('cuechange', onCue)
    video.textTracks.addEventListener('change', keepHidden)
    video.addEventListener('playing', keepHidden)
    video.addEventListener('webkitbeginfullscreen', onNativeEnter)
    video.addEventListener('webkitendfullscreen', onNativeExit)
    return () => {
      track.removeEventListener('cuechange', onCue)
      video.textTracks.removeEventListener('change', keepHidden)
      video.removeEventListener('playing', keepHidden)
      video.removeEventListener('webkitbeginfullscreen', onNativeEnter)
      video.removeEventListener('webkitendfullscreen', onNativeExit)
    }
  }, [captions])

  // Metadata can load before hydration attaches onLoadedMetadata; read it.
  useEffect(() => {
    const video = videoRef.current
    if (video && video.readyState >= 1) setDuration(video.duration)
  }, [])

  // ── Fullscreen state ────────────────────────────────────────────────
  useEffect(() => {
    const onChange = () =>
      setFullscreen(document.fullscreenElement === wrapRef.current)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  // ── Actions ─────────────────────────────────────────────────────────
  const start = () => {
    setStarted(true)
    setEnded(false)
    // The <video> mounts on the next render; play it there.
    requestAnimationFrame(() => videoRef.current?.play().catch(() => {}))
  }

  const togglePlay = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    if (video.paused || video.ended) {
      setEnded(false)
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [])

  const seekBy = useCallback((delta: number) => {
    const video = videoRef.current
    if (!video) return
    video.currentTime = Math.min(
      Math.max(video.currentTime + delta, 0),
      video.duration || 0
    )
  }, [])

  const toggleMute = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    if (!video.muted && video.volume === 0) video.volume = 0.6
  }, [])

  const toggleFullscreen = useCallback(() => {
    const wrap = wrapRef.current
    const video = videoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null
    if (!wrap || !video) return
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    } else if (wrap.requestFullscreen) {
      wrap.requestFullscreen().catch(() => {})
    } else if (video.webkitEnterFullscreen) {
      // iPhone: only the native player can go fullscreen. The captions effect
      // switches to its captions while it is open.
      video.webkitEnterFullscreen()
    }
  }, [])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!started) return
    // Leave the native range inputs to handle their own arrow keys.
    const target = e.target as HTMLElement
    if (target.tagName === 'INPUT' && e.key.startsWith('Arrow')) return
    const key = e.key.toLowerCase()
    switch (key) {
      case ' ':
      case 'k':
        if (target.tagName === 'BUTTON' && key === ' ') return
        togglePlay()
        break
      case 'arrowleft':
        seekBy(-5)
        break
      case 'arrowright':
        seekBy(5)
        break
      case 'm':
        toggleMute()
        break
      case 'c':
        setCaptionsOn((v) => !v)
        break
      case 'f':
        toggleFullscreen()
        break
      default:
        return
    }
    e.preventDefault()
    showControls()
  }

  const progress = duration ? (time / duration) * 100 : 0
  const bufferedPct = duration ? (buffered / duration) * 100 : 0
  const showUi = controlsVisible || !playing

  return (
    <div
      ref={wrapRef}
      role="region"
      aria-label={title}
      onKeyDown={onKeyDown}
      onMouseMove={started ? showControls : undefined}
      onMouseLeave={() => playing && setControlsVisible(false)}
      className={cn(
        'group/player relative aspect-video overflow-hidden rounded-3xl bg-slate-950 [&:fullscreen]:aspect-auto [&:fullscreen]:rounded-none',
        started && !showUi && 'cursor-none'
      )}
    >
      {!started ? (
        // ── Poster ────────────────────────────────────────────────────
        <button
          type="button"
          onClick={start}
          aria-label={`Play ${title}`}
          className="group absolute inset-0 h-full w-full focus-visible:outline-none"
        >
          <Image
            src={poster}
            alt={posterAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-slate-950/30" />
          <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
            <Image
              src="/logo/logo-light.svg"
              alt=""
              width={170}
              height={34}
              unoptimized
              className="h-5 w-auto object-contain sm:h-8"
            />
          </div>
          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-xl ring-[6px] ring-white/25 transition-transform duration-300 group-hover:scale-110 group-focus-visible:ring-brand sm:h-20 sm:h-24 sm:w-20 sm:w-24 sm:ring-8">
            <Play className="ml-1 h-6 w-6 fill-brand-text text-brand-text sm:h-8 sm:w-8" />
          </span>
          {duration > 0 && (
            <span className="glass-dark absolute bottom-3 right-3 rounded-full px-2.5 py-0.5 text-xs font-medium tabular-nums text-white sm:bottom-5 sm:right-5 sm:px-3 sm:py-1 sm:text-sm">
              {formatTime(duration)}
            </span>
          )}
        </button>
      ) : null}

      {/* The video element exists from the start (preload metadata only) so
          the poster can show the running time. */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        preload="metadata"
        playsInline
        onClick={togglePlay}
        onPlay={() => {
          setPlaying(true)
          showControls()
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false)
          setEnded(true)
          if (document.fullscreenElement) document.exitFullscreen()
        }}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
        onProgress={(e) => {
          const b = e.currentTarget.buffered
          if (b.length) setBuffered(b.end(b.length - 1))
        }}
        onVolumeChange={(e) => {
          setMuted(e.currentTarget.muted)
          setVolume(e.currentTarget.volume)
        }}
        className={cn(
          'absolute inset-0 h-full w-full object-cover [:fullscreen_&]:object-contain',
          !started && 'invisible'
        )}
      >
        {captions && (
          <track
            kind="captions"
            src={captions}
            srcLang="en"
            label="English"
          />
        )}
      </video>

      {started && (
        <>
          {/* ── Captions ─────────────────────────────────────────────── */}
          {captionsOn && cue && !ended && (
            <div
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute inset-x-0 flex justify-center px-3 transition-[bottom] duration-300 sm:px-6',
                showUi ? 'bottom-[4.5rem] sm:bottom-24' : 'bottom-3 sm:bottom-8'
              )}
            >
              <p className="max-w-[94%] rounded-lg bg-slate-950/75 px-2.5 py-1 text-center text-[0.8125rem] font-medium leading-snug text-white backdrop-blur-sm sm:max-w-[90%] sm:whitespace-pre-line sm:rounded-xl sm:px-4 sm:py-2 sm:text-xl [:fullscreen_&]:text-3xl">
                {cue}
              </p>
            </div>
          )}

          {/* ── End screen ───────────────────────────────────────────── */}
          {ended && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-950/80 px-6 text-center backdrop-blur-md sm:gap-6">
              <p className="font-display text-balance text-xl text-white sm:text-4xl">
                Let&apos;s build your course.
              </p>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {cta && (
                  <a
                    href={cta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center rounded-full bg-brand px-5 text-sm font-semibold text-brand-ink shadow-lg shadow-brand/30 transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:h-12 sm:px-7 sm:text-base"
                  >
                    {cta.label}
                  </a>
                )}
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-12 sm:px-6 sm:text-base"
                >
                  <RotateCcw className="h-4 w-4" />
                  Watch again
                </button>
              </div>
            </div>
          )}

          {/* ── Control bar ──────────────────────────────────────────── */}
          {!ended && (
            <div
              onFocus={showControls}
              className={cn(
                'absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 to-transparent px-2 pb-1.5 pt-8 transition-opacity duration-300 sm:px-5 sm:pb-4 sm:pt-12',
                showUi ? 'opacity-100' : 'pointer-events-none opacity-0'
              )}
            >
              {/* Seek bar */}
              <div className="group/seek relative mx-1.5 flex h-5 items-center sm:mx-0">
                <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/25 transition-[height] group-hover/seek:h-2">
                  <div
                    className="absolute inset-y-0 left-0 bg-white/35"
                    style={{ width: `${bufferedPct}%` }}
                  />
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-accent to-white"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full bg-white shadow-md ring-4 ring-brand/40 transition-transform group-hover/seek:scale-110"
                  style={{ left: `${progress}%` }}
                />
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={time}
                  onChange={(e) => {
                    const video = videoRef.current
                    if (video) video.currentTime = Number(e.target.value)
                  }}
                  aria-label="Seek"
                  aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
                  className="peer absolute inset-0 w-full cursor-pointer opacity-0"
                />
                <span className="pointer-events-none absolute -inset-x-1 inset-y-0 rounded-full ring-white peer-focus-visible:ring-2" />
              </div>

              {/* Buttons */}
              <div className="flex items-center gap-0.5 text-white sm:mt-2 sm:gap-2">
                <ControlButton
                  label={playing ? 'Pause' : 'Play'}
                  onClick={togglePlay}
                >
                  {playing ? (
                    <Pause className="h-5 w-5 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  )}
                </ControlButton>

                <div className="group/vol flex items-center">
                  <ControlButton
                    label={muted ? 'Unmute' : 'Mute'}
                    onClick={toggleMute}
                  >
                    {muted || volume === 0 ? (
                      <VolumeX className="h-5 w-5" />
                    ) : (
                      <Volume2 className="h-5 w-5" />
                    )}
                  </ControlButton>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={muted ? 0 : volume}
                    onChange={(e) => {
                      const video = videoRef.current
                      if (!video) return
                      video.volume = Number(e.target.value)
                      video.muted = video.volume === 0
                    }}
                    aria-label="Volume"
                    className="hidden h-1.5 w-0 cursor-pointer appearance-none rounded-full bg-white/30 accent-white opacity-0 transition-all duration-200 focus:w-20 focus:opacity-100 group-hover/vol:w-20 group-hover/vol:opacity-100 sm:block [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
                  />
                </div>

                <span className="ml-1 text-xs font-medium tabular-nums text-white/90 sm:text-sm">
                  {formatTime(time)}
                  <span className="text-white/50">
                    {' '}
                    / {formatTime(duration)}
                  </span>
                </span>

                <div className="ml-auto flex items-center gap-1 sm:gap-2">
                  {captions && (
                    <ControlButton
                      label={
                        captionsOn ? 'Turn captions off' : 'Turn captions on'
                      }
                      pressed={captionsOn}
                      onClick={() => setCaptionsOn((v) => !v)}
                    >
                      {captionsOn ? (
                        <Captions className="h-5 w-5" />
                      ) : (
                        <CaptionsOff className="h-5 w-5" />
                      )}
                    </ControlButton>
                  )}
                  <ControlButton
                    label={fullscreen ? 'Exit full screen' : 'Full screen'}
                    onClick={toggleFullscreen}
                  >
                    {fullscreen ? (
                      <Minimize className="h-5 w-5" />
                    ) : (
                      <Maximize className="h-5 w-5" />
                    )}
                  </ControlButton>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

function ControlButton({
  label,
  onClick,
  pressed,
  children,
}: {
  label: string
  onClick: () => void
  pressed?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      className={cn(
        'flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-11 sm:w-11',
        pressed && 'bg-white/15'
      )}
    >
      {children}
    </button>
  )
}
