import Link from 'next/link'
import { Reveal } from './Reveal'
import { BODY_STYLE, CHARCOAL, DISPLAY_FONT, DIVIDER, GOLD, LABEL_STYLE } from './tokens'

/**
 * Two audience boxes directly under the hero: the single-advisor site and
 * the multi-advisor agency network. Feature lines mirror PUBLIC_TIERS in
 * lib/pricing.ts so nothing here promises more than the pricing cards do.
 */
const AUDIENCES = [
  {
    label: 'For advisors',
    title: 'A site of your own.',
    body: 'One advisor, one brand, on a domain you own. The supplier catalog stays current in the background, so the hours go to clients rather than hotel grids.',
    points: [
      'Custom-branded site on your own domain',
      'Hotel program pages for Aman, Four Seasons, Belmond, and more',
      'A journal you write in, and a private lead inbox',
      'Live within days',
    ],
    href: '/for-advisors',
    cta: 'See the advisor site',
  },
  {
    label: 'For agencies',
    title: 'One brand, every advisor.',
    body: 'A network of advisor sites under one agency name. Each advisor has a profile and a site; every lead reaches the right person; the agency sees it all from one place.',
    points: [
      'Advisor directory with a profile page per advisor',
      'Per-advisor lead routing',
      'Every affiliate site managed in one place',
      'Unified billing across advisors',
    ],
    href: '/for-agencies',
    cta: 'See the agency network',
  },
]

export function MarketingAudiences() {
  return (
    <section aria-label="Who it is for" className="eah-section" style={{ background: '#fff', padding: '96px 0' }}>
      <div className="eah-container">
        <div className="eah-audience-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '24px' }}>
          {AUDIENCES.map((a, i) => (
            <Reveal key={a.label} delay={i * 80}>
              <article style={{
                height: '100%', display: 'flex', flexDirection: 'column',
                border: `1px solid ${DIVIDER}`, borderRadius: '2px', padding: '48px 40px',
              }}>
                <p style={{ ...LABEL_STYLE, color: GOLD, marginBottom: '20px' }}>{a.label}</p>
                <h2 style={{
                  fontFamily: DISPLAY_FONT, fontSize: 'clamp(28px, 3vw, 40px)', fontWeight: 400,
                  letterSpacing: '-0.025em', lineHeight: 1.1, margin: '0 0 16px', color: CHARCOAL,
                }}>
                  {a.title}
                </h2>
                <p style={{ ...BODY_STYLE, marginBottom: '28px', maxWidth: '48ch' }}>{a.body}</p>
                <ul role="list" style={{ listStyle: 'none', margin: '0 0 36px', padding: 0, borderTop: `1px solid ${DIVIDER}` }}>
                  {a.points.map((p) => (
                    <li key={p} style={{ padding: '14px 0', borderBottom: `1px solid ${DIVIDER}`, fontSize: '15px', color: CHARCOAL }}>
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href={a.href}
                  style={{ marginTop: 'auto', fontSize: '15px', fontWeight: 500, color: CHARCOAL, textDecoration: 'underline', textUnderlineOffset: '4px' }}
                >
                  {a.cta}
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .eah-audience-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .eah-audience-grid article { padding: 36px 24px !important; }
        }
      `}</style>
    </section>
  )
}
