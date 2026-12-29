import Image from 'next/image'
import Link from 'next/link'
import type { MockAgent } from '@/lib/mock-data'
import { getAgentHotelPrograms } from '@/lib/hotel-programs'
import { RELAXURY } from '@/sites/relaxury/content'
import { RelaxuryPress } from '@/sites/relaxury/components/RelaxuryPress'
import { RelaxuryTestimonials } from '@/sites/relaxury/components/RelaxuryTestimonials'
import { RelaxuryBenefitIcon } from '@/sites/relaxury/components/RelaxuryBenefitIcon'
import { RelaxuryDestinations } from '@/sites/relaxury/components/RelaxuryDestinations'
import { RelaxuryMorePrograms } from '@/sites/relaxury/components/RelaxuryMorePrograms'

/** Relaxury Travel by Josie: home page. Selected by `bespoke_layout = 'relaxury'`. */
export default async function RelaxuryHome({ agent, agentId }: { agent: MockAgent; agentId: string }) {
  const base = `/t2/${agentId}`
  const c = RELAXURY
  const catalogue = await getAgentHotelPrograms(agentId)
  const programs = c.homePrograms.flatMap((slug) => catalogue.find((p) => p.slug === slug) ?? [])
  const headshot = c.images.headshot ?? agent.avatar_url ?? null

  return (
    <>
      {/* Hero */}
      <section className="rlx-hero">
        <div className="rlx-hero-grid">
          <div className="rlx-hero-copy">
            <h1 className="rlx-h1">{c.hero.title}</h1>
            <p className="rlx-lead">{c.hero.lead}</p>
            <div className="rlx-actions">
              <Link className="rlx-btn" href={`${base}/plan-a-trip`}>
                {c.profileCta}
              </Link>
              <Link className="rlx-btn rlx-btn-outline" href={`${base}/about`}>
                About Josie
              </Link>
            </div>
          </div>
          <div className="rlx-img rlx-hero-img">
            <Image
              src={c.images.hero}
              alt={c.images.heroAlt}
              fill
              priority
              sizes="(max-width: 720px) 100vw, 65vw"
              style={{ objectPosition: c.images.heroPosition }}
            />
          </div>
        </div>
      </section>

      {/* Affiliation */}
      <div className="rlx-affil">
        <p>{c.affiliationLine}</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/network-logos/virtuoso.png" alt="Virtuoso" />
      </div>

      {/* About Josie */}
      <section className="rlx-section">
        <div className="rlx-shell rlx-split">
          <div className="rlx-img">
            <Image
              src={headshot ?? c.images.about}
              alt={headshot ? c.advisor.name : c.images.aboutAlt}
              fill
              sizes="(max-width: 720px) 100vw, 45vw"
            />
          </div>
          <div>
            <h2 className="rlx-h2">Meet Josie</h2>
            <hr className="rlx-rule" />
            <p className="rlx-body">{c.shortBio}</p>
            <div className="rlx-actions">
              <Link className="rlx-btn rlx-btn-outline" href={`${base}/about`}>
                Read more
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Travel styles */}
      <section className="rlx-section rlx-pale">
        <div className="rlx-shell rlx-split rlx-split-media">
          <div>
            <h2 className="rlx-h2">Travel styles</h2>
            <hr className="rlx-rule" />
            <ul className="rlx-list">
              {c.travelStyles.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="rlx-img">
            <Image src={c.images.styles} alt={c.images.stylesAlt} fill sizes="(max-width: 720px) 100vw, 60vw" />
          </div>
        </div>
      </section>

      <RelaxuryDestinations base={base} />

      {/* What you get */}
      <section className="rlx-section rlx-pale">
        <div className="rlx-shell">
          <div className="rlx-head">
            <h2 className="rlx-h2">What you get</h2>
            <p className="rlx-lead">Benefits at top hotels and resorts worldwide, at no extra cost to you.</p>
          </div>
          <div className="rlx-grid rlx-grid-5">
            {c.benefits.map((b) => (
              <div className="rlx-item" key={b.title}>
                <RelaxuryBenefitIcon name={b.icon} />
                <h3 className="rlx-h3">{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelaxuryTestimonials />

      {/* Photo band */}
      <div className="rlx-img rlx-band">
        <Image src={c.images.band} alt={c.images.bandAlt} fill sizes="100vw" />
      </div>

      {/* Services */}
      <section className="rlx-section rlx-mist">
        <div className="rlx-shell rlx-split rlx-split-narrow">
          <div>
            <h2 className="rlx-h2">Services</h2>
          </div>
          <ul className="rlx-list">
            {c.services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Hotel programs */}
      {programs.length > 0 && (
        <section className="rlx-section">
          <div className="rlx-shell">
            <div className="rlx-head">
              <h2 className="rlx-h2">Hotel programs</h2>
              <p className="rlx-lead">Preferred partner programs with upgrades, breakfast, and credits on every stay.</p>
            </div>
            <div className="rlx-programs">
              {programs.map((p) => {
                const logo = p.logo_url_black ?? p.logo_url
                return (
                  <Link key={p.slug} href={`${base}/book-hotel/${p.slug}`} className="rlx-program" aria-label={p.name}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {logo ? <img src={logo} alt={p.name} loading="lazy" /> : p.name}
                  </Link>
                )
              })}
            </div>
            <RelaxuryMorePrograms />
            <div className="rlx-actions">
              <Link className="rlx-btn rlx-btn-outline" href={`${base}/book-hotel`}>
                View all hotel programs
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* How it works */}
      <section className="rlx-section rlx-pale">
        <div className="rlx-shell">
          <div className="rlx-head">
            <h2 className="rlx-h2">How it works</h2>
          </div>
          <div className="rlx-grid rlx-grid-3">
            {c.steps.map((s, i) => (
              <div className="rlx-item" key={s.title}>
                <span className="rlx-step-num">{i + 1}</span>
                <h3 className="rlx-h3">{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <p className="rlx-fee">{c.planningFee}</p>
        </div>
      </section>

      <RelaxuryPress />

      {/* Closing */}
      <section className="rlx-section rlx-tide rlx-cta">
        <div className="rlx-shell">
          <h2 className="rlx-h2">Start planning your trip</h2>
          <p className="rlx-lead">Share a few details and Josie will be in touch.</p>
          <div className="rlx-actions">
            <Link className="rlx-btn" href={`${base}/plan-a-trip`}>
              {c.profileCta}
            </Link>
            <Link className="rlx-btn rlx-btn-outline" href={`${base}/contact`}>
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
