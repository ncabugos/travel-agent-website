'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

interface Day {
  title: string
  body: string
  image: string
  alt: string
}

/** Sample trip as a side-scrolling gallery: swipe, scroll, arrow keys, or the two buttons. */
export function SantaBarbaraDays({ days }: { days: readonly Day[] }) {
  const trackRef = useRef<HTMLOListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const update = () =>
      setEdge({
        start: track.scrollLeft < 8,
        end: track.scrollLeft + track.clientWidth > track.scrollWidth - 8,
      })
    update()
    track.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      track.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const move = (direction: 1 | -1) => {
    const track = trackRef.current
    const card = track?.firstElementChild as HTMLElement | null
    if (!track || !card) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({ left: direction * card.offsetWidth, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <>
      <div className="wwt-sb-days-head">
        <h2 className="wwt-display wwt-h1">Sample three-day trip</h2>
        <div className="wwt-sb-arrows">
          <button type="button" aria-label="Previous day" disabled={edge.start} onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="Next day" disabled={edge.end} onClick={() => move(1)}>→</button>
        </div>
      </div>
      <ol ref={trackRef} className="wwt-sb-days" tabIndex={0} aria-label="Sample three-day trip">
        {days.map(d => (
          <li key={d.title}>
            <div className="wwt-sb-photo">
              <Image src={d.image} alt={d.alt} fill sizes="(max-width: 860px) 84vw, 660px" />
            </div>
            <h3 className="wwt-display">{d.title}</h3>
            <p className="wwt-body">{d.body}</p>
          </li>
        ))}
      </ol>
    </>
  )
}
