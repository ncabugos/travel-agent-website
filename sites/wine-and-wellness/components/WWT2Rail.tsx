'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from './Reveal'

export interface RailCard {
  href: string
  name: string
  line: string
  image: string
  alt: string
}

interface WWT2RailProps {
  id?: string
  /** Sets the section on the off-white band. */
  alt?: boolean
  title: string
  body: string
  link: { label: string; href: string }
  cards: RailCard[]
}

const CARD_SIZES = '(max-width: 900px) 72vw, 24vw'

/**
 * A heading and link on the left; portrait photo cards on the right that scroll
 * sideways by swipe, trackpad, keyboard focus or the two arrow buttons. The
 * buttons hide themselves when every card already fits.
 */
export function WWT2Rail({ id, alt, title, body, link, cards }: WWT2RailProps) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: true })

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const update = () =>
      setEdge({
        start: track.scrollLeft < 8,
        end: track.scrollLeft + track.clientWidth > track.scrollWidth - 8,
      })
    const raf = requestAnimationFrame(update)
    track.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(raf)
      track.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const move = (direction: 1 | -1) => {
    const track = trackRef.current
    const card = track?.firstElementChild as HTMLElement | null
    if (!track || !card) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({ left: direction * (card.offsetWidth + 16) * 2, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <section id={id} className={`wwt-home-rail-sec${alt ? ' wwt-band-alt' : ''}`}>
      <div className="wwt-home-rail">
        <Reveal className="wwt-home-rail-text">
          <h2 className="wwt-display wwt-h2">{title}</h2>
          <p className="wwt-body">{body}</p>
          <Link href={link.href} className="wwt-link">
            {link.label}
          </Link>
          {!(edge.start && edge.end) && (
            <div className="wwt-home-rail-arrows">
              <button type="button" aria-label={`${title}: previous`} disabled={edge.start} onClick={() => move(-1)}>
                <span aria-hidden="true" />
              </button>
              <button type="button" aria-label={`${title}: next`} disabled={edge.end} onClick={() => move(1)}>
                <span aria-hidden="true" />
              </button>
            </div>
          )}
        </Reveal>
        <ul ref={trackRef} className={`wwt-home-rail-track${cards.length <= 3 ? ' fit' : ''}`}>
          {cards.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="wwt-home-card">
                <Image src={c.image} alt={c.alt} fill sizes={CARD_SIZES} />
                <span className="wwt-home-card-cap">
                  <span className="wwt-display wwt-home-card-name">{c.name}</span>
                  <span className="wwt-home-card-line">{c.line}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
