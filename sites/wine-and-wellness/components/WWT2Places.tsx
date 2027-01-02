'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Style } from '@/sites/wine-and-wellness/destinations-index'

interface PlaceCard {
  href: string
  name: string
  line: string
  note: string
  image: string
  alt: string
  styles: string[]
}

/** Places as photo cards, narrowed by one kind of trip at a time. Every card stays in the HTML. */
export function WWT2Places({ title, body, styles, places }: { title: string; body: string; styles: Style[]; places: PlaceCard[] }) {
  const [active, setActive] = useState('')
  const style = styles.find(s => s.id === active)
  const shown = places.filter(p => !active || p.styles.includes(active))

  return (
    <section id="places" className="wwt-sb-section">
      <div className="wwt-shell wwt-cl-head">
        <h2 className="wwt-display wwt-h1">{title}</h2>
        <p className="wwt-body" aria-live="polite">{style?.line ?? body}</p>
      </div>
      <div className="wwt-shell">
        <div className="wwt-dst-styles" role="group" aria-label="Choose a kind of trip">
          {[{ id: '', label: 'Everywhere' }, ...styles].map(s => (
            <button key={s.id} type="button" aria-pressed={s.id === active} onClick={() => setActive(s.id)}>{s.label}</button>
          ))}
        </div>
        <ul className="wwt-dst-places">
          {places.map(p => (
            <li key={p.name} hidden={!shown.includes(p)} className={shown.length % 2 && p === shown[0] ? 'is-odd' : undefined}>
              <Link href={p.href}>
                <span className="wwt-dst-place-photo">
                  <Image src={p.image} alt={p.alt} fill sizes="(max-width: 640px) 100vw, 33vw" />
                </span>
                <span className="wwt-dst-place-name">
                  <span className="wwt-display">{p.name}</span>
                  <span>{p.note}</span>
                </span>
                <span className="wwt-dst-place-line">{p.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
