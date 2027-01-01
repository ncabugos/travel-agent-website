'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import type { LuxuryHotel } from '@/lib/hotels'

export interface SearchPlace {
  name: string
  note: string
  href: string
  /** Other spellings people type. */
  also?: string
}

/** "são" and "sao" match, and so do "st." and "st". */
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f.]/g, '').toLowerCase()

/**
 * "Where would you like to go?" Places match as you type; hotels come from the
 * hotel directory. Enter opens the first result, and nothing found leads to us.
 */
export function WWT2PlaceSearch({ base, places }: { base: string; places: SearchPlace[] }) {
  const [text, setText] = useState('')
  const [found, setFound] = useState<{ term: string; hotels: LuxuryHotel[]; total: number }>({ term: '', hotels: [], total: 0 })
  const boxRef = useRef<HTMLFormElement>(null)
  // Commas and brackets would break the directory's filter.
  const term = text.replace(/[,()%*"\\]/g, ' ').replace(/\s+/g, ' ').trim()
  const open = term.length > 1

  useEffect(() => {
    if (term.length < 2) return
    const stop = new AbortController()
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/hotels?search=${encodeURIComponent(term)}&pageSize=5`, { signal: stop.signal })
        if (res.ok) setFound({ term, ...(await res.json()) })
      } catch {
        // Typed on, or offline. The places still show.
      }
    }, 250)
    return () => { clearTimeout(t); stop.abort() }
  }, [term])

  const words = (p: SearchPlace) => ` ${plain(`${p.name} ${p.also ?? ''}`)}`
  const matches = open ? places.filter(p => words(p).includes(` ${plain(term)}`)).slice(0, 5) : []
  const ready = found.term === term
  const hotels = ready ? found.hotels : []
  const nothing = ready && matches.length === 0 && hotels.length === 0

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    boxRef.current?.querySelector<HTMLAnchorElement>('.wwt-dst-results a')?.click()
  }

  return (
    <form
      ref={boxRef} role="search" className="wwt-dst-search" onSubmit={onSubmit}
      onKeyDown={e => { if (e.key === 'Escape') setText('') }}
      // Leaves room for the results above a phone's keyboard.
      onFocus={e => { if (window.innerWidth <= 900 && e.target instanceof HTMLInputElement) boxRef.current?.scrollIntoView({ behavior: 'smooth' }) }}
    >
      <label htmlFor="wwt-dst-search">Where would you like to go?</label>
      <div>
        <input
          id="wwt-dst-search" type="search" autoComplete="off" placeholder="A country, a city or a hotel"
          value={text} onChange={e => setText(e.target.value)}
        />
        <button type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
        </button>
      </div>
      {open && (
        <div className="wwt-dst-results" aria-live="polite">
          {matches.length > 0 && (
            <>
              <p>Places</p>
              <ul>{matches.map(p => <li key={p.name}><Link href={p.href}><span>{p.name}</span><span>{p.note}</span></Link></li>)}</ul>
            </>
          )}
          {hotels.length > 0 && (
            <>
              <p>Hotels</p>
              <ul>
                {hotels.map(h => (
                  <li key={h.slug}>
                    <Link href={`${base}/hotels/${h.slug}`}><span>{h.name}</span><span>{h.city ?? h.country}</span></Link>
                  </li>
                ))}
                {found.total > hotels.length && (
                  <li><Link href={`${base}/book-hotel?search=${encodeURIComponent(term)}`}><span>See all {found.total} hotels</span></Link></li>
                )}
              </ul>
            </>
          )}
          {nothing && (
            <p className="wwt-dst-none">
              We have no page for that yet, but we may well know it. <Link href={`${base}/contact`}>Ask us about {text.trim()}</Link>
            </p>
          )}
          {!ready && matches.length === 0 && <p>Searching</p>}
        </div>
      )}
    </form>
  )
}
