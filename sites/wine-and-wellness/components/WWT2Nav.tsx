'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { MenuLink } from './MenuLink'
import { CRUISE_TYPES, cruiseTypePath } from '@/sites/wine-and-wellness/cruise-types'
import { WWT2Mark } from './WWT2Mark'

interface NavLink {
  label: string
  href: string
}

interface NavGroup {
  title: string
  links: NavLink[]
}

interface WWT2NavProps {
  /** Base path for this tenant, e.g. /t2/<agentId> */
  base: string
  agencyName: string
}

/**
 * Header: two thin lines and "Menu" on the left, the W mark and name centred
 * (the mark alone once the page scrolls, and on phones), an
 * outlined Enquire button on the right. Solid paper on every page, except over
 * a full-bleed hero (any element with data-wwt-hero), where it is transparent
 * with light type until the page scrolls. Everything else lives behind a
 * full-screen menu, grouped into columns on desktop and one list on phones.
 */
export function WWT2Nav({ base, agencyName }: WWT2NavProps) {
  const [open, setOpen] = useState(false)
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24)
    const raf = requestAnimationFrame(onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Same groups and labels as WWT2Footer; keep the two in sync.
  const groups: NavGroup[] = [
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
    <>
      <header className="wwt2-nav" data-stuck={stuck ? 'true' : 'false'} data-open={open ? 'true' : 'false'}>
        <div className="wwt2-nav-inner">
          <button
            className="wwt2-nav-trigger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            data-open={open ? 'true' : 'false'}
            onClick={() => setOpen((v) => !v)}
          >
            {/* Two lines at rest; they cross into an X when the menu is open. */}
            <span className="wwt2-nav-trigger-glyph" aria-hidden="true">
              <span className="wwt2-nav-trigger-bar" />
              <span className="wwt2-nav-trigger-bar" />
            </span>
            <span className="wwt2-nav-trigger-label">{open ? 'Close' : 'Menu'}</span>
          </button>

          <Link href={base} className="wwt2-nav-brand" aria-label={agencyName} onClick={() => setOpen(false)}>
            <WWT2Mark className="wwt2-nav-mark" />
            <span className="wwt2-nav-name">{agencyName}</span>
          </Link>

          <Link href={`${base}/contact`} className="wwt2-nav-enquire">
            Enquire
          </Link>
        </div>
      </header>

      <div className={`wwt2-overlay ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav className="wwt2-overlay-nav" aria-label="Main">
          {groups.map((g, i) => (
            <div
              key={g.title}
              className="wwt2-overlay-group"
              style={{ transitionDelay: open ? `${100 + i * 70}ms` : '0ms' }}
            >
              <h2 className="wwt2-overlay-title">{g.title}</h2>
              <ul className="wwt2-overlay-list">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <MenuLink href={l.href} className="wwt2-overlay-link" onNavigate={() => setOpen(false)}>
                      {l.label}
                    </MenuLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <style>{`
        .wwt2-nav {
          position: fixed; top: var(--eah-banner-h, 0px); left: 0; right: 0; z-index: 1700;
          background: var(--wwt-paper); color: var(--wwt-ink);
          box-shadow: 0 1px 0 rgba(0,0,0,0.08);
          transition: background 450ms var(--wwt-ease), color 450ms var(--wwt-ease), box-shadow 450ms var(--wwt-ease);
        }
        /* Over a full-bleed hero: clear bar, light type, until the page scrolls. */
        .wwt2-page:has([data-wwt-hero]) .wwt2-nav[data-stuck='false'][data-open='false'] {
          background: transparent; color: var(--wwt-on-night); box-shadow: none;
          text-shadow: 0 1px 14px rgba(0,0,0,0.55);
        }
        /* Menu open: solid dark bar so links scroll under it cleanly. */
        .wwt2-page .wwt2-nav[data-open='true'] {
          background: var(--wwt-night); color: var(--wwt-on-night); box-shadow: none;
        }
        .wwt2-nav-inner {
          max-width: var(--wwt-max);
          margin: 0 auto;
          padding: 0.8rem var(--wwt-gutter);
          min-height: 67px;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 1rem;
        }
        .wwt2-nav-brand {
          grid-column: 2;
          justify-self: center;
          display: inline-flex; align-items: center;
          min-height: 44px;
          font-family: var(--wwt-serif);
          font-weight: 400;
          font-size: clamp(1.05rem, 1.6vw, 1.35rem);
          letter-spacing: 0.02em;
          text-decoration: none;
          color: inherit;
          white-space: nowrap;
        }
        .wwt2-nav-mark { display: block; height: 38px; width: auto; flex-shrink: 0; }
        .wwt2-nav-name {
          max-width: 20rem; padding-left: 0.9rem; overflow: hidden;
          transition: max-width 450ms var(--wwt-ease), padding 450ms var(--wwt-ease), opacity 300ms var(--wwt-ease);
        }
        .wwt2-nav[data-stuck='true'][data-open='false'] .wwt2-nav-name { max-width: 0; padding-left: 0; opacity: 0; }
        .wwt2-page:has([data-wwt-hero]) .wwt2-nav[data-stuck='false'][data-open='false'] .wwt2-nav-mark {
          filter: drop-shadow(0 1px 7px rgba(0,0,0,0.45));
        }
        .wwt2-nav-trigger {
          grid-column: 1; justify-self: start;
          display: inline-flex; align-items: center; gap: 1.1rem;
          min-height: 44px;
          background: none; border: 0; cursor: pointer; padding: 0;
          color: inherit;
        }
        .wwt2-nav-trigger-glyph {
          position: relative;
          display: block; width: 36px; height: 9px; flex-shrink: 0;
        }
        .wwt2-nav-trigger-bar {
          position: absolute; left: 0; right: 0; top: 0;
          height: 1px; background: currentColor;
          transition: transform 450ms var(--wwt-ease), top 450ms var(--wwt-ease), width 450ms var(--wwt-ease);
        }
        .wwt2-nav-trigger-bar:last-child { top: 8px; }
        .wwt2-nav-trigger:hover .wwt2-nav-trigger-bar:last-child { transform: scaleX(0.7); transform-origin: left; }
        .wwt2-nav-trigger[data-open='true'] .wwt2-nav-trigger-bar,
        .wwt2-nav-trigger[data-open='true']:hover .wwt2-nav-trigger-bar { top: 4px; transform: rotate(45deg) scaleX(0.72); transform-origin: center; }
        .wwt2-nav-trigger[data-open='true'] .wwt2-nav-trigger-bar:last-child,
        .wwt2-nav-trigger[data-open='true']:hover .wwt2-nav-trigger-bar:last-child { transform: rotate(-45deg) scaleX(0.72); }
        @media (prefers-reduced-motion: reduce) {
          .wwt2-nav, .wwt2-nav-trigger-bar, .wwt2-nav-name { transition: none; }
        }
        .wwt2-nav-trigger-label,
        .wwt2-nav-enquire {
          font-family: var(--wwt-sans);
          font-size: 0.8125rem; font-weight: 400;
          text-transform: uppercase; letter-spacing: 0.16em;
          color: inherit; text-decoration: none;
        }
        .wwt2-nav-enquire {
          grid-column: 3; justify-self: end;
          display: inline-flex; align-items: center;
          min-height: 44px; padding: 0 1.6rem;
          border: 1px solid currentColor;
          transition: background 350ms var(--wwt-ease), color 350ms var(--wwt-ease), border-color 350ms var(--wwt-ease);
        }
        .wwt2-nav-enquire:hover { background: var(--wwt-ink); border-color: var(--wwt-ink); color: var(--wwt-paper); }
        .wwt2-page:has([data-wwt-hero]) .wwt2-nav[data-stuck='false'][data-open='false'] .wwt2-nav-enquire:hover,
        .wwt2-nav[data-open='true'] .wwt2-nav-enquire:hover {
          background: var(--wwt-on-night); border-color: var(--wwt-on-night); color: var(--wwt-ink);
          text-shadow: none;
        }

        /* Full-screen menu. Content starts below the bar and the overlay
           scrolls, so no link can sit under the wordmark or fall off-screen. */
        .wwt2-overlay {
          position: fixed; inset: 0; z-index: 1550;
          background: var(--wwt-night);
          overflow-y: auto; overscroll-behavior: contain;
          padding: calc(var(--eah-banner-h, 0px) + clamp(6.5rem, 16vh, 11rem)) var(--wwt-gutter) 4rem;
          opacity: 0; visibility: hidden;
          transition: opacity 500ms var(--wwt-ease), visibility 500ms var(--wwt-ease);
        }
        .wwt2-overlay.is-open { opacity: 1; visibility: visible; }
        .wwt2-overlay-nav {
          max-width: var(--wwt-max); margin: 0 auto;
          display: grid; grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 3rem clamp(1.25rem, 2.4vw, 2.5rem);
        }
        .wwt2-overlay-group {
          border-top: 1px solid rgba(255,255,255,0.18);
          padding-top: 1.4rem;
          opacity: 0; transform: translateY(12px);
          transition: opacity 500ms var(--wwt-ease), transform 500ms var(--wwt-ease);
        }
        .wwt2-overlay.is-open .wwt2-overlay-group { opacity: 1; transform: none; }
        .wwt2-overlay-title {
          margin: 0 0 1.4rem;
          font-family: var(--wwt-sans); font-size: 0.75rem; font-weight: 500;
          text-transform: uppercase; letter-spacing: 0.22em;
          color: rgba(255,255,255,0.6);
        }
        .wwt2-overlay-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.35rem; }
        .wwt2-overlay-link {
          display: inline-block; padding: 0.3rem 0;
          font-family: var(--wwt-serif); font-weight: 300;
          font-size: clamp(1.5rem, 1.85vw, 1.9rem); line-height: 1.2;
          color: var(--wwt-on-night); text-decoration: none;
          background: linear-gradient(currentColor, currentColor) no-repeat 0 100% / 0 1px;
          transition: background-size 400ms var(--wwt-ease);
        }
        .wwt2-overlay-link:hover,
        .wwt2-overlay-link:focus-visible { background-size: 100% 1px; }
        .wwt2-overlay-link:focus-visible { outline: 1px solid var(--wwt-on-night); outline-offset: 6px; }
        @media (max-width: 1000px) {
          .wwt2-overlay-nav { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 600px) {
          .wwt2-overlay { padding-top: calc(var(--eah-banner-h, 0px) + 5rem); padding-bottom: 2rem; }
          .wwt2-overlay-nav { grid-template-columns: 1fr; gap: 1.5rem; }
          .wwt2-overlay-group { padding-top: 1.1rem; }
          .wwt2-overlay-title { margin-bottom: 0.6rem; }
          .wwt2-overlay-link { font-size: 1.5rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .wwt2-overlay-group, .wwt2-overlay-link { transition: none; }
          .wwt2-overlay-group { opacity: 1; transform: none; }
        }

        /* Phones: lines and mark only. Enquire is in the menu. */
        @media (max-width: 600px) {
          .wwt2-nav-inner { padding: 0.3rem var(--wwt-gutter); min-height: 54px; gap: 0.6rem; }
          .wwt2-nav-enquire, .wwt2-nav-trigger-label { display: none; }
          .wwt2-nav-trigger-glyph { width: 30px; }
          .wwt2-nav-name { display: none; }
          .wwt2-nav-mark { height: 32px; }
        }
      `}</style>
    </>
  )
}
