import Link from 'next/link'
import type { AgencyAdvisor } from '@/lib/agency-advisors'
import { LidoAdvisorsDirectory } from '../components/LidoAdvisorsDirectory'

export function LidoAdvisors({ agentId, base, advisors }: { agentId: string; base: string; advisors: AgencyAdvisor[] }) {
  return (
    <div style={{ background: 'var(--lido-bg)', color: 'var(--lido-text)' }}>
      <div style={{ height: 'clamp(96px, 12vh, 150px)' }} aria-hidden />
      <LidoAdvisorsDirectory
        agentId={agentId}
        advisors={advisors}
        eyebrow="The Collective"
        heading="Meet the advisors."
        subheading="Click any profile to see their specialties, the destinations they know personally, and to reach out directly."
      />
      <section className="lido-band-grey">
        <div className="lido-section" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: 640, margin: '0 auto' }}>
            <p className="lido-eyebrow" style={{ marginBottom: 18 }}>Not sure who to ask for?</p>
            <h2 className="lido-display" style={{ fontSize: 'clamp(34px, 5vw, 52px)', marginBottom: 22 }}>
              Start with a note. We&apos;ll route you.
            </h2>
            <p className="lido-body" style={{ fontSize: 16, margin: '0 auto 36px', maxWidth: 520 }}>
              Tell us the trip you&apos;re imagining. We&apos;ll pair you with the right specialist and have them reach
              out personally, usually within one business day.
            </p>
            <Link href={`${base}/contact`} className="lido-btn-fill">Start a Conversation</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
