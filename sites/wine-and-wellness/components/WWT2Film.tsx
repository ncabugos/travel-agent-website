'use client'

import { useEffect, useRef, useState } from 'react'

/** Silent, looping film. Plays while on screen; waits for the button if the visitor prefers less motion. */
export function WWT2Film({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const stopped = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    stopped.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause()
        else if (!stopped.current) video.play().catch(() => {})
      },
      { threshold: 0.35 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const video = ref.current
    if (!video) return
    stopped.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <section className="wwt-hs-film">
      <video
        ref={ref}
        src={src}
        poster={poster}
        aria-label={title}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="wwt-shell">
        <h2 className="wwt-display wwt-h1">{title}</h2>
        <button type="button" onClick={toggle}>{playing ? 'Pause film' : 'Play film'}</button>
      </div>
    </section>
  )
}
