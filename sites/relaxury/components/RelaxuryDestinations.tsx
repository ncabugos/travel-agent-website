import Image from 'next/image'
import { RELAXURY } from '@/sites/relaxury/content'

/**
 * Destinations as photo cards: three across on desktop, a swipe row on mobile.
 * A home page section only. The /destinations route stays off for this site.
 */
export function RelaxuryDestinations() {
  return (
    <section className="rlx-section">
      <div className="rlx-shell">
        <div className="rlx-head">
          <h2 className="rlx-h2">Destinations</h2>
        </div>
        <div className="rlx-trips">
          {RELAXURY.destinations.map((d) => (
            <article className="rlx-trip" key={d.name}>
              <div className="rlx-img rlx-trip-img">
                <Image src={d.image} alt={d.imageAlt} fill sizes="(max-width: 720px) 82vw, 33vw" />
              </div>
              <h3 className="rlx-h3">{d.name}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
