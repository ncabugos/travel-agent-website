import Image from 'next/image'
import type { MockAgent } from '@/lib/mock-data'
import { RELAXURY } from '@/lib/sites/relaxury'

const absolute = (url: string) => (/^https?:\/\//i.test(url) ? url : `https://${url}`)

/**
 * Relaxury Travel by Josie: contact page. Inquiries go to her TravelJoy
 * questionnaire, so there is no native form here.
 */
export default function RelaxuryContact({ agent, hotel }: { agent: MockAgent; hotel?: string }) {
  const c = RELAXURY

  return (
    <>
      <section className="rlx-pagehead">
        <div className="rlx-shell">
          <h1 className="rlx-h1">Contact</h1>
          <p className="rlx-lead">
            {hotel
              ? `Interested in ${hotel}? Complete the trip questionnaire and Josie will be in touch.`
              : 'Complete the trip questionnaire and Josie will be in touch.'}
          </p>
          <div className="rlx-actions">
            <a className="rlx-btn" href={c.inquiryUrl} target="_blank" rel="noopener noreferrer">
              Start planning
            </a>
          </div>
        </div>
      </section>

      <section className="rlx-section">
        <div className="rlx-shell rlx-split">
          <div>
            <h2 className="rlx-h2">{c.advisor.name}</h2>
            <hr className="rlx-rule" />
            <dl className="rlx-details">
              {agent.email && (
                <div>
                  <dt>Email</dt>
                  <dd><a className="rlx-link" href={`mailto:${agent.email}`}>{agent.email}</a></dd>
                </div>
              )}
              {agent.phone && (
                <div>
                  <dt>Phone</dt>
                  <dd><a className="rlx-link" href={`tel:${agent.phone.replace(/[^\d+]/g, '')}`}>{agent.phone}</a></dd>
                </div>
              )}
              <div>
                <dt>Based in</dt>
                <dd>{c.advisor.city}</dd>
              </div>
              <div>
                <dt>Planning fee</dt>
                <dd>{c.planningFee}</dd>
              </div>
              {agent.instagram_url && (
                <div>
                  <dt>Instagram</dt>
                  <dd>
                    <a className="rlx-link" href={absolute(agent.instagram_url)} target="_blank" rel="noopener noreferrer">
                      @{agent.instagram_url.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/+$/, '')}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
          <div className="rlx-img wide">
            <Image src={c.images.contact} alt={c.images.contactAlt} fill sizes="(max-width: 720px) 100vw, 45vw" />
          </div>
        </div>
      </section>
    </>
  )
}
