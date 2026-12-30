import type { BlogPost } from '@/types/index'

/**
 * Copy for the "Book now" banner at the end of each journal article.
 *
 * The type of travel is read from the article's slug and title, then its
 * category, so new articles get the right banner without extra setup. Add a
 * slug to SLUG_TYPES when the title doesn't say what kind of trip it is.
 *
 * Proof lines: only claim what the site already says elsewhere. Virtuoso
 * benefits vary by hotel and sailing, so keep "select" and "such as".
 */
export type TripType =
  | 'river-cruise'
  | 'yacht-cruise'
  | 'wellness-cruise'
  | 'expedition-cruise'
  | 'cruise'
  | 'private-jet'
  | 'train'
  | 'safari'
  | 'villa'
  | 'wellness'
  | 'wine'
  | 'hotel'
  | 'trip'

export interface BookingBanner {
  /** Pre-fills the contact form, so the enquiry email says what they read about. */
  label: string
  headline: string
  proof: string
  image: string
  alt: string
}

export const BOOKING_BANNERS: Record<TripType, BookingBanner> = {
  'river-cruise': {
    label: 'River cruise',
    headline: 'Choose your river. I\u00a0will find the right ship.',
    proof:
      'You pay the same fare as booking direct. On select sailings, Virtuoso Voyages adds extras such as shipboard credit and a private shore event.',
    image: '/media/cruises/ama-waterways/amawaterways-aerial-1500.jpg',
    alt: 'River ship passing the tiled rooftops of Porto on the Douro',
  },
  'yacht-cruise': {
    label: 'Yacht cruise',
    headline: 'Your suite at sea, reserved with care.',
    proof:
      'You pay the same fare as booking direct. Qualifying yacht sailings add Virtuoso Voyages benefits, such as a shipboard credit of $100 or $200 per suite and a private shore event.',
    image: '/media/cruises/ritz-carlton-yacht/preview.jpg',
    alt: 'Ritz-Carlton yacht at anchor with its marina open to the sea',
  },
  'wellness-cruise': {
    label: 'Wellness cruise',
    headline: 'Come home rested. I\u00a0will match the sailing.',
    proof:
      'I match the spa program, the ship and the pace to you. On select sailings, Virtuoso Voyages adds shipboard credit, which you can put toward the spa.',
    image: '/media/cruises/explora-journeys/explora-cove.jpg',
    alt: 'Ship in a quiet Mediterranean cove, seen through pine trees',
  },
  'expedition-cruise': {
    label: 'Expedition cruise',
    headline: 'Go further, with the right ship under you.',
    proof:
      'I compare ship size, landings and cabins before you commit. On select sailings, Virtuoso adds benefits such as shipboard credit.',
    image: '/media/cruises/viking/viking-polaris-antarctica.webp',
    alt: 'Expedition ship beside a blue iceberg in Antarctica',
  },
  cruise: {
    label: 'Cruise',
    headline: 'The right ship makes the voyage.',
    proof:
      'You pay the same fare as booking direct. On select sailings, Virtuoso Voyages adds extras such as shipboard credit, a private shore event and an onboard host.',
    image: '/media/cruises/silversea/silver-dawn.jpg',
    alt: 'Small luxury cruise ship under way in open water',
  },
  'private-jet': {
    label: 'Private jet journey',
    headline: 'One aircraft. The world in a few weeks.',
    proof:
      'I compare the Four Seasons, Abercrombie & Kent and Aman journeys side by side, request your seats, and plan the hotel nights before and after.',
    image: '/media/private-jets/prive-jets/hero-1920.jpg',
    alt: 'Travelers boarding a private jet at sunset',
  },
  train: {
    label: 'Luxury train journey',
    headline: 'The cabin first. Then everything around it.',
    proof:
      'I request the cabin, then plan the hotels on either side. Stays at Virtuoso hotels come with benefits such as daily breakfast and a hotel credit.',
    image: '/media/cruises/viking/swiss-alps.jpg',
    alt: 'Walkers on a green slope below the snow-covered Alps',
  },
  safari: {
    label: 'Safari',
    headline: 'The right camp, in the right month.',
    proof:
      'You pay the same price as booking direct, and I plan the camps, the flights between them and the city stays as one trip.',
    image: '/media/safaris/micato-safaris/hero-2000.jpg',
    alt: 'Lions resting in an acacia tree on the savannah',
  },
  villa: {
    label: 'Private villa',
    headline: 'A house of your own, already looked after.',
    proof:
      'I shortlist villas that suit your group, then arrange the chef, the drivers and the days out before you arrive.',
    image: '/media/private-jets/four-seasons-private-jet/new-world-icons/los-cabos/fs-cabo-del-mar-villa-pool.jpg',
    alt: 'Villa pool above the sea in Los Cabos',
  },
  wellness: {
    label: 'Wellness trip',
    headline: 'Tell me how you want to feel when you leave.',
    proof:
      'You pay the same rate as booking direct. Many of the resorts I book add Virtuoso benefits, such as breakfast or a resort credit you can use at the spa.',
    image: '/media/wellness/miraval/miraval-arizona.jpg',
    alt: 'Guest in a robe looking out at the desert mountains at Miraval Arizona',
  },
  wine: {
    label: 'Wine country trip',
    headline: 'The best tables and cellars, planned around you.',
    proof:
      'I plan the tastings, the drivers and the table for dinner around your stay. Virtuoso hotels add benefits such as daily breakfast and a hotel credit.',
    image: '/sites/wine-and-wellness/santa-barbara/wine-tour.jpg',
    alt: 'Rows of vines below green hills in wine country',
  },
  hotel: {
    label: 'Hotel stay',
    headline: 'The same room, with more waiting for you.',
    proof:
      'At more than 1,400 Virtuoso hotels, booking with me adds daily breakfast for two, an upgrade when one is available and, on most stays, a hotel credit.',
    image: '/media/hero images/four-seasons-taormina-pool-hero.jpg',
    alt: 'Hotel pool above the bay in Taormina',
  },
  trip: {
    label: 'Trip planning',
    headline: 'Ready to choose your dates?',
    proof:
      'One advisor plans the whole trip. At Virtuoso hotels, that includes benefits such as daily breakfast, a hotel credit and an upgrade when one is available.',
    image: '/media/hero images/four-seasons-CapFerrat_garden-hero.jpg',
    alt: 'Garden path leading to the sea at Cap Ferrat',
  },
}

const SLUG_TYPES: Record<string, TripType> = {
  'the-transcontinental-restorative-a-fifteen-day-masterclass-in-slow-travel': 'river-cruise',
  'the-art-of-the-unhurried-holiday-flavors-of-burgundy': 'river-cruise',
}

const CRUISE = /\b(cruis\w*|sailings?|voyages?|ships?)\b/

// First match wins, so the narrow types come before the broad ones.
const TITLE_RULES: [TripType, (text: string) => boolean][] = [
  ['river-cruise', (t) => /\brivers?\b/.test(t) && CRUISE.test(t)],
  ['yacht-cruise', (t) => /\byacht\w*\b/.test(t)],
  ['expedition-cruise', (t) => /\b(expedition|antarctica|arctic|galapagos)\b/.test(t) && CRUISE.test(t)],
  ['wellness-cruise', (t) => /\b(wellness|spa)\b/.test(t) && CRUISE.test(t)],
  ['private-jet', (t) => /\bjets?\b/.test(t)],
  ['cruise', (t) => /\bcruis\w*\b/.test(t)],
  ['train', (t) => /\b(trains?|rail)\b/.test(t)],
  ['safari', (t) => /\bsafaris?\b/.test(t)],
  ['villa', (t) => /\bvillas?\b/.test(t)],
  ['wellness', (t) => /\b(wellness|spas?|retreats?)\b/.test(t)],
  ['wine', (t) => /\b(wine|wines|winery|wineries|vineyards?)\b/.test(t)],
  ['hotel', (t) => /\b(hotels?|resorts?)\b/.test(t)],
]

const CATEGORY_TYPES: Record<string, TripType> = {
  'Cruise Journeys': 'cruise',
  'Wellness & Spa': 'wellness',
  'Food & Wine': 'wine',
  'Luxury Hotels': 'hotel',
  'Hotels & Resorts': 'hotel',
  'Villas & Vacation Homes': 'villa',
}

export function tripTypeForPost(post: Pick<BlogPost, 'slug' | 'title' | 'categories'>): TripType {
  if (SLUG_TYPES[post.slug]) return SLUG_TYPES[post.slug]
  const text = `${post.slug.replace(/-/g, ' ')} ${post.title}`.toLowerCase()
  const rule = TITLE_RULES.find(([, matches]) => matches(text))
  if (rule) return rule[0]
  const category = (post.categories ?? []).find((c) => CATEGORY_TYPES[c])
  return category ? CATEGORY_TYPES[category] : 'trip'
}

/** Contact form label for `/contact?trip=<type>`. Unknown values return undefined. */
export function tripLabel(type: string | undefined): string | undefined {
  return type && Object.hasOwn(BOOKING_BANNERS, type) ? BOOKING_BANNERS[type as TripType].label : undefined
}
