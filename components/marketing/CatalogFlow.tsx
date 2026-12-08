import { Reveal } from './Reveal'
import {
  BODY_STYLE, CHARCOAL, CREAM, DISPLAY_FONT, DIVIDER, GOLD, H2_STYLE, LABEL_STYLE, WARM_GRAY,
  WARM_GRAY_DARK,
} from './tokens'

/**
 * "How the catalog reaches your site": one central supplier catalog, an
 * animated broadcast to every advisor site, and three plain steps under it.
 *
 * Pure SVG + CSS. A pulse leaves the catalog on each cycle (SMIL
 * animateMotion), every site card marks "Updated" as it lands (CSS keyframes
 * on the same 4s period), and a ticker names the kind of change. Under
 * prefers-reduced-motion the pulses are hidden and the cards stay static.
 *
 * Counts match the homepage spec list and metadata (24 programs, 1,805
 * hotels, 28 cruise lines). Ticker lines are generic change types, not
 * specific events.
 */

const SOURCES = [
  { value: '24', label: 'Hotel programs' },
  { value: '1,805', label: 'Hotels' },
  { value: '28', label: 'Cruise lines' },
  { value: 'Weekly', label: 'Journal pieces' },
]

const TICKER = [
  'Hotel program benefits updated',
  'New journal piece published',
  'Cruise partner page refreshed',
]

type Site = { name: string; domain: string }

const NETWORK_SITES: Site[] = [
  { name: 'Wine & Wellness Travel', domain: 'wineandwellnesstravel.com' },
  { name: 'Eden For Your World', domain: 'edenforyourworld.com' },
  { name: 'Your site', domain: 'yourname.com' },
  { name: 'The next advisor', domain: 'theirname.com' },
]

const AGENCY_SITES: Site[] = [
  { name: 'Agency home', domain: 'youragency.com' },
  { name: 'Advisor profile', domain: 'youragency.com/advisors/one' },
  { name: 'Advisor profile', domain: 'youragency.com/advisors/two' },
  { name: 'Advisor profile', domain: 'youragency.com/advisors/three' },
]

const STEPS = {
  network: [
    { title: 'We keep one catalog', body: 'Preferred-partner hotel programs, 1,805 hotels, 28 cruise lines, and the weekly journal are maintained by our team in one place.' },
    { title: 'It reaches every site', body: 'When a benefit changes, every advisor site carries the update. When a journal piece is published, it reaches every site that follows that category. No copying, no re-entry.' },
    { title: 'You choose what shows', body: 'In your portal, pick the hotel programs you sell and the journal categories that match your practice. Your site shows those, under your brand.' },
  ],
  agency: [
    { title: 'We keep one catalog', body: 'Preferred-partner hotel programs, 1,805 hotels, 28 cruise lines, and the weekly journal are maintained by our team in one place.' },
    { title: 'It reaches every advisor', body: 'The agency site and every advisor page carry the same current supplier data. Nobody on your team re-enters a benefit.' },
    { title: 'Leads find the right person', body: 'Each advisor has a profile, and inquiries route to the advisor they belong to while the agency sees all of them.' },
  ],
}

// SVG geometry: catalog edge at x=0, sites at x=320, four rows.
const ROW_Y = [58, 146, 234, 322]
const PATHS = ROW_Y.map((y) => `M0 190 C 160 190, 160 ${y}, 320 ${y}`)

export function CatalogFlow({ variant = 'network', id = 'how-the-catalog-works' }: { variant?: 'network' | 'agency'; id?: string }) {
  const sites = variant === 'agency' ? AGENCY_SITES : NETWORK_SITES
  const steps = STEPS[variant]

  return (
    <section id={id} className="eah-section eah-flow" style={{ background: CREAM, color: CHARCOAL, padding: '120px 0', scrollMarginTop: '80px' }}>
      <div className="eah-container">
        <Reveal>
          <p style={{ ...LABEL_STYLE, marginBottom: '20px' }}>How it works</p>
          <h2 style={{ ...H2_STYLE, marginBottom: '20px', maxWidth: '18ch' }}>
            {variant === 'agency' ? 'One catalog, every advisor in the agency.' : 'One catalog, kept current on every site.'}
          </h2>
          <p style={{ ...BODY_STYLE, maxWidth: '60ch', marginBottom: '56px' }}>
            The supplier database sits at the center of the platform. We maintain it; it flows to every site automatically. You never touch a hotel grid.
          </p>
        </Reveal>

        {/* ── Diagram ─────────────────────────────────────────────── */}
        <div className="eah-flow-diagram" aria-label="Diagram: the central supplier catalog sends each update to every advisor site at once." role="img">
          {/* Catalog */}
          <div className="eah-flow-catalog">
            <p style={{ ...LABEL_STYLE, color: GOLD, marginBottom: '18px' }}>The catalog</p>
            <ul role="list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {SOURCES.map((s) => (
                <li key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px', padding: '12px 0', borderTop: `1px solid ${DIVIDER}` }}>
                  <span style={{ fontSize: '15px', color: WARM_GRAY_DARK }}>{s.label}</span>
                  <span style={{ fontFamily: DISPLAY_FONT, fontSize: '24px', fontWeight: 300, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>{s.value}</span>
                </li>
              ))}
            </ul>
            <div className="eah-flow-ticker" aria-hidden>
              {TICKER.map((t, i) => (
                <span key={t} style={{ animationDelay: `${i * 4}s` }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Connectors */}
          <svg className="eah-flow-lines" viewBox="0 0 320 380" preserveAspectRatio="none" aria-hidden>
            {PATHS.map((d, i) => (
              <g key={i}>
                <path id={`eah-flow-path-${variant}-${i}`} d={d} fill="none" stroke="#D9D1C3" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                <circle className="eah-flow-pulse" r="5" fill={GOLD}>
                  <animateMotion dur="4s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.4;1" calcMode="linear">
                    <mpath href={`#eah-flow-path-${variant}-${i}`} />
                  </animateMotion>
                  <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.38;0.42;1" dur="4s" repeatCount="indefinite" />
                </circle>
              </g>
            ))}
          </svg>

          {/* Sites */}
          <ul role="list" className="eah-flow-sites">
            {sites.map((s, i) => (
              <li key={`${s.domain}-${i}`} className="eah-flow-site">
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }} aria-hidden>
                  <span className="eah-flow-dot" /><span className="eah-flow-dot" /><span className="eah-flow-dot" />
                  <span style={{ marginLeft: '8px', fontSize: '11px', color: WARM_GRAY, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.domain}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '15px', color: CHARCOAL }}>{s.name}</span>
                  <span className="eah-flow-badge">Updated</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Steps ───────────────────────────────────────────────── */}
        <ol role="list" className="eah-flow-steps" style={{ listStyle: 'none', margin: '72px 0 0', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '40px', borderTop: `1px solid ${DIVIDER}` }}>
          {steps.map((s, i) => (
            <li key={s.title} style={{ paddingTop: '28px' }}>
              <p style={{ ...LABEL_STYLE, marginBottom: '12px' }}>{String(i + 1).padStart(2, '0')}</p>
              <h3 style={{ margin: '0 0 10px', fontSize: '22px', fontWeight: 400, letterSpacing: '-0.02em' }}>{s.title}</h3>
              <p style={{ ...BODY_STYLE, fontSize: '16px' }}>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <style>{`
        .eah-flow-diagram {
          display: grid; grid-template-columns: minmax(240px, 4fr) 3fr minmax(240px, 4fr);
          align-items: center; gap: 0;
        }
        .eah-flow-catalog { background: #fff; border: 1px solid ${DIVIDER}; border-radius: 2px; padding: 32px 28px; position: relative; }
        .eah-flow-lines { width: 100%; height: 380px; display: block; overflow: visible; }
        .eah-flow-sites { list-style: none; margin: 0; padding: 0; display: grid; gap: 16px; }
        .eah-flow-site { background: #fff; border: 1px solid ${DIVIDER}; border-radius: 2px; padding: 14px 18px; min-height: 72px; animation: eah-flow-land 4s ease-out infinite; }
        .eah-flow-dot { width: 6px; height: 6px; border-radius: 50%; background: ${DIVIDER}; display: inline-block; }
        .eah-flow-badge { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: ${GOLD}; opacity: 0; animation: eah-flow-badge 4s ease-out infinite; white-space: nowrap; }
        .eah-flow-ticker { position: relative; height: 20px; margin-top: 18px; overflow: hidden; }
        .eah-flow-ticker span { position: absolute; inset: 0; font-size: 13px; color: ${GOLD}; opacity: 0; animation: eah-flow-ticker 12s linear infinite; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        @keyframes eah-flow-land {
          0%, 38% { border-color: ${DIVIDER}; }
          44% { border-color: ${GOLD}; }
          80%, 100% { border-color: ${DIVIDER}; }
        }
        @keyframes eah-flow-badge {
          0%, 38% { opacity: 0; }
          44%, 80% { opacity: 1; }
          92%, 100% { opacity: 0; }
        }
        @keyframes eah-flow-ticker {
          0% { opacity: 0; transform: translateY(6px); }
          3%, 30% { opacity: 1; transform: none; }
          33%, 100% { opacity: 0; transform: translateY(-6px); }
        }
        @media (max-width: 900px) {
          .eah-flow-diagram { grid-template-columns: 1fr; gap: 0; }
          .eah-flow-lines { display: none; }
          .eah-flow-sites { position: relative; margin-top: 56px; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
          .eah-flow-sites::before {
            content: ''; position: absolute; left: 50%; top: -56px; height: 56px; width: 1.5px; background: #D9D1C3;
          }
          .eah-flow-sites::after {
            content: ''; position: absolute; left: calc(50% - 4px); top: -56px; width: 9px; height: 9px; border-radius: 50%; background: ${GOLD};
            animation: eah-flow-drop 4s linear infinite;
          }
          .eah-flow-steps { grid-template-columns: 1fr !important; gap: 0 !important; }
        }
        @media (max-width: 480px) {
          .eah-flow-sites { grid-template-columns: 1fr; }
        }
        @keyframes eah-flow-drop {
          0% { transform: translateY(0); opacity: 1; }
          40% { transform: translateY(50px); opacity: 1; }
          44%, 100% { transform: translateY(50px); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .eah-flow-pulse, .eah-flow-sites::after { display: none; }
          .eah-flow-site, .eah-flow-badge, .eah-flow-ticker span { animation: none !important; }
          .eah-flow-badge { opacity: 1; }
          .eah-flow-ticker span { opacity: 0; }
          .eah-flow-ticker span:first-child { opacity: 1; }
        }
      `}</style>
    </section>
  )
}
