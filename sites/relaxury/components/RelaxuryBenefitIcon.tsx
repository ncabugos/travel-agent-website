/**
 * Line icons for "What you get", drawn from the logo: the Seal's double ring,
 * thin teal strokes and the four-point star. Decorative, so hidden from
 * screen readers.
 */
const STAR = 'M0-1Q.14-.14 1 0 .14.14 0 1-.14.14-1 0-.14-.14 0-1Z'

/** `star` is [x, y, radius] on the 72 x 72 artboard. */
const ICONS = {
  // Price tag
  rates: { d: ['M37 21.5H49.5a1 1 0 0 1 1 1V35L35.6 49.9a2 2 0 0 1-2.8 0L22.1 39.2a2 2 0 0 1 0-2.8Z', 'M46.8 27.2a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z'], star: [35, 37, 4.8] },
  // Bed
  upgrades: { d: ['M21.5 34V50', 'M21.5 46.5H50.5', 'M50.5 50V43a4 4 0 0 0-4-4H21.5', 'M25 39v-1.5a2.5 2.5 0 0 1 2.5-2.5H32a2.5 2.5 0 0 1 2.5 2.5V39'], star: [42, 27, 5.4] },
  // Cup and saucer
  breakfast: { d: ['M24.5 33.5H44.5V38a8.5 8.5 0 0 1-8.5 8.5H33A8.5 8.5 0 0 1 24.5 38Z', 'M44.5 35.5H46.5a3.75 3.75 0 0 1 0 7.5H43', 'M22.5 50.5H46.5'], star: [34.5, 25.5, 4.8] },
  // Credit card
  credits: { d: ['M23.5 26.5H48.5a2 2 0 0 1 2 2V44.5a2 2 0 0 1-2 2H23.5a2 2 0 0 1-2-2V28.5a2 2 0 0 1 2-2Z', 'M21.5 32H50.5', 'M26 41.5H34'], star: [43.5, 39.5, 4.2] },
  // Concierge bell
  recognition: { d: ['M23.5 45.5a12.5 12.5 0 0 1 25 0Z', 'M21.5 49.5H50.5', 'M36 33V30.5'], star: [36, 24.5, 5] },
} satisfies Record<string, { d: string[]; star: [number, number, number] }>

export type RelaxuryBenefitIconName = keyof typeof ICONS

export function RelaxuryBenefitIcon({ name }: { name: RelaxuryBenefitIconName }) {
  const { d, star: [x, y, r] } = ICONS[name]
  return (
    <svg className="rlx-benefit-icon" viewBox="0 0 72 72" fill="none" aria-hidden="true">
      <circle cx="36" cy="36" r="35.25" stroke="#6E929A" />
      <circle cx="36" cy="36" r="31.5" stroke="#A7BEC3" />
      <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        {d.map((path) => (
          <path key={path} d={path} />
        ))}
      </g>
      <path fill="currentColor" d={STAR} transform={`translate(${x} ${y}) scale(${r})`} />
    </svg>
  )
}
