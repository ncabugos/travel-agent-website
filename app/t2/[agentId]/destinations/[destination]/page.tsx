import { notFound } from 'next/navigation'
import { getLidoDestination, LIDO_DESTINATIONS } from '@/demos/lido-collective/content'
import { LidoDestinationDetail } from '@/demos/lido-collective/pages/destination'
import { getAgentProfile } from '@/lib/suppliers'
import { buildMetadata } from '@/lib/seo'
import { isRelaxury } from '@/sites/relaxury/content'
import { getRelaxuryDestination } from '@/sites/relaxury/destinations'
import RelaxuryDestinationPage from '@/sites/relaxury/pages/destination'
import { getWwtDestination } from '@/sites/wine-and-wellness/destinations'
import WwtDestinationPage from '@/sites/wine-and-wellness/pages/destination'

interface PageProps {
  params: Promise<{ agentId: string; destination: string }>
}

export function generateStaticParams() {
  return LIDO_DESTINATIONS.map((d) => ({ destination: d.slug }))
}

/** Relaxury's own destination page for this URL, if there is one. */
async function relaxuryPage(agentId: string, destination: string) {
  if (agentId === 'lido-collective') return null
  const dest = getRelaxuryDestination(destination)
  if (!dest) return null
  const agent = await getAgentProfile(agentId)
  return agent && isRelaxury(agent) ? { agent, dest } : null
}

/** Wine & Wellness Travel's own destination page for this URL, if there is one. */
async function wwtPage(agentId: string, destination: string) {
  const dest = getWwtDestination(destination)
  if (!dest) return null
  const agent = await getAgentProfile(agentId)
  return agent?.bespoke_layout === 'wwt' ? { agent, dest } : null
}

export async function generateMetadata({ params }: PageProps) {
  const { agentId, destination } = await params
  const rlx = await relaxuryPage(agentId, destination)
  if (rlx) {
    return buildMetadata({
      agent: rlx.agent,
      title: rlx.dest.title,
      description: rlx.dest.description,
      path: `destinations/${rlx.dest.slug}`,
      image: rlx.dest.image,
      imageAlt: rlx.dest.imageAlt,
    })
  }
  const wwt = await wwtPage(agentId, destination)
  if (wwt) {
    const meta = buildMetadata({
      agent: wwt.agent,
      title: wwt.dest.seoTitle,
      description: wwt.dest.seoDescription,
      path: `destinations/${wwt.dest.slug}`,
      image: wwt.dest.hero.image,
      imageAlt: wwt.dest.hero.alt,
    })
    // Without the usual "· Virtuoso" ending, so the title fits in search results.
    return { ...meta, title: { absolute: `${wwt.dest.seoTitle} | ${wwt.agent.agency_name}` } }
  }
  const dest = getLidoDestination(destination)
  if (!dest) return { title: 'Destination | The Lido Collective' }
  return { title: `${dest.label} | The Lido Collective`, description: dest.intro }
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { agentId, destination } = await params
  const rlx = await relaxuryPage(agentId, destination)
  if (rlx) return <RelaxuryDestinationPage agent={rlx.agent} dest={rlx.dest} />
  const wwt = await wwtPage(agentId, destination)
  if (wwt) return <WwtDestinationPage agent={wwt.agent} dest={wwt.dest} />

  if (agentId !== 'lido-collective') notFound()
  const dest = getLidoDestination(destination)
  if (!dest) notFound()

  return <LidoDestinationDetail agentId={agentId} dest={dest} />
}
