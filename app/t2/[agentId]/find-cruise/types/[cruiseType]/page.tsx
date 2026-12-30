import { notFound, permanentRedirect } from 'next/navigation'
import { canonicalUrl } from '@/lib/seo'
import { getAgentProfile } from '@/lib/suppliers'
import { CRUISE_TYPES } from '@/sites/wine-and-wellness/cruise-types'

interface PageProps {
  params: Promise<{ agentId: string; cruiseType: string }>
}

/** Old Wine & Wellness Travel type pages: send each to its chapter on /find-cruise. 404 elsewhere. */
export default async function Page({ params }: PageProps) {
  const { agentId, cruiseType } = await params
  const agent = await getAgentProfile(agentId)
  if (agent?.bespoke_layout !== 'wwt' || !CRUISE_TYPES.some((t) => t.slug === cruiseType)) notFound()
  permanentRedirect(`${canonicalUrl(agent, 'find-cruise')}#${cruiseType}`)
}
