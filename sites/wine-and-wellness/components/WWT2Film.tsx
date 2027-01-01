'use client'

import { useEffect, useRef, useState } from 'react'

/** Silent, looping film. Starts from the play button; click the film to pause. Stops when scrolled away. */
export function WWT2Film({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause()
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const video = ref.current
    if (!video) return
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
      </div>
      <button type="button" onClick={toggle} aria-label={playing ? 'Pause film' : 'Play film'} data-playing={playing}>
        <span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {playing ? <path d="M8 6v12M16 6v12" fill="none" stroke="currentColor" strokeWidth="1.5" /> : <path d="M9 6l10 6-10 6z" fill="currentColor" />}
          </svg>
        </span>
      </button>
    </section>
  )
}
