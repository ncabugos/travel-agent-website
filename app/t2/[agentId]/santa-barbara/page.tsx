import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAgentProfile } from '@/lib/suppliers'
import { buildMetadata } from '@/lib/seo'
import SantaBarbaraPage from '@/sites/wine-and-wellness/pages/santa-barbara'
import { SB_HERO, SB_PATH } from '@/sites/wine-and-wellness/santa-barbara-content'

interface PageProps {
  params: Promise<{ agentId: string }>
}

/** Wine & Wellness Travel only. Every other advisor's site returns 404. */
async function getWwtAgent(params: PageProps['params']) {
  const { agentId } = await params
  const agent = await getAgentProfile(agentId)
  return agent?.bespoke_layout === 'wwt' ? agent : null
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const agent = await getWwtAgent(params)
  if (!agent) return {}
  return buildMetadata({
    agent,
    title: 'Santa Barbara Hotels & Things to Do',
    description:
      'Book Santa Barbara and Montecito hotels with private wine tours, boat charters, surf lessons, horseback rides, hikes, and e-bike tours, planned by one travel advisor.',
    path: SB_PATH,
    image: SB_HERO.image,
    imageAlt: SB_HERO.alt,
  })
}

export default async function Page({ params }: PageProps) {
  const agent = await getWwtAgent(params)
  if (!agent) notFound()
  return <SantaBarbaraPage agent={agent} />
}
