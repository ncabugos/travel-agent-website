import Image from 'next/image'
import Link from 'next/link'
import { DISPLAY_FONT, LABEL_STYLE, NEAR_BLACK, PRIMARY_CTA_STYLE, SECONDARY_CTA_STYLE } from './tokens'

interface Props {
  label: string
  title: string
  body: string
  image: string
  primary: { href: string; label: string }
  secondary: { href: string; label: string }
}

/** Shared image hero for the audience landing pages (/for-advisors, /for-agencies). */
export function LandingHero({ label, title, body, image, primary, secondary }: Props) {
  return (
    <section
      className="eah-landing-hero"
      style={{
        position: 'relative', minHeight: '78dvh', display: 'flex', alignItems: 'flex-end',
        background: NEAR_BLACK, color: '#fff', overflow: 'hidden', padding: '160px 0 72px',
      }}
    >
      <Image src={image} alt="" fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center', zIndex: 0 }} />
      <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'rgba(11,10,9,0.55)', zIndex: 1 }} />
      <div className="eah-container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <p style={{ ...LABEL_STYLE, color: 'rgba(255,255,255,0.7)', marginBottom: '24px' }}>{label}</p>
        <h1 style={{
          fontFamily: DISPLAY_FONT, fontSize: 'clamp(40px, 5.6vw, 80px)', fontWeight: 300,
          letterSpacing: '-0.035em', lineHeight: 1.0, margin: '0 0 24px', maxWidth: '16ch',
        }}>
          {title}
        </h1>
        <p style={{ fontSize: '19px', lineHeight: 1.55, color: 'rgba(255,255,255,0.86)', maxWidth: '54ch', margin: '0 0 36px' }}>
          {body}
        </p>
        <div className="eah-landing-actions" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <Link href={primary.href} className="eah-cta-primary" style={PRIMARY_CTA_STYLE}>{primary.label}</Link>
          <Link href={secondary.href} className="eah-cta-secondary" style={{ ...SECONDARY_CTA_STYLE, color: '#fff' }}>{secondary.label}</Link>
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .eah-landing-hero { padding-top: 120px !important; padding-bottom: 48px !important; }
          .eah-landing-actions { flex-direction: column; align-items: stretch !important; }
          .eah-landing-actions a { width: 100%; }
        }
      `}</style>
    </section>
  )
}
