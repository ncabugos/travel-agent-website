/**
 * Copy and settings for /santa-barbara.
 *
 * Activity facts come from the partner's own website (Dec 2026). They publish
 * no prices, so none are stated here. Hotel facts come from each hotel's website
 * and santabarbaraca.com (Dec 2026). Hotel names and photos come from
 * `luxury_hotels`, and booking benefits from the advisor's hotel programs.
 *
 * Update SB_UPDATED when the copy changes.
 */

const IMG = '/sites/wine-and-wellness/santa-barbara'

export const SB_PATH = 'santa-barbara'

export const SB_HERO = {
  title: 'Santa Barbara Hotels & Private Activities',
  sub: 'Book your hotel and plan your days with one travel advisor.',
  image: `${IMG}/hero.jpg`,
  alt: 'Stearns Wharf and the Santa Barbara coast from the air',
}

/** Shown under the hero and in structured data. */
export const SB_UPDATED = { label: 'December 2026', iso: '2026-12-16' }

export const SB_INTRO =
  'Wine and Wellness Travel books luxury hotels in Santa Barbara, Montecito, and the Santa Ynez Valley, and arranges private wine tours, boat charters, surf lessons, horseback rides, hikes, and e-bike tours. Send us one request and we will reply with hotel rates and activity options for your dates.'

export const SB_ACTIVITIES = [
  {
    name: 'Wine tours',
    body: 'A private day at Santa Ynez Valley wineries. Someone else does the driving.',
    details: 'Includes pickup and drop-off, lunch, and wine to take home.',
    image: `${IMG}/wine-tour.jpg`,
    alt: 'Vineyard in the Santa Ynez Valley',
  },
  {
    name: 'Boat charters',
    body: 'Private yacht charters from Santa Barbara Harbor. Choose a sunset cruise, whale watching, fishing, kayaking, or paddleboarding.',
    details: 'Three yachts to choose from.',
    image: `${IMG}/boat-charter.jpg`,
    alt: 'Guests on the bow of a private yacht off Santa Barbara',
  },
  {
    name: 'Surf lessons',
    body: 'Private lessons at the beach with the best conditions that day.',
    details: 'Includes pickup and drop-off, gear, and snacks. You can add a beach picnic.',
    image: `${IMG}/surf-lesson.jpg`,
    alt: 'Surfers with boards on a Santa Barbara beach',
  },
  {
    name: 'Horseback riding',
    body: 'A private two-hour ranch ride past streams and waterfalls to two lookouts, with views to the Channel Islands.',
    details: 'Includes a charcuterie board after the ride. Two-person minimum.',
    image: `${IMG}/horseback-ride.jpg`,
    alt: 'Riders on a ranch trail in the hills above the ocean',
  },
  {
    name: 'Guided hikes',
    body: 'Three foothill hikes at different levels, with creeks, waterfalls, and lookouts.',
    details: 'Includes pickup and drop-off, water, and snacks. You can add a picnic.',
    image: `${IMG}/guided-hike.jpg`,
    alt: 'Hikers on a trail in the Santa Barbara foothills',
  },
  {
    name: 'E-bike tours',
    body: 'Ride an electric beach cruiser along the beaches and through town.',
    details: 'Guided tour or rental.',
    image: `${IMG}/e-bike-tour.jpg`,
    alt: 'E-bike rider on a coastal path',
  },
] as const

/** Slugs in `luxury_hotels`. A hotel that is switched off there drops off the page. */
export const SB_HOTELS = [
  {
    slug: 'rosewood-miramar-beach-united-states',
    area: 'Montecito',
    body: "Directly on Miramar Beach, with a Rosewood spa and restaurants including Caruso's and AMA Sushi.",
    goodFor: 'a beach stay',
  },
  {
    slug: 'san-ysidro-ranch-united-states',
    area: 'Montecito',
    body: '38 private cottages in the foothills, with dining at The Stonehouse and hiking nearby.',
    goodFor: 'couples and privacy',
  },
  {
    slug: 'el-encanto-santa-barbara-united-states',
    area: 'Santa Barbara Riviera',
    body: 'Bungalows and gardens above the city, with ocean views and a zero-edge pool. A member of The Leading Hotels of the World. Renovations are underway, so ask us what is open for your dates.',
    goodFor: 'views and a quiet stay near town',
  },
  {
    slug: 'hotel-californian-united-states',
    area: 'Waterfront and Funk Zone',
    body: '121 rooms on State Street, steps from the Funk Zone, with a rooftop pool and a spa.',
    goodFor: 'walking to tasting rooms and restaurants',
  },
  {
    slug: 'the-ritz-carlton-bacara-santa-barbara-united-states',
    area: 'Goleta coast',
    body: 'A 78-acre resort on an ocean bluff, with zero-edge pools, a 42,000-square-foot spa, and family activities.',
    goodFor: 'families and groups',
  },
  {
    slug: 'the-inn-at-matteis-tavern-auberge-collection-united-states',
    area: 'Los Olivos',
    body: 'A wine country inn about 30 miles from Santa Barbara, with a pool, a spa, and The Tavern restaurant.',
    goodFor: 'a wine-focused trip',
  },
] as const

export const SB_DAYS = [
  {
    title: 'Day 1: Arrive',
    body: 'Check in and spend the afternoon at the beach. Take a private sunset cruise from Santa Barbara Harbor, then have dinner in Montecito or the Funk Zone.',
    image: `${IMG}/beach.jpg`,
    alt: 'Palm trees and mountains along the Santa Barbara waterfront',
  },
  {
    title: 'Day 2: Wine country',
    body: 'Your driver picks you up for a day at Santa Ynez Valley wineries, with lunch included. You are back at your hotel for the evening.',
    image: `${IMG}/day-wine-country.jpg`,
    alt: 'Friends toasting with red wine outdoors',
  },
  {
    title: 'Day 3: Coast or hills',
    body: 'Choose a surf lesson, a guided hike, or a two-hour ranch ride before you head home.',
    image: `${IMG}/day-ranch-ride.jpg`,
    alt: 'Two riders on horseback on a ranch trail near Santa Barbara',
  },
] as const

export const SB_FAQS = [
  {
    q: 'Where should I stay in Santa Barbara for wine tasting?',
    a: "For wine country, stay at The Inn at Mattei's Tavern in Los Olivos, in the Santa Ynez Valley. For tasting rooms you can walk to, stay at Hotel Californian, steps from the Funk Zone in downtown Santa Barbara. Our private wine tours include pickup and drop-off, so you can also stay elsewhere and still skip the drive.",
  },
  {
    q: 'Should I stay in Montecito or downtown Santa Barbara?',
    a: 'Stay in Montecito for a quieter resort trip: Rosewood Miramar Beach is on the sand and San Ysidro Ranch is in the foothills. Stay downtown at Hotel Californian if you want to walk to the waterfront, restaurants, and tasting rooms.',
  },
  {
    q: 'Which Santa Barbara luxury hotel is on the beach?',
    a: 'Rosewood Miramar Beach in Montecito sits directly on the beach. The Ritz-Carlton Bacara is on an ocean bluff in Goleta. Hotel Californian is at the waterfront end of State Street.',
  },
  {
    q: 'Which Santa Barbara hotel is best for families?',
    a: 'We suggest The Ritz-Carlton Bacara for most families. It has 78 acres, several pools, and family activities. For couples, we suggest San Ysidro Ranch, which has 38 private cottages.',
  },
  {
    q: 'When is whale watching season in Santa Barbara?',
    a: 'You can see whales off Santa Barbara for much of the year. Gray whales pass in winter and spring, with the most sightings from about mid-February to mid-May. Humpback and blue whales are more common in summer and early fall. Sightings are never guaranteed.',
  },
  {
    q: 'How far is wine country from Santa Barbara?',
    a: 'Los Olivos, in the Santa Ynez Valley, is about 30 miles from Santa Barbara. Allow about 45 minutes by car.',
  },
  {
    q: 'How do I get to Santa Barbara?',
    a: 'Fly into Santa Barbara Airport, or fly into Los Angeles (LAX) and drive about 100 miles. The drive from LAX takes about two hours without heavy traffic and longer at rush hour. Amtrak also stops in Santa Barbara.',
  },
  {
    q: 'How many days do I need in Santa Barbara?',
    a: 'Plan on three days. That gives you a beach day, a full day in wine country, and time for a surf lesson, hike, or ranch ride.',
  },
  {
    q: 'How much do private activities cost?',
    a: 'Prices depend on the activity, your dates, and your group size. Send us your plans and we will reply with a quote before you book anything.',
  },
  {
    q: 'Can I book only a hotel, or only an activity?',
    a: 'Yes. Choose a hotel, one activity, or a full trip in the form.',
  },
]

export const SB_PARTNER_NOTE = 'Activities are offered in partnership with Gold Coast Adventure Co.'

/** Hotel choices in the form that are not a specific hotel. */
export const SB_HOTEL_OTHER = ['Help me choose a hotel', 'I already have a hotel'] as const
