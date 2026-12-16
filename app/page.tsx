import Image from 'next/image'
import { buildMarketingMetadata } from '@/lib/seo'
import Link from 'next/link'
import { MarketingNav } from '@/components/marketing/MarketingNav'
import { MarketingFooter } from '@/components/marketing/MarketingFooter'
import { CatalogFlow } from '@/components/marketing/CatalogFlow'
import { MarketingAudiences } from '@/components/marketing/MarketingAudiences'
import { MarketingNetworkBar } from '@/components/marketing/MarketingNetworkBar'
import { PlatformSpecList } from '@/components/marketing/PlatformSpecList'
import { MarketingSupplierPrograms } from '@/components/marketing/MarketingSupplierPrograms'
import { MarketingCuratedEditorial } from '@/components/marketing/MarketingCuratedEditorial'
import { MarketingHowItWorks } from '@/components/marketing/MarketingHowItWorks'
import { MarketingPricing } from '@/components/marketing/MarketingPricing'
import { MarketingStudioPromo } from '@/components/marketing/MarketingStudioPromo'
import { MarketingFAQ } from '@/components/marketing/MarketingFAQ'
import { MarketingInsightsTeaser } from '@/components/marketing/MarketingInsightsTeaser'
import { MarketingClosingCTA } from '@/components/marketing/MarketingClosingCTA'
import { MarketingStickyCTA } from '@/components/marketing/MarketingStickyCTA'
import { Reveal } from '@/components/marketing/Reveal'
import {
  BODY_FONT, BODY_STYLE, CHARCOAL, DISPLAY_FONT, DIVIDER, H2_STYLE, LABEL_STYLE, NEAR_BLACK,
  PRIMARY_CTA_STYLE, SECONDARY_CTA_STYLE, WARM_GRAY,
} from '@/components/marketing/tokens'
import { DEMOS } from '@/components/marketing/demo-sites'

export const metadata = buildMarketingMetadata({
  title: 'Elite Advisor Hub — Websites for Luxury Travel Advisors',
  description:
    'A custom-branded advisor website on your own domain, with 24 preferred-partner hotel programs, 1,805 luxury hotels, 28 cruise lines, and a journal that publishes every week. Live within days.',
})

/*
 * Page order: relevance, mechanism, proof, action. One primary button per
 * screen. The hero pairs "Get a demo" (filled) with "Get started for free"
 * (outlined); further down the house CTA is "Request a consultation".
 *
 *   Hero → Audiences (advisors / agencies) → Networks → Catalog flow → Platform (spec list) → Catalog → Work → Editorial
 *   → How it works → Studio band → Questions → Insights → Closing
 */

export default function EliteAdvisorHubHomePage() {
  return (
    <div className="eah-marketing" style={{ fontFamily: BODY_FONT, color: CHARCOAL, background: '#fff' }}>
      <a href="#main" className="eah-skip-link">Skip to main content</a>
      <MarketingNav overlay />
      <main id="main">

        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section
          id="hero"
          className="eah-hero"
          style={{
            position: 'relative', minHeight: '100dvh', display: 'flex', alignItems: 'flex-end',
            background: NEAR_BLACK, color: '#fff', overflow: 'hidden', padding: '160px 0 56px',
          }}
        >
          <Image
            src="/media/hotel-programs/aman/aman-hero-2000.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center', zIndex: 0 }}
          />
          <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'rgba(11,10,9,0.5)', zIndex: 1 }} />

          <div className="eah-container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
            <p style={{ ...LABEL_STYLE, color: 'rgba(255,255,255,0.7)', marginBottom: '28px' }}>
              Websites for luxury travel advisors
            </p>
            <h1 style={{
              fontFamily: DISPLAY_FONT, fontSize: 'clamp(44px, 6.4vw, 92px)', fontWeight: 300,
              letterSpacing: '-0.035em', lineHeight: 1.0, margin: '0 0 28px', maxWidth: '14ch',
            }}>
              Websites for the world&rsquo;s top travel advisors.
            </h1>
            <p style={{ fontSize: '19px', lineHeight: 1.55, color: 'rgba(255,255,255,0.86)', maxWidth: '52ch', margin: '0 0 36px' }}>
              A custom-branded site on your own domain, with 24 preferred-partner hotel programs, 28 cruise lines, and a journal that publishes every week. Built for you. Live within days.
            </p>
            <div className="eah-hero-actions" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <Link href="/demo" className="eah-cta-primary" style={PRIMARY_CTA_STYLE}>
                Get a demo
              </Link>
              <Link href="/get-started" className="eah-cta-secondary" style={{ ...SECONDARY_CTA_STYLE, color: '#fff' }}>
                Get started for free
              </Link>
            </div>
          </div>
        </section>

        <MarketingAudiences />
        <MarketingNetworkBar />
        <CatalogFlow />
        <PlatformSpecList />
        <MarketingSupplierPrograms />

        {/* ── Work ─────────────────────────────────────────────────────── */}
        <section id="work" className="eah-section" style={{ background: '#fff', padding: '120px 0' }}>
          <div className="eah-container">
            <Reveal>
              <p style={{ ...LABEL_STYLE, marginBottom: '20px' }}>The work</p>
              <h2 style={{ ...H2_STYLE, marginBottom: '20px', maxWidth: '16ch' }}>Sites built on the platform.</h2>
              <p style={{ ...BODY_STYLE, maxWidth: '56ch', marginBottom: '64px' }}>
                Every site starts from one of three editorial templates or a build designed from scratch, and ends up under your brand.
              </p>
            </Reveal>
            <div className="eah-work-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '56px 40px' }}>
              {DEMOS.map((demo, i) => (
                <Reveal key={demo.slug} delay={(i % 2) * 80}>
                  <Link
                    href={demo.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${demo.name}, opens in a new tab`}
                    className="eah-work-item"
                    style={{ display: 'block', textDecoration: 'none', color: CHARCOAL }}
                  >
                    <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden', background: DIVIDER }}>
                      <Image
                        src={demo.thumbnail}
                        alt=""
                        fill
                        sizes="(max-width: 900px) 100vw, 50vw"
                        className="eah-work-thumb"
                        style={{ objectFit: 'cover', objectPosition: 'top', transition: 'opacity 0.3s ease' }}
                      />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px', marginTop: '18px' }}>
                      <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 400, letterSpacing: '-0.015em' }}>{demo.name}</h3>
                      <span style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: demo.kind === 'In production' || demo.kind === 'Live' ? CHARCOAL : WARM_GRAY, whiteSpace: 'nowrap' }}>
                        {demo.kind}
                      </span>
                    </div>
                    <p style={{ ...BODY_STYLE, fontSize: '15px', marginTop: '6px', maxWidth: '48ch' }}>{demo.line}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <MarketingCuratedEditorial />
        <MarketingHowItWorks />
        <MarketingPricing />
        <MarketingStudioPromo />
        <MarketingFAQ />
        <MarketingInsightsTeaser />
        <MarketingClosingCTA />
      </main>

      <MarketingFooter />
      <MarketingStickyCTA />

      <style>{`
        html { scroll-padding-top: 88px; }
        .eah-work-item:hover .eah-work-thumb { opacity: 0.9; }
        @media (max-width: 900px) {
          .eah-work-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
        @media (max-width: 640px) {
          .eah-section { padding-top: 80px !important; padding-bottom: 80px !important; }
          .eah-hero { padding-top: 120px !important; padding-bottom: 40px !important; }
          .eah-hero-actions { flex-direction: column; align-items: stretch !important; }
          .eah-hero-actions a { width: 100%; }
        }
      `}</style>
    </div>
  )
}
