import Image from 'next/image'
import Link from 'next/link'
import { ProgramLogoGrid } from '@/components/hotel-programs/ProgramLogoGrid'
import type { HotelProgram } from '@/lib/hotel-programs'

/**
 * About page for a `frontend` account, built only from the account's own
 * record: agency name, bio, photo. Sections with nothing to show are left out.
 */

const serif = 'var(--font-serif)'
const sans  = 'var(--font-sans)'

interface DefaultAboutProps {
  agentId: string
  /** Tenant link base: empty on the vanity domain, `/frontend/{agentId}` on the platform. */
  base: string
  agencyName: string
  fullName?: string | null
  bio?: string | null
  tagline?: string | null
  photoUrl?: string | null
  programs: HotelProgram[]
}

export function DefaultAbout({
  agentId,
  base,
  agencyName,
  fullName,
  bio,
  tagline,
  photoUrl,
  programs,
}: DefaultAboutProps) {
  const paragraphs = (bio ?? '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)
  const story = paragraphs.length > 0
    ? paragraphs
    : [tagline ?? `${agencyName} plans luxury travel with preferred benefits at the world's finest hotels.`]

  return (
    <main style={{ background: '#fff' }}>
      <div style={{ position: 'relative', height: '55vh', minHeight: '380px', overflow: 'hidden' }}>
        <Image
          src="/media/hotel-programs/peninsula/peninsula-brand-hero-2000.jpg"
          alt={`About ${agencyName}`}
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center 60%' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(30,25,20,0.42)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 24px' }}>
          <h1 style={{ fontFamily: serif, fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 300, color: '#fff', letterSpacing: '0.01em', textAlign: 'center' }}>
            About {agencyName}
          </h1>
        </div>
      </div>

      <section
        className="default-about-story"
        style={{
          padding: '80px 24px 72px',
          maxWidth: photoUrl ? '1080px' : '860px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: photoUrl ? '320px 1fr' : '1fr',
          gap: '64px',
          alignItems: 'start',
        }}
      >
        {photoUrl && (
          <div style={{ position: 'relative', aspectRatio: '4 / 5', overflow: 'hidden' }}>
            <Image
              src={photoUrl}
              alt={fullName ?? agencyName}
              fill
              sizes="(max-width: 900px) 100vw, 320px"
              style={{ objectFit: 'cover' }}
            />
          </div>
        )}
        <div>
          <h2 style={{ fontFamily: serif, fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: '#1a1a1a', marginBottom: '18px' }}>
            Our Story
          </h2>
          <div style={{ width: '48px', height: '1px', background: '#b5945a', marginBottom: '32px' }} />
          {story.map((text, i) => (
            <p key={i} style={{ fontFamily: sans, fontSize: '15px', lineHeight: '1.85', color: '#444', marginBottom: '20px' }}>
              {text}
            </p>
          ))}
          <Link
            href={`${base}/contact`}
            style={{
              display: 'inline-block',
              marginTop: '20px',
              padding: '14px 36px',
              background: 'linear-gradient(135deg, #b5945a, #c9a96e)',
              color: '#fff',
              fontFamily: sans,
              fontSize: '10px',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              borderRadius: '2px',
            }}
          >
            Start Planning
          </Link>
        </div>
      </section>

      {programs.length > 0 && (
        <section style={{ padding: '72px 24px 96px', background: '#F5F4F0' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: serif, fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: '#1a1a1a', marginBottom: '18px' }}>
              Exclusive Hotel Programs
            </h2>
            <div style={{ width: '48px', height: '1px', background: '#b5945a', marginBottom: '16px' }} />
            <p style={{ fontFamily: sans, fontSize: '14px', color: '#777', maxWidth: '540px', lineHeight: '1.8', marginBottom: '48px' }}>
              Select a program to see the benefits available to our clients.
            </p>
            <ProgramLogoGrid programs={programs} agentId={agentId} base={base} />
          </div>
        </section>
      )}

      <style>{`
        @media (max-width: 900px) {
          .default-about-story {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </main>
  )
}
