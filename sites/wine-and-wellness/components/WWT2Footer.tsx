import Image from 'next/image'
import Link from 'next/link'
import { CRUISE_TYPES, cruiseTypePath } from '@/sites/wine-and-wellness/cruise-types'
import { MenuLink } from './MenuLink'
import { Reveal } from './Reveal'
import { WWT2HeadlineReveal } from './WWT2HeadlineReveal'

interface WWT2FooterProps {
  base: string
  agencyName: string
  instagram?: string
  facebook?: string
  heroImage: string
}

/**
 * Closing CTA + quiet footer. A full-bleed serene image carries a final
 * invitation; the footer beneath stays restrained — the Virtuoso mark with the
 * host-agency line, and the index grouped into Destinations / Stays / Cruises / Journeys / Connect.
 *
 * Deliberately no email or phone: every enquiry routes through the contact form
 * so the advisor's personal address and number stay off the public site.
 */
export function WWT2Footer({
  base,
  agencyName,
  instagram,
  facebook,
  heroImage,
}: WWT2FooterProps) {
  const year = 2026

  const groups = [
    {
      title: 'Destinations',
      links: [
        { label: 'Italy', href: `${base}/destinations/italy` },
        { label: 'Tuscany', href: `${base}/destinations/tuscany` },
        { label: 'France', href: `${base}/destinations/france` },
        { label: 'Greece', href: `${base}/destinations/greece` },
        { label: 'Santa Barbara', href: `${base}/santa-barbara` },
        { label: 'All Destinations', href: `${base}/destinations` },
      ],
    },
    {
      title: 'Stays',
      links: [
        { label: 'Hotels', href: `${base}/book-hotel` },
        { label: 'Villas', href: `${base}/book-villa` },
      ],
    },
    {
      title: 'Cruises',
      links: [
        ...CRUISE_TYPES.map((t) => ({ label: t.label, href: `${base}/${cruiseTypePath(t.slug)}` })),
        { label: 'All Cruise Lines', href: `${base}/find-cruise` },
      ],
    },
    {
      title: 'Journeys',
      links: [
        { label: 'Private Jets', href: `${base}/private-jets` },
        { label: 'Safaris', href: `${base}/safaris` },
        { label: 'Wellness', href: `${base}/experiences` },
      ],
    },
    {
      title: 'Connect',
      links: [
        { label: 'Journal', href: `${base}/journal` },
        { label: 'Enquire', href: `${base}/contact` },
      ],
    },
  ]

  return (
    <footer className="wwt2-footer">
      {/* Closing invitation — uncovered curtain-style beneath the page (CSS in styles.css) */}
      <section className="wwt2-cta" style={{ backgroundImage: `url("${heroImage}")` }}>
        <div className="wwt2-cta-bg" style={{ backgroundImage: `url("${heroImage}")` }} aria-hidden="true" />
        <div className="wwt2-cta-scrim" />
        <div className="wwt-shell wwt2-cta-inner">
          <Reveal>
            <WWT2HeadlineReveal
              as="h2"
              className="wwt-display wwt2-cta-title"
              text="Tell us where"
              italicText="you want to go."
              stagger={110}
            />
            <p className="wwt2-cta-sub">
              One conversation is all it takes. No fees to start and no obligation.
            </p>
            <Link href={`${base}/contact`} className="wwt-btn light">
              Start Planning
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Quiet footer */}
      <div className="wwt2-foot">
        <div className="wwt-shell wwt2-foot-grid">
          <div className="wwt2-foot-brand">
            <Image
              src="/sites/wine-and-wellness/logo/ww-seal-gold.svg"
              alt={agencyName}
              width={400}
              height={400}
              className="wwt2-foot-seal"
              unoptimized
            />
            <div>
              <Image
                src="/assets/virtuoso-footer.png"
                alt="Virtuoso Member"
                width={595}
                height={287}
                className="wwt2-foot-virtuoso"
                unoptimized
              />
              <p className="wwt2-foot-aff">An affiliate of Montecito Village Travel</p>
            </div>
          </div>

          <nav className="wwt2-foot-nav" aria-label="Footer">
            {groups.map((g) => (
              <div key={g.title} className="wwt2-foot-col">
                <p className="wwt2-foot-col-title">{g.title}</p>
                {g.links.map((l) => (
                  <MenuLink key={l.href} href={l.href} className="wwt2-foot-link">
                    {l.label}
                  </MenuLink>
                ))}
                {g.title === 'Connect' && instagram && (
                  <a href={instagram} target="_blank" rel="noopener noreferrer" className="wwt2-foot-link">
                    Instagram
                  </a>
                )}
                {g.title === 'Connect' && facebook && (
                  <a href={facebook} target="_blank" rel="noopener noreferrer" className="wwt2-foot-link">
                    Facebook
                  </a>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="wwt-shell wwt2-foot-base">
          <div className="wwt2-foot-base-legal">
            <span>© {year} {agencyName}</span>
            <Link href={`${base}/terms-of-service`} className="wwt2-foot-base-link">
              Terms of Service
            </Link>
            <Link href={`${base}/privacy-policy`} className="wwt2-foot-base-link">
              Privacy Policy
            </Link>
          </div>
          <a
            href="https://www.eliteadvisorhub.com"
            target="_blank"
            rel="noopener"
            className="wwt2-foot-base-link wwt2-foot-base-meta"
          >
            Custom-built on Elite Advisor Hub
          </a>
        </div>
      </div>

      <style>{`
        .wwt2-cta {
          position: relative; overflow: hidden;
          background-size: cover; background-position: center;
          padding-block: clamp(7rem, 16vw, 14rem);
          text-align: center;
        }
        .wwt2-cta-bg {
          position: absolute; inset: 0;
          background-size: cover; background-position: center;
          animation: wwt2-cta-drift 22s ease-in-out infinite alternate;
        }
        @keyframes wwt2-cta-drift {
          from { transform: scale(1); }
          to   { transform: scale(1.07); }
        }
        @media (prefers-reduced-motion: reduce) {
          .wwt2-cta-bg { animation: none; }
        }
        .wwt2-cta-scrim {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(0,0,0,0.62), rgba(0,0,0,0.72));
        }
        .wwt2-cta-inner { position: relative; z-index: 2; }
        .wwt2-cta .wwt2-cta-title {
          color: var(--wwt-on-night);
          font-size: var(--wwt-t-hero);
          max-width: 18ch; margin: 0 auto 1.6rem;
          text-wrap: balance;
          text-shadow: 0 1px 40px rgba(0,0,0,0.35);
        }
        .wwt2-cta-sub {
          font-family: var(--wwt-sans); font-weight: 300;
          color: rgba(255,255,255,0.82); max-width: 48ch; margin: 0 auto 2.6rem; line-height: 1.7;
        }

        .wwt2-foot { background: var(--wwt-night-2); color: var(--wwt-on-night); padding-block: clamp(3.5rem, 7vw, 5.5rem) 2rem; }
        .wwt2-foot-grid {
          display: grid; grid-template-columns: minmax(17rem, 1fr) 2fr; gap: clamp(2rem, 5vw, 4rem);
          padding-bottom: clamp(3rem, 6vw, 4.5rem);
          border-bottom: 1px solid rgba(255,255,255,0.14);
        }
        /* Side by side, so the seal adds no height: the footer must fit one screen (styles.css). */
        .wwt2-foot-brand { display: flex; align-items: center; align-self: start; gap: 1.2rem; }
        .wwt2-foot-seal { display: block; width: 140px; height: auto; flex-shrink: 0; }
        /* Source PNG is grey for light grounds — knock it to white on the night band. */
        .wwt2-foot-virtuoso { display: block; width: 112px; height: auto; filter: brightness(0) invert(1); opacity: 0.85; }
        .wwt2-foot-aff { font-family: var(--wwt-sans); font-weight: 300; font-size: 0.85rem; color: rgba(255,255,255,0.6); margin: 0.9rem 0 0; max-width: 17ch; }
        .wwt2-foot-nav { display: grid; grid-template-columns: repeat(5, auto); justify-content: space-between; gap: clamp(1.25rem, 2vw, 2.5rem); }
        .wwt2-foot-col { display: flex; flex-direction: column; gap: 0.85rem; }
        .wwt2-foot-col-title {
          font-family: var(--wwt-sans); font-size: 0.8rem; font-weight: 500;
          color: rgba(255,255,255,0.45); margin: 0 0 0.3rem;
        }
        .wwt2-foot-link {
          font-family: var(--wwt-sans); font-size: 0.85rem; font-weight: 400;
          letter-spacing: 0.02em; color: rgba(255,255,255,0.78); text-decoration: none;
          transition: color 300ms var(--wwt-ease); width: fit-content;
        }
        .wwt2-foot-link:hover { color: var(--wwt-on-night); }

        .wwt2-foot-base {
          display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.8rem;
          padding-top: 2rem;
          font-family: var(--wwt-sans); font-size: 0.72rem; letter-spacing: 0.04em;
          color: rgba(255,255,255,0.45);
        }
        .wwt2-foot-base-legal { display: flex; flex-wrap: wrap; gap: 0.6rem 1.6rem; }
        .wwt2-foot-base-link { color: inherit; text-decoration: none; transition: color 300ms var(--wwt-ease); }
        .wwt2-foot-base-link:hover { color: var(--wwt-on-night); }

        @media (max-width: 899px) {
          .wwt2-foot-grid { grid-template-columns: 1fr; gap: 2.4rem; }
        }
        @media (max-width: 600px) {
          .wwt2-foot-nav { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 2.2rem; }
        }
      `}</style>
    </footer>
  )
}
