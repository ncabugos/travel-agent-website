import type { HotelShowcase } from './index'

const PHOTOS = '/sites/wine-and-wellness/hotels/rosewood-miramar-beach'

/** Facts checked January 1, 2027. Sources: ../NOTES.md, "Hotel showcases". */
export const ROSEWOOD_MIRAMAR_BEACH: HotelShowcase = {
  name: 'Rosewood Miramar Beach',
  location: 'Montecito, California',
  address: {
    street: '1759 South Jameson Lane', city: 'Montecito', region: 'CA', postalCode: '93108', country: 'US',
  },
  hero: {
    image: `${PHOTOS}/hero-from-the-water.jpg`,
    alt: 'Rosewood Miramar Beach seen from the water, with the Santa Ynez Mountains behind',
  },
  facts: [
    { figure: '152', label: 'rooms and suites' },
    { figure: '16', label: 'acres, from garden to sand' },
    { figure: '8', label: 'places to eat and drink' },
    { figure: '3', label: 'Forbes Five-Star ratings: hotel, spa and Caruso’s' },
  ],
  verdict: {
    title: 'The short answer',
    body:
      'Rosewood Miramar Beach is the hotel I suggest when someone wants to wake up on the sand in California and dine well without leaving the grounds. Book a Beach House room for the ocean and a Garden Bungalow for quiet. Know before you go that a train line runs through the property, and that the prices match the address.',
  },
  bestFor: [
    'Anniversaries, proposals and honeymoons by the water',
    'Families who want a beach, two pools and a proper dinner',
    'A long weekend from Los Angeles, with wine country close by',
  ],
  thinkTwice: [
    'Light sleepers set on an oceanfront room',
    'Anyone hoping for seclusion on a summer wedding weekend',
    'Travelers who want a barefoot, low-key beach inn',
  ],
  practical: [
    { label: 'Getting there', text: 'About 15 minutes from Santa Barbara Airport. Plan on around an hour and a half from LAX, more at rush hour.' },
    { label: 'Rates', text: 'Sunset’s 2026 travel directory lists the hotel from $1,695. Oceanfront suites cost far more, and summer weekends go first.' },
    { label: 'Reserve early', text: 'Caruso’s, one to two weeks ahead for a sunset table.' },
  ],
  film: {
    // Videos live under /media/: the custom-domain rewrite skips that folder, but not .mp4 files elsewhere.
    src: '/media/wine-and-wellness/rosewood-miramar-beach.mp4',
    poster: `${PHOTOS}/film-poster.jpg`,
    title: 'A day at Miramar Beach',
    description:
      'Short film of Rosewood Miramar Beach in Montecito: the surf, the pink Jolly car, the pool and the Manor House staircase.',
  },
  rooms: {
    title: 'Where you will sleep',
    body:
      'Four addresses on one estate, and the choice shapes the whole stay. Open each one to see who I would put there.',
    list: [
      {
        name: 'Beach Houses',
        blurb:
          'Built at the edge of the sand, so the tide becomes your clock. French doors open to a private terrace. In the Terrace Suites, a daybed, a sofa and a fire pit wait outside, with a fireplace indoors and a deep tub for afterward. This is the one for an anniversary.',
        image_url: `${PHOTOS}/room-beach-house.jpg`,
      },
      {
        name: 'Garden Bungalows',
        blurb:
          'White cottages around green lawns, with the Santa Ynez Mountains behind them. You trade the surf at your feet for birdsong and a patio of your own. Farther from the trains, and where I would put families and light sleepers.',
        image_url: `${PHOTOS}/room-garden-bungalow.jpg`,
      },
      {
        name: 'Lanai Rooms',
        blurb:
          'Glass doors that open straight onto the garden, and views of flowers, trees and mountains. The same striped linens and dark wood floors as the grander rooms, and a sensible way to spend more of the budget at dinner.',
        image_url: `${PHOTOS}/room-lanai.jpg`,
      },
      {
        name: 'Manor House Suites',
        blurb:
          'Upstairs in the main house, looking over the Great Lawn to the ocean. There are only a few, including the Miramar and Ambassador suites. Choose one when you want to feel like the owner of the estate rather than its guest.',
        image_url: `${PHOTOS}/room-manor-house.jpg`,
      },
    ],
  },
  dining: {
    title: 'An evening here, in the right order',
    body: 'Start with a cocktail, take the sunset table, and end in the library bar. Eight places to eat and drink sounds like a lot until you notice you never needed the car.',
    cards: [
      {
        name: 'Caruso’s',
        line: 'The reason some people come. Tables sit over the sand, and chef Massimo Falsini cooks Southern Italian food from Central Coast catches and farms. It holds a MICHELIN Star, a Green Star for sustainability, and a 2026 Wine Spectator Grand Award for a list of more than 3,500 wines.',
        image: `${PHOTOS}/dining-carusos.jpg`,
        alt: 'Tables on the terrace at Caruso’s above the ocean at dusk',
      },
      {
        name: 'AMA Sushi',
        line: 'Walk through a garden to a dark wooden room and a pale counter. Chef Scott Yonamine serves sushi in the Edomae style, the old Tokyo tradition that lets the fish do the talking.',
        image: `${PHOTOS}/dining-ama-sushi.jpg`,
        alt: 'The omakase counter at AMA Sushi under a vaulted wooden ceiling',
      },
      {
        name: 'The Manor Bar',
        line: 'Leather chairs, low lamps and a cocktail list written like a shelf of novels. It is the nightcap, and on a foggy evening it may be the whole night.',
        image: `${PHOTOS}/dining-manor-bar.jpg`,
        alt: 'Leather chairs and lamps in the library-style Manor Bar',
      },
      {
        name: 'The Revere Room',
        line: 'Morning light through tall windows, local fruit and eggs, and the lawn outside. Breakfast for two is part of your Rosewood Elite benefits, so linger.',
        image: `${PHOTOS}/dining-revere-room.jpg`,
        alt: 'The Revere Room dining room in morning light',
      },
      {
        name: 'Miramar Beach Bar',
        line: 'Sofas on a deck above the water. Come for a drink and the view in the afternoon, because it closes early, around six or seven depending on the day.',
        image: `${PHOTOS}/dining-beach-bar.jpg`,
        alt: 'Sofas on the deck of the Miramar Beach Bar beside the ocean',
      },
      {
        name: 'FronteMare',
        line: 'One long table facing the sea, set for your party alone. The chef cooks in front of you and sends out dishes to share. I would book it for a birthday that ends in a zero.',
        image: `${PHOTOS}/dining-frontemare.jpg`,
        alt: 'A long table set for a private dinner facing the ocean at FronteMare',
      },
    ],
  },
  experiences: {
    title: 'What to do with your days',
    body: 'You could spend the whole stay under a striped umbrella. These are the reasons to get up.',
    cards: [
      {
        name: 'Learn to surf out front',
        line: 'The Miramar Surf Club runs private two-hour sessions from the beach below your room. In summer a swim raft is anchored offshore for everyone else.',
        image: `${PHOTOS}/experience-surf.jpg`,
        alt: 'A surfer carrying a board along the beach at Miramar',
      },
      {
        name: 'An afternoon at Sense',
        line: 'The only Forbes Five-Star spa in Santa Barbara. Ask about the Montecito sage ritual: a scrub with wild sage, a warm wrap, then a full massage with hot stones.',
        image: `${PHOTOS}/experience-sense-spa.jpg`,
        alt: 'Outdoor plunge pools at Sense, A Rosewood Spa, facing the mountains',
      },
      {
        name: 'Dinner on the sand',
        line: 'Sapore di Stelle is a twelve-course tasting menu in a curtained cabana on the beach. One party a night, two to four guests, weather and season permitting.',
        image: `${PHOTOS}/experience-sapore-di-stelle.jpg`,
        alt: 'A curtained cabana set for a private dinner on Miramar Beach',
      },
      {
        name: 'Meet the bees',
        line: 'The resort keeps its own hives. Pull on a suit, lift a frame, and find out where the honey on your breakfast table begins.',
        image: `${PHOTOS}/experience-beekeeping.jpg`,
        alt: 'A beekeeper holding a honeycomb frame covered in bees',
      },
      {
        name: 'Borrow a book and a fire',
        line: 'The Book Concierge, with Godmothers bookstore, picks something for you to read. There are monthly author evenings too. The Study, all blue velvet, is where I would take it.',
        image: `${PHOTOS}/experience-book-concierge.jpg`,
        alt: 'The Study, with blue velvet sofas around a lit fireplace',
      },
      {
        name: 'Hand over the children',
        line: 'Rosewood Explorers fills the day with scavenger hunts, crafts and beach time. There is a family pool, a scoop shop, and a second pool where the adults recover.',
        image: `${PHOTOS}/experience-explorers.jpg`,
        alt: 'A mother and child blowing bubbles beside the family pool',
      },
    ],
  },
  gallery: {
    title: 'A look around',
    columns: [
      [
        { src: `${PHOTOS}/gallery-beach-umbrellas.jpg`, width: 1117, height: 1600, alt: 'Blue umbrellas along Miramar Beach, seen from a Beach House balcony' },
        { src: `${PHOTOS}/gallery-cabana-pool.jpg`, width: 1600, height: 1100, alt: 'The scalloped edge of the Cabana Pool, lined with palms' },
        { src: `${PHOTOS}/gallery-revere-table.jpg`, width: 1142, height: 1600, alt: 'A corner table in the Revere Room beside hand-painted wallpaper' },
        { src: `${PHOTOS}/gallery-great-lawn.jpg`, width: 1600, height: 1100, alt: 'The Manor House lit up at dusk across the Great Lawn' },
      ],
      [
        { src: `${PHOTOS}/miramar-jolly.jpg`, width: 1600, height: 1100, alt: 'The pink Miramar Jolly car with surfboards on its roof' },
        { src: `${PHOTOS}/gallery-carusos-dish.jpg`, width: 1280, height: 1600, alt: 'A seafood course at Caruso’s with the ocean behind it' },
        { src: `${PHOTOS}/gallery-terrace.jpg`, width: 1600, height: 1087, alt: 'Two loungers on a Beach House terrace above the surf' },
        { src: `${PHOTOS}/gallery-discovery-green.jpg`, width: 1280, height: 1600, alt: 'A child looking at the fountain on the Discovery Green' },
      ],
      [
        { src: `${PHOTOS}/gallery-swim-raft.jpg`, width: 1600, height: 1066, alt: 'Swimmers on the summer raft, with the resort and mountains behind' },
        { src: `${PHOTOS}/gallery-evening-sky.jpg`, width: 1066, height: 1600, alt: 'Evening clouds over the water at Miramar Beach' },
        { src: `${PHOTOS}/gallery-ama-garden.jpg`, width: 1600, height: 1100, alt: 'The garden and pond outside AMA Sushi at night' },
        { src: `${PHOTOS}/gallery-sashimi.jpg`, width: 1134, height: 1600, alt: 'A chef setting down a plate of sashimi at AMA Sushi' },
      ],
      [
        { src: `${PHOTOS}/gallery-sunset.jpg`, width: 1160, height: 1600, alt: 'Sunset over the point at Miramar Beach' },
        { src: `${PHOTOS}/gallery-wine-cellar.jpg`, width: 1600, height: 1067, alt: 'The wine cellar at Caruso’s' },
        { src: `${PHOTOS}/gallery-pasta.jpg`, width: 1067, height: 1600, alt: 'Filled pasta with clams and sage at Caruso’s' },
        { src: `${PHOTOS}/gallery-manor-pool.jpg`, width: 1600, height: 1100, alt: 'The family-friendly Manor Pool with yellow cabanas' },
      ],
    ],
  },
  history: {
    title: 'A farm, a blue roof, and a developer who would not let go',
    chapters: [
      {
        title: 'The house that kept adding cottages',
        paragraphs: [
          'In 1876 Josiah and Emmeline Doulton bought twenty acres beside the ocean and called it Ocean View Farm. Friends came to stay. Then friends of friends. By 1889 there was a cottage just for guests, and somebody suggested a better name: Miramar, to behold the sea.',
          'Paul Gawzner bought it in 1939, painted the roofs blue and turned an old rail car into a coffee shop. For the rest of the century the Miramar by the Sea was Montecito’s happy exception, a modest place where honeymooners and young families could afford the beach.',
          'Then it went dark. Ian Schrager bought the hotel in 1998, closed it in 2000 to renovate, and stopped when the economy turned. Ty Warner, who owned the grand hotel down the road, took it on in 2005 and let it go two years later.',
        ],
        image: `${PHOTOS}/history-manor-foyer.jpg`,
        alt: 'The checkerboard foyer and curved staircase of the Manor House',
      },
      {
        title: 'Rick Caruso’s first hotel',
        paragraphs: [
          'Rick Caruso made his name in shopping, not sleep. He started his company in 1987 and built The Grove, the Los Angeles shopping street that people visit even when they need nothing. In 2007 he bought the half-ruined Miramar. He had never opened a hotel.',
          'It took twelve years of approvals, lawsuits threatened and construction. He answered with a house rather than a tower. The Manor House borrows from Paul R. Williams, the great Los Angeles architect and the first Black member of the American Institute of Architects. Its curved staircase follows a 1933 Williams design, and the rippled edge of the Cabana Pool recalls one he drew for a hotel in the San Bernardino Mountains.',
          'Caruso chose more than 600 works of art himself, worked on the interiors with his family’s own designer, and put his name over the restaurant. The doors opened on March 1, 2019, with Rosewood running the house. That personal stake shows. Very little here looks chosen by committee.',
        ],
        image: `${PHOTOS}/history-carusos-sunset.jpg`,
        alt: 'The dining room at Caruso’s with a pink sunset outside',
      },
    ],
    timeline: [
      { year: '1876', text: 'The Doultons buy an oceanfront farm' },
      { year: '1889', text: 'The first guest cottage goes up' },
      { year: '1939', text: 'Paul Gawzner adds the blue roofs' },
      { year: '2000', text: 'The old hotel closes' },
      { year: '2007', text: 'Rick Caruso buys the site' },
      { year: '2019', text: 'Rosewood Miramar Beach opens' },
    ],
  },
  critics: {
    title: 'What the critics say',
    body: 'I read the published reviews so you can skip them. They agree on the setting and the service, and several are frank about the train, which is why I trust them.',
    list: [
      {
        source: 'Forbes Travel Guide',
        verdict: 'Five Stars, three times over',
        text: 'The hotel, the spa and Caruso’s all hold Five Stars for 2026, one of 16 properties in the world to manage it. Its inspectors pick the Beach House suites for romance and mention the trains.',
        href: 'https://www.forbestravelguide.com/hotels/santa-barbara-california/rosewood-miramar-beach',
      },
      {
        source: 'MICHELIN Guide',
        verdict: 'One Star and a Green Star for Caruso’s',
        text: 'Inspectors like how closely the seafood-led menu follows the region, from abalone pasta to spot prawns with uni, and tell you to save room for dessert.',
        href: 'https://guide.michelin.com/us/en/california/montecito/restaurant/caruso-s',
      },
      {
        source: 'Travel + Leisure',
        verdict: 'No. 2 resort in the continental U.S.',
        text: 'Readers voted it second in the 2026 World’s Best Awards, and placed it among the hundred best hotels anywhere.',
        href: 'https://caruso.com/newsroom/press-releases/2026/rosewood-miramar-beach-named-the-no-2-resort-in-the-continental-u-s-and-in-the-top-100-best-hotels-in-the-world-by-travel-leisure/',
      },
      {
        source: 'Time Out',
        verdict: 'Five stars out of five',
        text: 'Praise for the beach service and the quiet garden bungalows. The warnings: oceanfront rooms sit nearest the tracks, and drinks are priced for the view.',
        href: 'https://www.timeout.com/santa-barbara/hotels/rosewood-miramar-beach',
      },
      {
        source: 'Business Insider',
        verdict: 'In love with the beachfront suite',
        text: 'Their reviewer called dinner at Caruso’s the best meal of the stay and enjoyed the Manor Bar. The one thing to skip next time was the food at the Beach Bar.',
        href: 'https://www.businessinsider.com/rosewood-miramar-beach-hotel-review',
      },
      {
        source: 'Fodor’s',
        verdict: 'Ultraluxe, with neighbors',
        text: 'High marks for the two cabana-lined pools and the short walk to the beach. Marked down for the price, the freeway and tracks next door, and lively weekend weddings.',
        href: 'https://fodors.fodors.com/world/north-america/usa/california/the-central-coast/hotels/reviews/rosewood-miramar-beach-303764880',
      },
    ],
  },
  benefits: {
    title: 'What Rosewood Elite adds',
    body:
      'Rosewood Elite is the hotel group’s program for a select circle of travel advisors. Book Miramar through me and you still pay the hotel, at the hotel’s published rate. These come with the room.',
    note:
      'Benefits apply to eligible rates and can change. I confirm exactly what comes with your dates, including the hotel credit, before you commit.',
    list: [
      {
        title: 'Breakfast for two, every day',
        description: 'A full breakfast in the restaurant or brought to your room. At this address, that is a real saving and a slower morning.',
        image: `${PHOTOS}/elite-breakfast.jpg`,
      },
      {
        title: 'A better room on arrival',
        description: 'A complimentary upgrade when one is open. Midweek stays give you the best chance.',
        image: `${PHOTOS}/elite-upgrade.jpg`,
      },
      {
        title: 'A welcome by name',
        description: 'A personal note and a welcome from the managing director, who knows you are coming and why.',
        image: `${PHOTOS}/elite-welcome.jpg`,
      },
      {
        title: 'Paperwork done before you land',
        description: 'I pre-register you, so you can go from the car to the beach.',
        image: `${PHOTOS}/miramar-jolly.jpg`,
      },
      {
        title: 'Your room stays yours',
        description: 'If the hotel is oversold, Elite guests are not the ones moved somewhere else. On a busy wedding weekend that matters.',
        image: `${PHOTOS}/elite-bungalow-suite.jpg`,
      },
      {
        title: 'Something extra from the hotel',
        description: 'Each Rosewood adds its own touch, often a $100 credit to spend at the spa or on the property.',
        image: `${PHOTOS}/elite-spa.jpg`,
      },
    ],
  },
  faqs: [
    {
      q: 'Is Rosewood Miramar Beach worth it?',
      a: 'Yes, if being directly on the beach is the point of your trip. You are paying for the setting, the service and Caruso’s. If you would rather have privacy and gardens than sand, San Ysidro Ranch in the Montecito foothills may suit you better.',
    },
    {
      q: 'Can you hear the train at Rosewood Miramar Beach?',
      a: 'Yes, at times. The Pacific Surfliner and freight trains cross between the gardens and the beach houses. The rooms are soundproofed, and the garden bungalows are the quietest choice.',
    },
    {
      q: 'Which room should I book at Rosewood Miramar Beach?',
      a: 'Book a Beach House room or suite for the ocean and romance. Choose a Garden Bungalow for quiet or for children, and a Lanai Room if you would rather spend the difference at dinner.',
    },
    {
      q: 'What are the Rosewood Elite benefits at Miramar Beach?',
      a: 'Daily breakfast for two, an upgrade when available, a personal welcome, pre-registration, a promise that your room will not be moved, and a hotel extra such as a credit. They come through a Rosewood Elite advisor at no added cost to you.',
    },
    {
      q: 'Is Rosewood Miramar Beach good for families?',
      a: 'Yes. There is a family pool, a beach, a scoop shop and the Rosewood Explorers program. Ask for a Garden Bungalow so the children have a lawn outside the door.',
    },
    {
      q: 'Who owns Rosewood Miramar Beach?',
      a: 'The Los Angeles developer Rick Caruso and his company, Caruso, own it. Rosewood Hotels & Resorts manages it. It opened on March 1, 2019, on the site of the old Miramar by the Sea.',
    },
    {
      q: 'Is there construction at Rosewood Miramar Beach?',
      a: 'The resort has approval to add 34 apartments and about 17,500 square feet of shops, and the California Coastal Commission turned down the last appeals in April 2025. I could not find a published building schedule, so I ask the hotel about work near your room before I book.',
    },
  ],
  credit: 'Photographs and film courtesy of Rosewood Miramar Beach.',
}
