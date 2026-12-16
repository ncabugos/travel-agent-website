/**
 * Agency advisors — the team roster for agency-tier sites.
 *
 * For the YTC demo this is a hard-coded list. When the platform ships real
 * multi-advisor agency accounts, swap `getAgencyAdvisors(agencyId)` for a
 * Supabase query against a future `agency_advisors` table (or similar).
 *
 * Schema shape intentionally mirrors what that future table will look like
 * so the component layer doesn't need to change.
 */

import { LIDO_ADVISORS } from '@/demos/lido-collective/advisors'
import { YTC_ADVISORS } from '@/demos/ytc-demo/advisors'

export interface AgencyAdvisor {
  slug: string
  name: string
  title: string
  photo: string
  bio: string
  specialties: string[]
  destinations: string[]
  languages?: string[]
  years_advising?: number
  email?: string
  phone?: string
  /** Inline pull-quote / tagline that shows under the name */
  tagline?: string
}

const ROSTERS: Record<string, AgencyAdvisor[]> = {
  'ytc-demo': YTC_ADVISORS,
  'lido-collective': LIDO_ADVISORS,
}

/**
 * Returns the advisor roster for an agency-tier agent. Returns an empty
 * array for agents that don't have a multi-advisor team configured.
 */
export async function getAgencyAdvisors(agentId: string): Promise<AgencyAdvisor[]> {
  return ROSTERS[agentId] ?? []
}

export async function getAgencyAdvisor(
  agentId: string,
  advisorSlug: string,
): Promise<AgencyAdvisor | null> {
  const roster = await getAgencyAdvisors(agentId)
  return roster.find((a) => a.slug === advisorSlug) ?? null
}

export async function getAllAgencyAdvisorSlugs(
  agentId: string,
): Promise<string[]> {
  const roster = await getAgencyAdvisors(agentId)
  return roster.map((a) => a.slug)
}
