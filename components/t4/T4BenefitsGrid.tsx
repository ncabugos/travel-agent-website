import type { HotelProgramBenefit } from '@/lib/hotel-programs'

/** Numbered benefit grid shared by the hotel program and hotel detail pages. */
export function T4BenefitsGrid({ benefits }: { benefits: HotelProgramBenefit[] }) {
  return (
    <>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          columnGap: 80,
          rowGap: 56,
          borderTop: '1px solid var(--t4-divider)',
          paddingTop: 56,
        }}
        className="t4-benefits-grid"
      >
        {benefits.map((b, i) => (
          <div key={b.title}>
            <div
              style={{
                fontFamily: 'var(--t4-font-display)',
                fontSize: 44,
                fontWeight: 300,
                color: 'var(--t4-accent)',
                marginBottom: 16,
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              {String(i + 1).padStart(2, '0')}
            </div>
            <h3
              className="t4-headline-md"
              style={{ marginBottom: 12, fontSize: 'clamp(20px, 1.8vw, 24px)' }}
            >
              {b.title}
            </h3>
            <p className="t4-body" style={{ margin: 0 }}>
              {b.description}
            </p>
          </div>
        ))}
      </div>
      <style>{`
        @media (max-width: 700px) {
          .t4-benefits-grid { grid-template-columns: 1fr !important; row-gap: 40px !important; }
        }
      `}</style>
    </>
  )
}
