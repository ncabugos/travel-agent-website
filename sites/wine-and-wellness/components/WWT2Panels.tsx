'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { CruiseDestination } from '@/lib/cruise-lines'

interface WWT2PanelsProps {
  id?: string
  title: string
  body: string
  /** `link` shows under the story of the open panel. */
  destinations: (CruiseDestination & { link?: { label: string; href: string } })[]
}

/**
 * Destinations as tall photo panels that share one row. The open panel widens
 * and tells its story; the others wait as slim columns (slim rows on phones).
 * Any number of destinations fills the row, so nothing is left on its own.
 */
export function WWT2Panels({ id, title, body, destinations }: WWT2PanelsProps) {
  const [open, setOpen] = useState(0)

  return (
    <section id={id} className="wwt-cl-panels-sec">
      <div className="wwt-shell wwt-cl-head">
        <h2 className="wwt-display wwt-h1">{title}</h2>
        <p className="wwt-body">{body}</p>
      </div>
      <div className="wwt-shell">
        <ul className="wwt-cl-panels">
          {destinations.map((d, i) => (
            <li key={d.name} data-open={i === open}>
              <Image src={d.image_url} alt={d.name} fill sizes="(max-width: 900px) 100vw, 62vw" />
              <h3>
                <button type="button" aria-expanded={i === open} aria-controls={`wwt-dest-${i}`} onClick={() => setOpen(i)}>
                  <span className="wwt-display">{d.name}</span>
                </button>
              </h3>
              <p id={`wwt-dest-${i}`} aria-hidden={i !== open}>{d.blurb}</p>
              {d.link && i === open && (
                d.link.href.startsWith('#')
                  ? <a href={d.link.href} className="wwt-link on-night">{d.link.label}</a>
                  : <Link href={d.link.href} className="wwt-link on-night">{d.link.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
