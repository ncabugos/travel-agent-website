import { CRUISE_CHAPTERS, type CruiseChapter } from './cruise-chapters'
import type { TripType } from './booking-banners'

/**
 * Section headings on every cruise line page, by type of ship. The copy about
 * each line (ships, destinations, suites) comes from `cruise_lines` or the
 * `*-lines.ts` files.
 */
interface SectionCopy { title: string; body: string }

interface CruiseLineCopy {
  /** Prefills the contact form, see booking-banners.ts. */
  trip: TripType
  destinations: SectionCopy
  fleet: SectionCopy
  onboard: SectionCopy
  voyages: SectionCopy
}

const COPY: Record<CruiseChapter['id'], CruiseLineCopy> = {
  yacht: {
    trip: 'yacht-cruise',
    destinations: {
      title: 'Where you drop anchor',
      body: 'A small ship slips into the harbors the large ones sail past. Mornings begin with a swim, and the village is a short tender ride away.',
    },
    fleet: {
      title: 'Meet the fleet',
      body: 'Each one is small enough that the crew learns your name by the first evening, and how you take your coffee by the second morning.',
    },
    onboard: {
      title: 'The days between ports',
      body: 'Some of the best hours of a voyage happen with nowhere to be. This is what fills them.',
    },
    voyages: {
      title: 'Follow the route',
      body: 'Trace a voyage from first port to last. These are sample routes, and we will match one to your dates.',
    },
  },
  expedition: {
    trip: 'expedition-cruise',
    destinations: {
      title: 'Where the map gets quiet',
      body: 'Places with no pier and no crowd. You step into a Zodiac, the engine cuts out, and the landscape does the talking.',
    },
    fleet: {
      title: 'Meet the fleet',
      body: 'Small, strong ships that carry you somewhere remote, then bring you home to a warm cabin and a good dinner.',
    },
    onboard: {
      title: 'Back on board',
      body: 'Boots off, something warm in hand, and everyone comparing what they saw. The ship is half of the story.',
    },
    voyages: {
      title: 'Follow the route',
      body: 'Trace a voyage from first landing to last. These are sample routes, and weather and wildlife may have better ideas.',
    },
  },
  river: {
    trip: 'river-cruise',
    destinations: {
      title: 'What passes your window',
      body: 'Vineyards, castles, temples and market towns, close enough to wave at. Then the ship ties up and you walk straight in.',
    },
    fleet: {
      title: 'Meet the fleet',
      body: 'River ships are kept small by the locks and bridges they pass, which is why an evening aboard feels like a dinner party.',
    },
    onboard: {
      title: 'Life at river pace',
      body: 'The view changes all day and you never have to repack. Here is where you will watch it from.',
    },
    voyages: {
      title: 'Follow the river',
      body: 'Trace a voyage from first town to last. These are sample routes, and we will match one to your dates.',
    },
  },
  ocean: {
    trip: 'cruise',
    destinations: {
      title: 'Where you wake up',
      body: 'You fall asleep in one country and have breakfast in sight of the next. Unpack once, and let the coastline come to you.',
    },
    fleet: {
      title: 'Meet the fleet',
      body: 'The ship is the hotel you come back to every night, so it is worth choosing with care. Each one has a character of its own.',
    },
    onboard: {
      title: 'The days at sea',
      body: 'A sea day is a rare thing, a whole day with no plans. This is what it can look like.',
    },
    voyages: {
      title: 'Follow the route',
      body: 'Trace a voyage from first port to last. These are sample routes, and we will match one to your dates.',
    },
  },
}

/** Uses the chapter the line sits in on `/find-cruise`, then its first cruise type. */
export function cruiseLineCopy(slug: string, cruiseTypes: string[]): CruiseLineCopy {
  const chapter =
    CRUISE_CHAPTERS.find((c) => c.boxes.some((b) => b.slug === slug)) ??
    CRUISE_CHAPTERS.find((c) => cruiseTypes.includes(c.id))
  const copy = COPY[chapter?.id ?? 'ocean']
  // Viking sits with the river lines, but most of the ships on its page are ocean ships.
  return slug === 'viking' ? { ...copy, fleet: COPY.ocean.fleet } : copy
}
