/** Cruise type pages: /find-cruise/types/<slug>. Yachts have their own page at /yachts. */
export interface CruiseTypePage {
  /** URL slug, and the value matched in `cruise_lines.cruise_types`. */
  slug: string
  label: string
  heading: string
  intro: string
  description: string
  image: string
  alt: string
}

export const cruiseTypePath = (slug: string) => `find-cruise/types/${slug}`

export const CRUISE_TYPES: CruiseTypePage[] = [
  {
    slug: 'river',
    label: 'River Cruises',
    heading: 'The river cruise lines we book.',
    intro: 'Small ships that dock in the middle of town, on the Danube, the Rhine, the Douro and beyond.',
    description:
      'Compare luxury river cruise lines, including AmaWaterways, Uniworld, Viking and Scenic, and book through a Virtuoso travel advisor.',
    image: '/media/cruises/uniworld/uniworld-sunset-hero-2000.jpg',
    alt: 'River cruise ship on a wooded river at sunset',
  },
  {
    slug: 'ocean',
    label: 'Ocean Cruises',
    heading: 'The ocean cruise lines we book.',
    intro: 'Ocean voyages from a week in the Mediterranean to a full world cruise.',
    description:
      'Compare luxury ocean cruise lines, including Regent Seven Seas, Silversea, Seabourn and Explora Journeys, and book through a Virtuoso travel advisor.',
    image: '/media/cruises/regent-seven-seas/Regent-hero-Tahiti-2500.jpg',
    alt: 'Cruise ship anchored in the lagoon at Bora Bora',
  },
  {
    slug: 'expedition',
    label: 'Expedition Cruises',
    heading: 'The expedition cruise lines we book.',
    intro: 'Small ships with expert guides, built for places like Antarctica, the Arctic and the Galápagos.',
    description:
      'Compare expedition cruise lines, including Ponant, Lindblad, Silversea and Seabourn, and book through a Virtuoso travel advisor.',
    image: '/media/cruises/lindblad/lindblad-antarctica-1920x1000.jpg',
    alt: 'Expedition cruise in Antarctica',
  },
]
