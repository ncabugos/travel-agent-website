import type { HotelProgramBenefit } from '@/lib/hotel-programs'

/** Numbered benefit grid shared by the hotel program and hotel detail pages. */
export function T3BenefitsGrid({ benefits }: { benefits: HotelProgramBenefit[] }) {
  return (
    <>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 'var(--t3-gap)',
          borderTop: '1px solid var(--t3-divider)',
          paddingTop: 'var(--t3-gap)',
        }}
        className="t3-benefits-grid"
      >
        {benefits.map((b, i) => (
          <div key={b.title}>
            <div
              style={{
                fontFamily: 'var(--t3-font-display)',
                fontSize: 28,
                fontWeight: 400,
                color: 'var(--t3-accent)',
                marginBottom: 12,
                letterSpacing: '-0.02em',
              }}
            >
              {String(i + 1).padStart(2, '0')}
            </div>
            <h3 className="t3-headline-md" style={{ marginBottom: 12, fontSize: 'clamp(18px, 1.6vw, 22px)' }}>
              {b.title}
            </h3>
            <p className="t3-body" style={{ fontSize: 'clamp(13.5px, 1vw, 14.5px)', margin: 0 }}>
              {b.description}
            </p>
          </div>
        ))}
      </div>
      <style>{`
        @media (max-width: 768px) {
          .t3-benefits-grid { grid-template-columns: 1fr !important; gap: var(--t3-gap-tight) !important; }
        }
      `}</style>
    </>
  )
}
