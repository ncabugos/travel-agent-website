'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import type { CruiseShip } from '@/lib/cruise-lines'

interface WWT2FleetProps {
  title: string
  body: string
  lineName: string
  ships: CruiseShip[]
  /** Photos of the line, used for a ship that has no photo of its own. */
  linePhotos: string[]
}

/**
 * Pulls the first plain figure out of a ship's description, such as "95 suites"
 * or "Up to 199 guests". A description that opens with it drops it, so it isn't said twice.
 */
function figureOf(description: string) {
  const m = description.match(/(~|around |up to )?(?<![\w,.])(\d[\d,]*)[\s-](guests?|suites|staterooms|cabins)\b/i)
  // "180 and 150 guests" covers two ships, so no single figure is right.
  if (!m || /\d and $/.test(description.slice(0, m.index))) return null
  const prefix = m[1] === '~' ? 'about' : m[1]?.trim().toLowerCase()
  const unit = m[3].toLowerCase()
  const rest = m.index === 0 ? description.slice(m[0].length).match(/^(?:,| —| •) (.+)$/)?.[1] : undefined
  return {
    value: m[2],
    prefix,
    unit: unit === 'guest' ? 'guests' : unit,
    text: rest ? rest[0].toUpperCase() + rest.slice(1) : description,
  }
}

/**
 * The fleet as one stage: a large photo, the ship's name and story beside it,
 * and a strip of every ship below to choose from.
 */
export function WWT2Fleet({ title, body, lineName, ships, linePhotos }: WWT2FleetProps) {
  const first = Math.max(0, ships.findIndex((s) => s.image))
  const [active, setActive] = useState(first)
  // Photos load when their ship is first opened. Some fleets have 30.
  const [seen, setSeen] = useState<number[]>([first])
  const stripRef = useRef<HTMLUListElement>(null)
  const many = ships.length > 1
  const hasOwnPhotos = ships.some((s) => s.image)

  const photoOf = (i: number) =>
    ships[i].image || (linePhotos.length ? linePhotos[i % linePhotos.length] : undefined)

  const show = (i: number) => {
    setActive(i)
    setSeen((prev) => (prev.includes(i) ? prev : [...prev, i]))
    // Scrolls the strip only, never the page.
    const strip = stripRef.current
    const item = strip?.children[i] as HTMLElement | undefined
    if (!strip || !item) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    strip.scrollTo({
      left: item.offsetLeft - (strip.clientWidth - item.offsetWidth) / 2,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }
  const step = (by: number) => show((active + by + ships.length) % ships.length)

  return (
    <section className="wwt-band-night wwt-cl-fleet">
      <div className="wwt-shell wwt-cl-head">
        <h2 className="wwt-display wwt-h1">{title}</h2>
        <p className="wwt-body">{body}</p>
      </div>

      <div className="wwt-shell">
        <div className="wwt-cl-stage">
          <div className="wwt-cl-stage-photo">
            {seen.map((i) => {
              const src = photoOf(i)
              return src ? (
                <Image
                  key={i} src={src} alt={i === active ? (ships[i].image ? ships[i].name : lineName) : ''} fill
                  sizes="(max-width: 900px) 100vw, 64vw" data-on={i === active}
                />
              ) : null
            })}
            {!ships[active].image && <span className="wwt-cl-stage-credit">Pictured: {lineName}</span>}
          </div>

          <div className="wwt-cl-stage-text">
            {/* Every ship is in the grid cell, so the panel never changes height. */}
            <div className="wwt-cl-stage-ships" aria-live="polite">
              {ships.map((ship, i) => {
                const figure = figureOf(ship.description ?? '')
                const text = figure?.text ?? ship.description
                return (
                  <div key={ship.name} data-on={i === active} aria-hidden={i !== active}>
                    <h3 className="wwt-display">{ship.name}</h3>
                    {figure && (
                      <p className="wwt-cl-figure">
                        {figure.prefix} <span className="wwt-display">{figure.value}</span> {figure.unit}
                      </p>
                    )}
                    {text && <p className="wwt-body">{text}</p>}
                  </div>
                )
              })}
            </div>
            {many && (
              <div className="wwt-cl-stage-nav">
                <div className="wwt-home-rail-arrows">
                  <button type="button" aria-label="Previous ship" onClick={() => step(-1)}><span aria-hidden="true" /></button>
                  <button type="button" aria-label="Next ship" onClick={() => step(1)}><span aria-hidden="true" /></button>
                </div>
                <span>{active + 1} of {ships.length}</span>
              </div>
            )}
          </div>
        </div>

        {many && (
          <ul ref={stripRef} className="wwt-cl-strip" aria-label="Choose a ship">
            {ships.map((ship, i) => (
              <li key={ship.name}>
                <button type="button" aria-pressed={i === active} onClick={() => show(i)}>
                  {hasOwnPhotos && (
                    <span className="wwt-cl-strip-photo">
                      {ship.image && <Image src={ship.image} alt="" fill sizes="220px" />}
                    </span>
                  )}
                  <span className="wwt-cl-strip-name">{ship.name}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
