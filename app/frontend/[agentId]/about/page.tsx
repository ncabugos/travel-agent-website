import { getAgentProfile } from '@/lib/suppliers'
import { getAgentHotelPrograms } from '@/lib/hotel-programs'
import { notFound } from 'next/navigation'
import { isEden, EDEN_SEO } from '@/sites/eden/content'
import { EdenAbout } from '@/sites/eden/pages/about'
import { tenantBase } from '@/lib/tenant-paths'

interface PageProps {
  params: Promise<{ agentId: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { agentId } = await params
  const agent = await getAgentProfile(agentId)
  if (!agent) return { title: 'About' }
  const { buildMetadata, getSeoFacts } = await import('@/lib/seo')
  const facts = getSeoFacts(agent)
  const eden = isEden(agent)
  return buildMetadata({
    agent,
    title: eden ? EDEN_SEO.about.title : `About ${agent.agency_name}`,
    description: eden
      ? EDEN_SEO.about.description
      : facts.brandDescriptionLong,
    path: 'about',
    image: '/media/hotel-programs/peninsula/peninsula-brand-hero-2000.jpg',
    imageAlt: `About ${agent.agency_name}`,
    ogTitle: `About ${agent.agency_name} — Virtuoso Luxury Travel Advisors`,
  })
}

export default async function AboutPage({ params }: PageProps) {
  const { agentId } = await params

  const [agent, programs] = await Promise.all([
    getAgentProfile(agentId),
    getAgentHotelPrograms(agentId),
  ])

  if (!agent) notFound()
  const base = tenantBase(agent)

  // The About page body is Eden's content. Every `frontend` account gets it
  // today, so this renders it for all of them. See sites/eden/NOTES.md.
  return <EdenAbout agentId={agentId} base={base} programs={programs} />
}
