'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface RelaxuryNavProps {
  /** Base path for this tenant, e.g. /t2/<agentId> */
  base: string
  agencyName: string
  /** Logo PNG. When absent the name renders as a wordmark. */
  logoUrl?: string | null
  inquiryUrl: string
  /** The Journal link shows only once a post is published. */
  showJournal: boolean
}

/** Splits "Relaxury Travel by Josie" into the wordmark and its small suffix. */
export function RelaxuryBrand({ agencyName, logoUrl }: { agencyName: string; logoUrl?: string | null }) {
  if (logoUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logoUrl} alt={agencyName} />
  }
  const m = /^(.*?)\s+(by\s+.+)$/i.exec(agencyName)
  if (!m) return <>{agencyName}</>
  return (
    <>
      {m[1]} <small>{m[2]}</small>
    </>
  )
}

export function RelaxuryNav({ base, agencyName, logoUrl, inquiryUrl, showJournal }: RelaxuryNavProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const links = [
    { label: 'About', href: `${base}/about` },
    { label: 'Hotels', href: `${base}/book-hotel` },
    ...(showJournal ? [{ label: 'Journal', href: `${base}/journal` }] : []),
    { label: 'Contact', href: `${base}/contact` },
  ]

  return (
    <>
      <header className="rlx-nav">
        <div className="rlx-nav-inner">
          <Link href={base} className="rlx-brand" aria-label={`${agencyName} home`} onClick={() => setOpen(false)}>
            <RelaxuryBrand agencyName={agencyName} logoUrl={logoUrl} />
          </Link>

          <nav className="rlx-nav-links" aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
            <a className="rlx-btn" href={inquiryUrl} target="_blank" rel="noopener noreferrer">
              Start planning
            </a>
          </nav>

          <button
            type="button"
            className="rlx-burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="rlx-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" />
          </button>
        </div>
      </header>

      <nav id="rlx-menu" className={`rlx-menu ${open ? 'is-open' : ''}`} aria-label="Mobile">
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <a className="rlx-btn" href={inquiryUrl} target="_blank" rel="noopener noreferrer">
          Start planning
        </a>
      </nav>
    </>
  )
}
