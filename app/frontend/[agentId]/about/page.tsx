import { getAgentProfile } from '@/lib/suppliers'
import { getAgentHotelPrograms } from '@/lib/hotel-programs'
import { notFound } from 'next/navigation'
import { isEden, showsEdenContent, EDEN_SEO } from '@/sites/eden/content'
import { DefaultAbout } from '@/components/home/DefaultAbout'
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

  // Eden's About page is Eden's content: Eden and the Eden-style demo only.
  if (showsEdenContent(agent)) {
    return <EdenAbout agentId={agentId} base={base} programs={programs} />
  }

  return (
    <DefaultAbout
      agentId={agentId}
      base={base}
      agencyName={agent.agency_name}
      fullName={agent.full_name}
      bio={agent.bio}
      tagline={agent.tagline}
      photoUrl={agent.avatar_url}
      programs={programs}
    />
  )
}
