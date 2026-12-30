import Image from 'next/image'
import { Reveal } from './Reveal'

/** Virtuoso benefits: a wide photo with a panel set over its lower edge. */
const PERKS: { title: string; body: string }[] = [
  {
    title: 'Upgraded on arrival',
    body: 'A complimentary room upgrade whenever available, confirmed before you land.',
  },
  {
    title: 'A credit to spend',
    body: 'A hotel or resort credit on most stays, for the spa, dinner or the wine list.',
  },
  {
    title: 'VIP recognition',
    body: 'Daily breakfast for two, early check-in and late check-out when available, and a welcome by name.',
  },
]

export function WWT2Virtuoso() {
  return (
    <section id="ch-virtuoso" className="wwt2-virt">
      <div className="wwt2-virt-photo">
        <Image
          src="/media/hero%20images/four-seasons-CapFerrat-pool-hero.jpg"
          alt="Hotel pool above the sea at Cap Ferrat"
          fill
          sizes="100vw"
        />
      </div>
      <div className="wwt-shell">
        <Reveal className="wwt2-virt-panel">
          <div className="wwt2-virt-head">
            <h2 className="wwt-display wwt-h2 wwt2-virt-title">Virtuoso benefits</h2>
            <p className="wwt-body wwt2-virt-lede">
              As a Virtuoso member agency, we book the same rooms you find online and add upgrades,
              credits, breakfast and VIP recognition at more than 1,400 hotels.
            </p>
          </div>
          <dl className="wwt2-virt-list">
            {PERKS.map((p) => (
              <div key={p.title}>
                <dt>{p.title}</dt>
                <dd>{p.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <style>{`
        .wwt2-virt { background: var(--wwt-paper); }
        .wwt2-virt-photo { position: relative; height: clamp(260px, 44vw, 560px); background: var(--wwt-sand); }
        .wwt2-virt-photo img { object-fit: cover; }
        .wwt2-virt-panel {
          position: relative; z-index: 1;
          margin-top: calc(-1 * clamp(3rem, 11vw, 9rem));
          background: var(--wwt-paper-2);
          padding: clamp(2rem, 5vw, 4.5rem);
          display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
          gap: clamp(2rem, 6vw, 6rem);
        }
        .wwt2-page .wwt2-virt-title { margin: 0 0 1.1rem; }
        .wwt2-page .wwt2-virt-lede { max-width: 40ch; margin: 0; line-height: 1.75; }
        .wwt2-virt-list { margin: 0; display: grid; gap: clamp(1.4rem, 2.6vw, 2.2rem); align-content: start; }
        .wwt2-virt-list dt {
          font-family: var(--wwt-sans); font-size: 0.8125rem; font-weight: 500;
          text-transform: uppercase; letter-spacing: 0.14em; color: var(--wwt-ink);
        }
        .wwt2-virt-list dd {
          margin: 0.45rem 0 0; max-width: 46ch;
          font-family: var(--wwt-sans); font-weight: 300; font-size: 0.9375rem;
          color: var(--wwt-ink-soft); line-height: 1.7;
        }
        @media (max-width: 820px) {
          .wwt2-virt-panel { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
