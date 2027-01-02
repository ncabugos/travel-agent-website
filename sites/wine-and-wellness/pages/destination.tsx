import Image from 'next/image'
import Link from 'next/link'
import { getBlogPosts } from '@/lib/blog'
import { getHotelPerks } from '@/lib/hotel-perks'
import { getHotels } from '@/lib/hotels'
import { canonicalUrl } from '@/lib/seo'
import type { AgentProfile } from '@/lib/suppliers'
import { tenantBase } from '@/lib/tenant-paths'
import { getVilla } from '@/lib/villas'
import { JsonLd, breadcrumbSchema, faqSchema, itemListSchema } from '@/components/seo/JsonLd'
import { Reveal } from '@/sites/wine-and-wellness/components/Reveal'
import { WWT2Benefits } from '@/sites/wine-and-wellness/components/WWT2Benefits'
import { WWT2HotelFinder } from '@/sites/wine-and-wellness/components/WWT2HotelFinder'
import { WWT2Journal } from '@/sites/wine-and-wellness/components/WWT2Journal'
import { WWT2Panels } from '@/sites/wine-and-wellness/components/WWT2Panels'
import { WWT2Rail } from '@/sites/wine-and-wellness/components/WWT2Rail'
import { destinationHotels, townName, type WwtDestination } from '@/sites/wine-and-wellness/destinations'

const CARD_SIZES = '(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw'

/** The perks guests ask about first. The full list is on the hotel page. */
const HEADLINE_PERK = /breakfast|credit|upgrade/i

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const spanText = ([from, to]: [number, number]) =>
  from === 1 && to === 12 ? 'All year' : from === to ? MONTHS[from - 1] : `${MONTHS[from - 1]} to ${MONTHS[to - 1]}`

/** One template for every destination. The closing call to action comes from the layout. */
export default async function WwtDestinationPage({ agent, dest }: { agent: AgentProfile; dest: WwtDestination }) {
  const base = tenantBase(agent)
  const path = `destinations/${dest.slug}`
  const [{ hotels: countryHotels }, villaRows, allPosts] = await Promise.all([
    getHotels({ country: dest.country, pageSize: 500 }),
    Promise.all((dest.villas?.picks ?? []).map(v => getVilla(v.slug))),
    getBlogPosts(agent.id),
  ])

  const areas = destinationHotels(dest, countryHotels).filter(a => a.hotels.length > 0)
  const total = areas.reduce((n, a) => n + a.hotels.length, 0)
  const picks = (await Promise.all(dest.hotels.picks.map(async pick => {
    const row = countryHotels.find(h => h.slug === pick.slug)
    if (!row) return null
    const perks = await getHotelPerks(agent, row)
    return {
      ...pick,
      name: pick.name ?? row.name,
      image: row.cover_image_url,
      // "Hotel Credit (Rooms)" and "Hotel Credit (Suites)" are one benefit here.
      benefits: [...new Set(perks?.benefits.map(b => b.title.replace(/ \(.*/, '')).filter(t => HEADLINE_PERK.test(t)))],
    }
  }))).filter(h => h !== null)
  const villas = (dest.villas?.picks ?? []).flatMap((v, i) => {
    const row = villaRows[i]
    return row ? [{ ...row, body: v.body }] : []
  })
  const posts = dest.posts.flatMap(slug => allPosts.find(p => p.slug === slug) ?? [])
  const places = dest.where.places.map(p => {
    const count = areas.find(a => a.id === p.area)?.hotels.length
    return {
      name: p.name,
      blurb: p.blurb,
      image_url: p.image,
      link: p.page
        ? { label: `Explore ${p.name}`, href: `${base}/destinations/${p.page}` }
        : count ? { label: `See ${count} hotels`, href: `#hotels-${p.area}` } : undefined,
    }
  })

  const jumps = [
    ['where', 'Where to go'],
    ['stay', 'Hotels'],
    ...(dest.villas ? [['villas', dest.villas.label ?? 'Villas']] : []),
    ...(dest.sea ? [['sea', dest.sea.label ?? 'By sea']] : []),
    ['experiences', 'Experiences'],
    ['when', 'When to go'],
    ['questions', 'Questions'],
  ]

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: dest.seoTitle,
            description: dest.seoDescription,
            url: canonicalUrl(agent, path),
            dateModified: dest.updated.iso,
            about: {
              '@type': 'TouristDestination',
              name: dest.name,
              description: dest.intro.body,
              ...(dest.parent ? { containedInPlace: { '@type': 'Place', name: dest.parent.name } } : {}),
            },
            ...(agent.full_name
              ? { author: { '@type': 'Person', name: agent.full_name, jobTitle: 'Travel Advisor' } }
              : {}),
          },
          itemListSchema(agent, {
            name: `Luxury hotels in ${dest.name}`,
            path,
            items: picks.map(h => ({ name: h.name, description: `${h.body} Good for ${h.goodFor}.`, path: `hotels/${h.slug}` })),
          }),
          faqSchema(dest.faqs),
          breadcrumbSchema(agent, [
            { name: 'Home', path: '' },
            { name: 'Destinations', path: 'destinations' },
            ...(dest.parent ? [{ name: dest.parent.name, path: `destinations/${dest.parent.slug}` }] : []),
            { name: dest.name, path },
          ]),
        ]}
      />

      <section className="wwt-cl-hero wwt-dst-hero" data-wwt-hero>
        <Image src={dest.hero.image} alt={dest.hero.alt} fill priority sizes="100vw" />
        <div className="wwt-shell wwt-cl-hero-copy">
          <div>
            <nav aria-label="Breadcrumb" className="wwt-dst-crumbs">
              <Link href={`${base}/destinations`}>Destinations</Link>
              <span aria-hidden="true">/</span>
              {dest.parent && (
                <>
                  <Link href={`${base}/destinations/${dest.parent.slug}`}>{dest.parent.name}</Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
              <span aria-current="page">{dest.name}</span>
            </nav>
            <h1 className="wwt-display">{dest.name}</h1>
            <p className="wwt-display italic">{dest.hero.line}</p>
          </div>
          <p className="wwt-cl-hero-text">{dest.hero.text}</p>
        </div>
      </section>

      <nav className="wwt-dst-jump" aria-label="On this page">
        <div className="wwt-shell">
          <ul>
            {jumps.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
          </ul>
          <Link href={`${base}/contact`} className="wwt-dst-jump-cta">Plan my trip</Link>
        </div>
      </nav>

      <section className="wwt-cl-intro wwt-dst-intro">
        <Reveal className="wwt-shell wwt-cl-split">
          <h2 className="wwt-display wwt-h1">{dest.intro.heading}</h2>
          <div>
            <p className="wwt-body">{dest.intro.body}</p>
            <p className="wwt-sb-small">
              {agent.full_name && <>By {agent.full_name}, Virtuoso travel advisor. </>}
              Updated <time dateTime={dest.updated.iso}>{dest.updated.label}</time>.
            </p>
          </div>
        </Reveal>
        <dl className="wwt-shell wwt-dst-facts">
          {dest.facts.map(f => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd className="wwt-display">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <WWT2Panels id="where" title={dest.where.title} body={dest.where.body} destinations={places} />

      <section id="stay" className="wwt-sb-section wwt-band-alt">
        <div className="wwt-shell wwt-cl-head">
          <h2 className="wwt-display wwt-h1">{dest.hotels.title}</h2>
          <p className="wwt-body">{dest.hotels.body}</p>
        </div>
        <ul className="wwt-shell wwt-sb-grid wwt-dst-hotels">
          {picks.map(h => (
            <li key={h.slug}>
              <Link href={`${base}/hotels/${h.slug}`}>
                <div className="wwt-sb-photo">
                  {h.image && <Image src={h.image} alt={h.name} fill sizes={CARD_SIZES} />}
                </div>
                <p className="wwt-sb-small">{h.area}</p>
                <h3 className="wwt-display">{h.name}</h3>
              </Link>
              <p className="wwt-body">{h.body}</p>
              <p className="wwt-sb-small">Good for {h.goodFor}.</p>
              {h.benefits.length > 0 && (
                <p className="wwt-sb-small">When you book with us: {h.benefits.slice(0, 3).join(', ').toLowerCase()}. Some benefits depend on availability.</p>
              )}
            </li>
          ))}
        </ul>
      </section>

      {areas.length > 0 && (
        <WWT2HotelFinder
          title={`All ${total} hotels in ${dest.name}`}
          body="Already know the area you want? Choose it here and go straight to the hotel. Not sure between two? Ask us, and we will tell you which one we would pick for your trip."
          groups={areas.map(a => ({
            id: a.id,
            label: a.label,
            hotels: a.hotels
              .map(h => ({ href: `${base}/hotels/${h.slug}`, name: h.name, town: townName(h.city) }))
              .sort((x, y) => x.town.localeCompare(y.town) || x.name.localeCompare(y.name)),
          }))}
        />
      )}

      {dest.villas && villas.length > 0 && (
        <section id="villas" className={`wwt-sb-section${dest.sea ? ' wwt-band-alt' : ''}`}>
          <div className="wwt-shell wwt-cl-head">
            <h2 className="wwt-display wwt-h1">{dest.villas.title}</h2>
            <p className="wwt-body">{dest.villas.body}</p>
          </div>
          <ul className="wwt-shell wwt-sb-grid wwt-dst-hotels wwt-dst-villas">
            {villas.map(v => (
              <li key={v.slug}>
                <div className="wwt-sb-photo">
                  {v.cover_image_url && <Image src={v.cover_image_url} alt={v.name} fill sizes={CARD_SIZES} unoptimized />}
                </div>
                <p className="wwt-sb-small">{v.neighborhood}</p>
                <h3 className="wwt-display">{v.name}</h3>
                <p className="wwt-body">{v.body}</p>
                <p className="wwt-sb-small">{v.bedrooms} bedrooms, sleeps {v.max_guests}.</p>
                <Link href={`${base}/contact?hotel=${encodeURIComponent(v.name)}`} className="wwt-link" aria-label={`Ask about ${v.name}`}>
                  Ask about this {dest.villas?.noun ?? 'villa'}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {dest.sea && (
        <WWT2Rail
          id="sea"
          captionBelow
          title={dest.sea.title}
          body={dest.sea.body}
          link={{ label: 'See every cruise line', href: `${base}/find-cruise` }}
          cards={dest.sea.lines.map(l => ({ href: `${base}/find-cruise/${l.slug}`, name: l.name, line: l.line, image: l.image, alt: l.alt }))}
        />
      )}

      <div id="experiences" className="wwt-dst-anchor">
        <WWT2Benefits title={dest.experiences.title} body={dest.experiences.body} benefits={dest.experiences.items} />
      </div>

      <section id="when" className="wwt-sb-section wwt-band-night wwt-dst-year">
        <div className="wwt-shell wwt-cl-head">
          <h2 className="wwt-display wwt-h1">{dest.year.title}</h2>
          <p className="wwt-body">{dest.year.body}</p>
        </div>
        <div className="wwt-shell">
          <div className="wwt-dst-months" aria-hidden="true">
            {MONTHS.map(m => <span key={m}>{m[0]}<i>{m.slice(1, 3)}</i></span>)}
          </div>
          <ul>
            {dest.year.rows.map(r => (
              <li key={r.name}>
                <div>
                  <h3 className="wwt-display">{r.name}</h3>
                  <p>{r.spans.map(spanText).join(', ')}. {r.note}.</p>
                </div>
                <div className="wwt-dst-bars" aria-hidden="true">
                  {r.spans.flatMap(([from, to]) => (from > to ? [[from, 12], [1, to]] : [[from, to]])).map(([from, to]) => <span key={from} style={{ gridColumn: `${from} / ${to + 1}` }} />)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="questions" className="wwt-sb-section">
        <div className="wwt-shell wwt-cl-split">
          <h2 className="wwt-display wwt-h1">{dest.name}, answered</h2>
          <dl className="wwt-sb-faq wwt-dst-faq">
            {dest.faqs.map(f => (
              <div key={f.q}>
                <dt className="wwt-display">{f.q}</dt>
                <dd className="wwt-body">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {posts.length > 0 && <div className="wwt-band-alt"><WWT2Journal posts={posts} base={base} /></div>}
    </>
  )
}
