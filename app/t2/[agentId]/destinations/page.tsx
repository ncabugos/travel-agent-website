import { notFound } from 'next/navigation'
import { LidoDestinations } from '@/demos/lido-collective/pages/destinations'

interface PageProps {
  params: Promise<{ agentId: string }>
}

export const metadata = {
  title: 'Destinations | The Lido Collective',
  description: 'Explore the world with The Lido Collective — the Mediterranean, Europe, the Indian Ocean, the Caribbean, and Asia Pacific.',
}

/**
 * Destination index — Lido-only. The /destinations route lives under the shared
 * [agentId] tree, so guard to the Lido Collective slug; any other T2 agent gets
 * a 404 rather than Lido content.
 */
export default async function DestinationsIndexPage({ params }: PageProps) {
  const { agentId } = await params
  if (agentId !== 'lido-collective') notFound()
  const base = `/t2/${agentId}`

  return <LidoDestinations base={base} />
}
