import { notFound } from 'next/navigation'
import { getLidoDestination, LIDO_DESTINATIONS } from '@/demos/lido-collective/content'
import { LidoDestinationDetail } from '@/demos/lido-collective/pages/destination'

interface PageProps {
  params: Promise<{ agentId: string; destination: string }>
}

export function generateStaticParams() {
  return LIDO_DESTINATIONS.map((d) => ({ destination: d.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { destination } = await params
  const dest = getLidoDestination(destination)
  if (!dest) return { title: 'Destination | The Lido Collective' }
  return { title: `${dest.label} | The Lido Collective`, description: dest.intro }
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { agentId, destination } = await params
  if (agentId !== 'lido-collective') notFound()
  const dest = getLidoDestination(destination)
  if (!dest) notFound()

  return <LidoDestinationDetail agentId={agentId} dest={dest} />
}
