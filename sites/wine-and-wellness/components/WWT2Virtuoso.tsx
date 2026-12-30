import type { ReactNode } from 'react'
import Image from 'next/image'
import { Reveal } from './Reveal'

/**
 * Virtuoso benefits: a wide photo with a panel set over its lower edge.
 * The six items are Virtuoso's standard hotel amenities. Icons are thin line
 * drawings on a 32px grid; each `icon` is the inside of one <svg>.
 */
const PERKS: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: 'Room upgrade',
    body: 'An upgrade on arrival, when one is available.',
    icon: (
      <>
        <path d="M5 26V15.5L16 7l11 8.5V26H5z" />
        <path d="M16 22v-8M12.5 17.5 16 14l3.5 3.5" />
      </>
    ),
  },
  {
    title: 'Daily breakfast',
    body: 'Breakfast for two each morning of your stay.',
    icon: (
      <>
        <path d="M7 14h15v5a6 6 0 0 1-6 6h-3a6 6 0 0 1-6-6v-5z" />
        <path d="M22 15.5h1.5a3 3 0 0 1 0 6H21.6M5 28h19M12 10c0-1.5 1.5-1.5 1.5-3M16.5 10c0-1.5 1.5-1.5 1.5-3" />
      </>
    ),
  },
  {
    title: 'Hotel credit',
    body: 'A credit on most stays, for the spa, dinner or the wine list.',
    icon: (
      <>
        <path d="M5 13h22v4H5zM7 17h18v10H7zM16 13v14" />
        <path d="M16 13c-2-.2-6-1.2-6-4a2.5 2.5 0 0 1 4.6-1.4L16 13zM16 13c2-.2 6-1.2 6-4a2.5 2.5 0 0 0-4.6-1.4L16 13z" />
      </>
    ),
  },
  {
    // Non-breaking hyphens, so a line never ends on "check-".
    title: 'Early check\u2011in, late check\u2011out',
    body: 'Both arranged for you when the hotel has availability.',
    icon: (
      <>
        <circle cx="16" cy="16" r="11" />
        <path d="M16 9.5V16l4.5 3" />
      </>
    ),
  },
  {
    title: 'Wi-Fi',
    body: 'Complimentary Wi-Fi in your room.',
    icon: (
      <>
        <path d="M4.5 13.5a16.5 16.5 0 0 1 23 0M8.5 17.8a10.8 10.8 0 0 1 15 0M12.4 22a5.2 5.2 0 0 1 7.2 0" />
        <circle cx="16" cy="25.5" r="0.6" />
      </>
    ),
  },
  {
    title: 'VIP welcome',
    body: 'The hotel knows you are our client and welcomes you by name.',
    icon: (
      <path d="M16 4.5l3.4 7.3 7.9 1-5.8 5.5 1.5 7.9L16 22.3l-7 3.9 1.5-7.9-5.8-5.5 7.9-1L16 4.500z" />
    ),
  },
]

export function WWT2Virtuoso() {
  return (
    <section id="ch-virtuoso" className="wwt2-virt">
      <div className="wwt2-virt-photo">
        <Image
          src="/media/hotel-programs/featured/como-hotels/06-como-castello-del-nero.jpg"
          alt="Sun breaking over the hills and cypress trees around a Tuscan hotel"
          fill
          sizes="100vw"
        />
      </div>
      <div className="wwt-shell">
        <Reveal className="wwt2-virt-panel">
          <div className="wwt2-virt-head">
            <h2 className="wwt-display wwt-h2 wwt2-virt-title">Virtuoso benefits</h2>
            <p className="wwt-body wwt2-virt-lede">
              As a Virtuoso member agency, we book the same rooms you find online and add the
              benefits listed here at more than 1,400 hotels.
            </p>
          </div>
          <dl className="wwt2-virt-list">
            {PERKS.map((p) => (
              <div key={p.title}>
                <svg viewBox="0 0 32 32" aria-hidden="true">
                  {p.icon}
                </svg>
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
          display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr);
          gap: clamp(2rem, 6vw, 6rem);
        }
        .wwt2-page .wwt2-virt-title { margin: 0 0 1.1rem; }
        .wwt2-page .wwt2-virt-lede { max-width: 40ch; margin: 0; line-height: 1.75; }
        .wwt2-virt-list {
          margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: clamp(1.8rem, 3vw, 2.6rem) clamp(1.5rem, 3vw, 3rem); align-content: start;
        }
        .wwt2-virt-list svg {
          display: block; width: 34px; height: 34px; margin-bottom: 0.9rem;
          fill: none; stroke: var(--wwt-ink); stroke-width: 1;
          stroke-linecap: round; stroke-linejoin: round;
        }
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
        @media (max-width: 420px) {
          .wwt2-virt-list { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
