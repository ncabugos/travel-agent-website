/**
 * /find-cruise: every cruise line, grouped into four chapters by type of ship.
 * Lines come from `cruise_lines`; a line missing from `boxes` is added to the
 * end of its chapter automatically.
 */
export interface CruiseBox {
  /** `cruise_lines.slug` */
  slug: string
  size: string
  /** Grid shape, see `.wwt-cp-*` in styles.css. Default is one square. */
  shape?: 'big' | 'big-right' | 'wide' | 'tall' | 'pair'
  /** Only the big boxes carry a line of copy. */
  line?: string
  /** Replaces the line's own hero photo. */
  image?: string
  /** CSS object-position */
  focus?: string
}

export interface CruiseChapter {
  /** Anchor id, and the value matched in `cruise_lines.cruise_types`. */
  id: 'yacht' | 'expedition' | 'river' | 'ocean'
  title: string
  image: string
  alt: string
  focus: string
  lead: string
  body: string
  dark?: boolean
  boxes: CruiseBox[]
}

const MEDIA = '/media/cruises'

export const CRUISE_CHAPTERS: CruiseChapter[] = [
  {
    id: 'yacht',
    title: 'Yacht',
    image: `${MEDIA}/aman-at-sea/Amangati_Marina_04-1890x1167px.webp`,
    alt: 'A yacht seen from above, with its pool deck open to the sea',
    focus: '50% 45%',
    lead: 'The most luxurious way to sail. Fewer guests, smaller harbors, and a crew that knows your name before the first evening is over.',
    body: 'A yacht goes where the big ships cannot. You drop anchor in a quiet cove, swim from the stern, then step ashore in a village the big ships never reach. Suites feel like private residences, dinner happens when you are ready, and no one ever stands in line.',
    boxes: [
      {
        slug: 'orient-express-sailing-yachts', size: '54 suites', shape: 'big', focus: '62% 40%',
        line: 'The romance of the great trains, carried out to sea. Just 54 suites beneath three towering sails.',
      },
      { slug: 'aman-at-sea', size: '94 guests', focus: '60% 50%' },
      { slug: 'four-seasons-yachts', size: '95 suites', focus: '48% 60%', image: `${MEDIA}/four_seasons_yacht/FSY_YachtExterior_sideview.webp` },
      { slug: 'star-clippers', size: '170 to 227 guests', shape: 'tall', focus: '63% 50%', image: `${MEDIA}/star-clippers/star_clippers-hero_v2-2000.jpg` },
      { slug: 'ritz-carlton-yacht', size: '298 to 448 guests', shape: 'wide', focus: '62% 60%', image: '/sites/wine-and-wellness/cruises/ritz-carlton-yacht-exterior.jpg' },
      { slug: 'windstar', size: '148 to 342 guests', focus: '35% 50%' },
      { slug: 'paul-gauguin', size: '332 guests', focus: '50% 60%' },
      { slug: 'seadream', size: '112 guests', focus: '68% 50%' },
      { slug: 'sea-cloud', size: '94 to 136 guests', focus: '45% 50%' },
      { slug: 'the-moorings', size: 'Private crewed yachts', shape: 'pair', focus: '50% 55%' },
    ],
  },
  {
    id: 'expedition',
    title: 'Expedition',
    image: `${MEDIA}/ponant/ponant-hero-2200.jpg`,
    alt: 'An expedition ship reflected in still water beneath Antarctic peaks',
    focus: '50% 45%',
    lead: 'For the places most people only read about. Ice, wildlife and silence, with a warm suite and a very good dinner to come back to.',
    body: 'Expedition ships are small, strong and built to go further. Naturalists lead you ashore by Zodiac, the route bends to follow the whales, and each evening the day is retold over a glass of wine. You come home with stories, not souvenirs.',
    dark: true,
    boxes: [
      {
        slug: 'scenic', size: '228 guests', shape: 'big-right', focus: '70% 50%',
        line: 'Step off the ship and onto the ice, then see Antarctica from a helicopter or a submarine.',
      },
      { slug: 'silversea', size: '100 to 728 guests', focus: '50% 55%', image: `${MEDIA}/silversea/silver-endeavour.jpg` },
      { slug: 'ponant', size: 'Around 180 to 200 guests', focus: '50% 70%', image: `${MEDIA}/ponant/ponant-charcot.png` },
      { slug: 'lindblad', size: '126 to 148 guests', shape: 'pair', focus: '90% 50%' },
      { slug: 'uncruise', size: '22 to 86 guests', shape: 'wide', focus: '80% 50%' },
      { slug: 'atlas-ocean-voyages', size: 'Under 200 guests', focus: '60% 45%' },
      { slug: 'swan-hellenic', size: '152 to 192 guests', focus: '42% 75%' },
      { slug: 'quark-expeditions', size: 'Up to 199 guests', focus: '50% 55%' },
      { slug: 'aurora-expeditions', size: 'Around 130 guests', focus: '65% 60%' },
      { slug: 'hx-expeditions', size: '90 to 530 guests', focus: '40% 65%' },
      { slug: 'hurtigruten', size: 'Norwegian coastal ships', focus: '65% 55%' },
      { slug: 'australis', size: 'Around 200 guests', focus: '22% 75%' },
      { slug: 'coral-expeditions', size: 'Three small ships', focus: '48% 55%' },
      { slug: 'intrepid', size: 'Up to 36 guests', shape: 'pair', focus: '50% 60%' },
    ],
  },
  {
    id: 'river',
    title: 'River',
    image: `${MEDIA}/uniworld/uniworld-sunset-hero-2000.jpg`,
    alt: 'A river ship sailing between hills at dusk',
    focus: '50% 62%',
    lead: 'The world at the pace of the water. Unpack once and let the vineyards, temples and old towns come to you.',
    body: 'River ships dock in the heart of things, so the market square is a walk and not a transfer. Mornings are for cellars and cathedrals, afternoons are for the sundeck, and dinner is poured from the hillsides you passed that day. For wine lovers, there is no better seat. Then follow the idea farther: a barge through Burgundy, the Nile at sunset, the Mekong, the Amazon, or the Mississippi close to home.',
    boxes: [
      {
        slug: 'viking', size: '378 to 998 guests at sea', shape: 'big', focus: '30% 50%',
        line: 'Morning coffee as a castle slides past the window, and an old town waiting at the gangway.',
      },
      { slug: 'uniworld', size: 'Boutique river ships', image: `${MEDIA}/uniworld/uniworld-seine-france.jpg` },
      { slug: 'amawaterways', size: '158 guests', focus: '55% 60%' },
      { slug: 'tauck', size: '84 to 130 guests', focus: '40% 60%' },
      { slug: 'riverside', size: 'Three river ships', focus: '60% 70%' },
      { slug: 'belmond', size: '6 to 12 guests', focus: '60% 60%' },
      { slug: 'french-country-waterways', size: '8 to 12 guests', focus: '30% 50%', image: '/sites/wine-and-wellness/cruises/river/fcwl-horizon.jpg' },
      { slug: 'avalon-waterways', size: 'Panorama Suite ships', focus: '60% 50%' },
      { slug: 'american-cruise-lines', size: '150 to 180 guests', focus: '55% 50%', image: '/sites/wine-and-wellness/cruises/river/american-columbia-ship.jpg' },
      { slug: 'aqua-expeditions', size: '32 to 40 guests', focus: '62% 50%' },
      { slug: 'heritage-line', size: '10 to 26 cabins', focus: '65% 60%' },
      { slug: 'abercrombie-kent', size: '12 to 80 guests', shape: 'pair', focus: '45% 50%' },
    ],
  },
  {
    id: 'ocean',
    title: 'Ocean',
    image: `${MEDIA}/explora-journeys/explora-amalfi.jpg`,
    alt: 'A ship passing the cliffs and villages of the Amalfi Coast',
    focus: '50% 62%',
    lead: 'The grand voyage. More horizon, more restaurants, and a different country outside the window when you wake.',
    body: 'Ocean ships give you range. Cross the Atlantic, circle the Mediterranean, or spend a month finding your way across the Pacific. Some carry a few hundred guests and feel like a private club. Others carry thousands and have something for every generation. We will help you find the one that fits.',
    boxes: [
      {
        slug: 'regent-seven-seas', size: '490 to 850 guests', shape: 'big-right',
        line: 'Flights, excursions, dining and drinks are all in the fare. All you plan is how to spend the day.',
      },
      { slug: 'explora-journeys', size: 'Around 900 guests', focus: '60% 50%' },
      { slug: 'seabourn', size: '264 to 600 guests', focus: '55% 55%', image: `${MEDIA}/seabourn/seabourn-pursuit.jpg` },
      { slug: 'crystal', size: 'Mid-size ships', focus: '85% 50%', image: `${MEDIA}/crystal/crystal-hero.jpg` },
      { slug: 'oceania', size: '684 to 1,250 guests' },
      { slug: 'azamara', size: 'Under 700 guests' },
      { slug: 'cunard', size: '2,014 to 2,691 guests', shape: 'tall' },
      { slug: 'celebrity', size: 'Large ships', shape: 'wide', focus: '40% 50%' },
      { slug: 'holland-america', size: '1,916 to 2,668 guests', focus: '20% 50%' },
      { slug: 'virgin-voyages', size: '2,770 guests' },
      { slug: 'princess', size: '4,000 to 4,300 guests', focus: '50% 70%' },
      { slug: 'norwegian', size: '3,215 to 4,004 guests', focus: '60% 50%' },
      { slug: 'royal-caribbean', size: 'Up to 7,600 guests', focus: '75% 50%' },
    ],
  },
]
