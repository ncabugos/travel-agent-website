import Link from 'next/link'
import { RELAXURY } from '@/sites/relaxury/content'
import { RelaxuryBrand } from './RelaxuryNav'

interface RelaxuryFooterProps {
  base: string
  agencyName: string
  logoUrl?: string | null
  email?: string | null
  phone?: string | null
  instagram?: string | null
  showJournal: boolean
}

const absolute = (url: string) => (/^https?:\/\//i.test(url) ? url : `https://${url}`)

export function RelaxuryFooter({ base, agencyName, logoUrl, email, phone, instagram, showJournal }: RelaxuryFooterProps) {
  const { advisor, affiliationLine, social, profileCta } = RELAXURY
  const year = new Date().getFullYear()

  return (
    <footer className="rlx-footer">
      <div className="rlx-shell">
        <div className="rlx-footer-grid">
          <div className="rlx-footer-about">
            <Link href={base} className="rlx-brand" aria-label={`${agencyName} home`}>
              <RelaxuryBrand agencyName={agencyName} logoUrl={logoUrl} />
            </Link>
            <p>{affiliationLine}.</p>
            <div className="rlx-footer-marks">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="virtuoso" src="/assets/network-logos/virtuoso.png" alt="Virtuoso" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="award"
                src="/sites/relaxury/awards/virtuoso-wellness-2024.png"
                alt="Virtuoso 2024 Award Winner: Top Wellness Community Advisor"
                width={360}
                height={319}
              />
            </div>
          </div>

          <div>
            <h2>Pages</h2>
            <ul>
              <li><Link href={`${base}/about`}>About</Link></li>
              <li><Link href={`${base}/book-hotel`}>Hotels</Link></li>
              {showJournal && <li><Link href={`${base}/journal`}>Journal</Link></li>}
              <li><Link href={`${base}/faq`}>Common questions</Link></li>
              <li><Link href={`${base}/contact`}>Contact</Link></li>
              <li>
                <Link href={`${base}/plan-a-trip`}>{profileCta}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2>Contact</h2>
            <ul>
              {email && <li><a href={`mailto:${email}`}>{email}</a></li>}
              {phone && <li><a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a></li>}
              <li><span>{advisor.city}</span></li>
            </ul>
          </div>

          <div>
            <h2>Follow</h2>
            <ul>
              {instagram && (
                <li><a href={absolute(instagram)} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              )}
              {social.facebook.confirmed && (
                <li><a href={social.facebook.href} target="_blank" rel="noopener noreferrer">Facebook</a></li>
              )}
              <li><a href={social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href={social.smartflyer} target="_blank" rel="noopener noreferrer">SmartFlyer profile</a></li>
            </ul>
          </div>
        </div>

        <div className="rlx-footer-base">
          <span>© {year} {agencyName}. IATA {advisor.iata}.</span>
          {RELAXURY.legalPages && (
            <nav aria-label="Legal">
              <Link href={`${base}/privacy-policy`}>Privacy policy</Link>
              <Link href={`${base}/terms-of-service`}>Terms of service</Link>
            </nav>
          )}
        </div>
        <p className="rlx-footer-credit">
          Website designed and managed by{' '}
          <a href="https://www.eliteadvisorhub.com" target="_blank" rel="noopener">Elite Advisor Hub</a>
        </p>
      </div>
    </footer>
  )
}
