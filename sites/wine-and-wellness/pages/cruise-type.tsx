import Image from 'next/image'
import { getCruiseLines } from '@/lib/cruise-lines'
import type { AgentProfile } from '@/lib/suppliers'
import { T2CruisePartnersGrid } from '@/components/t2/T2CruisePartnersGrid'
import { T2LeadForm } from '@/components/t2/T2LeadForm'
import { withCruisePhotos } from '@/sites/wine-and-wellness/supplier-photos'
import type { CruiseTypePage } from '@/sites/wine-and-wellness/cruise-types'

/** One cruise type: same hero as /find-cruise, then only the lines of that type. */
export default async function CruiseTypePageView({ agent, type }: { agent: AgentProfile; type: CruiseTypePage }) {
  const lines = await getCruiseLines(type.slug)

  return (
    <>
      <section style={{ position: 'relative', height: 560, overflow: 'hidden' }}>
        <Image src={type.image} alt={type.alt} fill priority style={{ objectFit: 'cover' }} sizes="100vw" />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6))' }} />
        <div
          style={{
            position: 'relative', zIndex: 2, height: '100%',
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
            textAlign: 'center', padding: '0 24px',
          }}
        >
          <h1 className="t2-heading t2-heading-xl" style={{ color: '#FFFFFF' }}>{type.label}</h1>
          <p style={{ fontFamily: 'var(--t2-font-sans)', fontSize: 16, color: 'rgba(255,255,255,0.85)', maxWidth: 560, marginTop: 16 }}>
            {type.intro}
          </p>
        </div>
      </section>

      {/* The card badge shows the first type, so list only this page's type. */}
      <T2CruisePartnersGrid
        agentId={agent.id}
        lines={lines.map((line) => ({ ...withCruisePhotos(line, agent), cruise_types: [type.slug] }))}
        eyebrow={type.label}
        heading={type.heading}
      />

      <T2LeadForm
        agentId={agent.id}
        heading="Plan Your Next Cruise"
        subheading="Tell us where and when you'd like to sail. We'll match the line and itinerary to your trip."
      />
    </>
  )
}
