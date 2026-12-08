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
  BODY_FONT, BODY_STYLE, CHARCOAL, CREAM, DIVIDER, GOLD, H2_STYLE, LABEL_STYLE, PRIMARY_CTA_STYLE,
  SECONDARY_CTA_STYLE, WARM_GRAY_DARK,
} from '@/components/marketing/tokens'

export const metadata = buildMarketingMetadata({
  title: 'For Agencies — Elite Advisor Hub',
  description:
    'Websites for boutique and multi-advisor travel agencies: every advisor under one brand, an advisor directory, per-advisor lead routing, a supplier catalog kept current, and one bill.',
  path: 'for-agencies',
})

/* Each answer maps to a feature on the Boutique Agency or Agency card in lib/pricing.ts. */
const PROBLEMS = [
  {
    problem: 'Every advisor has a different site, or none at all.',
    answer: 'Every advisor site sits under one agency brand and is managed from one place. A new advisor is added to the network, not built from scratch.',
  },
  {
    problem: 'Clients cannot tell which advisor is right for them.',
    answer: 'An advisor directory with a profile page for each advisor: specialties, story, and a direct way to reach them.',
  },
  {
    problem: 'Inquiries land in a shared inbox and wait.',
    answer: 'Per-advisor lead routing sends each inquiry to the advisor it belongs to, and the agency still sees every one.',
  },
  {
    problem: 'Supplier details go stale across a dozen sites.',
    answer: 'The hotel programs, the 1,805-property hotel directory, and the cruise partners are maintained once, centrally, and stay current on every site.',
  },
  {
    problem: 'Nobody has time to write.',
    answer: 'Curated editorial publishes to the network every week, and at the Agency tier pieces are co-authored for each advisor.',
  },
  {
    problem: 'One invoice per advisor, every month.',
    answer: 'Unified billing across the agency, on one account.',
  },
]

const BOUTIQUE = PUBLIC_TIERS.find((t) => t.key === 'growth')!
const AGENCY = PUBLIC_TIERS.find((t) => t.key === 'agency')!
const AGENCY_DEMOS = DEMOS.filter((d) => d.kind === 'Agency')

const SIZES = [
  {
    label: 'Small agencies',
    tier: BOUTIQUE,
    price: `${usd(BOUTIQUE.setup)} setup, ${usd(BOUTIQUE.monthly ?? 0)} a month`,
  },
  {
    label: 'Larger agencies',
    tier: AGENCY,
    price: `${usd(AGENCY.setup)} setup, monthly quoted on the number of sites`,
  },
]

export default function ForAgenciesPage() {
  return (
    <div className="eah-marketing" style={{ fontFamily: BODY_FONT, color: CHARCOAL, background: '#fff' }}>
      <MarketingNav overlay />
      <main>
        <LandingHero
          label="For agencies"
          title="One brand. Every advisor. One place to run it."
          body="For boutique agencies and multi-advisor networks: a site for every advisor under the agency name, leads that reach the right person, and a supplier catalog nobody on your team has to maintain."
          image="/media/cruises/orient-express-sailing-yacht/Orient-Express-Sailing-Yachts-Corinthian-Exterior-Wind-Luxigon.jpg"
          primary={{ href: '/demo?tier=agency', label: 'Get a demo' }}
          secondary={{ href: '#sizes', label: 'Small or large agency' }}
        />

        {/* ── Problems ─────────────────────────────────────────────────── */}
        <section className="eah-section" style={{ padding: '120px 0' }}>
          <div className="eah-container">
            <Reveal>
              <p style={{ ...LABEL_STYLE, marginBottom: '20px' }}>What it solves</p>
              <h2 style={{ ...H2_STYLE, marginBottom: '64px', maxWidth: '18ch' }}>The problems that come with growing past one advisor.</h2>
            </Reveal>
            <ol role="list" style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: `1px solid ${DIVIDER}` }}>
              {PROBLEMS.map((p, i) => (
                <li key={p.problem} className="eah-agy-row" style={{ borderBottom: `1px solid ${DIVIDER}`, display: 'grid', gridTemplateColumns: '48px 5fr 7fr', gap: '24px 40px', padding: '32px 0' }}>
                  <span style={{ fontSize: '12px', color: WARM_GRAY_DARK, paddingTop: '6px', fontVariantNumeric: 'tabular-nums' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 style={{ margin: 0, fontSize: '22px', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.25 }}>{p.problem}</h3>
                  <p style={{ ...BODY_STYLE, fontSize: '16px', maxWidth: '58ch' }}>{p.answer}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <CatalogFlow variant="agency" />

        {/* ── Small and large ──────────────────────────────────────────── */}
        <section id="sizes" className="eah-section" style={{ background: '#fff', padding: '120px 0', scrollMarginTop: '80px' }}>
          <div className="eah-container">
            <Reveal>
              <p style={{ ...LABEL_STYLE, marginBottom: '20px' }}>Small and large</p>
              <h2 style={{ ...H2_STYLE, marginBottom: '20px', maxWidth: '16ch' }}>Sized to the agency.</h2>
              <p style={{ ...BODY_STYLE, maxWidth: '56ch', marginBottom: '64px' }}>
                Start with a small team and move up as advisors join. The tiers stack on the same sites; nothing is rebuilt.
              </p>
            </Reveal>
            <div className="eah-agy-sizes" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '24px' }}>
              {SIZES.map((s) => (
                <article key={s.label} style={{ background: CREAM, border: `1px solid ${DIVIDER}`, borderRadius: '2px', padding: '44px 36px' }}>
                  <p style={{ ...LABEL_STYLE, color: GOLD, marginBottom: '16px' }}>{s.label}</p>
                  <h3 style={{ margin: '0 0 8px', fontSize: '28px', fontWeight: 400, letterSpacing: '-0.02em' }}>{s.tier.name}</h3>
                  <p style={{ ...BODY_STYLE, fontSize: '15px', marginBottom: '6px' }}>{s.tier.audience}</p>
                  <p style={{ fontSize: '15px', color: CHARCOAL, margin: '0 0 24px' }}>{s.price}</p>
                  {s.tier.includes && <p style={{ ...LABEL_STYLE, marginBottom: '8px' }}>{s.tier.includes}</p>}
                  <ul role="list" style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: `1px solid ${DIVIDER}` }}>
                    {s.tier.features.map((f) => (
                      <li key={f} style={{ padding: '12px 0', borderBottom: `1px solid ${DIVIDER}`, fontSize: '15px' }}>{f}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Agency demos ─────────────────────────────────────────────── */}
        {AGENCY_DEMOS.length > 0 && (
          <section className="eah-section" style={{ padding: '120px 0' }}>
            <div className="eah-container">
              <Reveal>
                <p style={{ ...LABEL_STYLE, marginBottom: '20px' }}>The work</p>
                <h2 style={{ ...H2_STYLE, marginBottom: '64px', maxWidth: '16ch' }}>Agency sites on the platform.</h2>
              </Reveal>
              <div className="eah-agy-work" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '56px 40px' }}>
                {AGENCY_DEMOS.map((demo) => (
                  <Link
                    key={demo.slug}
                    href={demo.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${demo.name}, opens in a new tab`}
                    style={{ display: 'block', textDecoration: 'none', color: CHARCOAL }}
                  >
                    <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden', background: DIVIDER }}>
                      <Image src={demo.thumbnail} alt="" fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: 'cover', objectPosition: 'top' }} />
                    </div>
                    <h3 style={{ margin: '18px 0 6px', fontSize: '20px', fontWeight: 400, letterSpacing: '-0.015em' }}>{demo.name}</h3>
                    <p style={{ ...BODY_STYLE, fontSize: '15px', maxWidth: '48ch' }}>{demo.line}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Closing ──────────────────────────────────────────────────── */}
        <section className="eah-section" style={{ background: CREAM, padding: '120px 0' }}>
          <div className="eah-container">
            <div style={{ maxWidth: '880px' }}>
            <h2 style={{ ...H2_STYLE, marginBottom: '20px' }}>See it with your advisors in it.</h2>
            <p style={{ ...BODY_STYLE, maxWidth: '56ch', marginBottom: '36px' }}>
              A private walkthrough of the directory, lead routing, and the agency view, shaped around how your team works today.
            </p>
            <div className="eah-agy-actions" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <Link href="/demo?tier=agency" className="eah-cta-primary" style={PRIMARY_CTA_STYLE}>Get a demo</Link>
              <Link href="/for-advisors" className="eah-cta-secondary" style={SECONDARY_CTA_STYLE}>For single advisors</Link>
            </div>
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
      <style>{`
        @media (max-width: 900px) {
          .eah-agy-row { grid-template-columns: 40px 1fr !important; }
          .eah-agy-row > p { grid-column: 2; }
          .eah-agy-sizes, .eah-agy-work { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .eah-section { padding-top: 80px !important; padding-bottom: 80px !important; }
          .eah-agy-actions { flex-direction: column; align-items: stretch !important; }
          .eah-agy-actions a { width: 100%; }
        }
      `}</style>
    </div>
  )
}
