import Image from 'next/image'
import Link from 'next/link'
import { ProgramLogoGrid } from '@/components/hotel-programs/ProgramLogoGrid'
import { VideoEmbed } from '@/components/ui/VideoEmbed'
import type { HotelProgram } from '@/lib/hotel-programs'
import { EDEN, EDEN_TEAM } from '../content'

const serif = 'var(--font-serif)'
const sans  = 'var(--font-sans)'

/* ─── Social icon helpers ─── */
function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}
function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
    </svg>
  )
}
interface EdenAboutProps {
  agentId: string
  /** Tenant link base: empty on the vanity domain, `/frontend/{agentId}` on the platform. */
  base: string
  programs: HotelProgram[]
}

export function EdenAbout({ agentId, base, programs }: EdenAboutProps) {
  return (
    <main style={{ background: '#FAFAF8' }}>

      {/* ─── HERO ─── */}
      <div style={{ position: 'relative', height: '55vh', minHeight: '380px', overflow: 'hidden' }}>
        <Image
          src="/media/hotel-programs/peninsula/peninsula-brand-hero-2000.jpg"
          alt="About Eden"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center 60%' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(30,25,20,0.42)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <h1 style={{ fontFamily: serif, fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 300, color: '#fff', letterSpacing: '0.01em' }}>
            About Eden
          </h1>
        </div>
      </div>

      {/* ─── OUR STORY ─── */}
      <section style={{ padding: '80px 24px 72px', maxWidth: '860px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: serif, fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: '#1a1a1a', marginBottom: '18px' }}>
          Our Story
        </h2>
        <div style={{ width: '48px', height: '1px', background: '#b5945a', marginBottom: '32px' }} />
        <p style={{ fontFamily: sans, fontSize: '15px', lineHeight: '1.85', color: '#444', marginBottom: '20px' }}>
          John Oberacker and Kasra Esteghamat have been successful business partners for over 20 years. Their honesty and dedication has yielded them a large and loyal client base, and their energy and loyalty has produced a community of unlimited resources around the world. Their boutique luxury travel agency, Eden For Your World, is a natural extension of their passion for travel, and of their desire to share a lifetime of experiences with others around the globe.
        </p>
        <p style={{ fontFamily: sans, fontSize: '15px', lineHeight: '1.85', color: '#444', marginBottom: '20px' }}>
          John and Kasra are uniquely qualified to help their clients plan the perfect travel adventure because they are avid travelers themselves. From South America to Africa and everything in between, John and Kasra have personally experienced what makes for an enriching travel journey. They have visited 80+ countries, and have had a variety of spectacular experiences that they love to share with their clients. With John and Kasra's expertise, you can trust that the entire team at Eden has your best interests in mind with every detail they arrange.
        </p>
        <p style={{ fontFamily: sans, fontSize: '15px', lineHeight: '1.85', color: '#444', marginBottom: '40px' }}>
          Eden For Your World's goal is to reveal that Eden exists wherever you are… if you just have the right expert to help you find it.
        </p>
        <Link
          href={`${base}/contact`}
          style={{
            display: 'inline-block',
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
      </section>

      {/* ─── TEAM ─── */}
      <section style={{ padding: '72px 24px 80px', background: '#F5F4F0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: serif, fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: '#1a1a1a', textAlign: 'center', marginBottom: '60px' }}>
            Our Team
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '56px 40px' }}>
            {EDEN_TEAM.map(member => (
              <div key={member.name}>
                {/* Photo */}
                <div style={{ position: 'relative', width: '100%', paddingBottom: '110%', overflow: 'hidden', marginBottom: '20px', background: '#d8d5cf' }}>
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: 'cover', objectPosition: 'top' }}
                  />
                </div>
                {/* Info */}
                <h3 style={{ fontFamily: serif, fontSize: '22px', fontWeight: 400, color: '#1a1a1a', marginBottom: '4px' }}>
                  {member.name}
                </h3>
                <p style={{ fontFamily: sans, fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#b5945a', marginBottom: '10px', fontWeight: 600 }}>
                  {member.title}
                </p>
                <div style={{ width: '36px', height: '1px', background: '#ccc', marginBottom: '18px' }} />

                {/* Bio */}
                <p style={{ fontFamily: sans, fontSize: '14px', lineHeight: '1.82', color: '#555', marginBottom: '20px' }}>
                  {member.bio}
                </p>

                {/* Social icons */}
                <div style={{ display: 'flex', gap: '14px', color: '#444' }}>
                  {member.instagram && (
                    <a href={member.instagram} target="_blank" rel="noopener" className="social-link">
                      <InstagramIcon />
                    </a>
                  )}
                  {member.email && (
                    <a href={`mailto:${member.email}`} className="social-link">
                      <MailIcon />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── VIRTUOSO + VIDEO ─── */}
      <section style={{ padding: '80px 24px', maxWidth: '1160px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '72px', alignItems: 'center' }} className="virtuoso-grid">
          {/* Left — Virtuoso copy */}
          <div>
            <h2 style={{ fontFamily: serif, fontSize: 'clamp(1.5rem, 2.8vw, 2.2rem)', fontWeight: 300, color: '#1a1a1a', lineHeight: 1.35, marginBottom: '20px' }}>
              Eden for Your World is a proud member of the Virtuoso Travel Network
            </h2>
            <div style={{ width: '40px', height: '1px', background: '#b5945a', marginBottom: '24px' }} />
            <p style={{ fontFamily: sans, fontSize: '14px', lineHeight: '1.85', color: '#555', marginBottom: '28px' }}>
              Virtuoso is the leading international luxury travel network, connecting discerning travellers with the world's finest hotels, cruise lines, tour operators, and more. As a Virtuoso agency, Eden For Your World has access to exclusive amenities, upgrades, and perks that independent agencies simply cannot match.
            </p>
            <div style={{ marginTop: '12px' }}>
              <Image
                src={EDEN.virtuoso}
                alt="Virtuoso Member"
                width={160}
                height={72}
                style={{ objectFit: 'contain' }}
              />
            </div>
          </div>

          {/* Right — YouTube embed */}
          <VideoEmbed
            youtubeId="ctwHnGhZCik"
            posterSrc={EDEN.youtubeBg}
            posterAlt="Eden For Your World — Luxury Travel"
            aspectRatio="4/5"
          />
        </div>
      </section>

      {/* ─── WHAT THIS MEANS FOR OUR CLIENTS ─── */}
      <section style={{ padding: '60px 24px 80px', background: '#F5F4F0' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: serif, fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 300, color: '#1a1a1a', textAlign: 'center', marginBottom: '56px' }}>
            What this Means for Our Clients
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }} className="benefits-grid">
            {[
              {
                image: EDEN.destinationsCard,
                title: 'Special Experiences',
                desc: 'VIP recognition and behind the scenes access to unique travel opportunities.',
              },
              {
                image: EDEN.hotelsCard,
                title: 'Hotel & Resort Benefits',
                desc: 'Preferred rates, room upgrades, and exclusive Virtuoso amenities like early check-in/checkout and daily breakfast for two at select properties.',
              },
              {
                image: EDEN.cruisesCard,
                title: 'Cruising Benefits',
                desc: 'Special perks for your time at sea, including shipboard credit, exclusive shore excursions and dedicated onboard hosts.',
              },
            ].map(item => (
              <div key={item.title}>
                <div style={{ position: 'relative', width: '100%', paddingBottom: '75%', overflow: 'hidden', marginBottom: '24px' }}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <h3 style={{ fontFamily: serif, fontSize: 'clamp(1.2rem, 2vw, 1.6rem)', fontWeight: 300, color: '#1a1a1a', marginBottom: '14px' }}>
                  {item.title}
                </h3>
                <div style={{ width: '32px', height: '1px', background: '#aaa', marginBottom: '14px' }} />
                <p style={{ fontFamily: sans, fontSize: '14px', lineHeight: '1.8', color: '#555' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EXCLUSIVE HOTEL PROGRAMS ─── */}
      <section style={{ padding: '72px 24px 80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '48px' }}>
            <h2 style={{ fontFamily: serif, fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 300, color: '#1a1a1a', marginBottom: '16px' }}>
              Exclusive Hotel Programs
            </h2>
            <div style={{ width: '48px', height: '1px', background: '#b5945a', marginBottom: '16px' }} />
            <p style={{ fontFamily: sans, fontSize: '14px', color: '#777', maxWidth: '540px', lineHeight: '1.8' }}>
              Click any programme to see the full list of benefits available to our clients.
            </p>
          </div>
          <ProgramLogoGrid programs={programs} agentId={agentId} base={base} />
        </div>
      </section>

      {/* Responsive overrides */}
      <style>{`
        .social-link {
          color: #444;
          transition: color 0.2s;
          text-decoration: none;
        }
        .social-link:hover {
          color: #b5945a;
        }
        @media (max-width: 900px) {
          .virtuoso-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .benefits-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .benefits-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

    </main>
  )
}
