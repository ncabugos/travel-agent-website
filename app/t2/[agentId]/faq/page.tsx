import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getAgentProfile } from '@/lib/suppliers'
import { buildMetadata } from '@/lib/seo'
import { RELAXURY, isRelaxury } from '@/sites/relaxury/content'
import RelaxuryFaq from '@/sites/relaxury/pages/faq'

interface PageProps {
  params: Promise<{ agentId: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { agentId } = await params
  const agent = await getAgentProfile(agentId)
  if (!agent || !isRelaxury(agent)) return {}
  return buildMetadata({
    agent,
    title: 'Common Questions',
    description: `Answers to what clients ask about working with ${RELAXURY.advisor.name}: planning fees, hotel perks, flights, travel insurance and how planning works.`,
    path: 'faq',
  })
}

/** Common questions page. Relaxury only: every other t2 site gets a 404. */
export default async function FaqPage({ params }: PageProps) {
  const { agentId } = await params
  const agent = await getAgentProfile(agentId)
  if (!agent || !isRelaxury(agent)) notFound()
  return <RelaxuryFaq agent={agent} />
}
