import Image from 'next/image'
import Link from 'next/link'
import type { MockAgent } from '@/lib/mock-data'
import { getHotels, PROGRAM_HOTEL_COMPANIES } from '@/lib/hotels'
import { HotelCardImage } from '@/components/t2/HotelCardImage'
import { JsonLd, breadcrumbSchema, faqSchema } from '@/components/seo/JsonLd'
import { RELAXURY } from '@/sites/relaxury/content'
import type { RelaxuryDestination } from '@/sites/relaxury/destinations'

const HOTELS_SHOWN = 6

/** Brands behind the hotel programs on Josie's list. Their hotels are shown first. */
const PREFERRED_BRANDS = new Set<string>(
  RELAXURY.homePrograms.flatMap((slug) => PROGRAM_HOTEL_COMPANIES[slug] ?? []),
)

/** Relaxury Travel by Josie: one destination page. */
export default async function RelaxuryDestinationPage({ agent, dest }: { agent: MockAgent; dest: RelaxuryDestination }) {
  const c = RELAXURY
  const base = `/t2/${agent.id}`
  const quote = c.testimonials.find((t) => t.author === dest.quoteAuthor)

  const { hotels: all } = await getHotels({ ...dest.hotels, pageSize: 200 })
  const preferred = (company: string | null) => Number(PREFERRED_BRANDS.has(company ?? ''))
  // Stable sort: her programs first, catalogue order within each group.
  const hotels = all
    // media.virtuoso.com cover links in the catalogue are stale and no longer load.
    .filter((h) => h.cover_image_url && !h.cover_image_url.includes('media.virtuoso.com'))
    .sort((a, b) => preferred(b.hotel_company) - preferred(a.hotel_company))
    .slice(0, HOTELS_SHOWN)

  return (
    <>
      <JsonLd
        data={[
          faqSchema(dest.faqs),
          breadcrumbSchema(agent, [
            { name: 'Home', path: '' },
            { name: dest.name, path: `destinations/${dest.slug}` },
          ]),
        ]}
      />

      <section className="rlx-pagehead">
        <div className="rlx-shell">
          <h1 className="rlx-h1">{dest.heading}</h1>
        </div>
      </section>

      <section className="rlx-section">
        <div className="rlx-shell rlx-split" style={{ alignItems: 'start' }}>
          <div className="rlx-img">
            <Image src={dest.image} alt={dest.imageAlt} fill priority sizes="(max-width: 720px) 100vw, 45vw" />
          </div>
          <div>
            {dest.body.map((p) => (
              <p className="rlx-body" key={p.slice(0, 24)}>
                {p}
              </p>
            ))}
            {quote && (
              <figure className="rlx-pullquote">
                <blockquote>{quote.quote}</blockquote>
                <figcaption>
                  {quote.author}
                  <span>{quote.trip}</span>
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      <section className="rlx-section rlx-pale">
        <div className="rlx-shell rlx-split rlx-split-narrow">
          <h2 className="rlx-h2">At a glance</h2>
          <dl className="rlx-details">
            {dest.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {hotels.length > 0 && (
        <section className="rlx-section">
          <div className="rlx-shell">
            <div className="rlx-head">
              <h2 className="rlx-h2">Hotels in {dest.name}</h2>
            </div>
            <div className="rlx-hotels">
              {hotels.map((h) => (
                <Link className="rlx-hotel" key={h.slug} href={`${base}/hotels/${h.slug}`}>
                  <div className="rlx-img rlx-hotel-img">
                    <HotelCardImage
                      src={h.cover_image_url}
                      alt={h.name}
                      fallbackLabel={h.name}
                      sizes="(max-width: 720px) 82vw, 33vw"
                    />
                  </div>
                  <h3 className="rlx-h3">{h.name}</h3>
                  <p>{[h.city, h.country === 'United States' ? h.state_region : h.country].filter(Boolean).join(', ')}</p>
                </Link>
              ))}
            </div>
            <div className="rlx-actions">
              <Link className="rlx-btn rlx-btn-outline" href={`${base}/book-hotel#hotel-directory`}>
                Search all hotels
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="rlx-section rlx-pale">
        <div className="rlx-shell rlx-split rlx-split-narrow">
          <h2 className="rlx-h2">Questions clients ask</h2>
          <dl className="rlx-qa">
            {dest.faqs.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="rlx-section rlx-tide rlx-cta">
        <div className="rlx-shell">
          <h2 className="rlx-h2">Start planning</h2>
          <p className="rlx-lead">
            Fill out your traveler profile and {c.advisor.firstName} will set up a complimentary call about your{' '}
            {dest.name} trip.
          </p>
          <div className="rlx-actions">
            <Link className="rlx-btn" href={`${base}/plan-a-trip`}>
              {c.profileCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
