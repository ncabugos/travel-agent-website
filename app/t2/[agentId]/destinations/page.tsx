import { notFound } from 'next/navigation'
import { LidoDestinations } from '@/demos/lido-collective/pages/destinations'
import { buildMetadata } from '@/lib/seo'
import { getAgentProfile } from '@/lib/suppliers'
import { DST_INDEX } from '@/sites/wine-and-wellness/destinations-index'
import WwtDestinationsPage from '@/sites/wine-and-wellness/pages/destinations'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ agentId: string }>
}

/** Wine & Wellness Travel, or null for any other advisor. */
async function wwtAgent(agentId: string) {
  if (agentId === 'lido-collective') return null
  const agent = await getAgentProfile(agentId)
  return agent?.bespoke_layout === 'wwt' ? agent : null
}

const LIDO_METADATA: Metadata = {
  title: 'Destinations | The Lido Collective',
  description: 'Explore the world with The Lido Collective — the Mediterranean, Europe, the Indian Ocean, the Caribbean, and Asia Pacific.',
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { agentId } = await params
  const agent = await wwtAgent(agentId)
  if (!agent) return LIDO_METADATA
  const { seoTitle: title, seoDescription: description, hero, path } = DST_INDEX
  const meta = buildMetadata({ agent, title, description, path, image: hero.image, imageAlt: hero.alt })
  // Without the usual "· Virtuoso" ending, so the title fits in search results.
  return { ...meta, title: { absolute: `${title} | ${agent.agency_name}` } }
}

/**
 * Destination index — Lido and Wine & Wellness only. The /destinations route lives under the shared
 * [agentId] tree, so guard to those two; any other T2 agent gets
 * a 404 rather than Lido content.
 */
export default async function DestinationsIndexPage({ params }: PageProps) {
  const { agentId } = await params
  const wwt = await wwtAgent(agentId)
  if (wwt) return <WwtDestinationsPage agent={wwt} />
  if (agentId !== 'lido-collective') notFound()
  const base = `/t2/${agentId}`

  return <LidoDestinations base={base} />
}
