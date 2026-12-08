import type { MockAgent } from '@/lib/mock-data'

/**
 * Placeholder agent for the Template 2 demo route (/t2/demo).
 * All contact info is generic — no real agent data.
 */
export const DEMO_T2_AGENT: MockAgent = {
  id: 't2-demo',
  full_name: 'Sarah Chen',
  first_name: 'Sarah',
  agency_name: 'Luxury Travel Co.',
  tagline: 'Luxury travel planning, personally curated — VIP perks, preferred hotel programs, and a single advisor on call.',
  email: 'hello@luxurytravelco.com',
  phone: '+1 (800) 555-0100',
  address: '123 Grand Avenue, Suite 400, Beverly Hills, CA 90210',
  cst_number: 'XXXXXXXX-XX',
  instagram_url: '#',
  facebook_url: '#',
  youtube_url: undefined,
  custom_domain: null,
  avatar_url: null,
  // Vista shows the Starter template aesthetic. Tier flag matches the
  // homepage classification — feature gating still TODO (Wave 3).
  tier: 'starter',
}
