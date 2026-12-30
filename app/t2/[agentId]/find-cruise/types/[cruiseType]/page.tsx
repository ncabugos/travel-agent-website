import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAgentProfile } from '@/lib/suppliers'
import { buildMetadata } from '@/lib/seo'
import CruiseTypePageView from '@/sites/wine-and-wellness/pages/cruise-type'
import { CRUISE_TYPES, cruiseTypePath } from '@/sites/wine-and-wellness/cruise-types'

interface PageProps {
  params: Promise<{ agentId: string; cruiseType: string }>
}

export const revalidate = 3600

/** Wine & Wellness Travel only. Every other advisor's site returns 404. */
async function load(params: PageProps['params']) {
  const { agentId, cruiseType } = await params
  const type = CRUISE_TYPES.find((t) => t.slug === cruiseType)
  if (!type) return null
  const agent = await getAgentProfile(agentId)
  return agent?.bespoke_layout === 'wwt' ? { agent, type } : null
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = await load(params)
  if (!page) return {}
  const { agent, type } = page
  return buildMetadata({
    agent,
    title: `Luxury ${type.label}`,
    description: type.description,
    path: cruiseTypePath(type.slug),
    image: type.image,
    imageAlt: type.alt,
  })
}

export default async function Page({ params }: PageProps) {
  const page = await load(params)
  if (!page) notFound()
  return <CruiseTypePageView {...page} />
}
