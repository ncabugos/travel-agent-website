/**
 * Copy and settings for /santa-barbara.
 *
 * Activity facts come from the partner's own website (Dec 2026). They publish
 * no prices, so none are stated here. Hotel names and photos come from
 * `luxury_hotels`; only the area and the one-line summary live in this file.
 */

const IMG = '/sites/wine-and-wellness/santa-barbara'

export const SB_PATH = 'santa-barbara'

export const SB_HERO = {
  title: 'Santa Barbara Hotels & Private Activities',
  sub: 'Book your hotel and plan your days with one travel advisor.',
  image: `${IMG}/hero.jpg`,
  alt: 'Stearns Wharf and the Santa Barbara coast from the air',
}

export const SB_ACTIVITIES = [
  {
    name: 'Wine tours',
    body: 'A guided day at Santa Ynez Valley wineries, with lunch and round-trip transportation.',
    image: `${IMG}/wine-tour.jpg`,
    alt: 'Vineyard in the Santa Ynez Valley',
  },
  {
    name: 'Boat charters',
    body: 'Private charters from Santa Barbara Harbor: sunset cruises, whale watching, and paddleboarding.',
    image: `${IMG}/boat-charter.jpg`,
    alt: 'Guests on the bow of a private yacht off Santa Barbara',
  },
  {
    name: 'Surf lessons',
    body: 'Private lessons with an experienced instructor, with gear included.',
    image: `${IMG}/surf-lesson.jpg`,
    alt: 'Surfers with boards on a Santa Barbara beach',
  },
  {
    name: 'Horseback riding',
    body: 'A private two-hour ranch ride with views of the Channel Islands. Two-person minimum.',
    image: `${IMG}/horseback-ride.jpg`,
    alt: 'Riders on a ranch trail in the hills above the ocean',
  },
  {
    name: 'Guided hikes',
    body: 'Foothill trails with creeks, waterfalls, and lookouts, matched to your pace.',
    image: `${IMG}/guided-hike.jpg`,
    alt: 'Hikers on a trail in the Santa Barbara foothills',
  },
  {
    name: 'E-bike tours',
    body: 'A guided ride along the beaches and through town, or a rental to explore on your own.',
    image: `${IMG}/e-bike-tour.jpg`,
    alt: 'E-bike rider on a coastal path',
  },
] as const

/** Slugs in `luxury_hotels`. A hotel that is switched off there drops off the page. */
export const SB_HOTELS = [
  {
    slug: 'rosewood-miramar-beach-united-states',
    area: 'Montecito',
    body: 'Beachfront resort with 153 rooms and suites on Miramar Beach.',
  },
  {
    slug: 'san-ysidro-ranch-united-states',
    area: 'Montecito',
    body: '38 private cottages and suites in the foothills.',
  },
  {
    slug: 'el-encanto-santa-barbara-united-states',
    area: 'Santa Barbara Riviera',
    body: 'Hillside gardens and ocean views above the city. A member of The Leading Hotels of the World.',
  },
  {
    slug: 'hotel-californian-united-states',
    area: 'Waterfront and Funk Zone',
    body: 'Spanish Colonial style, close to the beach and tasting rooms.',
  },
  {
    slug: 'the-ritz-carlton-bacara-santa-barbara-united-states',
    area: 'Goleta coast',
    body: 'Large oceanfront resort, a good fit for families and groups.',
  },
  {
    slug: 'the-inn-at-matteis-tavern-auberge-collection-united-states',
    area: 'Los Olivos',
    body: 'A restored stagecoach stop in the heart of wine country.',
  },
] as const

export const SB_ITINERARY = {
  image: `${IMG}/beach.jpg`,
  alt: 'Palm trees and mountains along the Santa Barbara waterfront',
  days: [
    { title: 'Day 1: Arrive', body: 'Check in, spend the afternoon at the beach, then take a private sunset cruise.' },
    { title: 'Day 2: Wine country', body: 'Tour Santa Ynez Valley wineries with lunch. No one has to drive.' },
    { title: 'Day 3: Coast or hills', body: 'Surf lesson, guided hike, or a ranch ride before you head home.' },
  ],
}

export const SB_FAQS = [
  {
    q: 'Can I book only a hotel, or only an activity?',
    a: 'Yes. Choose a hotel, one activity, or a full trip in the form.',
  },
  {
    q: 'How much do activities cost?',
    a: 'Prices depend on the activity, your dates, and your group size. We send a quote before you book anything.',
  },
  {
    q: 'Are the activities private?',
    a: 'Yes. Activities are arranged for your group only.',
  },
  {
    q: 'How far is wine country from Santa Barbara?',
    a: 'The Santa Ynez Valley is about 45 minutes by car from downtown Santa Barbara. Wine tours can include transportation.',
  },
]

export const SB_PARTNER_NOTE = 'Activities are offered in partnership with Gold Coast Adventure Co.'

/** Hotel choices in the form that are not a specific hotel. */
export const SB_HOTEL_OTHER = ['Help me choose a hotel', 'I already have a hotel'] as const
