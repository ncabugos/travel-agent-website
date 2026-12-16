import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { getAgentProfile } from '@/lib/suppliers'
import { bespokeBlocksSection } from '@/sites/relaxury/content'

/**
 * Builds a pass-through layout for one t2 route segment. It returns a 404 only
 * when the advisor's site has that section switched off (see
 * RELAXURY_BLOCKED_SECTIONS). Every other site renders exactly as before.
 */
export function sectionGate(section: string) {
  return async function SectionGateLayout({
    children,
    params,
  }: {
    children: ReactNode
    params: Promise<{ agentId: string }>
  }) {
    const { agentId } = await params
    const agent = await getAgentProfile(agentId)
    if (bespokeBlocksSection(agent, section)) notFound()
    return children
  }
}
