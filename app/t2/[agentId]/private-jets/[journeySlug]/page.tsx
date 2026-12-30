import { notFound } from 'next/navigation'
import { getPrivateJourney, getPrivateJourneySlugs } from '@/lib/private-journeys'
import { getAgentProfile } from '@/lib/suppliers'
import { T2JourneyDetail } from '@/components/t2/T2JourneyDetail'
import { buildMetadata } from '@/lib/seo'
import { withJourneyPhotos } from '@/sites/wine-and-wellness/supplier-photos'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ agentId: string; journeySlug: string }>
}

export const revalidate = 3600

export async function generateStaticParams() {
  const slugs = await getPrivateJourneySlugs('jet')
  return slugs.map((journeySlug) => ({ journeySlug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { agentId, journeySlug } = await params
  const [agent, journey] = await Promise.all([
    getAgentProfile(agentId),
    getPrivateJourney(journeySlug),
  ])
  if (!agent || !journey) return {}
  return buildMetadata({
    agent,
    title: journey.name,
    description:
      journey.tagline ??
      journey.description ??
      `Private jet journey planning with ${agent.agency_name}.`,
    path: `private-jets/${journeySlug}`,
  })
}

export default async function PrivateJetDetailPage({ params }: PageProps) {
  const { agentId, journeySlug } = await params
  const [shared, agent] = await Promise.all([
    getPrivateJourney(journeySlug),
    getAgentProfile(agentId),
  ])
  const journey = withJourneyPhotos(shared, agent)
  if (!journey || journey.journey_type !== 'jet') notFound()

  return (
    <T2JourneyDetail
      journey={journey}
      agentId={agentId}
      indexHref="/private-jets"
      indexLabel="All private jet journeys"
    />
  )
}
