import Image from 'next/image'
import { getAgentProfile } from '@/lib/suppliers'
import { notFound } from 'next/navigation'
import { EDEN_ADDRESS, EDEN_FALLBACK_EMAIL, EDEN_PHONE, showsEdenContent } from '@/sites/eden/content'
import { ContactForm } from '@/components/contact/ContactForm'
import { JsonLd, contactPageSchema } from '@/components/seo/JsonLd'

interface PageProps {
  params: Promise<{ agentId: string }>
  /**
   * Optional `?hotel=<name>` arrives when the visitor reached this page
   * from a hotel detail page's Enquire button. We forward it through to
   * ContactForm so the form shows context + the advisor email is tagged.
   */
  searchParams?: Promise<{ hotel?: string }>
}

// Reads ?hotel= from the link, so this page can't use the layout's cache.
export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: PageProps) {
  const { agentId } = await params
  const agent = await getAgentProfile(agentId)
  if (!agent) return { title: 'Contact' }
  const { buildMetadata, getSeoFacts } = await import('@/lib/seo')
  const facts = getSeoFacts(agent)
  const isVirtuoso = (facts.memberOf ?? []).some((m) => m.name === 'Virtuoso')
  return buildMetadata({
    agent,
    title: 'Contact Us | Plan Your Trip',
    description:
      `Start planning your bespoke luxury journey. Speak with ${
        isVirtuoso ? 'a Virtuoso advisor' : 'an advisor'
      } at ${agent.agency_name}` +
      (agent.phone ? ` — call ${agent.phone}` : '') +
      ' or request a private consultation.',
    path: 'contact',
    ogTitle: `Plan Your Luxury Journey | ${agent.agency_name}`,
  })
}

const serif = 'var(--font-serif)'
const sans  = 'var(--font-sans)'

export default async function ContactPage({ params, searchParams }: PageProps) {
  const { agentId } = await params
  const { hotel } = (await searchParams) ?? {}
  const agent = await getAgentProfile(agentId)
  if (!agent) notFound()

  const eden    = showsEdenContent(agent)
  const phone   = agent.phone ?? (eden ? EDEN_PHONE : null)
  const email   = agent.email ?? (eden ? EDEN_FALLBACK_EMAIL : null)
  const address = agent.address ?? (eden ? EDEN_ADDRESS : null)

  return (
    <main style={{ background: 'var(--cream)' }}>
      <JsonLd data={contactPageSchema(agent)} />

      {/* Page Banner */}
      <div className="contact-hero" style={{ position: 'relative', height: '50vh', minHeight: '340px', overflow: 'hidden' }}>
        <Image src="/media/hero images/four-seasons-CapFerrat_garden-hero.jpg" alt="Travel planning" fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center 50%' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,18,16,0.6)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px' }}>
          <h1 style={{ fontFamily: serif, fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 300, color: '#FFFFFF', lineHeight: 1.1 }}>Plan Your Journey</h1>
        </div>
      </div>

      {/* Two-column layout */}
      <section className="contact-section">
        <div className="contact-grid">

          {/* Contact Info */}
          <div>
            <p style={{ fontFamily: sans, fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '20px' }}>Reach Us</p>
            <h2 style={{ fontFamily: serif, fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', fontWeight: 300, color: 'var(--charcoal)', lineHeight: 1.25, marginBottom: '36px' }}>
              We&apos;d love to hear<br />about your dream trip.
            </h2>
            <div style={{ width: '32px', height: '1px', background: 'var(--gold)', marginBottom: '36px' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {phone && (
              <InfoItem label="Phone">
                <a href={`tel:${phone.replace(/\D/g, '')}`} style={{ fontFamily: sans, fontSize: '15px', color: 'var(--charcoal)', textDecoration: 'none' }}>{phone}</a>
              </InfoItem>
              )}
              {email && (
              <InfoItem label="Email">
                <a href={`mailto:${email}`} style={{ fontFamily: sans, fontSize: '15px', color: 'var(--charcoal)', textDecoration: 'none' }}>{email}</a>
              </InfoItem>
              )}
              {address && (
              <InfoItem label="Mailing Address">
                <p style={{ fontFamily: sans, fontSize: '14px', color: 'var(--charcoal)', lineHeight: '1.6', margin: 0 }}>{address}</p>
              </InfoItem>
              )}
              {eden && (
              <InfoItem label="Hours">
                <p style={{ fontFamily: sans, fontSize: '14px', color: 'var(--charcoal)', lineHeight: '1.6', margin: 0 }}>
                  Monday – Friday: 9am – 6pm PT<br />By appointment on weekends
                </p>
              </InfoItem>
              )}
            </div>
          </div>

          {/* Form */}
          <ContactForm agentId={agentId} hotel={hotel} advisors={eden ? undefined : []} />
        </div>
      </section>

      <style>{`
        .contact-hero { height: 50vh; min-height: 340px; }
        .contact-section { padding: 100px 24px 120px; }
        .contact-grid {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1.6fr;
          gap: 80px;
          align-items: start;
        }
        @media (max-width: 900px) {
          .contact-section { padding: 64px 20px 80px; }
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 48px;
          }
        }
        @media (max-width: 600px) {
          .contact-hero { height: 42vh; min-height: 280px; }
          .contact-section { padding: 48px 18px 64px; }
          .contact-grid { gap: 40px; }
        }
      `}</style>
    </main>
  )
}

function InfoItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: '9px', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '6px' }}>{label}</p>
      {children}
    </div>
  )
}
