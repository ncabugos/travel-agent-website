import Image from 'next/image'
import { buildMarketingMetadata } from '@/lib/seo'
import Link from 'next/link'
import { MarketingNav } from '@/components/marketing/MarketingNav'
import { MarketingFooter } from '@/components/marketing/MarketingFooter'
import { CatalogFlow } from '@/components/marketing/CatalogFlow'
import { LandingHero } from '@/components/marketing/LandingHero'
import { Reveal } from '@/components/marketing/Reveal'
import { DEMOS } from '@/components/marketing/demo-sites'
import { PUBLIC_TIERS, usd } from '@/lib/pricing'
import {
  BODY_FONT, BODY_STYLE, CHARCOAL, CREAM, DIVIDER, H2_STYLE, LABEL_STYLE, PRIMARY_CTA_STYLE,
  SECONDARY_CTA_STYLE, WARM_GRAY, WARM_GRAY_DARK,
} from '@/components/marketing/tokens'

export const metadata = buildMarketingMetadata({
  title: 'For Advisors — Elite Advisor Hub',
  description:
    'A custom-branded website for the independent travel advisor: your own domain, preferred-partner hotel programs kept current, a journal, and a private lead inbox. Live within days.',
  path: 'for-advisors',
})

/* Mirrors the Single Agent features in lib/pricing.ts, with a line on each. */
const FEATURES = [
  { title: 'Custom-branded site on your own domain', body: 'Your name, palette, and typography on a domain you own, so the search equity builds for your brand rather than a host agency.' },
  { title: 'Hotel program pages', body: 'Aman, Four Seasons, Belmond, Rosewood, and the rest of the preferred-partner programs, with benefits kept current on our side.' },
  { title: 'A journal you write in', body: 'Write and publish your own pieces from the portal editor, under your name.' },
  { title: 'Contact form and private lead inbox', body: 'Every inquiry from your site lands in your portal.' },
  { title: 'SEO, AEO, and GEO', body: 'Sitemap and structured data built in, so search engines and AI answer engines can read and cite your site.' },
  { title: 'Client testimonials', body: 'The words of the clients you have already looked after, placed where new ones will read them.' },
  { title: 'Instagram feed', body: 'Your feed, woven into the site.' },
  { title: 'Supplier media gallery', body: 'Imagery from the supplier catalog, ready for your pages.' },
  { title: 'One-on-one support', body: 'A person who knows your site, not a ticket queue.' },
  { title: 'Analytics and tracking', body: 'Visits and inquiries, measured from the first day.' },
]

const ADVISOR_DEMOS = DEMOS.filter((d) => d.kind !== 'Agency')
const SINGLE_AGENT = PUBLIC_TIERS.find((t) => t.key === 'starter')!

export default function ForAdvisorsPage() {
  return (
    <div className="eah-marketing" style={{ fontFamily: BODY_FONT, color: CHARCOAL, background: '#fff' }}>
      <MarketingNav overlay />
      <main>
        <LandingHero
          label="For advisors"
          title="A site as composed as the trips you plan."
          body="One advisor, one brand, on a domain you own. The supplier catalog stays current in the background, so your hours go to clients, not hotel grids."
          image="/media/hotel-programs/four-seasons/four-seasons-taormina-1.jpg"
          primary={{ href: '/get-started', label: 'Get started for free' }}
          secondary={{ href: '/demo', label: 'Get a demo' }}
        />

        <CatalogFlow />

        {/* ── Features ─────────────────────────────────────────────────── */}
        <section className="eah-section" style={{ padding: '120px 0' }}>
          <div className="eah-container eah-adv-grid" style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '64px' }}>
            <div>
              <div style={{ position: 'sticky', top: '120px' }}>
                <Reveal>
                  <p style={{ ...LABEL_STYLE, marginBottom: '20px' }}>What is included</p>
                  <h2 style={{ ...H2_STYLE, marginBottom: '20px', maxWidth: '14ch' }}>Everything in the advisor site.</h2>
                  <p style={{ ...BODY_STYLE, maxWidth: '40ch' }}>
                    All of it is on your site from day one. Hosting, updates, and the supplier catalog are handled on our side.
                  </p>
                </Reveal>
              </div>
            </div>
            <ol role="list" style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: `1px solid ${DIVIDER}` }}>
              {FEATURES.map((f, i) => (
                <li key={f.title} style={{ borderBottom: `1px solid ${DIVIDER}`, display: 'grid', gridTemplateColumns: '48px 1fr', gap: '24px', padding: '28px 0' }}>
                  <span style={{ fontSize: '12px', color: WARM_GRAY_DARK, paddingTop: '6px', fontVariantNumeric: 'tabular-nums' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 style={{ margin: '0 0 8px', fontSize: '22px', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.25 }}>{f.title}</h3>
                    <p style={{ ...BODY_STYLE, fontSize: '16px', maxWidth: '58ch' }}>{f.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Demo sites ───────────────────────────────────────────────── */}
        <section className="eah-section" style={{ background: CREAM, padding: '120px 0' }}>
          <div className="eah-container">
            <Reveal>
              <p style={{ ...LABEL_STYLE, marginBottom: '20px' }}>The work</p>
              <h2 style={{ ...H2_STYLE, marginBottom: '20px', maxWidth: '16ch' }}>Advisor sites on the platform.</h2>
              <p style={{ ...BODY_STYLE, maxWidth: '56ch', marginBottom: '64px' }}>
                Two sites in production and the templates behind them. Open any one to see it as a client would.
              </p>
            </Reveal>
            <div className="eah-adv-work" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '48px 32px' }}>
              {ADVISOR_DEMOS.map((demo, i) => (
                <Reveal key={demo.slug} delay={(i % 3) * 60}>
                  <Link
                    href={demo.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${demo.name}, opens in a new tab`}
                    style={{ display: 'block', textDecoration: 'none', color: CHARCOAL }}
                  >
                    <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden', background: DIVIDER }}>
                      <Image src={demo.thumbnail} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectFit: 'cover', objectPosition: 'top' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', marginTop: '16px' }}>
                      <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 400, letterSpacing: '-0.015em' }}>{demo.name}</h3>
                      <span style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: demo.kind === 'In production' || demo.kind === 'Live' ? CHARCOAL : WARM_GRAY, whiteSpace: 'nowrap' }}>
                        {demo.kind}
                      </span>
                    </div>
                    <p style={{ ...BODY_STYLE, fontSize: '15px', marginTop: '6px' }}>{demo.line}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Plan ─────────────────────────────────────────────────────── */}
        <section className="eah-section" style={{ padding: '120px 0' }}>
          <div className="eah-container">
            <div style={{ maxWidth: '880px' }}>
            <p style={{ ...LABEL_STYLE, marginBottom: '20px' }}>{SINGLE_AGENT.name}</p>
            <h2 style={{ ...H2_STYLE, marginBottom: '20px' }}>
              {usd(SINGLE_AGENT.setup)} setup, {usd(SINGLE_AGENT.monthly ?? 0)} a month.
            </h2>
            <p style={{ ...BODY_STYLE, maxWidth: '56ch', marginBottom: '12px' }}>
              Your first 30 days are with our compliments. When the practice grows, directories, curated editorial, and a team page are added to the same site. Nothing is rebuilt.
            </p>
            <p style={{ ...BODY_STYLE, fontSize: '15px', maxWidth: '56ch', marginBottom: '36px' }}>
              Running a team? <Link href="/for-agencies" style={{ color: CHARCOAL, textUnderlineOffset: '4px' }}>See the platform for agencies</Link>.
            </p>
            <div className="eah-adv-actions" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <Link href="/get-started" className="eah-cta-primary" style={PRIMARY_CTA_STYLE}>Get started for free</Link>
              <Link href="/demo" className="eah-cta-secondary" style={SECONDARY_CTA_STYLE}>Get a demo</Link>
            </div>
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
      <style>{`
        @media (max-width: 900px) {
          .eah-adv-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .eah-adv-grid > div > div { position: static !important; }
          .eah-adv-work { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .eah-section { padding-top: 80px !important; padding-bottom: 80px !important; }
          .eah-adv-actions { flex-direction: column; align-items: stretch !important; }
          .eah-adv-actions a { width: 100%; }
        }
      `}</style>
    </div>
  )
}
