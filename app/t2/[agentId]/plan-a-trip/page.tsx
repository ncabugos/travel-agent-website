import { T2LeadForm } from '@/components/t2/T2LeadForm'
import { T2ExperienceGrid } from '@/components/t2/T2ExperienceGrid'
import { LidoPlanATrip } from '@/demos/lido-collective/pages/plan-a-trip'
import { getExclusiveExperiences } from '@/lib/collections'
import { getAgentProfile } from '@/lib/suppliers'
import { buildMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Image from 'next/image'
import RelaxuryPlanATrip from '@/sites/relaxury/pages/plan-a-trip'
import { RELAXURY, isRelaxury } from '@/sites/relaxury/content'

interface PageProps {
  params: Promise<{ agentId: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { agentId } = await params
  const agent = await getAgentProfile(agentId)
  if (!agent) return {}
  if (isRelaxury(agent)) {
    return buildMetadata({
      agent,
      title: 'Traveler Profile',
      description: `Fill out your traveler profile to start planning a trip with ${RELAXURY.advisor.name}. ${RELAXURY.planningFee}`,
      path: 'plan-a-trip',
    })
  }
  return buildMetadata({
    agent,
    title: 'Plan a Trip',
    description:
      'Tell us where you want to go. We’ll match you with the right hotels, cruises, and itineraries, and unlock Virtuoso perks on every booking.',
    path: 'plan-a-trip',
  })
}

export default async function PlanATripPage({ params }: PageProps) {
  const { agentId } = await params
  const isLido = agentId === 'lido-collective'

  if (!isLido) {
    const rlxAgent = await getAgentProfile(agentId)
    if (rlxAgent && isRelaxury(rlxAgent)) return <RelaxuryPlanATrip agent={rlxAgent} />
  }

  if (isLido) {
    const agent = await getAgentProfile(agentId)
    return <LidoPlanATrip agent={agent} />
  }

  const experiences = await getExclusiveExperiences()

  return (
    <>
      {/* Hero */}
      <section style={{ position: 'relative', height: 650, overflow: 'hidden' }}>
        <Image
          src="/media/hero images/four-seasons-sayan-hero.jpg"
          alt="Plan a trip"
          fill
          priority
          style={{ objectFit: 'cover' }}
          sizes="100vw"
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6))' }} />
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '0 24px',
          }}
        >
          <p className="t2-label" style={{ marginBottom: 12, color: 'var(--t2-accent)' }}>Start Your Journey</p>
          <h1 className="t2-heading t2-heading-xl" style={{ color: '#FFFFFF' }}>
            Plan a Trip
          </h1>
        </div>
      </section>

      {/* Lead Form */}
      <T2LeadForm
        agentId={agentId}
        heading="Let's Design Your Trip"
        subheading="Share your travel dreams with us. Our advisors will craft a bespoke itinerary tailored to your style, schedule, and budget."
      />

      {/* Experiences */}
      <T2ExperienceGrid experiences={experiences} />
    </>
  )
}
