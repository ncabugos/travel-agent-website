import { Space_Grotesk, Inter } from 'next/font/google'
import type { ReactNode } from 'react'
import { getAgentProfile } from '@/lib/suppliers'
import { getAgentGaMeasurementId } from '@/lib/agent-ga'
import TenantAnalyticsConfig from '@/components/analytics/TenantAnalyticsConfig'
import { T3Nav } from '@/components/t3/T3Nav'
import { T3Footer } from '@/components/t3/T3Footer'
import { DemoSignupBanner } from '@/components/ui/DemoSignupBanner'
import { isDemoSlug, isIndexableTenantSlug } from '@/lib/demo-agents'
import '@/app/t3/globals-t3.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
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

// Showcase demos are fixtures, not real businesses. Emit a noindex directive
// for them at the layout level so it cascades to every page in this template.
// Real tenant sites get no robots override here and stay indexable.
export async function generateMetadata({ params }: { params: Promise<{ agentId: string }> }) {
  const { agentId } = await params
  return isIndexableTenantSlug(agentId) ? {} : { robots: { index: false, follow: false } }
}

export default async function T3Layout({ children, params }: LayoutProps) {
  const { agentId } = await params
  const [agent, gaMeasurementId] = await Promise.all([
    getAgentProfile(agentId),
    getAgentGaMeasurementId(agentId),
  ])

  return (
    <div className={`${spaceGrotesk.variable} ${inter.variable} t3-page`}>
      {gaMeasurementId && <TenantAnalyticsConfig measurementId={gaMeasurementId} />}
      {isDemoSlug(agentId) && <DemoSignupBanner />}
      <T3Nav
        agentId={agentId}
        agencyName={agent?.agency_name ?? 'Meridian Travel'}
        tagline={agent?.tagline ?? undefined}
        logoUrl={agent?.logo_url ?? undefined}
        navLinks={agent?.nav_links}
        phone={agent?.phone ?? '+1 (800) 555-0103'}
        email={agent?.email ?? 'hello@meridiantravel.com'}
        tier={agent?.tier ?? null}
      />
      <main>{children}</main>
      <T3Footer
        agentId={agentId}
        agencyName={agent?.agency_name ?? 'Meridian Travel'}
        tagline={agent?.tagline ?? undefined}
        phone={agent?.phone ?? '+1 (800) 555-0103'}
        email={agent?.email ?? 'hello@meridiantravel.com'}
        address={agent?.address}
        cstNumber={agent?.cst_number}
        instagramUrl={agent?.instagram_url}
        facebookUrl={agent?.facebook_url}
        youtubeUrl={agent?.youtube_url}
      />
    </div>
  )
}
