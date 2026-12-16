import Image from 'next/image'
import Link from 'next/link'
import { getHotel } from '@/lib/hotels'
import type { AgentProfile } from '@/lib/suppliers'
import {
  JsonLd, breadcrumbSchema, categoryServiceSchema, faqSchema, itemListSchema,
} from '@/components/seo/JsonLd'
import {
  AddActivityButton, RequestRatesLink, SantaBarbaraForm, SantaBarbaraTrip,
} from '@/sites/wine-and-wellness/components/SantaBarbaraTrip'
import {
  SB_ACTIVITIES, SB_FAQS, SB_HERO, SB_HOTELS, SB_ITINERARY, SB_PARTNER_NOTE, SB_PATH,
} from '@/sites/wine-and-wellness/santa-barbara-content'

const CARD_SIZES = '(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw'

export default async function SantaBarbaraPage({ agent }: { agent: AgentProfile }) {
  const base = `/t2/${agent.id}`
  const rows = await Promise.all(SB_HOTELS.map(h => getHotel(h.slug)))
  const hotels = SB_HOTELS.flatMap((h, i) => {
    const row = rows[i]
    return row ? [{ ...h, name: row.name, image: row.cover_image_url }] : []
  })

  return (
    <SantaBarbaraTrip>
      <JsonLd
        data={[
          {
            ...categoryServiceSchema(agent, {
              name: 'Santa Barbara hotel booking and activity planning',
              description: SB_HERO.sub,
              path: SB_PATH,
              serviceType: 'Travel planning',
            }),
            areaServed: 'Santa Barbara, Montecito, and the Santa Ynez Valley, California',
          },
          itemListSchema(agent, {
            name: 'Santa Barbara hotels',
            path: SB_PATH,
            items: hotels.map(h => ({ name: h.name, description: h.body, path: `hotels/${h.slug}` })),
          }),
          itemListSchema(agent, {
            name: 'Things to do in Santa Barbara',
            path: SB_PATH,
            items: SB_ACTIVITIES.map(a => ({ name: a.name, description: a.body })),
          }),
          faqSchema(SB_FAQS),
          breadcrumbSchema(agent, [
            { name: 'Home', path: '' },
            { name: 'Santa Barbara', path: SB_PATH },
          ]),
        ]}
      />

      <section className="wwt-sb-hero">
        <Image src={SB_HERO.image} alt={SB_HERO.alt} fill priority sizes="100vw" />
        <div className="wwt-shell wwt-sb-hero-copy">
          <h1 className="wwt-display">{SB_HERO.title}</h1>
          <p>{SB_HERO.sub}</p>
          <div className="wwt-sb-actions">
            <a href="#plan" className="wwt-btn on-night">Plan my trip</a>
            <a href="#hotels" className="wwt-btn on-night">See hotels</a>
          </div>
        </div>
      </section>

      <section id="activities" className="wwt-sb-section">
        <div className="wwt-shell">
          <h2 className="wwt-display wwt-h1">Things to do</h2>
          <p className="wwt-body">Pick as many as you like. They are added to the form below.</p>
          <ul className="wwt-sb-grid">
            {SB_ACTIVITIES.map(a => (
              <li key={a.name}>
                <div className="wwt-sb-photo"><Image src={a.image} alt={a.alt} fill sizes={CARD_SIZES} /></div>
                <h3 className="wwt-display">{a.name}</h3>
                <p className="wwt-body">{a.body}</p>
                <AddActivityButton name={a.name} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="hotels" className="wwt-sb-section wwt-band-alt">
        <div className="wwt-shell">
          <h2 className="wwt-display wwt-h1">Where to stay</h2>
          <p className="wwt-body">Send us your dates and we will reply with rates and any Virtuoso benefits for your stay.</p>
          <ul className="wwt-sb-grid">
            {hotels.map(h => (
              <li key={h.slug}>
                <div className="wwt-sb-photo">
                  {h.image && <Image src={h.image} alt={h.name} fill sizes={CARD_SIZES} />}
                </div>
                <p className="wwt-sb-small">{h.area}</p>
                <h3 className="wwt-display">{h.name}</h3>
                <p className="wwt-body">{h.body}</p>
                <div className="wwt-sb-actions">
                  <RequestRatesLink name={h.name} />
                  <Link href={`${base}/hotels/${h.slug}`} className="wwt-link" aria-label={`Hotel details: ${h.name}`}>
                    Details
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wwt-sb-section">
        <div className="wwt-shell wwt-sb-split">
          <div className="wwt-sb-photo"><Image src={SB_ITINERARY.image} alt={SB_ITINERARY.alt} fill sizes="(max-width: 860px) 100vw, 50vw" /></div>
          <div>
            <h2 className="wwt-display wwt-h1">Sample three-day trip</h2>
            <ol className="wwt-sb-days">
              {SB_ITINERARY.days.map(d => (
                <li key={d.title}>
                  <h3 className="wwt-display">{d.title}</h3>
                  <p className="wwt-body">{d.body}</p>
                </li>
              ))}
            </ol>
            <a href="#plan" className="wwt-link">Plan my trip</a>
          </div>
        </div>
      </section>

      <section id="plan" className="wwt-sb-section wwt-band-alt">
        <div className="wwt-shell wwt-sb-narrow">
          <h2 className="wwt-display wwt-h1">Plan your trip</h2>
          <p className="wwt-body">Tell us what you want to do and where you want to stay.</p>
          <SantaBarbaraForm agentId={agent.id} hotels={hotels.map(h => h.name)} />
        </div>
      </section>

      <section className="wwt-sb-section">
        <div className="wwt-shell wwt-sb-narrow">
          <h2 className="wwt-display wwt-h1">Common questions</h2>
          <dl className="wwt-sb-faq">
            {SB_FAQS.map(f => (
              <div key={f.q}>
                <dt className="wwt-display">{f.q}</dt>
                <dd className="wwt-body">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="wwt-sb-small">{SB_PARTNER_NOTE}</p>
        </div>
      </section>
    </SantaBarbaraTrip>
  )
}
