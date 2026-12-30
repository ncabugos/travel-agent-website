import { getCruiseLines } from '@/lib/cruise-lines'
import { FindCruiseClient } from '@/components/t2/FindCruiseClient'
import { getCruiseCollections } from '@/lib/cruise-itineraries'
import { T2CruiseCollectionLinks } from '@/components/t2/T2CruiseSections'
import { T2CruisePartnersGrid } from '@/components/t2/T2CruisePartnersGrid'
import { T2LeadForm } from '@/components/t2/T2LeadForm'
import { getAgentProfile } from '@/lib/suppliers'
import { featureAllowed, type Tier } from '@/lib/tier-features'
import { buildMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Image from 'next/image'
import FindCruiseView from '@/sites/wine-and-wellness/pages/find-cruise'
import { LidoFindCruise } from '@/demos/lido-collective/pages/find-cruise'

interface PageProps {
  params: Promise<{ agentId: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { agentId } = await params
  const agent = await getAgentProfile(agentId)
  if (!agent) return {}
  return buildMetadata({
    agent,
    title: 'Luxury Cruises',
    description:
      'Ocean, river, and expedition cruises with exclusive amenities: onboard credits, private receptions, and curated shore excursions through your Virtuoso advisor.',
    path: 'find-cruise',
  })
}

export default async function FindCruisePage({ params }: PageProps) {
  const { agentId } = await params

  // ── The Lido Collective — bespoke white-theme cruise ("Voyages") page ──────
  if (agentId === 'lido-collective') {
    return <LidoFindCruise agentId={agentId} />
  }

  // ── Wine & Wellness Travel — four chapters by type of ship ─────────────────
  const agent = await getAgentProfile(agentId)
  if (agent?.bespoke_layout === 'wwt') return <FindCruiseView agent={agent} />

  const [allCruises, collections] = await Promise.all([
    getCruiseLines(),
    getCruiseCollections(agentId),
  ])

  // Entitlement-aware split:
  //   Base plan → curated T2CruisePartnersGrid (non-searchable list of
  //               preferred lines, each linking to a brand-detail page).
  //   Growth+ tier OR directories module → searchable FindCruiseClient.
  const isStarter = !featureAllowed(
    agent?.tier as Tier | null | undefined,
    agent?.active_modules,
    'searchable-cruises',
  )

  if (isStarter) {
    return (
      <>
        {/* Hero */}
        <section style={{ position: 'relative', height: 650, overflow: 'hidden' }}>
          <Image
            src="/media/cruises/regent-seven-seas/Regent-hero-Tahiti-2500.jpg"
            alt="Our Cruise Partners"
            fill
            priority
            style={{ objectFit: 'cover' }}
            sizes="100vw"
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6))' }} />
          <div
            style={{
              position: 'relative', zIndex: 2, height: '100%',
              display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
              textAlign: 'center', padding: '0 24px',
            }}
          >
            <p className="t2-label" style={{ marginBottom: 12, color: 'var(--t2-accent)' }}>Ocean · River · Yacht</p>
            <h1 className="t2-heading t2-heading-xl" style={{ color: '#FFFFFF' }}>Our Cruise Partners</h1>
            <p style={{ fontFamily: 'var(--t2-font-sans)', fontSize: 16, color: 'rgba(255,255,255,0.8)', maxWidth: 520, marginTop: 16 }}>
              A curated set of Virtuoso-preferred cruise lines — each with meaningful onboard perks for our clients.
            </p>
          </div>
        </section>

        <T2CruiseCollectionLinks collections={collections} agentId={agentId} />

        {/* Curated cruise partners */}
        <T2CruisePartnersGrid
          agentId={agentId}
          lines={allCruises}
          eyebrow="Preferred Cruise Partners"
          heading="The cruise lines we book."
          subheading="Every line below carries Virtuoso-preferred status — which unlocks shipboard credit, complimentary shore events, and priority embarkation when booked through us."
        />

        {/* Lead Form */}
        <T2LeadForm
          agentId={agentId}
          heading="Plan Your Next Cruise"
          subheading="Tell us where and when you'd like to sail — we'll match the line and itinerary and stack every perk available to you."
        />
      </>
    )
  }

  // Growth / Custom / Agency — searchable directory.
  return (
    <>
      {/* Hero */}
      <section style={{ position: 'relative', height: 650, overflow: 'hidden' }}>
        <Image
          src="/media/cruises/regent-seven-seas/Regent-hero-Tahiti-2500.jpg"
          alt="Find a Cruise"
          fill
          priority
          style={{ objectFit: 'cover' }}
          sizes="100vw"
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6))' }} />
        <div
          style={{
            position: 'relative', zIndex: 2, height: '100%',
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
            textAlign: 'center', padding: '0 24px',
          }}
        >
          <p className="t2-label" style={{ marginBottom: 12, color: 'var(--t2-accent)' }}>Ocean · River · Yacht</p>
          <h1 className="t2-heading t2-heading-xl" style={{ color: '#FFFFFF' }}>Find a Cruise</h1>
          <p style={{ fontFamily: 'var(--t2-font-sans)', fontSize: 16, color: 'rgba(255,255,255,0.8)', maxWidth: 520, marginTop: 16 }}>
            From intimate river barges to grand ocean liners and ultra-luxury yachts — discover the world by sea.
          </p>
        </div>
      </section>

      <T2CruiseCollectionLinks collections={collections} agentId={agentId} />

      {/* Cruise browser */}
      <section className="t2-section">
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h2 className="t2-heading t2-heading-lg">Our Luxury Cruise Partners</h2>
          <p className="t2-body t2-body-center" style={{ marginTop: 12 }}>
            We partner with the world&apos;s finest cruise lines to bring you exclusive Virtuoso perks, onboard credits, and VIP experiences.
          </p>
        </div>
        <FindCruiseClient agentId={agentId} allCruises={allCruises} />
      </section>
    </>
  )
}
