import Link from 'next/link'
import type { MockAgent } from '@/lib/mock-data'
import { JsonLd, faqSchema } from '@/components/seo/JsonLd'
import { RELAXURY } from '@/sites/relaxury/content'
import { RELAXURY_FAQS } from '@/sites/relaxury/destinations'

/** Relaxury Travel by Josie: questions clients ask about working with her. */
export default function RelaxuryFaq({ agent }: { agent: MockAgent }) {
  const c = RELAXURY
  const base = `/t2/${agent.id}`

  return (
    <>
      <JsonLd data={faqSchema(RELAXURY_FAQS)} />

      <section className="rlx-pagehead">
        <div className="rlx-shell">
          <h1 className="rlx-h1">Common questions</h1>
          <p className="rlx-lead">What clients ask about working with {c.advisor.firstName}.</p>
        </div>
      </section>

      <section className="rlx-section">
        <div className="rlx-shell">
          <dl className="rlx-qa">
            {RELAXURY_FAQS.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="rlx-section rlx-tide rlx-cta">
        <div className="rlx-shell">
          <h2 className="rlx-h2">Start planning your trip</h2>
          <p className="rlx-lead">{c.planningFee}</p>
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
