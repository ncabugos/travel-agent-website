'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import Image from 'next/image'

export interface GalleryPhoto {
  src: string
  width: number
  height: number
  alt: string
}

/**
 * Masonry gallery: four columns, two by two on phones. Photos stretch a little
 * so every column ends on the same line. Tap a photo to see all of it.
 */
export function WWT2Masonry({ title, columns }: { title: string; columns: GalleryPhoto[][] }) {
  const photos = columns.flat()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const photo = active === null ? null : photos[active]

  const open = (index: number) => {
    setActive(index)
    dialogRef.current?.showModal()
  }
  const move = (step: 1 | -1) => setActive((i) => (i === null ? i : (i + step + photos.length) % photos.length))
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') move(1)
    if (e.key === 'ArrowLeft') move(-1)
  }

  return (
    <section className="wwt-hs-sec">
      <div className="wwt-shell">
        <h2 className="wwt-display wwt-h1 wwt-hs-title">{title}</h2>
        <div className="wwt-hs-masonry">
          {columns.map((column) => (
            <div key={column[0].src}>
              {column.map((p) => (
                <button
                  key={p.src}
                  type="button"
                  aria-label={`Enlarge photo: ${p.alt}`}
                  style={{ aspectRatio: `${p.width} / ${p.height}` }}
                  onClick={() => open(photos.indexOf(p))}
                >
                  <Image src={p.src} alt={p.alt} fill sizes="(max-width: 900px) 50vw, 25vw" />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <dialog
        ref={dialogRef}
        className="wwt-hs-lightbox"
        aria-label={`${title}, photo viewer`}
        onClose={() => setActive(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
      >
        {photo && active !== null && (
          <>
            <Image key={photo.src} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="100vw" />
            <div className="wwt-hs-lightbox-bar">
              <p aria-live="polite">{photo.alt} <span>{active + 1} / {photos.length}</span></p>
              <div>
                <button type="button" onClick={() => move(-1)}>Previous</button>
                <button type="button" onClick={() => move(1)}>Next</button>
                <button type="button" onClick={() => dialogRef.current?.close()}>Close</button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}
