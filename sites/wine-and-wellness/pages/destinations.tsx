import Image from 'next/image'
import { createServiceClient } from '@/lib/supabase/service'
import { canonicalUrl } from '@/lib/seo'
import type { AgentProfile } from '@/lib/suppliers'
import { tenantBase } from '@/lib/tenant-paths'
import { JsonLd, breadcrumbSchema, faqSchema, itemListSchema } from '@/components/seo/JsonLd'
import { WWT2HotelFinder } from '@/sites/wine-and-wellness/components/WWT2HotelFinder'
import { WWT2Places } from '@/sites/wine-and-wellness/components/WWT2Places'
import { WWT2PlaceSearch, type SearchPlace } from '@/sites/wine-and-wellness/components/WWT2PlaceSearch'
import { WWT_DESTINATIONS } from '@/sites/wine-and-wellness/destinations'
import { ALIASES, DST_FAQS, DST_INDEX, PLACES, REGIONS, STYLES } from '@/sites/wine-and-wellness/destinations-index'

/** Hotels per country and per US state. The database returns 1,000 rows at a time. */
async function hotelCounts() {
  const supabase = createServiceClient()
  const countries: Record<string, number> = {}
  const states: Record<string, number> = {}
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase
      .from('luxury_hotels').select('country, state_region').eq('is_active', true).order('id').range(from, from + 999)
    if (error) console.error('hotelCounts error:', error.message)
    for (const h of data ?? []) {
      if (h.country) countries[h.country] = (countries[h.country] ?? 0) + 1
      if (h.country === 'United States' && h.state_region) states[h.state_region] = (states[h.state_region] ?? 0) + 1
    }
    if ((data?.length ?? 0) < 1000) return { countries, states }
  }
}

const hotelsText = (n: number) => (n === 1 ? '1 hotel' : `${n} hotels`)
const placeName = (country: string) => country.replace(/ And /g, ' and ').replace(' The ', ' the ')

export default async function WwtDestinationsPage({ agent }: { agent: AgentProfile }) {
  const base = tenantBase(agent)
  const { countries, states } = await hotelCounts()
  const directory = (key: 'country' | 'region' | 'search', value: string) => `${base}/book-hotel?${key}=${encodeURIComponent(value)}`

  const cards = PLACES.map(p => ({
    ...p,
    href: p.guide ? `${base}/${p.guide}` : p.country ? directory('country', p.country) : directory('search', p.search ?? p.name),
    note: p.guide ? 'Read our guide' : p.country && countries[p.country] ? hotelsText(countries[p.country]) : 'See hotels',
  }))

  const regions = REGIONS.map(r => ({
    id: r.id,
    label: r.label,
    intro: { line: r.line, image: r.image, alt: r.alt },
    hotels: [
      ...(r.guides ?? []).map(g => ({ href: `${base}/${g.path}`, name: g.name, town: g.note })),
      ...r.countries
        .filter(c => countries[c] && !r.guides?.some(g => g.name === c))
        .sort((a, b) => countries[b] - countries[a] || a.localeCompare(b))
        .map(c => ({ href: directory('country', c), name: placeName(c), town: hotelsText(countries[c]) })),
      ...(r.states ?? [])
        .filter(s => states[s])
        .map(s => ({ href: directory('region', s), name: s, town: hotelsText(states[s]) })),
    ],
  }))

  // Guides first, then the regions inside them ("Sicily"), then every country and US state.
  const all: SearchPlace[] = [
    ...cards.filter(c => c.note === 'Read our guide').map(c => ({ name: c.name, note: 'Our guide', href: c.href })),
    ...WWT_DESTINATIONS.flatMap(d => d.where.places.filter(p => p.area).map(p => ({
      name: p.name, note: `In our ${d.name} guide`, href: `${base}/destinations/${d.slug}#hotels-${p.area}`,
    }))),
    { name: 'Napa & Sonoma', note: 'See hotels', href: directory('search', 'Napa') },
    ...regions.flatMap(r => r.hotels).map(h => ({ name: h.name, note: h.town, href: h.href })),
    ...Object.keys(states).filter(s => !REGIONS.some(r => r.states?.includes(s)))
      .map(s => ({ name: s, note: hotelsText(states[s]), href: directory('region', s) })),
  ]
  const places = all
    .filter((p, i) => all.findIndex(q => q.name === p.name) === i)
    .map(p => ({ ...p, also: ALIASES[p.name] }))

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: DST_INDEX.seoTitle,
            description: DST_INDEX.seoDescription,
            url: canonicalUrl(agent, DST_INDEX.path),
          },
          itemListSchema(agent, {
            name: 'Destination guides',
            path: DST_INDEX.path,
            items: PLACES.filter(p => p.guide).map(p => ({ name: p.name, description: p.line, path: p.guide })),
          }),
          faqSchema(DST_FAQS),
          breadcrumbSchema(agent, [{ name: 'Home', path: '' }, { name: 'Destinations', path: DST_INDEX.path }]),
        ]}
      />

      <section className="wwt-cl-hero wwt-dst-index-hero" data-wwt-hero>
        <Image src={DST_INDEX.hero.image} alt={DST_INDEX.hero.alt} fill priority sizes="100vw" />
        <div className="wwt-shell wwt-cl-hero-copy">
          <div>
            <h1 className="wwt-display">Destinations</h1>
            <p className="wwt-display italic">{DST_INDEX.hero.line}</p>
          </div>
          <WWT2PlaceSearch base={base} places={places} />
        </div>
      </section>

      <WWT2Places
        title="Start with the trip you want"
        body="Not sure of the place yet? Most people aren’t. Choose how you want the days to feel, and we will show you where we would begin."
        styles={STYLES}
        places={cards}
      />

      <div className="wwt-band-alt">
        <WWT2HotelFinder
          title="Or start with the map"
          body="Choose a part of the world, then a country, and see the hotels we can book for you there."
          itemsLabel="Places"
          groups={regions}
        />
      </div>

      <section id="questions" className="wwt-sb-section">
        <div className="wwt-shell wwt-cl-split">
          <h2 className="wwt-display wwt-h1">Before you choose</h2>
          <dl className="wwt-sb-faq wwt-dst-faq">
            {DST_FAQS.map(f => (
              <div key={f.q}>
                <dt className="wwt-display">{f.q}</dt>
                <dd className="wwt-body">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
