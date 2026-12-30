'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

// Stax acting out one card in a row (a process step, a belief). He rests as a still drawing, then
// plays his animation once when scrolled into view. Visitors who prefer
// reduced motion keep the still, and the animation is never downloaded.
export default function StaxStep({
  mood,
  delay = 0,
  className,
}: {
  mood: 'thinking' | 'building' | 'laptop' | 'cheering'
  /** Milliseconds to wait once in view, so a row plays in order */
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLImageElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let timer: ReturnType<typeof setTimeout> | undefined
    let cancelled = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        timer = setTimeout(() => {
          // Load first, so the still stays up until the animation is ready
          const next = new Image()
          next.onload = () => {
            if (!cancelled) setPlaying(true)
          }
          next.src = `/images/stax/stax-${mood}.webp`
        }, delay)
      },
      { threshold: 0.6 }
    )
    observer.observe(el)
    return () => {
      cancelled = true
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [mood, delay])

  return (
    // eslint-disable-next-line @next/next/no-img-element -- next/image would add nothing for an SVG or an animated WebP
    <img
      ref={ref}
      src={`/images/stax/stax-${mood}.${playing ? 'webp' : 'svg'}`}
      alt=""
      width={600}
      height={720}
      className={cn('h-auto', className)}
    />
  )
}
