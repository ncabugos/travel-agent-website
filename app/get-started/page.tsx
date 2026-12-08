import Link from 'next/link'
import { buildMarketingMetadata } from '@/lib/seo'
import { MarketingNav } from '@/components/marketing/MarketingNav'
import { MarketingFooter } from '@/components/marketing/MarketingFooter'
import {
  BODY_FONT, BODY_STYLE, CHARCOAL, DISPLAY_FONT, DIVIDER, LABEL_STYLE, PRIMARY_CTA_STYLE,
  SECONDARY_CTA_STYLE,
} from '@/components/marketing/tokens'

export const metadata = buildMarketingMetadata({
  title: 'Get Started — Elite Advisor Hub',
  description:
    'Create your Elite Advisor Hub account. Your first 30 days are with our compliments; your site is built on your brand and live within days.',
  path: 'get-started',
})

const REGISTER_HREF = '/agent-portal/register'

const STEPS = [
  {
    title: 'Create your account',
    body: 'Your name, your agency, and an email address. Nothing to install.',
  },
  {
    title: 'Tell us about your practice',
    body: 'A short onboarding: your brand, your story, your specialties, and your social channels.',
  },
  {
    title: 'We build it, you review it',
    body: 'Your site is assembled on your brand with the supplier catalog already in place. Live within days.',
  },
]

export default function GetStartedPage() {
  return (
    <div className="eah-marketing" style={{ fontFamily: BODY_FONT, color: CHARCOAL, background: '#fff', minHeight: '100vh' }}>
      <MarketingNav minimal />
      <main>
        <section style={{ padding: '176px 0 64px' }}>
          <div className="eah-container">
            <p style={{ ...LABEL_STYLE, marginBottom: '24px' }}>Get started</p>
            <h1 style={{ fontFamily: DISPLAY_FONT, fontSize: 'clamp(40px, 5.6vw, 80px)', fontWeight: 300, letterSpacing: '-0.035em', lineHeight: 1.0, margin: '0 0 24px', maxWidth: '14ch' }}>
              Your first 30 days are with our compliments.
            </h1>
            <p style={{ ...BODY_STYLE, fontSize: '19px', maxWidth: '54ch', marginBottom: '36px' }}>
              Open an account, tell us about your practice, and see your site take shape under your own brand. When the 30 days are up, you choose the plan that fits; the setup fee applies then, not before.
            </p>
            <div className="eah-gs-actions" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <Link href={REGISTER_HREF} className="eah-cta-primary" style={PRIMARY_CTA_STYLE}>
                Create your account
              </Link>
              <Link href="/demo" className="eah-cta-secondary" style={SECONDARY_CTA_STYLE}>
                Prefer a walkthrough? Get a demo
              </Link>
            </div>
          </div>
        </section>

        <section style={{ padding: '0 0 120px' }}>
          <div className="eah-container">
            <ol role="list" className="eah-gs-steps" style={{
              listStyle: 'none', margin: 0, padding: 0, maxWidth: '980px',
              display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '40px',
              borderTop: `1px solid ${DIVIDER}`,
            }}>
              {STEPS.map((s, i) => (
                <li key={s.title} style={{ paddingTop: '28px' }}>
                  <p style={{ ...LABEL_STYLE, marginBottom: '12px' }}>{String(i + 1).padStart(2, '0')}</p>
                  <h2 style={{ margin: '0 0 10px', fontSize: '22px', fontWeight: 400, letterSpacing: '-0.015em' }}>{s.title}</h2>
                  <p style={{ ...BODY_STYLE, fontSize: '16px' }}>{s.body}</p>
                </li>
              ))}
            </ol>
            <p style={{ ...BODY_STYLE, fontSize: '15px', marginTop: '56px', maxWidth: '60ch' }}>
              Running a team of advisors? <Link href="/for-agencies" style={{ color: CHARCOAL, textUnderlineOffset: '4px' }}>See how the platform works for agencies</Link>.
            </p>
          </div>
        </section>
      </main>
      <MarketingFooter />
      <style>{`
        @media (max-width: 760px) {
          .eah-gs-steps { grid-template-columns: 1fr !important; gap: 0 !important; }
        }
        @media (max-width: 640px) {
          .eah-gs-actions { flex-direction: column; align-items: stretch !important; }
          .eah-gs-actions a { width: 100%; white-space: normal; }
        }
      `}</style>
    </div>
  )
}
