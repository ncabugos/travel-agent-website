import Image from 'next/image'
import Link from 'next/link'
import { RELAXURY_DESTINATIONS } from '@/sites/relaxury/destinations'

/**
 * Destinations as photo cards: three across on desktop, a swipe row on mobile.
 * Each card opens its destination page. There is no /destinations index.
 */
export function RelaxuryDestinations({ base }: { base: string }) {
  return (
    <section className="rlx-section">
      <div className="rlx-shell">
        <div className="rlx-head">
          <h2 className="rlx-h2">Destinations</h2>
        </div>
        <div className="rlx-trips">
          {RELAXURY_DESTINATIONS.map((d) => (
            <Link className="rlx-trip" key={d.slug} href={`${base}/destinations/${d.slug}`}>
              <div className="rlx-img rlx-trip-img">
                <Image src={d.image} alt={d.imageAlt} fill sizes="(max-width: 720px) 82vw, 33vw" />
              </div>
              <h3 className="rlx-h3">{d.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
