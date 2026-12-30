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
const SHIPS = `${CRUISES}/ships`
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
  'holland-america': { 'Nieuw Statendam': `${CRUISES}/holland-america-nieuw-statendam.jpg` },
  amawaterways: {
    'AmaSiena': `${SHIPS}/amawaterways-amasiena.jpg`,
  },
  celebrity: {
    'Celebrity Beyond': `${SHIPS}/celebrity-celebrity-beyond.jpg`,
    'Celebrity Xcite': `${SHIPS}/celebrity-celebrity-xcite.jpg`,
  },
  cunard: {
    'Queen Mary 2': `${SHIPS}/cunard-queen-mary-2.jpg`,
  },
  lindblad: {
    'National Geographic Resolution': `${SHIPS}/lindblad-national-geographic-resolution.jpg`,
    'National Geographic Endurance': `${SHIPS}/lindblad-national-geographic-endurance.jpg`,
    'National Geographic Venture': `${SHIPS}/lindblad-national-geographic-venture.jpg`,
    'National Geographic Explorer': `${CRUISES}/lindblad-national-geographic-explorer.jpg`,
  },
  norwegian: {
    'Norwegian Prima': `${SHIPS}/norwegian-norwegian-prima.jpg`,
    'Norwegian Aqua': `${SHIPS}/norwegian-norwegian-aqua.jpg`,
    'Norwegian Luna': `${SHIPS}/norwegian-norwegian-luna.jpg`,
    'Norwegian Viva': `${SHIPS}/norwegian-norwegian-viva.jpg`,
    'Norwegian Bliss': `${SHIPS}/norwegian-norwegian-bliss.jpg`,
    'Pride of America': `${SHIPS}/norwegian-pride-of-america.jpg`,
  },
  oceania: {
    'Vista': `${SHIPS}/oceania-vista.jpg`,
    'Allura': `${SHIPS}/oceania-allura.jpg`,
  },
  princess: {
    'Sun Princess': `${SHIPS}/princess-sun-princess.jpg`,
    'Star Princess': `${SHIPS}/princess-star-princess.jpg`,
  },
  'regent-seven-seas': {
    'Seven Seas Prestige': `${SHIPS}/regent-seven-seas-seven-seas-prestige.jpg`,
    'Seven Seas Splendor': `${SHIPS}/regent-seven-seas-seven-seas-splendor.jpg`,
    'Seven Seas Grandeur': `${SHIPS}/regent-seven-seas-seven-seas-grandeur.jpg`,
  },
  'royal-caribbean': {
    'Star of the Seas': `${SHIPS}/royal-caribbean-star-of-the-seas.jpg`,
    'Legend of the Seas': `${SHIPS}/royal-caribbean-legend-of-the-seas.jpg`,
  },
  silversea: {
    'Silver Nova': `${SHIPS}/silversea-silver-nova.jpg`,
    'Silver Ray': `${SHIPS}/silversea-silver-ray.jpg`,
  },
  uncruise: {
    'Wilderness Legacy': `${SHIPS}/uncruise-wilderness-legacy.jpg`,
    'Safari Endeavour': `${SHIPS}/uncruise-safari-endeavour.jpg`,
    'Wilderness Discoverer': `${SHIPS}/uncruise-wilderness-discoverer.jpg`,
    'Wilderness Explorer': `${SHIPS}/uncruise-wilderness-explorer.jpg`,
    'Safari Voyager': `${SHIPS}/uncruise-safari-voyager.jpg`,
    'Wilderness Adventurer': `${SHIPS}/uncruise-wilderness-adventurer.jpg`,
    'La Pinta': `${SHIPS}/uncruise-la-pinta.jpg`,
    'Safari Explorer': `${SHIPS}/uncruise-safari-explorer.jpg`,
    'Safari Quest': `${SHIPS}/uncruise-safari-quest.jpg`,
  },
  windstar: {
    'Wind Star': `${SHIPS}/windstar-wind-star.jpg`,
    'Star Pride': `${SHIPS}/windstar-star-pride.jpg`,
    'Star Seeker': `${SHIPS}/windstar-star-seeker.jpg`,
    'Star Explorer': `${SHIPS}/windstar-star-explorer.jpg`,
  },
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
