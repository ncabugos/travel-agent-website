import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import type { ReactNode } from 'react'
import { getAgentProfile } from '@/lib/suppliers'
import { getAgentGaMeasurementId } from '@/lib/agent-ga'
import TenantAnalyticsConfig from '@/components/analytics/TenantAnalyticsConfig'
import { TopBar } from '@/components/layout/TopBar'
import { SiteNav } from '@/components/layout/SiteNav'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { DemoSignupBanner } from '@/components/ui/DemoSignupBanner'
import { isDemoSlug, isIndexableTenantSlug } from '@/lib/demo-agents'
import { tenantBase } from '@/lib/tenant-paths'
import { encodeContact } from '@/lib/obfuscate'
import { EDEN_ADDRESS, EDEN_AFFILIATION, EDEN_CST_NUMBER, EDEN_FALLBACK_EMAIL, EDEN_PHONE, isEden, showsEdenContent } from '@/sites/eden/content'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

interface LayoutProps {
  children: ReactNode
  params: Promise<{ agentId: string }>
}

// Cache each advisor's pages (ISR). The empty list means nothing is built at
// deploy: a page renders on its first request, then serves from cache. Saves
// clear it through lib/revalidate-tenant-sites.ts; the day is a fallback for
// edits made outside the app (scripts, Supabase dashboard). A day rather than
// an hour so crawler sweeps, which arrive hours apart, are served from cache
// instead of re-rendering every page.
export const revalidate = 86400

export function generateStaticParams() {
  return []
}

// Demos and unknown slugs stay out of the index (see isIndexableTenantSlug).
export async function generateMetadata({ params }: { params: Promise<{ agentId: string }> }) {
  const { agentId } = await params
  return isIndexableTenantSlug(agentId) ? {} : { robots: { index: false, follow: false } }
}

export default async function AgentFrontendLayout({ children, params }: LayoutProps) {
  const { agentId } = await params
  const [agent, gaMeasurementId] = await Promise.all([
    getAgentProfile(agentId),
    getAgentGaMeasurementId(agentId),
  ])
  const base = agent ? tenantBase(agent) : `/frontend/${agentId}`

  // Eden's contact details are the fallback only on Eden's own site and the
  // Eden-style demo. Every other account shows its own details or nothing.
  const eden = agent ? showsEdenContent(agent) : false
  const phone = agent?.phone ?? (eden ? EDEN_PHONE : null)
  const email = agent?.email ?? (eden ? EDEN_FALLBACK_EMAIL : null)

  const social = {
    instagram: agent?.instagram_url,
    facebook:  agent?.facebook_url,
    youtube:   agent?.youtube_url,
  }

  return (
    <div
      className={`${cormorant.variable} ${dmSans.variable}`}
      style={{ background: 'var(--cream)', minHeight: '100vh' }}
    >
      {gaMeasurementId && <TenantAnalyticsConfig measurementId={gaMeasurementId} />}
      {isDemoSlug(agentId) && <DemoSignupBanner />}
      <TopBar
        phoneEncoded={phone ? encodeContact(phone) : undefined}
        contactHref={`${base}/contact`}
        instagram={social.instagram}
        facebook={social.facebook}
        youtube={social.youtube}
      />
      <SiteNav
        agentId={agentId}
        agencyName={agent?.agency_name ?? 'Luxury Travel'}
        base={base}
        edenContent={eden}
        logoUrl={agent?.logo_url}
        logoUrlDark={agent?.logo_url_dark}
        instagram={social.instagram}
        facebook={social.facebook}
      />
      <div>
        {children}
      </div>
      <SiteFooter
        agentId={agentId}
        agencyName={agent?.agency_name ?? 'Luxury Travel'}
        base={base}
        phoneEncoded={phone ? encodeContact(phone) : undefined}
        emailEncoded={email ? encodeContact(email) : undefined}
        address={agent?.address ?? (eden ? EDEN_ADDRESS : undefined)}
        showPress={eden}
        affiliation={eden ? EDEN_AFFILIATION : undefined}
        cstNumber={agent?.cst_number ?? (eden ? EDEN_CST_NUMBER : undefined)}
        instagram={social.instagram}
        facebook={social.facebook}
        youtube={social.youtube}
        showSiteCredit={agent ? isEden(agent) : false}
      />
    </div>
  )
}
