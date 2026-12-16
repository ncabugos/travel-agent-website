import type { MockAgent } from '@/lib/mock-data'
import { RELAXURY } from '@/sites/relaxury/content'
import { RelaxuryTravelerProfileForm } from '@/sites/relaxury/components/RelaxuryTravelerProfileForm'

/** Relaxury Travel by Josie: traveler profile (the start planning page). */
export default function RelaxuryPlanATrip({ agent }: { agent: MockAgent }) {
  const c = RELAXURY

  return (
    <>
      <section className="rlx-pagehead">
        <div className="rlx-shell">
          <h1 className="rlx-h1">Traveler profile</h1>
          <p className="rlx-lead">
            Tell {c.advisor.firstName} about your trip. She will review your answers and schedule a complimentary
            intake call.
          </p>
          <p className="rlx-fee">{c.planningFee}</p>
        </div>
      </section>

      <section className="rlx-section">
        <div className="rlx-shell">
          <RelaxuryTravelerProfileForm agentId={agent.id} agencyName={agent.agency_name} />
        </div>
      </section>
    </>
  )
}
