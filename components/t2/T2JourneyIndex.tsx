import Image from 'next/image'
import Link from 'next/link'
import { formatFromPrice, type PrivateJourney } from '@/lib/private-journeys'

interface Props {
  journeys: PrivateJourney[]
  agentId: string
  /** Route segment these cards link into — 'private-jets' or 'safaris'. */
  segment: string
  eyebrow: string
  heading: string
  intro: string
  /** Photo behind the hero. Omit for the typographic treatment. */
  heroImage?: string
  /** Above-the-fold CTA. Omit to render the hero without one. */
  ctaHref?: string
  ctaLabel?: string
  /** Small reassurance line under the CTA (membership, response time). */
  trustLine?: string
}

/**
 * Landing index for a private-journey type. Each operator is a two-column
 * row, media on one side and copy on the other, alternating down the page.
 * Operators with no licensed photography in the repo get a dark plate carrying
 * the name, so every row keeps the same shape. When assets arrive the same
 * markup picks them up with no further change.
 */
export function T2JourneyIndex({
  journeys, agentId, segment, eyebrow, heading, intro, heroImage, ctaHref, ctaLabel, trustLine,
}: Props) {
  const base = `/t2/${agentId}`

  return (
    <>
      <section className="t2-jindex-hero">
        {heroImage && (
          <>
            <Image src={heroImage} alt="" fill priority style={{ objectFit: 'cover' }} sizes="100vw" unoptimized />
            <div className="t2-jindex-hero-scrim" />
          </>
        )}
        <div className="t2-jindex-hero-inner">
          <p className="t2-label" style={{ marginBottom: 18, color: 'rgba(255,255,255,0.78)' }}>
            {eyebrow}
          </p>
          <h1 className="t2-heading t2-heading-xl" style={{ color: '#FFFFFF', margin: 0 }}>
            {heading}
          </h1>
          <p className="t2-jindex-hero-body">{intro}</p>
          {ctaHref && (
            <div style={{ marginTop: 32 }}>
              <Link href={ctaHref} className="t2-btn t2-btn-accent">{ctaLabel ?? 'Start planning'}</Link>
            </div>
          )}
          {trustLine && <p className="t2-jindex-trust">{trustLine}</p>}
        </div>
      </section>

      <section className="t2-section">
        {journeys.length === 0 ? (
          <p className="t2-body t2-body-center" style={{ textAlign: 'center' }}>
            Nothing published here yet. Get in touch and we&rsquo;ll plan one directly.
          </p>
        ) : (
          <div className="t2-jindex-list">
            {journeys.map((j) => {
              const price = formatFromPrice(j.price_from_usd)
              const count = j.sample_journeys.length
              const cardImage = j.card_image_url ?? j.hero_image_url
              return (
                <Link key={j.slug} href={`${base}/${segment}/${j.slug}`} className="t2-jindex-card">
                  <div className="t2-jindex-media" data-photo={cardImage ? 'true' : 'false'}>
                    {cardImage ? (
                      <Image
                        src={cardImage}
                        alt={j.name}
                        fill
                        style={{ objectFit: 'cover' }}
                        sizes="(max-width: 860px) 100vw, 50vw"
                        unoptimized
                      />
                    ) : (
                      <span className="t2-jindex-plate" aria-hidden="true">{j.name}</span>
                    )}
                  </div>
                  <div className="t2-jindex-body">
                    {j.tagline && <p className="t2-label" style={{ marginBottom: 14 }}>{j.tagline}</p>}
                    <h2 className="t2-jindex-name">{j.name}</h2>
                    {j.description && <p className="t2-jindex-copy">{j.description}</p>}
                    <dl className="t2-jindex-meta">
                      {count > 0 && (
                        <div>
                          <dt>Itineraries</dt>
                          <dd>{count} published</dd>
                        </div>
                      )}
                      <div>
                        <dt>From</dt>
                        <dd>{price ?? 'On request'}</dd>
                      </div>
                    </dl>
                    <span className="t2-jindex-cue">Explore {j.name}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </section>

      <style>{`
        .t2-jindex-hero {
          position: relative;
          min-height: clamp(380px, 52vh, 560px);
          display: flex; align-items: center; justify-content: center;
          text-align: center; padding: clamp(80px, 12vw, 132px) 24px;
          background:
            radial-gradient(ellipse at 50% 0%, rgba(154,133,96,0.20) 0%, rgba(154,133,96,0) 62%),
            var(--t2-dark-bg, #0E0E0E);
          border-bottom: 1px solid rgba(255,255,255,0.10);
          overflow: hidden;
        }
        .t2-jindex-hero-scrim {
          position: absolute; inset: 0;
          background: linear-gradient(to bottom, rgba(0,0,0,0.42), rgba(0,0,0,0.70));
        }
        .t2-jindex-hero-inner { position: relative; z-index: 2; max-width: 860px; }
        .t2-jindex-hero-body {
          font-family: var(--t2-font-sans); font-size: 16px; font-weight: 300;
          line-height: 1.85; color: rgba(255,255,255,0.80);
          max-width: 640px; margin: 24px auto 0;
        }

        .t2-jindex-trust {
          font-family: var(--t2-font-sans); font-size: 12px; font-weight: 300;
          letter-spacing: 0.04em; color: rgba(255,255,255,0.62); margin: 18px 0 0;
        }
        .t2-jindex-list {
          display: flex; flex-direction: column;
          gap: clamp(56px, 7vw, 104px);
          max-width: 1200px; margin: 0 auto;
        }
        .t2-jindex-card {
          display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
          align-items: center; gap: clamp(32px, 5vw, 72px);
          text-decoration: none; color: inherit;
        }
        .t2-jindex-card:nth-child(even) .t2-jindex-media { order: 2; }
        .t2-jindex-media {
          position: relative; aspect-ratio: 4 / 3; overflow: hidden;
          background: var(--t2-divider);
        }
        .t2-jindex-media[data-photo='false'] {
          display: flex; align-items: center; justify-content: center; padding: 32px;
          background:
            radial-gradient(ellipse at 50% 0%, rgba(154,133,96,0.22) 0%, rgba(154,133,96,0) 65%),
            var(--t2-dark-bg, #0E0E0E);
        }
        .t2-jindex-plate {
          font-family: var(--t2-font-serif); font-weight: 400;
          font-size: clamp(24px, 2.8vw, 36px); line-height: 1.2;
          color: #FFFFFF; text-align: center; max-width: 14ch;
        }
        @media (max-width: 860px) {
          .t2-jindex-card { grid-template-columns: 1fr; gap: 26px; }
          .t2-jindex-card:nth-child(even) .t2-jindex-media { order: 0; }
          .t2-jindex-media { aspect-ratio: 16 / 10; }
        }
        .t2-jindex-media img { transition: transform 1000ms var(--t2-ease, ease); }
        .t2-jindex-card:hover .t2-jindex-media img { transform: scale(1.035); }
        .t2-jindex-name {
          font-family: var(--t2-font-serif); font-weight: 400;
          font-size: clamp(28px, 3vw, 40px); line-height: 1.15;
          color: var(--t2-text); margin: 0 0 18px;
        }
        .t2-jindex-copy {
          font-family: var(--t2-font-sans); font-size: 14.5px; font-weight: 300;
          line-height: 1.85; color: var(--t2-text-muted); margin: 0 0 26px; max-width: 62ch;
        }
        .t2-jindex-meta {
          margin: 0 0 24px; display: flex; flex-wrap: wrap; gap: 16px 40px;
        }
        .t2-jindex-meta dt {
          font-family: var(--t2-font-sans); font-size: 9.5px; font-weight: 500;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--t2-accent); margin-bottom: 5px;
        }
        .t2-jindex-meta dd {
          font-family: var(--t2-font-serif); font-size: 16px;
          color: var(--t2-text); margin: 0;
        }
        .t2-jindex-cue {
          font-family: var(--t2-font-sans); font-size: 10.5px; font-weight: 500;
          letter-spacing: 0.2em; text-transform: uppercase; color: var(--t2-accent);
          border-bottom: 1px solid currentColor; padding-bottom: 3px;
        }
        @media (prefers-reduced-motion: reduce) {
          .t2-jindex-media img { transition: none; }
          .t2-jindex-card:hover .t2-jindex-media img { transform: none; }
        }
      `}</style>
    </>
  )
}
