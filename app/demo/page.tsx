import { MarketingNav } from '@/components/marketing/MarketingNav'
import { buildMarketingMetadata } from '@/lib/seo'
import { MarketingFooter } from '@/components/marketing/MarketingFooter'
import { ConsultationForm } from '@/components/marketing/ConsultationForm'
import { BODY_FONT, BODY_STYLE, CHARCOAL, DISPLAY_FONT, DIVIDER, LABEL_STYLE } from '@/components/marketing/tokens'

export const metadata = buildMarketingMetadata({
  title: 'Get a Demo — Elite Advisor Hub',
  description:
    'A private walkthrough of Elite Advisor Hub: the templates, the supplier catalog, the journal, and the advisor portal, shown on a live site.',
  path: 'demo',
})

const ALLOWED_TIERS = ['starter', 'growth', 'custom', 'agency'] as const
type TierValue = (typeof ALLOWED_TIERS)[number]

const AGENDA = [
  { title: 'The site', body: 'A live advisor site on your phone and your laptop, and how it would look under your brand.' },
  { title: 'The catalog', body: 'Hotel programs, cruise partners, and how supplier details stay current without you touching them.' },
  { title: 'The portal', body: 'The journal editor, the lead inbox, and what your week looks like once the site is live.' },
]

interface PageProps {
  searchParams: Promise<{ tier?: string }>
}

export default async function DemoPage({ searchParams }: PageProps) {
  const { tier } = await searchParams
  const initialTier: TierValue = (ALLOWED_TIERS as readonly string[]).includes(tier ?? '')
    ? (tier as TierValue)
    : 'starter'

  return (
    <div className="eah-marketing" style={{ fontFamily: BODY_FONT, color: CHARCOAL, background: '#fff', minHeight: '100vh' }}>
      <MarketingNav minimal />
      <main>
        <section style={{ padding: '176px 0 56px' }}>
          <div className="eah-container">
            <p style={{ ...LABEL_STYLE, marginBottom: '24px' }}>Demo</p>
            <h1 style={{ fontFamily: DISPLAY_FONT, fontSize: 'clamp(40px, 5.6vw, 80px)', fontWeight: 300, letterSpacing: '-0.035em', lineHeight: 1.0, margin: '0 0 24px', maxWidth: '14ch' }}>
              See the platform on a live site.
            </h1>
            <p style={{ ...BODY_STYLE, fontSize: '19px', maxWidth: '52ch' }}>
              A private walkthrough of the templates, the catalog, and the portal. Tell us a little about your practice and we reply within one business day with times.
            </p>
          </div>
        </section>

        <section style={{ padding: '0 0 64px' }}>
          <div className="eah-container">
            <ol role="list" className="eah-demo-agenda" style={{
              listStyle: 'none', margin: 0, padding: 0, maxWidth: '880px',
              display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '32px',
              borderTop: `1px solid ${DIVIDER}`,
            }}>
              {AGENDA.map((a, i) => (
                <li key={a.title} style={{ paddingTop: '24px' }}>
                  <p style={{ ...LABEL_STYLE, marginBottom: '10px' }}>{String(i + 1).padStart(2, '0')}</p>
                  <h2 style={{ margin: '0 0 8px', fontSize: '20px', fontWeight: 400, letterSpacing: '-0.015em' }}>{a.title}</h2>
                  <p style={{ ...BODY_STYLE, fontSize: '15px' }}>{a.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section style={{ padding: '0 0 120px' }}>
          <div className="eah-container">
            <div style={{ maxWidth: '880px' }}>
              <ConsultationForm initialTier={initialTier} initialBilling="monthly" />
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
      <style>{`
        @media (max-width: 760px) {
          .eah-demo-agenda { grid-template-columns: 1fr !important; gap: 0 !important; }
        }
      `}</style>
    </div>
  )
}
