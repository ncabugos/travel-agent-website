import { Playfair_Display, Inter, Bodoni_Moda, Cormorant_Garamond } from 'next/font/google'
import type { ReactNode } from 'react'
import { getAgentProfile } from '@/lib/suppliers'
import { getAgentGaMeasurementId } from '@/lib/agent-ga'
import TenantAnalyticsConfig from '@/components/analytics/TenantAnalyticsConfig'
import { T2Nav } from '@/components/t2/T2Nav'
import { LidoNav } from '@/demos/lido-collective/components/LidoNav'
import { LidoMobileNav } from '@/demos/lido-collective/components/LidoMobileNav'
import { T2Footer } from '@/components/t2/T2Footer'
import { WWT2Nav } from '@/sites/wine-and-wellness/components/WWT2Nav'
import { WWT2Footer } from '@/sites/wine-and-wellness/components/WWT2Footer'
import { EnquirySourceTracker } from '@/sites/wine-and-wellness/components/EnquirySourceTracker'
import { RelaxuryNav } from '@/sites/relaxury/components/RelaxuryNav'
import { RelaxuryFooter } from '@/sites/relaxury/components/RelaxuryFooter'
import { RELAXURY, isRelaxury } from '@/sites/relaxury/content'
import { getBlogPosts } from '@/lib/blog'
import { T2PersonaProvider } from '@/components/t2/T2Persona'
import { DemoSignupBanner } from '@/components/ui/DemoSignupBanner'
import { isDemoSlug, isIndexableTenantSlug } from '@/lib/demo-agents'
import '@/app/t2/globals-t2.css'
import '@/sites/wine-and-wellness/styles.css'
import '@/sites/relaxury/styles.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
})

// Cormorant Garamond — the WWT flagship serif, self-hosted so headlines never
// swap to a wider fallback while the Google Fonts stylesheet loads (or when a
// blocker stops it). next/font also emits a width-matched fallback face.
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

// Bodoni Moda — locked-in serif for the coast-compass-demo persona.
// Other t2 demos keep Cormorant Garamond.
const bodoniModa = Bodoni_Moda({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni',
  display: 'swap',
})

interface LayoutProps {
  children: ReactNode
  params: Promise<{ agentId: string }>
}

// Cache each advisor's pages (ISR). The empty list means nothing is built at
// deploy: a page renders on its first request, then serves from cache. Saves
// clear it through lib/revalidate-tenant-sites.ts; the hour is a fallback for
// edits made outside the app (scripts, Supabase dashboard).
export const revalidate = 3600

export function generateStaticParams() {
  return []
}

// Showcase demos are fixtures, not real businesses, and unknown slugs are soft
// 404s. Emit a noindex directive for both at the layout level so it cascades to
// every page in this template (home + journal/hotels/destinations/advisors).
// Real tenant sites get no robots override here and stay indexable.
export async function generateMetadata({ params }: { params: Promise<{ agentId: string }> }) {
  const { agentId } = await params
  if (!isIndexableTenantSlug(agentId)) return { robots: { index: false, follow: false } }
  // Relaxury is previewed on the platform URL before launch. Keep that preview
  // out of search until her domain is attached.
  const agent = await getAgentProfile(agentId)
  if (isRelaxury(agent) && !agent?.custom_domain) return { robots: { index: false, follow: false } }
  return {}
}

export default async function T2Layout({ children, params }: LayoutProps) {
  const { agentId } = await params
  const [agent, gaMeasurementId] = await Promise.all([
    getAgentProfile(agentId),
    getAgentGaMeasurementId(agentId),
  ])
  const isLido = agentId === 'lido-collective'
  // Wine & Wellness flagship (v2) — its own scoped design system + bespoke nav.
  const isWwt2 = agent?.bespoke_layout === 'wwt'
  // Relaxury Travel by Josie: light theme, own nav and footer.
  const isRlx = isRelaxury(agent)
  const rlxShowJournal = isRlx ? (await getBlogPosts(agentId)).length > 0 : false
  const pageClass = isWwt2 ? 'wwt2-page' : isLido ? 't2-page lido-page' : isRlx ? 't2-page rlx-page' : 't2-page'

  return (
    <div className={`${playfair.variable} ${inter.variable} ${bodoniModa.variable} ${cormorant.variable} ${pageClass}`}>
      {gaMeasurementId && <TenantAnalyticsConfig measurementId={gaMeasurementId} />}
      {isDemoSlug(agentId) && <DemoSignupBanner />}
      {/* Inject YTC theme override if this is the YTC demo */}
      {agentId === 'ytc-demo' && (
        <style>{`
          :root {
            --t2-bg:           #F8F6F3;
            --t2-bg-alt:       #EDE9E4;
            --t2-text:         #1A1A24;
            --t2-text-muted:   #6B6770;
            --t2-accent:       #B8292A;
            --t2-accent-hover: #D4403F;
            --t2-divider:      #D8D4CE;
            --t2-dark-bg:      #12121A;
            --t2-dark-text:    #F5F2EE;
            --t2-overlay:      rgba(18,18,26,0.48);
          }
        `}</style>
      )}
      {/* Coast & Compass — locked to Bodoni Moda. Scoped to .t2-page (not :root)
          so var() resolves against the next/font class on the same element. */}
      {agentId === 'coast-compass-demo' && (
        <style>{`
          .t2-page {
            --t2-font-serif: var(--font-bodoni, 'Cormorant Garamond'), 'Cormorant Garamond', Georgia, serif;
          }
          .t2-page .t2-heading {
            font-weight: 400;
            letter-spacing: -0.018em;
          }
          .t2-page .t2-heading-lg { font-weight: 400; }
          .t2-page .t2-ed-num { font-style: italic; }
        `}</style>
      )}
      {/* WWT flagship — bespoke nav on every page (home + subpages). */}
      {isWwt2 && <EnquirySourceTracker />}
      {isWwt2 ? (
        <WWT2Nav base={`/t2/${agentId}`} agencyName={agent?.agency_name ?? 'Wine & Wellness Travel'} />
      ) : isRlx ? (
        <RelaxuryNav
          base={`/t2/${agentId}`}
          agencyName={agent?.agency_name ?? 'Relaxury Travel'}
          logoUrl={RELAXURY.images.logo}
          profileCta={RELAXURY.profileCta}
          showJournal={rlxShowJournal}
        />
      ) : isLido ? (
        <>
          <LidoNav agentId={agentId} />
          <LidoMobileNav agentId={agentId} />
        </>
      ) : (
        <T2Nav
          agentId={agentId}
          agencyName={agent?.agency_name ?? 'Luxury Travel Co'}
          tagline={agent?.tagline ?? undefined}
          logoUrl={agent?.logo_url ?? undefined}
          logoUrlDark={agent?.logo_url_dark ?? undefined}
          navLinks={agent?.nav_links}
          tier={agent?.tier ?? null}
          modules={agent?.active_modules ?? null}
        />
      )}
      <T2PersonaProvider value={{ lightLeadForm: isWwt2 || isRlx || agentId === 'coast-compass-demo', wwtEnquiry: isWwt2 }}>
        <main>{children}</main>
      </T2PersonaProvider>
      {isWwt2 ? (
        <WWT2Footer
          base={`/t2/${agentId}`}
          agencyName={agent?.agency_name ?? 'Wine & Wellness Travel'}
          instagram={agent?.instagram_url}
          facebook={agent?.facebook_url}
          heroImage="/media/hotel-programs/four-seasons/fs-lanai_wellness-1500.jpg"
        />
      ) : isRlx ? (
        <RelaxuryFooter
          base={`/t2/${agentId}`}
          agencyName={agent?.agency_name ?? 'Relaxury Travel'}
          logoUrl={RELAXURY.images.logoFull}
          email={agent?.email}
          phone={agent?.phone}
          instagram={agent?.instagram_url}
          showJournal={rlxShowJournal}
        />
      ) : (
      <T2Footer
        agentId={agentId}
        agencyName={agent?.agency_name ?? 'Luxury Travel Co.'}
        phone={agent?.phone ?? '+1 (800) 555-0100'}
        email={agent?.email ?? 'hello@luxurytravelco.com'}
        address={agent?.address}
        cstNumber={agent?.cst_number}
        logoUrl={isLido ? '/demos/the-lido-collective/2x/lido-white@2x.png' : (agent?.logo_url ?? undefined)}
        tier={agent?.tier ?? null}
        modules={agent?.active_modules ?? null}
        showVirtuosoLogo={isLido}
        affiliationLine={isLido ? 'A proud member of Virtuoso — the world’s leading luxury travel network.' : undefined}
      />
      )}
    </div>
  )
}

