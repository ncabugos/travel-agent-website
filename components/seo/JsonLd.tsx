/**
 * JSON-LD <script> renderer + per-schema builders.
 *
 * Builders return plain objects. <JsonLd> serializes them and emits the
 * <script type="application/ld+json"> tag. Use whichever builder matches
 * the page; multiple builders can be composed via @graph.
 */

import type { AgentProfile } from '@/lib/suppliers'
import { canonicalOrigin, canonicalUrl, getSeoFacts, templateCanonicalUrl } from '@/lib/seo'
import type { TemplateKey } from '@/lib/tenant-paths'
import type { LuxuryHotel } from '@/lib/hotels'
import type { HotelPerks } from '@/lib/hotel-perks'
import type { CruiseItinerary } from '@/lib/cruise-itineraries'

export function JsonLd({ data }: { data: object | object[] }) {
  const json = Array.isArray(data) ? { '@context': 'https://schema.org', '@graph': data } : data
  return (
    <script
      type="application/ld+json"
      // dangerouslySetInnerHTML is the standard way to emit JSON-LD in Next/React.
      // The content is structured data we control (no user input), so it's safe.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  )
}

/* ── Builders ───────────────────────────────────────────────────────────── */

/**
 * Combined TravelAgency + LocalBusiness schema for the home page.
 * Uses agent profile fields for address/contact and the per-agent SEO
 * facts for awards/affiliations/sameAs.
 */
export function travelAgencySchema(agent: AgentProfile) {
  const facts = getSeoFacts(agent)
  const url = canonicalUrl(agent)
  // Address fields aren't on AgentProfile yet; hardcode Eden's, leave others
  // off until we model an address column.
  const isEden = agent.id === '2e18df43-171a-4565-b840-aade259cab69'
  const address = isEden
    ? {
        '@type': 'PostalAddress',
        streetAddress: '5318 E. 2nd St. #520',
        addressLocality: 'Long Beach',
        addressRegion: 'CA',
        postalCode: '90803',
        addressCountry: 'US',
      }
    : undefined

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const node: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': ['TravelAgency', 'LocalBusiness'],
    name: agent.agency_name,
    description: facts.brandDescriptionLong,
    url,
    telephone: agent.phone ?? undefined,
    email: agent.email ?? undefined,
    priceRange: '$$$$',
    areaServed: 'Worldwide',
  }
  if (address) node.address = address
  if (agent.agency_name) node.alternateName = isEden ? 'Eden FYW' : undefined
  if (facts.memberOf?.length) {
    node.memberOf = facts.memberOf.map((m) => ({
      '@type': 'Organization',
      name: m.name,
      ...(m.url ? { url: m.url } : {}),
    }))
  }
  if (facts.awards?.length) node.award = facts.awards
  if (facts.sameAs?.length) node.sameAs = facts.sameAs
  if (facts.identifier) node.identifier = facts.identifier
  return node
}

/** Person schema for the lead advisor (entity-rich AI citation). */
export function leadAdvisorSchema(agent: AgentProfile) {
  const facts = getSeoFacts(agent)
  if (!facts.leadAdvisor) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: facts.leadAdvisor.name,
    jobTitle: facts.leadAdvisor.jobTitle,
    worksFor: {
      '@type': 'Organization',
      name: agent.agency_name,
      url: canonicalUrl(agent),
    },
    award: facts.leadAdvisor.awards,
    knowsAbout: facts.leadAdvisor.knowsAbout,
  }
}

/** BreadcrumbList for any interior page. items is an ordered list of { name, path }. */
export function breadcrumbSchema(
  agent: AgentProfile,
  items: { name: string; path: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: canonicalUrl(agent, it.path),
    })),
  }
}

/** Blog index schema. `path` is the index route below the tenant root ('blog' on frontend, 'journal' on t2). */
export function blogSchema(agent: AgentProfile, path = 'blog') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${agent.agency_name} Journal`,
    url: canonicalUrl(agent, path),
    publisher: {
      '@type': 'Organization',
      name: agent.agency_name,
      url: canonicalUrl(agent),
    },
  }
}

/** Article schema for a single blog post. `path` is the post route below the tenant root; defaults to the frontend `blog/<slug>`. */
export function articleSchema(
  agent: AgentProfile,
  post: {
    title: string
    slug: string
    excerpt?: string | null
    cover_image_url?: string | null
    created_at?: string | null
    updated_at?: string | null
    author_name?: string | null
  },
  path = `blog/${post.slug}`
) {
  const facts = getSeoFacts(agent)
  const origin = canonicalOrigin(agent)
  const image = post.cover_image_url
    ? post.cover_image_url.startsWith('http')
      ? post.cover_image_url
      : `${origin}${post.cover_image_url}`
    : undefined
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt ?? undefined,
    image,
    datePublished: post.created_at ?? undefined,
    dateModified: post.updated_at ?? post.created_at ?? undefined,
    author: {
      '@type': 'Person',
      name: post.author_name ?? facts.leadAdvisor?.name ?? agent.full_name ?? agent.agency_name,
    },
    publisher: {
      '@type': 'Organization',
      name: agent.agency_name,
      url: canonicalUrl(agent),
    },
    mainEntityOfPage: canonicalUrl(agent, path),
  }
}

/** Service schema for an individual hotel program page. `path` defaults to the frontend `resources/<slug>`. */
export function programServiceSchema(
  agent: AgentProfile,
  program: { name: string; description?: string | null; slug: string },
  path = `resources/${program.slug}`
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${program.name} — Booking with ${agent.agency_name}`,
    description: program.description ?? undefined,
    provider: {
      '@type': 'TravelAgency',
      name: agent.agency_name,
      url: canonicalUrl(agent),
    },
    areaServed: 'Worldwide',
    serviceType: 'Luxury Hotel Booking',
    url: canonicalUrl(agent, path),
  }
}

/** ContactPage schema for /contact. */
export function contactPageSchema(agent: AgentProfile) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact ${agent.agency_name}`,
    url: canonicalUrl(agent, 'contact'),
    mainEntity: {
      '@type': 'TravelAgency',
      name: agent.agency_name,
      telephone: agent.phone ?? undefined,
      email: agent.email ?? undefined,
      url: canonicalUrl(agent),
    },
  }
}

/* ── Category-page builders (t2 surfaces) ───────────────────────────────── */

/**
 * FAQPage. Answer engines lift these more or less verbatim, so each `a` should
 * open with the direct answer in one sentence and only then qualify it.
 */
export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

/**
 * Service schema for a category surface (yachts, wellness, jets, safaris).
 *
 * Deliberately omits telephone/email: the advisor's contact details are kept
 * off the public site (all enquiries route through the contact form), and
 * emitting them here would put them straight back into the HTML.
 */
export function categoryServiceSchema(
  agent: AgentProfile,
  input: { name: string; description: string; path: string; serviceType: string },
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    description: input.description,
    serviceType: input.serviceType,
    areaServed: 'Worldwide',
    url: canonicalUrl(agent, input.path),
    provider: {
      '@type': 'TravelAgency',
      name: agent.agency_name,
      url: canonicalUrl(agent),
      priceRange: '$$$$',
    },
  }
}

/**
 * ItemList of the brands or itineraries a category page covers. Enumerated,
 * named entities are what generative engines cite when asked "who books X" —
 * `offers` is included per item when a real published price exists.
 */
export function itemListSchema(
  agent: AgentProfile,
  input: {
    name: string
    path: string
    items: { name: string; description?: string | null; path?: string; priceFromUsd?: number | null }[]
  },
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: input.name,
    url: canonicalUrl(agent, input.path),
    numberOfItems: input.items.length,
    itemListElement: input.items.map((it, i) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const item: Record<string, any> = {
        '@type': 'ListItem',
        position: i + 1,
        name: it.name,
      }
      if (it.description) item.description = it.description
      if (it.path) item.url = canonicalUrl(agent, it.path)
      if (it.priceFromUsd) {
        item.offers = {
          '@type': 'Offer',
          price: it.priceFromUsd,
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        }
      }
      return item
    }),
  }
}

/* ── Hotel and cruise detail pages ──────────────────────────────────────── */

function absoluteImage(agent: AgentProfile, src: string | null | undefined): string | undefined {
  if (!src) return undefined
  return src.startsWith('http') ? src : `${canonicalOrigin(agent)}${src}`
}

/** The advisor as the business that arranges a stay or sailing. */
function bookingProvider(agent: AgentProfile, template: TemplateKey) {
  return {
    '@type': 'TravelAgency',
    name: agent.agency_name,
    url: templateCanonicalUrl(agent, template),
  }
}

/**
 * Hotel page: a Hotel node with the facts the page shows, plus a Service node
 * for booking it through the advisor. Perks are listed by title, the same
 * ones the page shows. No rates, availability or booking action: the next
 * step is an inquiry, not a reservation.
 */
export function hotelSchema(
  agent: AgentProfile,
  template: TemplateKey,
  hotel: LuxuryHotel,
  perks: HotelPerks | null,
) {
  const url = templateCanonicalUrl(agent, template, `hotels/${hotel.slug}`)
  const hotelNode = {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: hotel.name,
    url,
    description: hotel.description ?? undefined,
    image: absoluteImage(agent, hotel.cover_image_url),
    address: {
      '@type': 'PostalAddress',
      addressLocality: hotel.city ?? undefined,
      addressRegion: hotel.state_region ?? undefined,
      addressCountry: hotel.country ?? undefined,
    },
    brand: hotel.hotel_company ? { '@type': 'Brand', name: hotel.hotel_company } : undefined,
    numberOfRooms: hotel.room_count ?? undefined,
  }
  const bookingNode = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Book ${hotel.name} with ${agent.agency_name}`,
    serviceType: 'Luxury Hotel Booking',
    url,
    provider: bookingProvider(agent, template),
    description: perks
      ? `${perks.program.name} benefits when ${hotel.name} is booked through ${agent.agency_name}: ${perks.benefits.map(b => b.title).join('; ')}.`
      : `${hotel.name} booked through ${agent.agency_name}, a luxury travel advisor.`,
  }
  return [hotelNode, bookingNode]
}

/**
 * Cruise itinerary page: a Trip node (route, day-by-day ports, cruise line)
 * plus a Service node for booking it through the advisor. No fares.
 */
export function cruiseItinerarySchema(
  agent: AgentProfile,
  template: TemplateKey,
  line: { name: string; slug: string },
  itinerary: CruiseItinerary,
  benefits: { title: string }[],
) {
  const url = templateCanonicalUrl(agent, template, `find-cruise/${line.slug}/itineraries/${itinerary.slug}`)
  const tripNode = {
    '@context': 'https://schema.org',
    '@type': 'Trip',
    name: itinerary.name,
    url,
    description: itinerary.overview ?? itinerary.blurb ?? undefined,
    image: absoluteImage(agent, itinerary.image_url),
    provider: { '@type': 'Organization', name: line.name },
    itinerary: itinerary.days.length
      ? {
          '@type': 'ItemList',
          numberOfItems: itinerary.days.length,
          itemListElement: itinerary.days.map((d, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: { '@type': 'Place', name: d.place },
          })),
        }
      : undefined,
  }
  const bookingNode = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Book ${itinerary.name} with ${agent.agency_name}`,
    serviceType: 'Luxury Cruise Booking',
    url,
    provider: bookingProvider(agent, template),
    description: benefits.length
      ? `Benefits when booked through ${agent.agency_name}: ${benefits.map(b => b.title).join('; ')}.`
      : `${itinerary.name} by ${line.name}, booked through ${agent.agency_name}.`,
  }
  return [tripNode, bookingNode]
}
