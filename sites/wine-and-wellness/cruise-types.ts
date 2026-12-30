/**
 * Cruise types for the menu and footer. Each links to its chapter on /find-cruise,
 * so `slug` must match a chapter `id` in `cruise-chapters.ts`.
 */
export const CRUISE_TYPES = [
  { slug: 'yacht', label: 'Yachts' },
  { slug: 'river', label: 'River Cruises' },
  { slug: 'ocean', label: 'Ocean Cruises' },
  { slug: 'expedition', label: 'Expedition Cruises' },
]

export const cruiseTypePath = (slug: string) => `find-cruise#${slug}`
