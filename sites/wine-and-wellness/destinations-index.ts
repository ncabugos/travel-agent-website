/**
 * Copy and settings for /destinations (pages/destinations.tsx).
 *
 * Hotel counts are live from `luxury_hotels`. A place without its own page links to
 * the hotel directory, filtered. When a place gets a page in `destinations.ts`, set
 * its `guide` here.
 */
import { hotelPhoto } from '@/sites/wine-and-wellness/destinations'

export const DST_INDEX = {
  path: 'destinations',
  seoTitle: 'Luxury Travel Destinations: Where to Go Next',
  seoDescription:
    'Search luxury travel destinations by place or by the trip you want: wine, wellness, the sea, culture, wildlife or a villa. Guides, hotels and honest advice.',
  hero: {
    image: '/media/cruises/regent-seven-seas/Regent-hero-Tahiti-2500.jpg',
    alt: 'The green peak of Bora Bora rising from its lagoon, seen from the air',
    line: 'Every good trip starts with a place you cannot stop thinking about.',
  },
}

export interface Style {
  id: string
  label: string
  /** Shown under the buttons while the style is chosen. */
  line: string
}

export const STYLES: Style[] = [
  { id: 'wine', label: 'Wine', line: 'Places where the vines start at the edge of the terrace, and the person pouring often made the bottle.' },
  { id: 'wellness', label: 'Wellness', line: 'Hot springs, quiet mornings and long sleep. You come home lighter than you left.' },
  { id: 'sea', label: 'By the sea', line: 'Salt on your skin, lunch in a swimsuit, and a boat waiting when you want one.' },
  { id: 'culture', label: 'Food & culture', line: 'Old cities, good guides, and the kind of dinner you describe to friends for years.' },
  { id: 'nature', label: 'Nature & wildlife', line: 'Up early, binoculars out. The best moments here are the ones nobody can schedule.' },
  { id: 'villas', label: 'Villas', line: 'One long table, your own pool, and everyone you love under the same roof.' },
]

export interface Place {
  name: string
  line: string
  image: string
  alt: string
  styles: string[]
  /** Page on this site, if the place has one. */
  guide?: string
  /** Otherwise, the hotels to show: a `luxury_hotels.country`, or a directory search. */
  country?: string
  search?: string
}

/**
 * Twelve places, guides first. Each style has 3, 6 or 9 of them, so the rows of
 * three always fill. Keep that when changing `styles`.
 */
export const PLACES: Place[] = [
  {
    name: 'Italy', guide: 'destinations/italy', styles: ['wine', 'wellness', 'sea', 'culture', 'villas'],
    line: 'Two or three regions, one long lunch a day, and time to enjoy both.',
    image: '/media/cruises/explora-journeys/explora-amalfi.jpg', alt: 'The Amalfi Coast from the water',
  },
  {
    name: 'Tuscany', guide: 'destinations/tuscany', styles: ['wine', 'wellness', 'villas'],
    line: 'Cypress roads, stone farmhouses and a glass of Brunello at the source.',
    image: '/media/hotel-programs/como-hotels/Como-hero-tuscany-2200.jpg', alt: 'A stone castle among cypress trees in Tuscany',
  },
  {
    name: 'France', guide: 'destinations/france', styles: ['wine', 'culture', 'villas'],
    line: 'Champagne cellars, a Paris morning, then the pine-scented south.',
    image: '/media/hero images/four-seasons-CapFerrat_garden-hero.jpg', alt: 'A garden path down to the sea at Cap Ferrat',
  },
  {
    name: 'Greece', guide: 'destinations/greece', styles: ['wine', 'sea', 'culture'],
    line: 'White villages above dark blue water. The best way between them is by boat.',
    image: hotelPhoto('grace-hotel-santorini-auberge-collection-greece'), alt: 'Terraces on the Santorini cliff at sunset',
  },
  {
    name: 'Santa Barbara', guide: 'santa-barbara', styles: ['wine', 'sea'],
    line: 'Mountains behind you, the Pacific in front, and wine country over the hill.',
    image: '/sites/wine-and-wellness/santa-barbara/hero.jpg', alt: 'Santa Barbara coastline and Stearns Wharf from the air',
  },
  {
    name: 'Portugal', country: 'Portugal', styles: ['wine', 'wellness', 'culture'],
    line: 'Douro terraces cut by hand, tiled Lisbon streets, and seafood pulled in that day.',
    image: hotelPhoto('six-senses-douro-valley-portugal'), alt: 'A manor house among vineyards in the Douro Valley',
  },
  {
    name: 'Napa & Sonoma', search: 'Napa', styles: ['wine'],
    line: 'Fog in the morning, sun on the vines by noon, and a mud bath before dinner.',
    image: hotelPhoto('alila-napa-valley-united-states'), alt: 'A terrace looking over rows of vines in Napa Valley',
  },
  {
    name: 'Mexico', country: 'Mexico', styles: ['wine', 'wellness', 'sea', 'culture', 'nature', 'villas'],
    line: 'Desert meeting ocean in Cabo, jungle and cenotes in the Yucatán, and mole worth the flight.',
    image: '/media/hero images/amanvari-casa-grande-hero.jpg', alt: 'A palm-lined pool at a resort in Baja California',
  },
  {
    name: 'Costa Rica', country: 'Costa Rica', styles: ['wellness', 'sea', 'nature', 'villas'],
    line: 'Howler monkeys for an alarm clock, a volcano at breakfast, and warm springs at night.',
    image: hotelPhoto('kura-boutique-hotel-costa-rica'), alt: 'A hillside pool above the rainforest and the Pacific',
  },
  {
    name: 'St. Barths', country: 'Saint Barthélemy', styles: ['sea', 'villas'],
    line: 'French bread, barefoot lunches and coves you reach on foot or by boat.',
    image: hotelPhoto('eden-rock-st-barths-oetker-hotels-saint-barthlemy'), alt: 'Turquoise water and a red-roofed hotel on St. Jean bay',
  },
  {
    name: 'South Africa', country: 'South Africa', styles: ['wine', 'nature'],
    line: 'Cape vineyards one day, a leopard in the headlights two days later.',
    image: hotelPhoto('la-residence-south-africa'), alt: 'Vineyards and mountains in Franschhoek',
  },
  {
    name: 'Japan', country: 'Japan', styles: ['wellness', 'culture'],
    line: 'A counter with eight seats, a temple before the crowds, a hot spring in the snow.',
    image: hotelPhoto('the-ritz-carlton-nikko-japan'), alt: 'Autumn color on a mountainside above the lake in Nikko',
  },
]

export interface Region {
  id: string
  label: string
  line: string
  image: string
  alt: string
  /** `luxury_hotels.country` values. */
  countries: string[]
  /** `luxury_hotels.state_region` values worth their own line. */
  states?: string[]
  /** Pages on this site, listed first. */
  guides?: { name: string; path: string; note: string }[]
}

/** Nine travel regions. Every country in `luxury_hotels` belongs to one; a new one needs adding here. */
export const REGIONS: Region[] = [
  {
    id: 'europe', label: 'Europe',
    line: 'The problem with Europe is wanting all of it. Choose one coast or one wine region, stay long enough for the waiter to know your order, and save the rest for next time.',
    image: '/sites/wine-and-wellness/cruises/windstar-wind-surf-santorini.jpg', alt: 'A sailing yacht off Santorini at sunset',
    guides: [
      { name: 'Italy', path: 'destinations/italy', note: 'Our guide' },
      { name: 'Tuscany', path: 'destinations/tuscany', note: 'Our guide' },
      { name: 'France', path: 'destinations/france', note: 'Our guide' },
      { name: 'Greece', path: 'destinations/greece', note: 'Our guide' },
    ],
    countries: [
      'Italy', 'France', 'United Kingdom', 'Spain', 'Greece', 'Switzerland', 'Portugal', 'Germany', 'Ireland', 'Turkey', 'Austria',
      'Croatia', 'Netherlands', 'Hungary', 'Malta', 'Monaco', 'Czech Republic', 'Belgium', 'Montenegro', 'Cyprus', 'Denmark',
      'Slovenia', 'Sweden', 'Iceland', 'Poland', 'Norway', 'Latvia', 'Romania', 'Finland', 'Andorra',
    ],
  },
  {
    id: 'north-america', label: 'United States & Canada',
    line: 'Some of the best trips need no passport. Red rock canyons, a ranch under a very big sky, lava meeting the sea in Hawaii, and a lake in the Rockies so still it holds the whole mountain.',
    image: hotelPhoto('fairmont-jasper-park-lodge-canada'), alt: 'A lodge and the Rocky Mountains reflected in a lake in Jasper',
    guides: [{ name: 'Santa Barbara', path: 'santa-barbara', note: 'Our guide' }],
    countries: ['United States', 'Canada'],
    states: ['California', 'Florida', 'New York', 'Texas', 'Hawaii', 'Colorado', 'Arizona', 'Utah', 'Wyoming'],
  },
  {
    id: 'latin-america', label: 'Mexico & Latin America',
    line: 'Patagonia turns pink before breakfast. Peru puts you on a train into the clouds. In between there is Malbec, rainforest, and a beach where the only footprints belong to turtles.',
    image: hotelPhoto('awasi-patagonia-relais-chateaux-chile'), alt: 'Sunrise on the peaks of Torres del Paine in Patagonia',
    countries: ['Mexico', 'Brazil', 'Argentina', 'Peru', 'Costa Rica', 'Chile', 'Panama', 'Ecuador', 'Colombia', 'Uruguay', 'Nicaragua', 'Bolivia', 'Honduras'],
  },
  {
    id: 'caribbean', label: 'Caribbean',
    line: 'The islands are close together and nothing alike. One is all cliffs and rainforest, the next a flat ribbon of white sand. Tell us how you like to spend a Tuesday there, and we will tell you which one.',
    image: hotelPhoto('sugar-beach-a-viceroy-resort-saint-lucia'), alt: 'A Piton rising above a calm bay in Saint Lucia',
    countries: [
      'Bahamas', 'Turks And Caicos Islands', 'Saint Barthélemy', 'Puerto Rico', 'Antigua And Barbuda', 'Anguilla', 'Jamaica',
      'Dominican Republic', 'Grenada', 'Bermuda', 'Saint Lucia', 'Barbados', 'Cayman Islands', 'British Virgin Islands',
      'U.S. Virgin Islands', 'Aruba', 'Saint Martin', 'Saint Vincent And The Grenadines', 'Curacao', 'Saint Kitts And Nevis',
    ],
  },
  {
    id: 'africa', label: 'Africa & the Middle East',
    line: 'The engine cuts out and nobody speaks. Elephants cross the road, unhurried. It is a hard thing to explain at home, which is why people go back. Add Marrakech, the Nile or the desert on the way.',
    image: '/media/safaris/abercrombie-kent/kenya-and-tanzania-safari-adventure.jpg', alt: 'Elephants crossing a track in Amboseli, Kenya',
    guides: [{ name: 'Safaris', path: 'safaris', note: 'Our safari partners' }],
    countries: [
      'United Arab Emirates', 'Morocco', 'South Africa', 'Israel', 'Qatar', 'Saudi Arabia', 'Egypt', 'Oman', 'Kenya', 'Zambia',
      'Mozambique', 'Tanzania', 'Botswana',
    ],
  },
  {
    id: 'asia', label: 'Asia',
    line: 'A monk sweeps leaves in Kyoto. A bowl of noodles in Hanoi costs two dollars and ruins you for all others. Asia rewards a slow pace, a good guide and an empty stomach.',
    image: hotelPhoto('nihi-sumba-indonesia'), alt: 'A thatched villa and pool above the ocean on Sumba at dusk',
    countries: [
      'China', 'Japan', 'Thailand', 'Indonesia', 'India', 'Singapore', 'Vietnam', 'Philippines', 'South Korea', 'Cambodia', 'Malaysia',
      'Sri Lanka', 'Bhutan', 'Taiwan', 'Nepal', 'Laos', 'Mongolia',
    ],
  },
  {
    id: 'indian-ocean', label: 'Indian Ocean',
    line: 'The seaplane banks, and the water below goes through every blue there is. Then a small wooden jetty, a cold towel, and nowhere to be until dinner.',
    image: hotelPhoto('oneonly-reethi-rah-maldives'), alt: 'Villas over a turquoise lagoon in the Maldives',
    countries: ['Maldives', 'Mauritius', 'Seychelles'],
  },
  {
    id: 'pacific', label: 'Australia & the Pacific',
    line: 'It is a long way, and that is the point. Sydney at first light, Pinot Noir in New Zealand, then an island where the reef starts at the bottom of your steps.',
    image: '/media/cruises/paul-gauguin/pg-borabora-hero.jpg', alt: 'Kayaks and swimmers in the lagoon at Bora Bora',
    countries: ['Australia', 'French Polynesia', 'Fiji', 'New Zealand', 'Cook Islands'],
  },
  {
    id: 'polar', label: 'The Polar Regions',
    line: 'There are no hotels to choose from here, only a small ship, a warm coat and a shore full of penguins that have never learned to be afraid of you. You go by expedition cruise, and we know the good ones.',
    image: '/sites/wine-and-wellness/cruises/expedition/aurora-antarctica.jpg', alt: 'A line of penguins beneath a wall of blue ice in Antarctica',
    guides: [
      { name: 'Antarctica', path: 'find-cruise#expedition', note: 'By expedition ship' },
      { name: 'The Arctic', path: 'find-cruise#expedition', note: 'By expedition ship' },
    ],
    countries: [],
  },
]

/** What people type, for places the hotel list spells another way. */
export const ALIASES: Record<string, string> = {
  'Saint Barthélemy': 'St. Barths St Barts Saint Barthelemy',
  'Saint Lucia': 'St. Lucia St Lucia',
  'Saint Martin': 'St. Martin St Maarten',
  'United Kingdom': 'UK England Scotland London Wales Great Britain',
  'United States': 'USA US America',
  'United Arab Emirates': 'UAE Dubai Abu Dhabi',
  'French Polynesia': 'Tahiti Bora Bora Moorea',
  'U.S. Virgin Islands': 'USVI US Virgin Islands',
  'British Virgin Islands': 'BVI',
  'Czech Republic': 'Czechia Prague',
  Turkey: 'Türkiye Turkiye',
  Netherlands: 'Holland Amsterdam',
  Indonesia: 'Bali',
  Antarctica: 'South Pole penguins',
  'The Arctic': 'Arctic Svalbard Greenland North Pole',
  Safaris: 'Safari Serengeti Masai Mara',
  'Napa & Sonoma': 'Napa Sonoma wine country',
}

export const DST_FAQS = [
  {
    q: 'How do I choose between two destinations?',
    a: 'Start with the month and the mood, not the map. If you want warm sea in February, that rules out the Mediterranean. If you want to do very little, a city will fight you. Tell us both places and when you can go, and we will tell you which one we would pick and why.',
  },
  {
    q: 'How far ahead should we plan?',
    a: 'Nine to twelve months is comfortable for Europe in summer, a safari in the dry season, or a villa over a school holiday. Three to six months works for most other trips. Closer than that is still worth a call, because rooms do come back.',
  },
  {
    q: 'Can you plan a place that is not listed here?',
    a: 'Yes. The list shows countries where we have hotels to show you online, not the limit of where we can send you. Ask about anywhere.',
  },
  {
    q: 'Does it cost more to book a hotel through a travel advisor?',
    a: 'No, the room rate is usually the same as booking direct. At many of these hotels, booking through a Virtuoso advisor also adds benefits such as daily breakfast, a hotel credit, or an upgrade when one is available.',
  },
]
