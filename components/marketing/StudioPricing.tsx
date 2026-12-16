'use client'

import { Reveal } from './Reveal'
import { SERVICES, STUDIO_FROM_MONTHLY, usd, type PortalService } from '@/lib/pricing'
import { BODY_STYLE, CHARCOAL, CREAM, DIVIDER, GOLD, H2_STYLE, LABEL_STYLE, PRIMARY_CTA_LABEL, SECONDARY_CTA_STYLE, WARM_GRAY_DARK } from './tokens'

// ── Studio plans ─────────────────────────────────────────────────────────────
// Three plans plus an agency row, each quoted after a consultation.

type PlanSlug = 'essential' | 'professional' | 'full-service'

interface StudioPlan {
  name: string
  slug: PlanSlug
  recommended: boolean
  blurb: string
  /** One line that helps an undecided visitor self-select. */
  bestIf: string
  features: string[]
}

const PLANS: StudioPlan[] = [
  {
    name: 'Essential',
    slug: 'essential',
    recommended: false,
    blurb: 'For solo advisors who want to stay visible.',
    bestIf: 'Best if you post now and then and want it to look consistent.',
    features: [
      '8 to 12 social posts a month',
      'One blog article a month',
      'Monthly newsletter',
      'Delivered in 2 to 3 business days',
    ],
  },
  {
    name: 'Professional',
    slug: 'professional',
    recommended: true,
    blurb: 'For busy advisors who want social, blog, and email working together.',
    bestIf: 'Best if you are booking steadily and marketing keeps slipping to the weekend.',
    features: [
      '16 to 20 posts, stories, and reels a month',
      'Two to four blog articles a month',
      'Newsletter and special offer emails',
      'A dedicated contact, delivered in 1 to 2 business days',
    ],
  },
  {
    name: 'Full Service',
    slug: 'full-service',
    recommended: false,
    blurb: 'For top advisors and small teams who want all of it handled.',
    bestIf: 'Best if you want a marketing department without hiring one.',
    features: [
      'Every platform, a full posting calendar',
      'Four or more blog articles a month',
      'Automatic follow-up emails',
      'A monthly strategy call',
    ],
  },
]

// Single services a visitor can start with, priced as on the portal Services page.
const STARTER_KEYS = ['social', 'email', 'design-refresh', 'new-page']
const STARTERS = STARTER_KEYS.map((k) => SERVICES.find((s) => s.key === k)).filter((s): s is PortalService => Boolean(s))

const AGENCY_POINTS = [
  'Posts, articles, and newsletters for each advisor, all in one agency voice',
  'One contact for the whole team, and one calendar you approve',
]

function selectPlan(slug: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('studio:select-plan', { detail: slug }))
  }
}

export function StudioPricing() {
  return (
    <section id="plans" className="eah-section" style={{ padding: '120px 0', background: CREAM, color: CHARCOAL, scrollMarginTop: '80px' }}>
      <div className="eah-container">
        <Reveal>
          <h2 style={{ ...H2_STYLE, marginBottom: '20px' }}>Plans</h2>
          <p style={{ ...BODY_STYLE, maxWidth: '56ch', marginBottom: '64px' }}>
            Plans from {usd(STUDIO_FROM_MONTHLY)} a month. Every plan includes changes until you are happy, and you keep every file. We confirm your price after a short consultation.
          </p>
        </Reveal>

        <div className="studio-plans-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0 48px', borderTop: `1px solid ${DIVIDER}` }}>
          {PLANS.map((plan, i) => (
            <Reveal key={plan.slug} delay={i * 60} className="studio-plan" style={{ padding: '32px 0 40px', borderTop: plan.recommended ? `1px solid ${GOLD}` : '1px solid transparent', marginTop: '-1px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', marginBottom: '14px' }}>
                <h3 style={{ margin: 0, fontSize: '24px', fontWeight: 400, letterSpacing: '-0.02em' }}>{plan.name}</h3>
                {plan.recommended && <span style={{ ...LABEL_STYLE, color: GOLD }}>Most popular</span>}
              </div>
              <p style={{ ...BODY_STYLE, fontSize: '15px', marginBottom: '8px' }}>{plan.blurb}</p>
              <p style={{ fontSize: '14px', lineHeight: 1.5, color: WARM_GRAY_DARK, fontStyle: 'italic', margin: '0 0 24px' }}>{plan.bestIf}</p>
              <ul role="list" style={{ listStyle: 'none', margin: '0 0 28px', padding: 0, flex: 1, borderTop: `1px solid ${DIVIDER}` }}>
                {plan.features.map((f) => (
                  <li key={f} style={{ padding: '12px 0', borderBottom: `1px solid ${DIVIDER}`, fontSize: '14px', lineHeight: 1.5, color: WARM_GRAY_DARK }}>{f}</li>
                ))}
              </ul>
              <a href="#inquire" onClick={() => selectPlan(plan.slug)} className="eah-link" style={{ fontSize: '15px', alignSelf: 'flex-start' }}>
                {PRIMARY_CTA_LABEL}
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="studio-agency-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '24px 48px', flexWrap: 'wrap', padding: '28px 0', borderTop: `1px solid ${DIVIDER}`, borderBottom: `1px solid ${DIVIDER}` }}>
            <div style={{ maxWidth: '62ch' }}>
              <h3 style={{ margin: '0 0 6px', fontSize: '20px', fontWeight: 400, letterSpacing: '-0.015em' }}>Agency</h3>
              <p style={{ ...BODY_STYLE, fontSize: '15px', marginBottom: '12px' }}>
                One plan for your whole team of advisors, delivered under your agency brand.
              </p>
              <ul role="list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {AGENCY_POINTS.map((f) => (
                  <li key={f} style={{ padding: '4px 0', fontSize: '14px', lineHeight: 1.5, color: WARM_GRAY_DARK }}>{f}</li>
                ))}
              </ul>
            </div>
            <a href="#inquire" onClick={() => selectPlan('agency')} className="eah-cta-secondary on-light" style={{ ...SECONDARY_CTA_STYLE, color: CHARCOAL, whiteSpace: 'nowrap' }}>
              Talk about your team
            </a>
          </div>
        </Reveal>

        <Reveal>
          <div style={{ marginTop: '72px' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: '22px', fontWeight: 400, letterSpacing: '-0.02em' }}>Or start with one thing</h3>
            <p style={{ ...BODY_STYLE, fontSize: '15px', maxWidth: '56ch', marginBottom: '28px' }}>
              Not ready for a plan? Start with a single service and add more later.
            </p>
            <ul role="list" className="studio-starters" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0 48px', borderTop: `1px solid ${DIVIDER}` }}>
              {STARTERS.map((svc) => (
                <li key={svc.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px', padding: '16px 0', borderBottom: `1px solid ${DIVIDER}` }}>
                  <span>
                    <span style={{ display: 'block', fontSize: '16px', color: CHARCOAL }}>{svc.name}</span>
                    <span style={{ display: 'block', fontSize: '14px', lineHeight: 1.5, color: WARM_GRAY_DARK, marginTop: '4px' }}>{svc.description}</span>
                  </span>
                  <span style={{ fontSize: '14px', color: GOLD, whiteSpace: 'nowrap' }}>{svc.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 760px) { .studio-starters { grid-template-columns: 1fr !important; } }
        @media (max-width: 980px) {
          .studio-plans-grid { grid-template-columns: 1fr !important; }
          .studio-plan { border-top: 1px solid ${DIVIDER} !important; margin-top: 0 !important; }
        }
      `}</style>
    </section>
  )
}
