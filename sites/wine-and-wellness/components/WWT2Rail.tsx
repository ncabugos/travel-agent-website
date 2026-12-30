'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from './Reveal'

export interface RailCard {
  /** Leave out for a card that only shows something. */
  href?: string
  /** Small text above the name. */
  label?: string
  name: string
  line: string
  image: string
  alt: string
}

interface WWT2RailProps {
  id?: string
  /** Sets the section on the off-white band. */
  alt?: boolean
  /** Puts the text under the photo, for cards with a few sentences of copy. */
  captionBelow?: boolean
  title: string
  body: string
  link: { label: string; href: string }
  cards: RailCard[]
}

const CARD_SIZES = '(max-width: 900px) 72vw, 24vw'
const LARGE_CARD_SIZES = '(max-width: 900px) 82vw, 34vw'

/**
 * A heading and link on the left; portrait photo cards on the right that scroll
 * sideways by swipe, trackpad, keyboard focus or the two arrow buttons. The
 * buttons hide themselves when every card already fits.
 */
export function WWT2Rail({ id, alt, captionBelow, title, body, link, cards }: WWT2RailProps) {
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
        <ul ref={trackRef} className={`wwt-home-rail-track${cards.length <= 3 ? ' fit' : ''}${captionBelow ? ' below' : ''}`}>
          {cards.map((c) => {
            const caption = (
              <span className="wwt-home-card-cap">
                {c.label && <span className="wwt-home-card-label">{c.label}</span>}
                <span className="wwt-display wwt-home-card-name">{c.name}</span>
                <span className="wwt-home-card-line">{c.line}</span>
              </span>
            )
            const photo = (
              <Image src={c.image} alt={c.alt} fill sizes={captionBelow ? LARGE_CARD_SIZES : CARD_SIZES} />
            )
            return (
              <li key={c.href ?? c.name}>
                {c.href ? (
                  <Link href={c.href} className="wwt-home-card">
                    {photo}
                    {!captionBelow && caption}
                  </Link>
                ) : (
                  <div className="wwt-home-card">
                    {photo}
                    {!captionBelow && caption}
                  </div>
                )}
                {captionBelow && caption}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
