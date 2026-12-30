import type { CruiseLine } from '@/lib/cruise-lines'
import type { PrivateJourney } from '@/lib/private-journeys'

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
  return { ...line, ...CRUISE_PHOTOS[line.slug] }
}

export function withJourneyPhotos<T extends PrivateJourney | null>(journey: T, agent: AgentLayout | null): T {
  if (!journey || agent?.bespoke_layout !== 'wwt') return journey
  return { ...journey, ...JOURNEY_PHOTOS[journey.slug] }
}
