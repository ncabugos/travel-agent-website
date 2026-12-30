import { getPrivateJourneys } from '@/lib/private-journeys'
import { getAgentProfile } from '@/lib/suppliers'
import { T2JourneyIndex } from '@/components/t2/T2JourneyIndex'
import { T2LeadForm } from '@/components/t2/T2LeadForm'
import { T2Faq, type Faq } from '@/components/t2/T2Faq'
import { T2HowItWorks } from '@/components/t2/T2HowItWorks'
import {
  JsonLd, faqSchema, categoryServiceSchema, itemListSchema, breadcrumbSchema,
} from '@/components/seo/JsonLd'
import { buildMetadata } from '@/lib/seo'
import { withJourneyPhotos } from '@/sites/wine-and-wellness/supplier-photos'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ agentId: string }>
}

export const revalidate = 3600

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { agentId } = await params
  const agent = await getAgentProfile(agentId)
  if (!agent) return {}
  return buildMetadata({
    agent,
    title: 'Private Jet Journeys Around the World',
    description:
      'Private jet journeys from Four Seasons, Abercrombie & Kent and Aman, with published itineraries, dates and prices for 2027 and 2028, plus on-demand private jet charter.',
    path: 'private-jets',
  })
}

const JET_FAQS: Faq[] = [
  {
    q: 'How much does a private jet journey cost?',
    a: 'Four Seasons publishes its rates. The 2027 and 2028 departures run from USD 167,000 per person for the 16-day Asia Unveiled routing to USD 252,000 for the 23-day Grand Horizons circumnavigation, double occupancy, with a solo traveller supplement of roughly ten percent. That price is all-inclusive: flights on the private jet, hotels, meals, excursions, ground transport, luggage handling and gratuities. A&K Private Jet Journeys run from USD 169,500 to USD 225,000 per person. Aman quotes its Jet Expeditions on request.',
  },
  {
    q: 'How many guests travel on a private jet journey?',
    a: 'The Four Seasons Private Jet is an Airbus A321neo-LR with 48 seats. A&K Private Jet Journeys carry up to 50 guests on a Boeing 757. Aman Jet Expeditions are limited to 18 guests. On each, a dedicated team travels with the group throughout.',
  },
  {
    q: 'What is included in a Four Seasons Private Jet journey?',
    a: 'Everything between the first and last day: all flights on the private aircraft, accommodation in Four Seasons hotels and resorts, meals, excursions, ground transfers, luggage handling, visas and gratuities. A 24/7 concierge, an on-board executive chef, and a journey physician travel with the group.',
  },
  {
    q: 'Who operates the Four Seasons Private Jet?',
    a: 'The journeys are sold and operated by TCS World Travel, and the aircraft is operated by Titan Airways. Four Seasons provides the hotels, the service standard, and the branded cabin crew training.',
  },
  {
    q: 'How far ahead do private jet journeys sell out?',
    a: 'Departures routinely sell out within days of being announced, often twelve to eighteen months ahead. We register interest before the public on-sale date so you are contacted when a routing you want opens.',
  },
  {
    q: 'Can you arrange a private jet charter instead of a group journey?',
    a: 'Yes. For a single flight or a private itinerary we arrange on-demand charter through Privé Jets, a Virtuoso preferred supplier, on aircraft from light jets to airliners. Tell us the route, the dates and the number of passengers and we will come back with aircraft options and a price.',
  },
]

const JET_STEPS = [
  {
    title: 'Tell us the year and the region',
    body: 'Nothing more specific is needed. More than 20 itineraries run in 2027 and 2028 across Four Seasons, A&K and Aman.',
  },
  {
    title: 'We confirm what is still open',
    body: 'Current departures, remaining space, exact pricing, and what each routing actually covers.',
  },
  {
    title: 'We register you before public release',
    body: 'For sold-out years, you are on the list before the next season is announced.',
  },
]

export default async function PrivateJetsPage({ params }: PageProps) {
  const { agentId } = await params
  const [sharedJourneys, agent] = await Promise.all([
    getPrivateJourneys('jet'),
    getAgentProfile(agentId),
  ])
  const journeys = sharedJourneys.map((j) => withJourneyPhotos(j, agent))
  const base = `/t2/${agentId}`

  return (
    <>
      {agent && (
        <JsonLd
          data={[
            categoryServiceSchema(agent, {
              name: `Private Jet Journey Booking — ${agent.agency_name}`,
              description:
                'Booking for private jet journeys with Four Seasons, Abercrombie & Kent and Aman, and on-demand private jet charter.',
              path: 'private-jets',
              serviceType: 'Private Jet Journey Booking',
            }),
            itemListSchema(agent, {
              name: 'Private jet programmes',
              path: 'private-jets',
              items: journeys.map((j) => ({
                name: j.name,
                description: j.description,
                path: `private-jets/${j.slug}`,
                priceFromUsd: j.price_from_usd,
              })),
            }),
            faqSchema(JET_FAQS.map((f) => ({ q: f.q, a: f.a }))),
            breadcrumbSchema(agent, [
              { name: 'Home', path: '' },
              { name: 'Private Jets', path: 'private-jets' },
            ]),
          ]}
        />
      )}
      <T2JourneyIndex
        journeys={journeys}
        agentId={agentId}
        segment="private-jets"
        eyebrow="Private Aviation"
        heading="Private jet journeys around the world."
        intro="Group journeys on the Four Seasons Private Jet, the A&K Boeing 757 and Aman Jet Expeditions, with published itineraries for 2027 and 2028. For a flight on your own schedule, we arrange private charter."
        heroImage={journeys.find((j) => j.hero_image_url)?.hero_image_url ?? undefined}
        ctaHref={`${base}/contact`}
        ctaLabel="Request current departures"
        trustLine="Virtuoso member · Departures sell out 12–18 months ahead · Reply within one business day"
      />
      <T2HowItWorks
        steps={JET_STEPS}
        heading="How booking a private jet journey works"
        ctaHref={`${base}/contact`}
        ctaLabel="Request current departures"
      />

      <T2Faq
        faqs={JET_FAQS}
        heading="Private jet journey questions"
        contactHref={`${base}/contact`}
      />

      <T2LeadForm
        agentId={agentId}
        heading="Request current departures"
        subheading="Departures sell out on announcement. Tell us the year and the region, and we'll come back within one business day with what is still open and what it costs."
      />
    </>
  )
}
