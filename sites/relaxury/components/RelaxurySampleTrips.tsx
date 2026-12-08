import Image from 'next/image'
import type { RelaxurySampleTrip } from '@/sites/relaxury/content'

/**
 * Sample trips as image cards: three across on desktop, a swipe row on mobile.
 * A home page section only. The /destinations route stays off for this site.
 */
export function RelaxurySampleTrips({ items }: { items: RelaxurySampleTrip[] }) {
  if (items.length === 0) return null
  return (
    <section className="rlx-section">
      <div className="rlx-shell">
        <div className="rlx-head">
          <h2 className="rlx-h2">Sample trips</h2>
        </div>
        <div className="rlx-trips">
          {items.map((t, i) => (
            <article className="rlx-trip" key={i}>
              <div className="rlx-img rlx-trip-img">
                <Image src={t.image} alt={t.imageAlt} fill sizes="(max-width: 720px) 82vw, 33vw" />
              </div>
              {t.placeholder && <span className="rlx-placeholder-tag">Placeholder</span>}
              <p className="rlx-trip-dest">{t.destination}</p>
              <h3 className="rlx-h3">{t.title}</h3>
              <p className="rlx-trip-text">{t.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
