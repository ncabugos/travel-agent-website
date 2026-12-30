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
    title: 'Luxury Safaris in Africa',
    description:
      'Safaris with Micato Safaris, Abercrombie & Kent and African Travel in Kenya, Tanzania, Botswana, South Africa, Rwanda and Uganda. Published 2027 itineraries run 8 to 17 days, from $7,895 per person. Same price as booking direct.',
    path: 'safaris',
  })
}

const SAFARI_FAQS: Faq[] = [
  {
    q: 'How much does a luxury safari cost?',
    a: 'Published 2027 prices start at $7,895 per person for an 8-day small group safari in South Africa with African Travel. Abercrombie & Kent small group safaris run from $10,945 to $26,295. Micato safaris run from $21,900 for 10 days in Tanzania to $48,800 for 17 days, and include all meals, all gratuities and flights within Africa. All prices are per person sharing a room. International flights are extra.',
  },
  {
    q: 'When is the best time to see the Great Migration?',
    a: 'July through October for the Mara River crossings in Kenya, and January through March for the calving season on the southern Serengeti plains in Tanzania. The herds move continuously, so the right camp depends on the week you travel. That choice affects what you see more than any other.',
  },
  {
    q: 'Which safari company should I choose?',
    a: 'Micato runs small groups that average 12 to 14 guests, led by a Micato Safari Director, with all gratuities included. Abercrombie & Kent limits its groups to 14, 16 or 18 guests depending on the safari, with a Resident Tour Director, at lower published prices. African Travel offers private tailor-made itineraries as well as escorted and small group departures. All three can plan a private safari.',
  },
  {
    q: 'How far in advance should I book a safari?',
    a: 'Twelve to eighteen months for migration season. The best camps are small, often under twenty tents, and the prime weeks are held a year out. Late enquiries usually mean compromising on camp rather than on date.',
  },
  {
    q: 'Does booking a safari through a travel advisor cost more?',
    a: 'No. You pay the operator\u2019s own published rate and we are paid by them. What you gain is the timing and camp selection, partner recognition on the booking, and one point of contact for deposits, visas, flights and changes.',
  },
]

const SAFARI_STEPS = [
  {
    title: 'Tell us the year and roughly how long',
    body: 'Ten days or seventeen, first safari or fifth. That is enough to narrow it.',
  },
  {
    title: 'We work backwards from the herds',
    body: 'We pick the weeks and the camps first, then send two or three itineraries with real pricing.',
  },
  {
    title: 'We hold the camps while you decide',
    body: 'Space is held with the operator, and we handle deposits, visas, internal flights and documents.',
  },
]

export default async function SafarisPage({ params }: PageProps) {
  const { agentId } = await params
  const [journeys, agent] = await Promise.all([
    getPrivateJourneys('safari'),
    getAgentProfile(agentId),
  ])
  const base = `/t2/${agentId}`
  // Flatten every published itinerary into the ItemList so an answer engine
  // asked "luxury safari prices" has the actual figures, not just brand names.
  const itineraries = journeys.flatMap((j) =>
    j.sample_journeys
      .filter((it) => it.price_from_usd)
      .map((it) => ({
        name: `${it.name} — ${j.name}`,
        description: it.blurb ?? undefined,
        path: `safaris/${j.slug}`,
        priceFromUsd: it.price_from_usd,
      })),
  )

  return (
    <>
      {agent && (
        <JsonLd
          data={[
            categoryServiceSchema(agent, {
              name: `Luxury Safari Booking — ${agent.agency_name}`,
              description:
                'Luxury safari booking with Micato Safaris, Abercrombie & Kent and African Travel in Kenya, Tanzania, Botswana, South Africa, Rwanda, Uganda and Namibia.',
              path: 'safaris',
              serviceType: 'Luxury Safari Booking',
            }),
            itemListSchema(agent, {
              name: 'Published safari itineraries',
              path: 'safaris',
              items: itineraries.length ? itineraries : journeys.map((j) => ({
                name: j.name,
                description: j.description,
                path: `safaris/${j.slug}`,
              })),
            }),
            faqSchema(SAFARI_FAQS.map((f) => ({ q: f.q, a: f.a }))),
            breadcrumbSchema(agent, [
              { name: 'Home', path: '' },
              { name: 'Safaris', path: 'safaris' },
            ]),
          ]}
        />
      )}
      <T2JourneyIndex
        journeys={journeys}
        agentId={agentId}
        segment="safaris"
        eyebrow="Safari"
        heading="Luxury safaris in Africa."
        intro="Micato Safaris, Abercrombie & Kent and African Travel in Kenya, Tanzania, Botswana, South Africa and beyond. Join a small group departure or travel privately on your own dates. Published 2027 prices start at $7,895 per person."
        heroImage={journeys.find((j) => j.hero_image_url)?.hero_image_url ?? undefined}
        ctaHref={`${base}/contact`}
        ctaLabel="Plan my safari"
        trustLine="Virtuoso member · Same price as booking direct · Reply within one business day"
      />
      <T2HowItWorks
        steps={SAFARI_STEPS}
        heading="How planning a safari works"
        ctaHref={`${base}/contact`}
        ctaLabel="Plan my safari"
      />

      <T2Faq
        faqs={SAFARI_FAQS}
        heading="Luxury safari questions"
        contactHref={`${base}/contact`}
      />

      <T2LeadForm
        agentId={agentId}
        heading="Plan my safari"
        subheading="Timing decides what you see. Tell us the year and roughly how long, and we'll come back within one business day with itineraries, camps, and real pricing."
      />
    </>
  )
}
