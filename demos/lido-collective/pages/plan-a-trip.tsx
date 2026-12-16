import Image from 'next/image'
import { encodeContact } from '@/lib/obfuscate'
import type { MockAgent } from '@/lib/mock-data'
import { LidoContact, type LidoLocation } from '../components/LidoContact'

// The Lido Collective treats "Plan a Trip" as a proper agency contact page:
// a light enquiry surface with full contact channels and studio locations.
const LIDO_LOCATIONS: LidoLocation[] = [
  { city: 'New York', detail: '11 Howard Street, Soho · by appointment' },
  { city: 'London', detail: '5 Savile Row, Mayfair · by appointment' },
]

export function LidoPlanATrip({ agent }: { agent: MockAgent | null }) {
  return (
    <>
      <section className="lido-pat-hero">
        <Image
          src="/media/hero images/four-seasons-CapFerrat_garden-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover' }}
        />
        <div className="lido-pat-hero-scrim" />
        <div className="lido-pat-hero-copy">
          <h1 className="lido-display" style={{ fontSize: 'clamp(40px, 6vw, 78px)', color: '#EDEAE4', lineHeight: 1.02, margin: 0 }}>
            Let&apos;s begin the conversation.
          </h1>
        </div>
        <style>{`
          .lido-pat-hero { position: relative; height: clamp(420px, 60vh, 560px); overflow: hidden; }
          .lido-pat-hero-scrim {
            position: absolute; inset: 0;
            background: linear-gradient(to bottom, rgba(6,16,30,0.35), rgba(6,16,30,0.62));
          }
          .lido-pat-hero-copy {
            position: relative; z-index: 2; height: 100%;
            display: flex; flex-direction: column; justify-content: center; align-items: center;
            text-align: center; padding: 0 24px; max-width: 18ch; margin: 0 auto;
          }
        `}</style>
      </section>

      <LidoContact
        emailEncoded={encodeContact(agent?.email ?? 'hello@lidocollective.com')}
        phoneEncoded={encodeContact('+1 (212) 555-0117')}
        locations={LIDO_LOCATIONS}
        instagramUrl={agent?.instagram_url ?? 'https://www.instagram.com/lidocollective'}
      />
    </>
  )
}
