import Image from 'next/image'
import Link from 'next/link'
import type { MockAgent } from '@/lib/mock-data'
import { RELAXURY } from '@/sites/relaxury/content'
import { RelaxuryPress } from '@/sites/relaxury/components/RelaxuryPress'

/** Relaxury Travel by Josie: about page. */
export default function RelaxuryAbout({ agent }: { agent: MockAgent }) {
  const c = RELAXURY
  const base = `/t2/${agent.id}`
  const headshot = c.images.aboutPortrait ?? c.images.headshot ?? agent.avatar_url ?? null

  return (
    <>
      <section className="rlx-pagehead">
        <div className="rlx-shell">
          <h1 className="rlx-h1">About Josie</h1>
          <p className="rlx-lead">
            {c.advisor.name}, {c.advisor.title}. Based in {c.advisor.city}
          </p>
        </div>
      </section>

      <section className="rlx-section">
        <div className="rlx-shell rlx-split" style={{ alignItems: 'start' }}>
          <div className="rlx-img">
            <Image
              src={headshot ?? c.images.about}
              alt={headshot ? c.advisor.name : c.images.aboutAlt}
              fill
              priority
              sizes="(max-width: 720px) 100vw, 45vw"
            />
          </div>
          <div>
            {c.longBio.map((p) => (
              <p className="rlx-body" key={p.slice(0, 24)}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="rlx-section rlx-cream">
        <div className="rlx-shell rlx-split rlx-split-narrow">
          <h2 className="rlx-h2">Ask Josie about</h2>
          <ul className="rlx-list">
            {c.askAbout.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rlx-section">
        <div className="rlx-shell rlx-split rlx-split-narrow">
          <h2 className="rlx-h2">Q&amp;A</h2>
          <dl className="rlx-qa">
            {c.qa.map((item) => (
              <div key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="rlx-section rlx-mist">
        <div className="rlx-shell rlx-split rlx-split-narrow">
          <h2 className="rlx-h2">Credentials</h2>
          <dl className="rlx-details">
            <div>
              <dt>Host agency</dt>
              <dd>SmartFlyer affiliate</dd>
            </div>
            <div>
              <dt>Network</dt>
              <dd>Virtuoso member agency</dd>
            </div>
            <div>
              <dt>IATA</dt>
              <dd>{c.advisor.iata}</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{c.advisor.city}</dd>
            </div>
          </dl>
        </div>
      </section>

      <RelaxuryPress />

      <section className="rlx-section rlx-cream rlx-cta">
        <div className="rlx-shell">
          <h2 className="rlx-h2">Start planning your trip</h2>
          <p className="rlx-lead">{c.planningFee}</p>
          <div className="rlx-actions">
            <Link className="rlx-btn" href={`${base}/plan-a-trip`}>
              {c.profileCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
