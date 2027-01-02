/**
 * Copy and settings for /destinations/[destination] (pages/destination.tsx).
 *
 * To add a destination, add an entry to WWT_DESTINATIONS. The page, the sitemap
 * and the enquiry form pick it up from here.
 *
 * Hotel names and photos come from `luxury_hotels`, villas from `villas`, and
 * booking benefits from the advisor's hotel programs. Facts were checked in
 * December 2026 and January 2027; sources are in NOTES.md. Change `updated` when the copy changes.
 */
import type { LuxuryHotel } from '@/lib/hotels'

/** A hotel's own photo, from the shared hotel list. */
export const hotelPhoto = (slug: string) =>
  `https://zcllngvctqthvqaupxyt.supabase.co/storage/v1/object/public/hotel-covers/${slug}.jpg`

export interface HotelArea {
  id: string
  label: string
  /** `luxury_hotels.state_region` values. */
  regions?: string[]
  /** `luxury_hotels.city` values. These win over the region, which is sometimes wrong or empty. */
  cities?: string[]
}

export interface WwtDestination {
  slug: string
  name: string
  /** `luxury_hotels.country`. */
  country: string
  /** The page above this one, for the trail at the top. */
  parent?: { slug: string; name: string }
  seoTitle: string
  seoDescription: string
  updated: { label: string; iso: string }
  hero: { image: string; alt: string; line: string; text: string }
  intro: { heading: string; body: string }
  facts: { label: string; value: string }[]
  where: {
    title: string
    body: string
    /** `area` links to that group in the hotel list; `page` links to another destination. */
    places: { name: string; blurb: string; image: string; area?: string; page?: string }[]
  }
  hotels: { title: string; body: string; picks: { slug: string; area: string; body: string; goodFor: string }[] }
  areas: HotelArea[]
  /** `label` is the jump link, "Villas" if left out. `noun` finishes "Ask about this", "villa" if left out. */
  villas: { label?: string; noun?: string; title: string; body: string; picks: { slug: string; body: string }[] }
  /** `label` is the jump link, "By sea" if left out. */
  sea?: { label?: string; title: string; body: string; lines: { slug: string; name: string; line: string; image: string; alt: string }[] }
  experiences: { title: string; body: string; items: { title: string; description: string; image: string }[] }
  year: {
    title: string
    body: string
    /** Months are 1 to 12. A span can run over New Year, such as [12, 3]. */
    rows: { name: string; note: string; spans: [from: number, to: number][] }[]
  }
  /** Journal articles to show, if they are published. */
  posts: string[]
  faqs: { q: string; a: string }[]
}

const ITALY_AREAS: HotelArea[] = [
  { id: 'tuscany', label: 'Tuscany', regions: ['Toscana'] },
  { id: 'rome', label: 'Rome', regions: ['Lazio'], cities: ['Rome'] },
  { id: 'amalfi', label: 'Amalfi Coast & Capri', regions: ['Campania'] },
  { id: 'lakes', label: 'Milan & the Lakes', regions: ['Lombardia'], cities: ['Milan', 'Stresa', 'Torri Del Benaco'] },
  { id: 'venice', label: 'Venice & Veneto', regions: ['Veneto'] },
  { id: 'sicily', label: 'Sicily', regions: ['Sicilia'] },
  { id: 'sardinia', label: 'Sardinia', regions: ['Sardegna'], cities: ['Sardinia'] },
  { id: 'riviera', label: 'Portofino & the Riviera', regions: ['Liguria'] },
  { id: 'dolomites', label: 'Dolomites', regions: ['Trentino-Alto Adige'], cities: ["Cortina D'ampezzo"] },
  { id: 'puglia', label: 'Puglia', regions: ['Puglia', 'Basilicata'] },
  { id: 'more', label: 'Umbria & beyond' },
]

const TUSCANY_AREAS: HotelArea[] = [
  { id: 'florence', label: 'Florence', cities: ['Florence', 'Reggello'] },
  { id: 'chianti', label: 'Chianti & Siena', cities: ['Siena', 'Tavarnelle Val Di Pesa', 'Castelnuovo Berardenga', "Casole D'elsa"] },
  { id: 'val-dorcia', label: 'Montalcino & Val d’Orcia', cities: ['Montalcino', 'Sarteano'] },
  {
    id: 'coast', label: 'The coast & Maremma',
    cities: ['Porto Ercole', 'Castiglione Della Pescaia', 'Cinigiano', 'Forte Dei Marmi', 'Viareggio'],
  },
  { id: 'hill-towns', label: 'Volterra & Cortona' },
]

const FRANCE_AREAS: HotelArea[] = [
  { id: 'paris', label: 'Paris & around', regions: ['Ile-de-France', 'Picardie'], cities: ['Paris', 'Guainville'] },
  { id: 'champagne', label: 'Champagne', regions: ['Champagne-Ardenne'] },
  { id: 'burgundy', label: 'Burgundy & Lyon', regions: ['Bourgogne'], cities: ['Lyon'] },
  { id: 'loire', label: 'Loire Valley', regions: ['Centre', 'Pays de la Loire'] },
  { id: 'normandy', label: 'Normandy & Brittany', regions: ['Basse-Normandie', 'Bretagne'] },
  { id: 'bordeaux', label: 'Bordeaux & the southwest', regions: ['Aquitaine', 'Poitou-Charentes'] },
  {
    id: 'provence', label: 'Provence',
    // Gargas and Mane are filed under Midi-Pyrenees.
    cities: [
      'Aix-en-Provence', 'Avignon', 'Bonnieux', 'Cassis', 'Crillon-le-brave', 'Gargas', 'Gordes', 'Le Puy-Sainte-Réparade',
      'Les Baux-de-Provence', 'Lorgues', 'Mane', 'Marseille',
    ],
  },
  { id: 'riviera', label: 'The Riviera', regions: ["Provence-Alpes-Cote d'Azur"] },
  { id: 'alps', label: 'The Alps', regions: ['Rhone-Alpes'] },
  { id: 'more', label: 'Corsica & Languedoc' },
]

const ITALY: WwtDestination = {
  slug: 'italy',
  name: 'Italy',
  country: 'Italy',
  seoTitle: 'Italy Luxury Travel: Hotels, Villas & When to Go',
  seoDescription:
    'Plan a luxury trip to Italy: where to go, the hotels and villas we would choose, yacht cruises, a month-by-month guide, and answers to common questions.',
  updated: { label: 'January 2027', iso: '2027-01-01' },
  hero: {
    image: '/media/cruises/explora-journeys/explora-amalfi.jpg',
    alt: 'The Amalfi Coast from the water, with a white town under the cliffs',
    line: 'Come for the view. Stay for the long lunch.',
    text: 'There is a moment on every good trip to Italy when the plan falls quiet. The plates are cleared, the light goes gold, and nobody reaches for a phone. We plan for that moment, then build the rest of the trip around it.',
  },
  intro: {
    heading: 'Two or three places, and time to enjoy them',
    body: 'The best first trip to Italy is ten to fourteen days in two or three places: a city for the art, the countryside for the wine, and the coast or a lake for the rest. Go in May, June, September or early October, when the days are warm and the evenings belong to you. Fast trains link the cities, a driver takes care of the hills, and we hold the tables, guides and rooms that make it feel easy.',
  },
  facts: [
    { label: 'Best months', value: 'May, June, September, early October' },
    { label: 'Time to allow', value: '10 to 14 days' },
    { label: 'Getting around', value: 'Fast trains, then a private driver' },
    { label: 'Good for', value: 'Wine, art, sea and thermal springs' },
  ],
  where: {
    title: 'Where to go in Italy',
    body: 'Each region cooks, pours and lives its own way. Open one to see what it does best, then see the hotels we know there.',
    places: [
      {
        name: 'Tuscany', page: 'tuscany', image: '/media/hotel-programs/como-hotels/Como-hero-tuscany-2200.jpg',
        blurb: 'Cypress roads, stone farmhouses, and a glass of Brunello poured a few steps from the vines it came from. Spend a morning with the art in Florence, then let the hills slow you down.',
      },
      {
        name: 'Rome', area: 'rome', image: '/media/hotel-programs/marriott-stars---luminous/marriott-rome-1500.jpg',
        blurb: 'Two thousand years of history, and the best seat is still a small table on a side street. Walk the Forum early, rest through the heat, and go back out when the fountains light up.',
      },
      {
        name: 'Amalfi & Capri', area: 'amalfi', image: '/media/cruises/royal-caribbean/royal_caribbean-italy-hero-1900.jpg',
        blurb: 'Lemon terraces, painted houses, and a road that holds on to the cliff. The secret is to see it from the water: a wooden boat, a swim off the side, and lunch at a place you can only reach by sea.',
      },
      {
        name: 'The Lakes', area: 'lakes', image: hotelPhoto('grand-hotel-villa-serbelloni-italy'),
        blurb: 'Silk merchants and poets built their villas here, with gardens that run down to the water. Days on Como are simple ones: a boat across to Bellagio, a swim, and the mountains turning pink at dinner.',
      },
      {
        name: 'Venice', area: 'venice', image: hotelPhoto('the-gritti-palace-a-luxury-collection-hotel-venice-italy'),
        blurb: 'Most visitors leave by evening. Stay the night and the city changes: footsteps on stone, a light in a palace window, and the lagoon to yourself at breakfast.',
      },
      {
        name: 'Sicily', area: 'sicily', image: '/media/hero images/four-seasons-taormina-exterior-hero.jpg',
        blurb: 'Greek temples, baroque towns, and a volcano with vineyards on its slopes. Watch Etna from a terrace in Taormina, then taste what grows in its black soil.',
      },
    ],
  },
  hotels: {
    title: 'Where we would stay in Italy',
    body: 'Six hotels, six very different trips. Each one gives you a reason to stay in for the afternoon.',
    picks: [
      {
        slug: 'passalacqua-italy', area: 'Lake Como',
        body: 'A lakeside villa with only 24 rooms, where the garden does most of the talking: roses, an old orchard, a pool, and an open-air gym among the olive trees.',
        goodFor: 'couples who want a private villa with a full staff',
      },
      {
        slug: 'hotel-cipriani-a-belmond-hotel-venice-italy', area: 'Venice',
        body: 'Five minutes by private launch from Saint Mark’s, on quiet Giudecca Island. Swim in the Olympic-size pool, then have dinner facing the Doge’s Palace.',
        goodFor: 'Venice with room to breathe, and families',
      },
      {
        slug: 'hotel-de-russie-a-rocco-forte-hotel-italy', area: 'Rome',
        body: 'Between Piazza del Popolo and the Spanish Steps, with a hidden garden for the hot hours and a spa for tired feet. In the evening, the city comes to its bar.',
        goodFor: 'a first visit to Rome, all of it on foot',
      },
      {
        slug: 'le-sirenuse-italy', area: 'Positano',
        body: 'John Steinbeck called Positano a dream place that isn’t quite real when you are there. This family-run house, with its handmade tiles and sea-view terrace, is where you test that.',
        goodFor: 'the Amalfi Coast at its most romantic',
      },
      {
        slug: 'borgo-egnazia-italy', area: 'Puglia',
        body: 'Built like a Puglian village in pale stone, near the Adriatic at Savelletri. Wellness here borrows from the region itself: its land, its food and its old rituals.',
        goodFor: 'a week of wellness with the whole family',
      },
      {
        slug: 'san-domenico-palace-taormina-a-four-seasons-hotel-italy', area: 'Taormina, Sicily',
        body: 'A 14th-century convent on a cliff above the Ionian Sea, with Mount Etna on one side, the ancient Greek theater on the other, and an infinity pool in between.',
        goodFor: 'drama, sunsets and a late table',
      },
    ],
  },
  areas: ITALY_AREAS,
  villas: {
    title: 'A house of your own',
    body: 'Some trips want a long table and one front door. These villas sleep a family or a group of friends, and we can arrange the cook, the driver and the day out.',
    picks: [
      { slug: 'splendora-italy', body: 'A grand house for a big gathering on Lake Como, with a bedroom for every couple and the lake for a view.' },
      { slug: 'villa-nuea-italy', body: 'A small house in Praiano with the whole Amalfi Coast laid out below it. Three bedrooms, one hot tub, and a sunset you will plan dinner around.' },
      { slug: 'villa-poderosa-italy', body: 'Deep in the Val d’Orcia, where the hills roll, the cypress trees line up, and dinner lasts until the stars are out.' },
    ],
  },
  sea: {
    title: 'See Italy from the water',
    body: 'Italy’s coast was made to be arrived at by sea. These smaller, quieter ships tie up close to the places you came for, and you only unpack once.',
    lines: [
      {
        slug: 'ritz-carlton-yacht', name: 'The Ritz-Carlton Yacht Collection', image: '/sites/wine-and-wellness/cruises/ritz-carlton-yacht-exterior.jpg',
        line: 'The feel of a private yacht with the service of a grand hotel. Summer routes link Rome and Sorrento, or Venice and the Adriatic.', alt: 'A Ritz-Carlton yacht at sea',
      },
      {
        slug: 'aman-at-sea', name: 'Aman at Sea', image: '/media/cruises/aman-at-sea/aman-hero.webp',
        line: 'Aman’s calm, now afloat. Amangati is due to sail from May 2027 with no more than 94 guests, calling at ports such as Naples and Taormina.', alt: 'The Aman yacht Amangati',
      },
      {
        slug: 'orient-express-sailing-yachts', name: 'Orient Express', image: '/media/cruises/orient-express-sailing-yacht/Orient-Express-Sailing-Yachts-Corinthian-Exterior-Wind-Luxigon.jpg',
        line: 'The romance of the famous train, under sail. Corinthian has 54 suites and follows the coast to Portofino, Amalfi and Capri.', alt: 'The sailing yacht Orient Express Corinthian',
      },
      {
        slug: 'explora-journeys', name: 'Explora Journeys', image: '/media/cruises/explora-journeys/explora-cove.jpg',
        line: 'A larger ship that still feels unhurried, where every suite faces the sea. Ports include Rome, the Amalfi Coast and Sicily.', alt: 'An Explora Journeys ship at sea',
      },
    ],
  },
  experiences: {
    title: 'Days you will talk about later',
    body: 'Tell us which of these sounds like you. We shape the day around your pace and arrange it on request, so it never feels like a tour.',
    items: [
      { title: 'Taste wine where it grows', description: 'Brunello in Tuscany, Barolo in Piedmont, or the volcanic reds of Etna. Walk the vines first, then sit down to a long tasting lunch.', image: hotelPhoto('casa-di-langa-italy') },
      { title: 'Take the waters', description: 'Italians have soaked in hot springs since Roman times. Spend a day or a week in the thermal pools of Tuscany or the island of Ischia.', image: hotelPhoto('mezzatorre-hotel-thermal-spa-italy') },
      { title: 'Spend a day on a private boat', description: 'Leave Positano after breakfast, swim in the coves around Capri, and come home salty, sunned and a little late for dinner.', image: '/media/hotel-programs/jumeirah/jumeirah_capri_palace_outdoor_16x9_landscape.jpg' },
      { title: 'Cook lunch with a local', description: 'Shop the market with a local cook, roll the pasta by hand, and eat what you made with a bottle from down the road.', image: hotelPhoto('il-falconiere-relais-spa-italy') },
      { title: 'Meet the art with a guide who loves it', description: 'One good guide turns a room of paintings into a story. We match you to someone who can read it aloud, for an hour or a whole day.', image: hotelPhoto('hotel-lungarno-italy') },
    ],
  },
  year: {
    title: 'The Italian year',
    body: 'There is no bad month, only a different trip. Find the thing you want most and read across.',
    rows: [
      { name: 'Cities on foot', note: 'Rome, Florence and Venice in mild weather', spans: [[3, 5], [9, 11]] },
      { name: 'Amalfi Coast & Capri', note: 'Most Positano hotels close from about November to mid-March', spans: [[4, 10]] },
      { name: 'The lakes', note: 'Gardens in flower, boats running', spans: [[4, 10]] },
      { name: 'Swimming', note: 'Warmest sea in late summer', spans: [[6, 9]] },
      { name: 'Wine harvest', note: 'Dates move with the weather each year', spans: [[9, 10]] },
      { name: 'Skiing in the Dolomites', note: 'Snow, sun and long lunches on the slopes', spans: [[12, 3]] },
    ],
  },
  posts: ['luxury-yacht-cruises-compared', 'best-wellness-resorts-in-the-world', 'luxury-travel-trends-2027'],
  faqs: [
    {
      q: 'What is the best time to visit Italy?',
      a: 'May, June, September and early October. The weather is warm without the heat and crowds of July and August, and the hotels on the coast and the lakes are open. Winter suits Rome, Florence, Venice and skiing in the Dolomites.',
    },
    {
      q: 'How many days do you need in Italy?',
      a: 'Ten to fourteen days is right for a first trip, split between two or three places. With a week, choose one city and one place to rest, such as Florence and the Tuscan hills.',
    },
    {
      q: 'Is it better to travel by train or by car?',
      a: 'Both. Take the train between cities: the fastest trains run from Rome to Florence in about an hour and a half, and from Florence to Venice in about two hours. Use a private driver for Tuscany and the Amalfi Coast, where the roads are narrow and the wine is good.',
    },
    {
      q: 'Do US travelers need a visa or ETIAS for Italy?',
      a: 'US passport holders do not need a visa for a vacation of up to 90 days. ETIAS, the new online travel permit, had not started as of November 2026. Europe does now record fingerprints and a photo at the border, so allow extra time when you land. We check the rules again before you travel.',
    },
    {
      q: 'Do you have to pay to enter Venice?',
      a: 'Only day visitors pay, and only on certain days. In 2027 there are 72 of them between March 26 and August 15, at 5 euros if you pay early and 10 euros if you do not. Overnight hotel guests do not pay, but they still need to register for the exemption.',
    },
    {
      q: 'What do we get when we book Italy through you?',
      a: 'One person who knows the whole trip. At many of the hotels here we can add benefits such as daily breakfast for two, a hotel credit, and an upgrade when a better room is free. What applies depends on the hotel and your dates, and we confirm it before you book.',
    },
  ],
}

const TUSCANY: WwtDestination = {
  slug: 'tuscany',
  name: 'Tuscany',
  country: 'Italy',
  parent: { slug: 'italy', name: 'Italy' },
  seoTitle: 'Tuscany Luxury Travel: Hotels, Villas & Wine Estates',
  seoDescription:
    'Plan a luxury trip to Tuscany: wine estates, thermal springs, castle hotels and private villas, with a month-by-month guide and the best area to stay.',
  updated: { label: 'January 2027', iso: '2027-01-01' },
  hero: {
    image: '/media/hotel-programs/como-hotels/Como-hero-tuscany-2200.jpg',
    alt: 'A castle hotel in the Tuscan hills at sunset',
    line: 'The hills have been practicing for this since the Renaissance.',
    text: 'Morning mist lifts off the vines. A gravel road, a line of cypress trees, a bell somewhere in the valley. In Tuscany the wine and the wellness were never two separate things. They are both what happens when you stop hurrying.',
  },
  intro: {
    heading: 'Stay on the land, not just near it',
    body: 'The best way to see Tuscany is from a country estate: four or five nights in the hills between Florence and Montalcino, with two nights in Florence before or after. You wake up among the vines, you eat what was picked that morning, and Siena, Pienza and San Gimignano become easy days out. Come in May or June for green hills, or in September and October for the harvest.',
  },
  facts: [
    { label: 'Best months', value: 'May, June, September, October' },
    { label: 'Time to allow', value: '5 to 7 nights' },
    { label: 'Getting there', value: 'About 90 minutes by train from Rome to Florence' },
    { label: 'Good for', value: 'Wine, food, thermal springs and art' },
  ],
  where: {
    title: 'Which part of Tuscany is yours?',
    body: 'An hour’s drive can change the trip completely. Here is how the region divides, and who each part suits.',
    places: [
      {
        name: 'Florence', area: 'florence', image: '/media/hotel-programs/four-seasons/florence-video-aspect16x9.jpg',
        blurb: 'A city you can cross on foot in half an hour and not finish in a lifetime. See the Uffizi, then cross the river to the workshops where people still carve, gild and bind by hand.',
      },
      {
        name: 'Chianti & Siena', area: 'chianti', image: hotelPhoto('borgo-san-felice-resort-italy'),
        blurb: 'This is the Tuscany in your head: vines, stone villages, and a bend in the road that makes you pull over. Base yourself here to taste Chianti Classico at the cellar door and have dinner in Siena.',
      },
      {
        name: 'Val d’Orcia', area: 'val-dorcia', image: hotelPhoto('monteverdi-tuscany-italy'),
        blurb: 'Bare, rolling, golden, and a UNESCO World Heritage landscape. Brunello comes from Montalcino, pecorino from Pienza, and the hot springs have been running since the Romans found them.',
      },
      {
        name: 'The coast', area: 'coast', image: hotelPhoto('landana-italy'),
        blurb: 'Few visitors know that Tuscany has a sea. Swim off the rocks at Porto Ercole, ride through the wild Maremma, or take a beach cabana in Forte dei Marmi as Italian families do every summer.',
      },
    ],
  },
  hotels: {
    title: 'Where we would stay in Tuscany',
    body: 'Castles, farms and a cliff above the sea. Choose by the day you want to have, and the right hotel is usually obvious.',
    picks: [
      {
        slug: 'castiglion-del-bosco-a-rosewood-hotel-italy', area: 'Montalcino',
        body: 'A 5,000-acre estate that makes its own Brunello. Stay in a suite in the old village or a restored farmhouse, and visit the cellar before dinner.',
        goodFor: 'wine lovers, golfers and families',
      },
      {
        slug: 'como-castello-del-nero-italy', area: 'Chianti',
        body: 'A 12th-century castle on 740 acres of Chianti, with frescoes upstairs, a calm modern spa below, and the Michelin-starred La Torre for the big evening.',
        goodFor: 'wine and wellness in equal parts',
      },
      {
        slug: 'borgo-santo-pietro-italy', area: 'South of Siena',
        body: 'A 300-acre working farm with only 22 rooms. The vegetables, the cheese and the skincare all begin in its own fields, and so does dinner at Saporium.',
        goodFor: 'food lovers and a true escape',
      },
      {
        slug: 'castello-di-casole-a-belmond-hotel-tuscany-italy', area: 'Casole d’Elsa',
        body: 'A 10th-century castle on one of Italy’s largest private estates, about an hour south of Florence. Hunt for truffles, ride across the estate, or do nothing at all by the pool.',
        goodFor: 'space, quiet and big views',
      },
      {
        slug: 'four-seasons-hotel-firenze-italy', area: 'Florence',
        body: 'A Renaissance palace and a former convent around an 11-acre private park, with a pool in the garden. The Duomo is a short walk away, and it feels like another century.',
        goodFor: 'art by day and a garden by evening',
      },
      {
        slug: 'hotel-il-pellicano-italy', area: 'Porto Ercole',
        body: 'Fifty rooms on a cliff above the Tyrrhenian Sea, with white umbrellas, a heated saltwater pool and steps down to the sea. It looks like a film because, for its guests, it always was one.',
        goodFor: 'a stylish few days by the sea',
      },
    ],
  },
  areas: TUSCANY_AREAS,
  villas: {
    title: 'A farmhouse for everyone you love',
    body: 'A Tuscan villa is where birthdays, reunions and quiet weeks all make sense. We can arrange the cook, the wine and the driver, so nobody draws the short straw.',
    picks: [
      { slug: 'villa-leila-italy', body: 'In the heart of Chianti, with the vineyards close enough to walk to and eight bedrooms to fill.' },
      { slug: 'villa-poderosa-italy', body: 'In the Val d’Orcia, among the rolling hills you have seen in every painting of this place.' },
      { slug: 'verdiana-italy', body: 'Eleven bedrooms in Chianti, for the kind of family trip that needs three cars and one very long table.' },
    ],
  },
  experiences: {
    title: 'Slow days, done well',
    body: 'None of these needs a tour bus. Pick one a day at most, leave the afternoon empty, and we will arrange the rest on request.',
    items: [
      { title: 'Join the harvest', description: 'In September and October the whole region smells of crushed grapes. Walk the rows, see the first pressing, and taste the finished wine beside the people who made it.', image: hotelPhoto('castello-banfi-il-borgo-italy') },
      { title: 'Follow a truffle dog', description: 'Head into the woods with a hunter and a very excited dog. Whatever they find goes over fresh pasta at lunch.', image: hotelPhoto('castel-monastero-italy') },
      { title: 'Soak in a hot spring', description: 'Thermal water rises warm from the ground around Montalcino and the Val d’Orcia. Go late in the day, when the steam meets the cool air and the hills turn blue.', image: hotelPhoto('castello-di-velona-resort-thermal-spa-winery-italy') },
      { title: 'Learn to make the pasta', description: 'Flour, eggs, a wooden board, and someone who has done it ten thousand times. You will go home with a recipe and a better opinion of your own kitchen.', image: hotelPhoto('il-falconiere-relais-spa-italy') },
      { title: 'See Florence with the right guide', description: 'The best guides do not recite dates. They show you one painting, one doorway, one workshop, and suddenly the whole city makes sense.', image: hotelPhoto('hotel-lungarno-italy') },
    ],
  },
  year: {
    title: 'The Tuscan year',
    body: 'The land sets the calendar here. Find the thing you want most and read across.',
    rows: [
      { name: 'Hill towns & vineyard walks', note: 'Green in spring, gold in fall', spans: [[4, 6], [9, 10]] },
      { name: 'Swimming on the coast', note: 'Porto Ercole, the Maremma, Forte dei Marmi', spans: [[6, 9]] },
      { name: 'Wine harvest', note: 'Dates move with the weather each year', spans: [[9, 10]] },
      { name: 'White truffles', note: 'San Miniato holds its truffle fair in November', spans: [[10, 12]] },
      { name: 'Quieter museums', note: 'Florence at its calmest', spans: [[1, 2], [11, 11]] },
      { name: 'Hot springs', note: 'Best when the air is cool', spans: [[1, 12]] },
    ],
  },
  posts: ['best-wellness-resorts-in-the-world', 'luxury-travel-trends-2027', 'luxury-yacht-cruises-compared'],
  faqs: [
    {
      q: 'What is the best time to visit Tuscany?',
      a: 'May and June for green hills and long evenings, or September and October for the wine harvest. July and August are hot and busy inland, which makes them better for the coast. November is for white truffles.',
    },
    {
      q: 'Should we stay in Florence or in the countryside?',
      a: 'Both, if you can. Spend two nights in Florence for the art, then four or five in the hills. If you only have a few days, choose the countryside and visit Florence for the day.',
    },
    {
      q: 'How many days do you need in Tuscany?',
      a: 'Five to seven nights. That gives you Florence, a wine day, a hill town or two, and at least one afternoon with nothing planned.',
    },
    {
      q: 'Do we need a car in Tuscany?',
      a: 'Not in Florence, where much of the center is closed to visitors’ cars. In the countryside you need wheels. We usually suggest a private driver for the wine days, so everyone can enjoy the tasting, and a rental car only if you like to explore on your own.',
    },
    {
      q: 'Can visitors join the wine harvest?',
      a: 'Yes, at some estates, usually as part of a vineyard visit and tasting. The harvest falls in September and October and the dates change each year, so we plan the week first and confirm the day closer to the time.',
    },
    {
      q: 'Are hotels in Tuscany open in winter?',
      a: 'In Florence and Siena, yes. Many country and coastal hotels close for part of the winter, and the dates change each year. Tell us your dates and we will show you what is open.',
    },
  ],
}

const FRANCE: WwtDestination = {
  slug: 'france',
  name: 'France',
  country: 'France',
  seoTitle: 'France Luxury Travel: Hotels, Wine & When to Go',
  seoDescription:
    'Plan a luxury trip to France: Paris, Champagne, Burgundy, Bordeaux, Provence and the Riviera, with the hotels we would choose, river cruises and when to go.',
  updated: { label: 'January 2027', iso: '2027-01-02' },
  hero: {
    image: '/media/hero images/four-seasons-CapFerrat_garden-hero.jpg',
    alt: 'A garden path leading down to the sea at Cap Ferrat',
    line: 'Nobody here apologizes for a two-hour lunch.',
    text: 'The bread is still warm, the market is packing up, and someone at the next table is arguing happily about cheese. France takes its pleasures seriously. Spend a little time here and you start to as well.',
  },
  intro: {
    heading: 'Paris, and then somewhere the wine comes from',
    body: 'The best first trip to France is Paris plus one region: three or four nights in the city, then five to seven among the vines or by the sea. Go in May, June or September, when the terraces are full and the heat is kind. Fast trains leave Paris for Champagne, Bordeaux and Provence, so the countryside is closer than it looks on the map.',
  },
  facts: [
    { label: 'Best months', value: 'May, June, September' },
    { label: 'Time to allow', value: '8 to 12 days' },
    { label: 'Getting around', value: 'Fast trains, then a private driver' },
    { label: 'Good for', value: 'Wine, food, art and the sea' },
  ],
  where: {
    title: 'Where to go in France',
    body: 'Drive two hours in any direction and the bread, the wine and the roofs all change. Start with the one that sounds like you.',
    places: [
      {
        name: 'Paris', area: 'paris', image: '/media/hotel-programs/four-seasons/fs_paris-hero-2200.jpg',
        blurb: 'See the big sights early, then give the rest of the day to one neighborhood. Coffee standing at the bar, a bookshop by the river, a small museum with nobody in it. That is the Paris people go back for.',
      },
      {
        name: 'Champagne', area: 'champagne', image: hotelPhoto('domaine-les-crayres-france'),
        blurb: 'Under the streets of Reims, millions of bottles wait in tunnels cut from chalk. Above them is a cathedral where kings were crowned. It is 45 minutes from Paris by train, and worth far more than a day.',
      },
      {
        name: 'Burgundy', area: 'burgundy', image: '/sites/wine-and-wellness/cruises/river/belmond-burgundy.jpg',
        blurb: 'A narrow stone wall can separate a good wine from one of the greatest on earth. Base yourself near Beaune, taste with the families who farm the rows, and finish in Lyon, where dinner is the main event.',
      },
      {
        name: 'Bordeaux', area: 'bordeaux', image: hotelPhoto('intercontinental-bordeaux-le-grand-hotel-france'),
        blurb: 'A golden city on a river, with grand châteaux on one side and the village of Saint-Émilion on the other. When you have tasted enough, the Atlantic and its oysters are an hour away.',
      },
      {
        name: 'Provence', area: 'provence', image: hotelPhoto('airelles-gordes-la-bastide-france'),
        blurb: 'Hill villages the color of honey, plane trees over the square, and a market for every day of the week. Lavender fills the Luberon from mid-June to mid-July. The rosé does not keep a season.',
      },
      {
        name: 'The Riviera', area: 'riviera', image: hotelPhoto('le-negresco-france'),
        blurb: 'Matisse came to Nice for the light and stayed for the rest of his life. Swim before breakfast, walk the cape path at Cap Ferrat, and climb to Èze once the day visitors have gone home.',
      },
    ],
  },
  hotels: {
    title: 'Where we would stay in France',
    body: 'Six addresses, from a Paris square to a pool above the sea. Four of them have vineyards for neighbors, which is not an accident.',
    picks: [
      {
        slug: 'ritz-paris-france', area: 'Paris',
        body: 'On Place Vendôme, with a hidden garden that most people who walk past never know about. Take tea in Salon Proust, then a very cold martini in the tiny Bar Hemingway.',
        goodFor: 'a first Paris, or the one you have waited for',
      },
      {
        slug: 'royal-champagne-hotel-spa-france', area: 'Champagne',
        body: 'An old coaching inn with a bright modern wing, looking out over a valley of vines near Épernay. There are 47 rooms, a serious spa, and an indoor pool with the same view.',
        goodFor: 'wine and wellness without choosing',
      },
      {
        slug: 'hostellerie-de-levernois-france', area: 'Burgundy',
        body: 'Just outside Beaune, in nearly 15 acres of gardens with a stream running through them. The kitchen garden feeds the restaurant, and the stone cellar is full of the neighbors’ best bottles.',
        goodFor: 'tasting all day and walking home to dinner',
      },
      {
        slug: 'les-sources-de-caudalie-france', area: 'Bordeaux',
        body: 'Set among the vines of Château Smith Haut Lafitte, 20 minutes from the city. The spa turns grapes into treatments, and La Grand’Vigne has two Michelin stars.',
        goodFor: 'a long weekend of spa mornings and red wine',
      },
      {
        slug: 'villa-la-coste-france', area: 'Provence, near Aix',
        body: 'A wine estate that is also an open-air museum. Walk 600 acres of vines and woods, past work by Tracey Emin and buildings by Frank Gehry and Tadao Ando, then sleep in your own villa suite.',
        goodFor: 'art lovers who also want a pool',
      },
      {
        slug: 'grand-hotel-du-cap-ferrat-a-four-seasons-hotel-france', area: 'Cap Ferrat',
        body: 'White, grand and facing the sea since 1908, at the tip of the peninsula between Nice and Monaco. Gardens run down through the pines to the pool at Club Dauphin.',
        goodFor: 'the Riviera as you always pictured it',
      },
    ],
  },
  areas: FRANCE_AREAS,
  villas: {
    label: 'Paris apartments',
    noun: 'apartment',
    title: 'Your own front door in Paris',
    body: 'A few days in an apartment changes the city. You learn which bakery, you keep cheese in the fridge, and the children have a door to close. For a house with a pool in the south, tell us your dates and we will look for the right one.',
    picks: [
      { slug: 'rue-de-courcelles-france', body: 'A wall of windows, a glass roof over the sofas, and space for two families to be together without being on top of each other.' },
      { slug: 'rue-de-luniversit-france', body: 'The tower is a stroll from the door. Tall windows, old mirrors and a proper dining table, for nights when nobody wants to go out.' },
      { slug: 'rue-du-cherche-midi-france', body: 'Painted beams overhead, and some of the best bread in Paris down the street. Right for two couples.' },
    ],
  },
  sea: {
    label: 'By water',
    title: 'See France from the water',
    body: 'The great wine towns grew up along rivers, because that is how the barrels traveled. Follow them by boat, and the vineyard is a short walk from your cabin.',
    lines: [
      {
        slug: 'belmond', name: 'Belmond', image: '/sites/wine-and-wellness/cruises/river/belmond-coquelicot.jpg',
        line: 'Seven private boats with their own chefs, on the quiet waters of Burgundy, Champagne, Provence and Bordeaux.', alt: 'The Belmond barge Coquelicot on a still river at dusk',
      },
      {
        slug: 'uniworld', name: 'Uniworld', image: '/media/cruises/uniworld/joie-de-vivre.jpg',
        line: 'S.S. Joie de Vivre leaves Paris for Normandy along the Seine, with antiques in the salon and fresh bread in the morning.', alt: 'S.S. Joie de Vivre moored below an old town',
      },
      {
        slug: 'riverside', name: 'Riverside Luxury Cruises', image: '/sites/wine-and-wellness/cruises/river/riverside-arles.jpg',
        line: 'From the kitchens of Lyon down the Rhône to Arles, where a Roman arena still stands in the middle of town.', alt: 'The Roman arena in Arles from above, beside the Rhône',
      },
      {
        slug: 'ponant', name: 'Ponant', image: '/media/cruises/ponant/le-ponant.jpg',
        line: 'A French line, and a real sailing yacht. Le Ponant takes 32 guests, and in June 2027 she leaves Nice for Sicily.', alt: 'The three-masted yacht Le Ponant under way',
      },
    ],
  },
  experiences: {
    title: 'Days you will talk about later',
    body: 'None of these needs a microphone or a flag to follow. Tell us which one you want first, and we will arrange it on request.',
    items: [
      { title: 'Go down into a Champagne cellar', description: 'It is cool, quiet, and longer than you expect. Taste a grower’s bottle next to a famous one, and decide for yourself which you would take home.', image: '/sites/wine-and-wellness/cruises/river/belmond-dining.jpg' },
      { title: 'Meet the Louvre with one good guide', description: 'Nobody sees all of it, so do not try. Choose a handful of works, hear the gossip behind them, and be outside with a coffee before your feet notice.', image: '/media/private-jets/four-seasons-private-jet/international-intrigue/paris/louvre-pyramid.jpg' },
      { title: 'Spend a spa day in the vineyards', description: 'Bordeaux worked out that grapes are good for more than drinking. Soak, steam and sleep a little, then open the shutters to rows of vines.', image: '/sites/wine-and-wellness/cruises/river/belmond-vineyard.jpg' },
      { title: 'Cook in a Provençal kitchen', description: 'Copper pots, a wood-burning stove, and whatever looked best at the market that morning. In winter, ask for the black truffles.', image: hotelPhoto('la-mirande-france') },
      { title: 'Give a day to the Riviera', description: 'Take a boat along the capes, drop anchor for a swim, and have lunch somewhere with sand under the table. Be back in time to do nothing by the pool.', image: '/media/hero images/four-seasons-CapFerrat-pool-hero.jpg' },
    ],
  },
  year: {
    title: 'The French year',
    body: 'Something is always in season here. Find the thing you want most and read across.',
    rows: [
      { name: 'Paris on foot', note: 'Mild days, and tables out on the sidewalk', spans: [[4, 6], [9, 10]] },
      { name: 'Lavender in Provence', note: 'Mid-June to mid-July in the Luberon, later around Sault', spans: [[6, 7]] },
      { name: 'Swimming on the Riviera', note: 'Warmest sea in late summer', spans: [[6, 9]] },
      { name: 'Wine harvest', note: 'Provence picks first and the dates move each year', spans: [[8, 10]] },
      { name: 'Black truffles', note: 'Richerenches holds its truffle market on Saturdays', spans: [[11, 3]] },
      { name: 'Skiing in the Alps', note: 'Courchevel, Megève and Val d’Isère', spans: [[12, 4]] },
    ],
  },
  posts: ['the-art-of-the-unhurried-holiday-flavors-of-burgundy', 'best-wellness-resorts-in-the-world', 'luxury-travel-trends-2027'],
  faqs: [
    {
      q: 'What is the best time to visit France?',
      a: 'May, June and September. The weather is warm, the gardens and terraces are open, and the crowds are lighter than in July and August. Come from mid-June to mid-July for lavender in the Luberon, in September for the wine harvest, and from December to April to ski.',
    },
    {
      q: 'How many days do you need in France?',
      a: 'Eight to twelve days is right for a first trip: three or four nights in Paris, then five to seven in one region. With only a week, pair Paris with Champagne, because the train takes about 45 minutes.',
    },
    {
      q: 'Is it better to travel by train or by car?',
      a: 'Take the train out of Paris and a car once you arrive. The fastest trains reach Reims in about 45 minutes, Bordeaux in just over two hours, and Avignon in about two hours and 40 minutes. In wine country a private driver means everyone can enjoy the tasting.',
    },
    {
      q: 'Which French wine region should we visit first?',
      a: 'Champagne if you are short on time, since it is so close to Paris. Burgundy if you like small cellars and family growers. Bordeaux for grand châteaux and a handsome city. Provence if the wine should come with sunshine and a pool.',
    },
    {
      q: 'Should we stay in Provence or on the Riviera?',
      a: 'Provence for villages, markets, vineyards and quiet. The Riviera for the sea, art museums and evenings out. With a week or more, do both: a few nights inland, then finish by the water.',
    },
    {
      q: 'Are hotels on the Riviera open in winter?',
      a: 'Some are, mostly in the cities such as Nice and Cannes. Several of the great seaside hotels close for the winter and open again in spring, and the dates change each year. Tell us when you can go and we will show you what is open.',
    },
    {
      q: 'Do US travelers need a visa or ETIAS for France?',
      a: 'US passport holders do not need a visa for a vacation of up to 90 days. ETIAS, the new online travel permit, had no confirmed start date as of December 2026, though Europe plans to begin in 2027. Fingerprints and a photo are now taken at the border, so allow extra time when you land. We check the rules again before you travel.',
    },
    {
      q: 'What do we get when we book France through you?',
      a: 'One person who knows the whole trip. At many of the hotels here we can add benefits such as daily breakfast for two, a hotel credit, and an upgrade when a better room is free. What applies depends on the hotel and your dates, and we confirm it before you book.',
    },
  ],
}

export const WWT_DESTINATIONS: WwtDestination[] = [ITALY, TUSCANY, FRANCE]

export function getWwtDestination(slug: string): WwtDestination | null {
  return WWT_DESTINATIONS.find(d => d.slug === slug) ?? null
}

type AreaHotel = Pick<LuxuryHotel, 'city' | 'state_region'>

/** Puts each hotel in one area. A hotel that matches none goes in the last. */
export function groupByArea<T extends AreaHotel>(hotels: T[], areas: HotelArea[]) {
  const groups = areas.map(area => ({ ...area, hotels: [] as T[] }))
  for (const h of hotels) {
    const match = groups.find(g => h.city && g.cities?.includes(h.city))
      ?? groups.find(g => h.state_region && g.regions?.includes(h.state_region))
      ?? groups[groups.length - 1]
    match.hotels.push(h)
  }
  return groups
}

/** The hotels for a destination's list, in its areas, from every hotel in its country. */
export function destinationHotels<T extends AreaHotel>(dest: WwtDestination, hotels: T[]) {
  const parent = dest.parent && getWwtDestination(dest.parent.slug)
  const mine = parent ? groupByArea(hotels, parent.areas).find(g => g.id === dest.slug)?.hotels ?? [] : hotels
  return groupByArea(mine, dest.areas)
}

/** "Cernobbio - Lake Como" to "Cernobbio", "Casole D'elsa" to "Casole d'Elsa", "Port-en-bessin" to "Port-en-Bessin". */
export function townName(city: string | null): string {
  if (!city) return ''
  return city
    .split(/ - |,/)[0]
    .replace(/(['-])(\w)/g, (_, mark, letter) => mark + letter.toUpperCase())
    .replace(/ D'/g, " d'")
    .replace(/ (Di|De|Del|Dei|Della)\b/g, m => m.toLowerCase())
    .replace(/-(De|En|La|Le|Les|Sur|D)(?=[-'])/g, m => m.toLowerCase())
    .replace(/^St\. Tropez$/, 'Saint-Tropez')
    .replace(/^Milano$/, 'Milan')
}
