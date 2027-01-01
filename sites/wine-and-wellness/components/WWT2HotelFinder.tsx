'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface FinderGroup {
  id: string
  label: string
  /** A photo and a few sentences above the list. */
  intro?: { line: string; image: string; alt: string }
  hotels: { href: string; name: string; town: string }[]
}

/** Longer lists start with this many, so phones don't scroll past 40 names. */
const FIRST = 12

/**
 * Every hotel in a destination, one area at a time. The area buttons swap the
 * list, and a `#hotels-<area>` link elsewhere on the page opens that area.
 * All areas are in the HTML, so search engines can follow every link.
 */
export function WWT2HotelFinder({ title, body, groups, itemsLabel = 'Hotels' }: { title: string; body: string; groups: FinderGroup[]; itemsLabel?: string }) {
  const [active, setActive] = useState(groups[0]?.id)
  const [all, setAll] = useState(false)
  const count = groups.find(g => g.id === active)?.hotels.length ?? 0
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const open = (scroll: boolean) => {
      const id = window.location.hash.replace('#hotels-', '')
      if (!groups.some(g => g.id === id)) return
      setActive(id)
      if (scroll) ref.current?.scrollIntoView()
    }
    const onHash = () => open(true)
    onHash()
    // Catches a second click on the same link, which does not change the hash.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.('a[href^="#hotels-"]')
      if (link && link.getAttribute('href') === window.location.hash) open(true)
    }
    window.addEventListener('hashchange', onHash)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('hashchange', onHash)
      document.removeEventListener('click', onClick)
    }
  }, [groups])

  return (
    <section ref={ref} id="all-hotels" className="wwt-dst-finder">
      <div className="wwt-shell wwt-cl-head">
        <h2 className="wwt-display wwt-h1">{title}</h2>
        <p className="wwt-body">{body}</p>
      </div>
      <div className="wwt-shell wwt-dst-finder-row">
        <div className="wwt-dst-areas" role="group" aria-label="Choose an area">
          {groups.map(g => (
            <button key={g.id} type="button" aria-pressed={g.id === active} onClick={() => { setActive(g.id); setAll(false) }}>
              <span>{g.label}</span> <span>{g.hotels.length}</span>
            </button>
          ))}
        </div>
        <div>
          {groups.map(g => g.intro && (
            <div key={g.id} hidden={g.id !== active} className="wwt-dst-region">
              <div><Image src={g.intro.image} alt={g.intro.alt} fill sizes="(max-width: 900px) 100vw, 60vw" /></div>
              <p className="wwt-body">{g.intro.line}</p>
            </div>
          ))}
          {groups.map(g => (
            <ul key={g.id} hidden={g.id !== active} aria-label={`${itemsLabel}: ${g.label}`}>
              {g.hotels.map((h, i) => (
                <li key={h.href + h.name} hidden={!all && i >= FIRST}>
                  <Link href={h.href} prefetch={false}>
                    <span className="wwt-display">{h.name}</span>
                    <span>{h.town}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
          {!all && count > FIRST && (
            <button type="button" className="wwt-btn" onClick={() => setAll(true)}>Show all {count}</button>
          )}
        </div>
      </div>
    </section>
  )
}
