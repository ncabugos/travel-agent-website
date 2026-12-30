import type { CruiseBenefit, CruiseLine } from '@/lib/cruise-lines'
import type { PrivateJourney } from '@/lib/private-journeys'
import { CRUISE_BENEFIT_PHOTOS } from './cruise-benefit-photos'

/**
 * Photos Nick chose for Wine & Wellness Travel. `cruise_lines` and
 * `private_journeys` are shared by every advisor, so these replace the shared
 * photos here instead of in the database. Sources are in NOTES.md.
 */
interface AgentLayout { bespoke_layout?: string | null }

const CRUISES = '/sites/wine-and-wellness/cruises'
const FS_JET = '/media/private-jets/four-seasons-private-jet'

const CRUISE_PHOTOS: Record<string, Pick<CruiseLine, 'hero_image_url' | 'slider_images'>> = {
  windstar: {
    hero_image_url: `${CRUISES}/windstar-tahiti-yachts.jpg`,
    slider_images: [
      `${CRUISES}/windstar-tahiti-yachts.jpg`,
      `${CRUISES}/windstar-wind-surf-santorini.jpg`,
      `${CRUISES}/windstar-yacht-sunset.jpg`,
      `${CRUISES}/windstar-wind-surf-at-sea.jpg`,
    ],
  },
  'star-clippers': {
    hero_image_url: `${CRUISES}/star-clippers-royal-clipper-sailing.jpg`,
    slider_images: [
      `${CRUISES}/star-clippers-twin-ships.jpg`,
      `${CRUISES}/star-clippers-royal-clipper-cliffs.jpg`,
      `${CRUISES}/star-clippers-deck-golden-hour.jpg`,
      '/media/cruises/star-clippers/star_clippers-hero_v2-2000.jpg',
    ],
  },
}

/** Photos inside a cruise line's page, by the name on each card. The copy stays in the database. */
const CRUISE_CARD_PHOTOS: Record<string, Record<string, string>> = {
  'star-clippers': {
    'Royal Clipper': `${CRUISES}/star-clippers-royal-clipper.jpg`,
    'Star Clipper': `${CRUISES}/star-clippers-star-clipper.jpg`,
    'Star Flyer': `${CRUISES}/star-clippers-star-flyer.jpg`,
    'The Caribbean': `${CRUISES}/star-clippers-caribbean-beach.jpg`,
    'Life Under Sail': `${CRUISES}/star-clippers-bowsprit.jpg`,
    'Watersports & Hidden Coves': `${CRUISES}/star-clippers-snorkel.jpg`,
    'The Grenadines': `${CRUISES}/star-clippers-royal-clipper-cliffs.jpg`,
    'The Greek Isles': `${CRUISES}/star-clippers-greek-fortress.jpg`,
    'The Riviera & Corsica': `${CRUISES}/star-clippers-bandol.jpg`,
  },
  scenic: { 'Scenic Eclipse II': `${CRUISES}/scenic-eclipse-ii-sunset.jpg` },
  lindblad: { 'National Geographic Explorer': `${CRUISES}/lindblad-national-geographic-explorer.jpg` },
  'holland-america': { 'Nieuw Statendam': `${CRUISES}/holland-america-nieuw-statendam.jpg` },
}

const JOURNEY_PHOTOS: Record<string, Pick<PrivateJourney, 'hero_image_url' | 'card_image_url' | 'slider_images'>> = {
  'four-seasons-private-jet': {
    hero_image_url: `${FS_JET}/new-world-icons/jet/window-drink-inflight-SPREAD.jpg`,
    card_image_url: `${FS_JET}/african-wonders/jet/guests-boarding-jet-greeting.jpg`,
    // The gallery is headed "The cabin.", so keep these to life on board.
    slider_images: [
      `${FS_JET}/international-intrigue/jet/guest-relaxing-in-cabin-seat.jpg`,
      `${FS_JET}/ancient-explorer/jet/galley-lounge-champagne.jpg`,
      `${FS_JET}/african-wonders/jet/cabin-dining-beverage-service.jpg`,
      `${FS_JET}/ancient-explorer/jet/window-wing-sunset.jpg`,
      `${FS_JET}/international-intrigue/jet/inflight-wine-service.jpg`,
    ],
  },
}

export function withCruisePhotos<T extends CruiseLine | null>(line: T, agent: AgentLayout | null): T {
  if (!line || agent?.bespoke_layout !== 'wwt') return line
  const swapped = { ...line, ...CRUISE_PHOTOS[line.slug] }
  const cards = CRUISE_CARD_PHOTOS[line.slug]
  if (!cards) return swapped
  return {
    ...swapped,
    ships: line.ships?.map((s) => ({ ...s, image: cards[s.name] ?? s.image })),
    destinations: line.destinations?.map((d) => ({ ...d, image_url: cards[d.name] ?? d.image_url })),
    experiences: line.experiences?.map((e) => ({ ...e, image_url: cards[e.title] ?? e.image_url })),
    sample_journeys: line.sample_journeys?.map((j) => ({ ...j, image_url: cards[j.name] ?? j.image_url })),
  }
}

/** Gives each benefit card a photo from that cruise line, by card order. */
export function withBenefitPhotos(benefits: CruiseBenefit[], slug: string, agent: AgentLayout | null): CruiseBenefit[] {
  const photos = CRUISE_BENEFIT_PHOTOS[slug]
  if (!photos || agent?.bespoke_layout !== 'wwt') return benefits
  return benefits.map((b, i) => ({ ...b, image: photos[i] ?? b.image }))
}

export function withJourneyPhotos<T extends PrivateJourney | null>(journey: T, agent: AgentLayout | null): T {
  if (!journey || agent?.bespoke_layout !== 'wwt') return journey
  return { ...journey, ...JOURNEY_PHOTOS[journey.slug] }
}
