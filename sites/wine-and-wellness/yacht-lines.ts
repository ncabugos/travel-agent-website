import { sitePhoto, type SiteLine } from './site-lines-shared'

/** Three yacht lines on this site only (Dec 2026). See site-lines.ts and NOTES.md. */
const photo = sitePhoto('yacht')

export const YACHT_LINES: SiteLine[] = [
  {
    name: 'SeaDream Yacht Club', slug: 'seadream',
    tagline: 'Yachting, not cruising',
    description: 'Two small yachts, 112 guests on each, and a crew of 95 who will have your drink ready before you have found your chair.',
    hero: photo('seadream-hero'),
    intro: {
      eyebrow: 'SeaDream Yacht Club',
      heading: 'Barefoot by the second day',
      body: 'You will pack a jacket and not wear it. SeaDream has the feeling of a friend’s yacht, if your friend had a crew of 95. The stern opens into a marina so you can swim straight off the back, dinner is served outside under the stars, and the yachts are small enough for Portofino, St. Barts and the Bay of Kotor. The open bar and the gratuities are already in the fare, so nothing interrupts the afternoon.',
    },
    benefits: [
      { title: 'Straight Into the Sea', description: 'The marina lowers from the stern with kayaks, paddleboards and jet skis. Or simply swim.', image: photo('seadream-marina') },
      { title: 'A Night on Deck', description: 'Balinese beds line the top deck. Watch the wake by day and the stars by night.', image: photo('seadream-beds') },
      { title: 'Dinner Outside', description: 'When the weather agrees, tables are set in the open air, with wine poured to match.', image: photo('seadream-dining') },
    ],
    destinations: [
      { name: 'The Mediterranean', blurb: 'Portofino before the day-trippers, the Corinth Canal with rock close on both sides, and Kotor at the end of its long blue bay.', image_url: photo('seadream-med') },
      { name: 'The Caribbean', blurb: 'St. Barts, quiet coves and the Champagne and Caviar Splash, when the crew wades in with the caviar and you wade out to meet them.', image_url: photo('seadream-caribbean') },
    ],
    ships: [
      { name: 'SeaDream I', description: 'Fifty-six staterooms, every one facing the sea.' },
      { name: 'SeaDream II', description: 'Her twin, with the same 112 guests, the same crew and the same unhurried days.' },
      { name: 'SeaDream III', description: 'On the way. We will tell you as soon as the first voyages open.' },
    ],
    gallery: ['seadream-hero', 'seadream-g1', 'seadream-g2', 'seadream-g3'].map(photo),
  },
  {
    name: 'Sea Cloud Cruises', slug: 'sea-cloud',
    tagline: 'Sails set by hand',
    description: 'Three-masted sailing ships where the engine goes quiet, the crew climbs the rigging, and up to 136 guests look up at the same time.',
    hero: photo('seacloud-hero'),
    intro: {
      eyebrow: 'Sea Cloud Cruises',
      heading: 'The sound of nothing at all',
      body: 'It happens on the first morning at sea. The crew goes aloft, one sail drops, then another, and the engine stops. What is left is water, canvas and a little creaking wood. Sea Cloud still sets every sail by hand, and it takes the better part of an hour, and nobody on deck looks at a phone. If you have a head for heights, you can climb to the first platform yourself, 46 feet up.',
    },
    benefits: [
      { title: 'Sails by Hand', description: 'No buttons. A full crew in the rigging, and a front-row chair for you.', image: photo('seacloud-rigging') },
      { title: 'Dinner Under Canvas', description: 'Four courses, wine with the meal and a deck to walk it off. Gratuities are included.', image: photo('seacloud-dining') },
      { title: 'Room to Yourself', description: 'A few dozen cabins, a library and a sun-warmed bow. It never feels full.', image: photo('seacloud-cabin') },
    ],
    destinations: [
      { name: 'The Mediterranean', blurb: 'Corsica, Sardinia, Elba and Malta, reached the way sailors have always reached them.', image_url: photo('seacloud-med') },
      { name: 'The Caribbean and Northern Coasts', blurb: 'Trade winds from Barbados in winter. Ireland, Scotland and the Atlantic coast of France when the days grow long.', image_url: photo('seacloud-caribbean') },
    ],
    ships: [
      { name: 'Sea Cloud II', description: 'Built in 2001 for 94 guests, with the polish of a classic yacht.' },
      { name: 'Sea Cloud Spirit', description: 'The newest. Twenty-eight sails, 136 guests, a spa, and balconies for the lucky.' },
    ],
    gallery: ['seacloud-hero', 'seacloud-g1', 'seacloud-g2', 'seacloud-g3'].map(photo),
  },
  {
    name: 'The Moorings', slug: 'the-moorings',
    tagline: 'Your own yacht, your own crew',
    description: 'A private catamaran with a captain and a chef, and an itinerary that begins with a question: where would you like to wake up tomorrow?',
    hero: photo('moorings-hero'),
    intro: {
      eyebrow: 'The Moorings',
      heading: 'Nobody else on board',
      body: 'No other guests, no dinner seating, no schedule on the door. Just the people you chose, a captain who knows which bay is empty on a Tuesday, and a chef who asked last month what everyone likes to eat. Swim before breakfast. Move on after lunch. Stay another night because the children found a turtle. This is what people picture when they picture a yacht, and it is simpler to arrange than you would think.',
    },
    benefits: [
      { title: 'A Captain and a Chef', description: 'Both stay with you for the whole trip. One finds the anchorage, the other handles lunch.', image: photo('moorings-crew') },
      { title: 'Everything Aboard', description: 'Meals, a stocked bar, water toys and fuel are taken care of before you arrive.', image: photo('moorings-food') },
      { title: 'Or Take One Cabin', description: 'Traveling as two? Some sailings are sold by the cabin, with the same crew and the same sea.', image: photo('moorings-deck') },
    ],
    destinations: [
      { name: 'The Caribbean and the Bahamas', blurb: 'The British Virgin Islands are the place to begin, with short hops, steady wind and a beach bar at the end of most of them. Then St. Martin, Grenada and the Exumas.', image_url: photo('moorings-caribbean') },
      { name: 'The Mediterranean and Beyond', blurb: 'Greek islands out of Athens and Corfu, the coves of Sardinia and Sicily, or farther still to Tahiti and the Seychelles.', image_url: photo('moorings-med') },
    ],
    ships: [
    ],
    gallery: ['moorings-hero', 'moorings-g1', 'moorings-g2', 'moorings-g3'].map(photo),
  },
]
