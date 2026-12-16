import { MOCK_SUPPLIERS, type DisplaySupplier, type MockAgent } from '@/lib/mock-data'
import { DEMO_AGENT_PROFILES } from '@/demos/agents'
import { cache } from 'react'
import { createServiceClient } from '@/lib/supabase/service'

// Re-export for use in lib/blog.ts and other modules
export type AgentProfile = MockAgent

const DEMO_ID = 'demo-agent'

export { EDEN_AGENT_ID } from '@/sites/eden/content'
const isDemo    = (agentId: string) =>
  agentId === DEMO_ID || !process.env.NEXT_PUBLIC_SUPABASE_URL

// ─── Agent Profile ────────────────────────────────────────────────────────────

// cache() dedupes within one render: layout, generateMetadata and page all ask
// for the same agent.
export const getAgentProfile = cache(async (agentId: string): Promise<MockAgent | null> => {
  // Own-property check so a slug such as "constructor" is not treated as a demo.
  if (Object.hasOwn(DEMO_AGENT_PROFILES, agentId)) return DEMO_AGENT_PROFILES[agentId]
  // No database configured: every site renders the Eden demo profile.
  if (isDemo(agentId)) return DEMO_AGENT_PROFILES[DEMO_ID]

  try {
    const supabase = createServiceClient()

    // Pull every public-profile column from agents, including the
    // onboarding-collected fields (bio, specialties, social URLs).
    // Templates only render fields that are non-empty so the schema
    // is permissive — missing values fall back to sensible defaults.
    const baseColumns = [
      'id',
      'full_name',
      'agency_name',
      'tagline',
      'email',
      'phone',
      'avatar_url',
      'custom_domain',
      'tier',
      'bio',
      'instagram_url',
      'facebook_url',
      'youtube_url',
      'tiktok_url',
      'website_url',
      'travel_specialties',
      'destination_specialties',
      'preferred_suppliers',
      'travel_types',
    ]

    // Optional columns added by later migrations (029 first_name, 051
    // bespoke_layout, 053 active_modules). Select them when present, but fall
    // back to the base schema if a column doesn't exist yet so the site keeps
    // rendering until the migration is applied.
    const optionalColumns = ['first_name', 'bespoke_layout', 'active_modules']
    let { data, error } = await supabase
      .from('agents')
      .select([...baseColumns, ...optionalColumns].join(', '))
      .eq('id', agentId)
      .single()

    if (error && /first_name|bespoke_layout|active_modules/i.test(error.message ?? '')) {
      ;({ data, error } = await supabase
        .from('agents')
        .select(baseColumns.join(', '))
        .eq('id', agentId)
        .single())
    }

    if (error || !data) return null

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const row = data as any
    return {
      id: row.id,
      full_name: row.full_name,
      first_name: row.first_name ?? '',
      agency_name: row.agency_name,
      custom_domain: row.custom_domain ?? null,
      avatar_url: row.avatar_url ?? null,
      tagline: row.tagline ?? 'Curating the world\'s most extraordinary stays',
      email: row.email ?? '',
      phone: row.phone ?? '',
      tier: row.tier ?? null,
      bespoke_layout: row.bespoke_layout ?? null,
      active_modules: row.active_modules ?? null,
      bio: row.bio ?? undefined,
      instagram_url: row.instagram_url ?? undefined,
      facebook_url: row.facebook_url ?? undefined,
      youtube_url: row.youtube_url ?? undefined,
      tiktok_url: row.tiktok_url ?? undefined,
      website_url: row.website_url ?? undefined,
      travel_specialties: row.travel_specialties ?? undefined,
      destination_specialties: row.destination_specialties ?? undefined,
      preferred_suppliers: row.preferred_suppliers ?? undefined,
      travel_types: row.travel_types ?? undefined,
    }
  } catch {
    return null
  }
})

// ─── Supplier Selections ──────────────────────────────────────────────────────

export async function getAgentSuppliers(agentId: string): Promise<DisplaySupplier[]> {
  if (isDemo(agentId)) return MOCK_SUPPLIERS

  try {
    const supabase = createServiceClient()

    const { data, error } = await supabase
      .from('agent_supplier_selections')
      .select(`
        notes,
        global_suppliers (
          id, name, logo_url, description, supplier_type, virtuoso_perks, is_active
        )
      `)
      .eq('agent_id', agentId)

    if (error || !data) return []

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return data.map((row: any) => ({
      id: row.global_suppliers.id,
      name: row.global_suppliers.name,
      location: '',                          // Add a `location` column to the schema when ready
      description: row.global_suppliers.description ?? '',
      cover_image: row.global_suppliers.logo_url ?? '',
      supplier_type: row.global_suppliers.supplier_type ?? 'hotel',
      virtuoso_perks: row.global_suppliers.virtuoso_perks,
      is_active: row.global_suppliers.is_active,
    }))
  } catch {
    return MOCK_SUPPLIERS
  }
}
