import type { CruiseLine } from '@/lib/cruise-lines'

/**
 * Nine river lines on this site only (Dec 2026). `cruise_lines` is shared by
 * every advisor, so these stay out of the database. If one is added there
 * later with the same slug, the database row wins and this copy is ignored.
 * Photo sources and fact sources are in NOTES.md.
 */
interface AgentLayout { bespoke_layout?: string | null }

const P = '/sites/wine-and-wellness/cruises/river'
const LOGOS = '/assets/supplier logos'
const photo = (name: string) => `${P}/${name}.jpg`

type RiverLine = Pick<CruiseLine, 'name' | 'slug' | 'tagline' | 'description'>
  & Required<Pick<CruiseLine, 'intro' | 'benefits' | 'ships'>>
  & Pick<CruiseLine, 'destinations' | 'experiences'>
  & { hero: string; gallery: string[]; logos?: { white: string; black: string } }

const LINES: RiverLine[] = [
  {
    name: 'Tauck River Cruising', slug: 'tauck',
    tagline: 'Everything arranged, nothing to sign for',
    description: 'A river journey where the planning is already done. The excursions, the wine, the gratuities and the transfers are in the fare, and no ship carries more than 130 guests.',
    hero: photo('tauck-hero'),
    intro: {
      eyebrow: 'Tauck River Cruising',
      heading: 'Put your wallet away on day one',
      body: 'There is a particular kind of quiet that settles in when nobody hands you a bill. You come back from a morning in a Danube village, someone takes your coat, and lunch is already poured. Tauck builds its river journeys around that feeling. The riverboats carry 84, 98 or at most 130 guests, so the crew learns your coffee order by the second morning and going ashore never feels like a crowd.',
    },
    benefits: [
      { title: 'One Fare, Truly', description: 'Shore excursions, gratuities, drinks on board and airport transfers are included. You choose how to spend the day, not what it will cost.', image: photo('tauck-dining') },
      { title: 'Room to Exhale', description: 'Tauck Suites measure 300 square feet, with two French balconies that open the whole room to the river.', image: photo('tauck-suite') },
      { title: 'Two Places to Dine', description: 'Settle in at Compass Rose for the full evening, or keep it easy at Arthur’s, the smaller and more casual room.', image: photo('tauck-compass-rose') },
    ],
    destinations: [
      { name: 'The Danube and the Rhine', blurb: 'Terraced vineyards, church spires and castles on their crags. In the Wachau Valley the vines run right down to the water, and the wine in your glass that night was grown on the slope outside the window.', image_url: photo('tauck-wachau') },
      { name: 'The Rivers of France', blurb: 'The Seine loops past chalk cliffs and half-timbered towns on its way toward Normandy. Farther south, the Rhône trades them for Roman stone, lavender light and very good red wine.', image_url: photo('tauck-seine') },
    ],
    ships: [
      { name: 'ms Serene and ms Lumière', description: 'New in 2026. Serene sails the Seine and Lumière sails the Rhône, so both corners of France now have a ship of their own.' },
      { name: 'ms Andorinha', description: 'At home on the Douro in Portugal, where the river winds between the terraces that give the world its port.' },
      { name: 'ms Reverie and ms Saudade', description: 'The next arrivals, due in 2027. Reverie is planned for the Seine and Saudade for the Douro.' },
    ],
    gallery: ['tauck-hero', 'tauck-durnstein', 'tauck-budapest', 'tauck-wachau'].map(photo),
  },
  {
    name: 'Riverside Luxury Cruises', slug: 'riverside',
    tagline: 'A grand hotel that happens to float',
    description: 'Three ships on the great rivers of Europe, with a butler for every suite, a long dinner by the window and a new city at breakfast.',
    hero: photo('riverside-hero'),
    intro: {
      eyebrow: 'Riverside Luxury Cruises',
      heading: 'The butler already knows',
      body: 'Some mornings you want to be first off the ship. Other mornings you want breakfast in bed while Bratislava drifts by. Riverside is made for travelers who like to have the choice. Every suite has a butler, the bread and jam are made on board, and journeys run from three nights to twenty-three, so you can slip away for a long weekend or follow the river for weeks.',
    },
    benefits: [
      { title: 'A Butler for Every Suite', description: 'Not only the largest ones. Breakfast in the room, a jacket pressed, a table moved to eight. Ask once.', image: photo('riverside-suite') },
      { title: 'The Vintage Room', description: 'One table, twelve seats and a menu written around the wine. It carries an extra charge, and it is the evening wine lovers talk about on the way home.', image: photo('riverside-vintage-room') },
      { title: 'A Fare That Fits You', description: 'Choose from full board to all-inclusive. We will walk you through which one makes sense for how you like to travel.', image: photo('riverside-dinner') },
    ],
    destinations: [
      { name: 'The Danube', blurb: 'Vienna for the music, Budapest for the lights, and the small towns between them for everything else. Passau sits where three rivers meet, and it is best seen from the water.', image_url: photo('riverside-danube') },
      { name: 'The Rhône and the Saône', blurb: 'From the kitchens of Lyon down to Arles, where a Roman arena still anchors the old town. This is the route for people who plan their days around lunch.', image_url: photo('riverside-arles') },
    ],
    ships: [
      { name: 'Riverside Mozart', description: 'Sails the Danube at twice the width of most river ships. That buys four restaurants, a pool and a proper spa.', image: photo('riverside-mozart') },
      { name: 'Riverside Ravel', description: 'Based in the south of France, on the Rhône and the Saône, with long windows and slow lunches.', image: photo('riverside-ravel') },
      { name: 'Riverside Debussy', description: 'Follows the Rhine, the Main and the Danube, from Dutch canals to Bavarian market squares.', image: photo('riverside-debussy') },
    ],
    gallery: ['riverside-hero', 'riverside-pool', 'riverside-drachenburg', 'riverside-suite'].map(photo),
  },
  {
    name: 'Belmond', slug: 'belmond',
    tagline: 'Les Bateaux Belmond, the canals of France',
    description: 'Seven private boats on the quiet waterways of France. Six to twelve guests, your own chef, and a pace set by the lockkeeper.',
    hero: photo('belmond-hero'),
    intro: {
      eyebrow: 'Les Bateaux Belmond',
      heading: 'A country house, untied from the bank',
      body: 'This is not a cruise in any sense you are used to. You gather the people you love most and drift through Burgundy, Champagne or Provence with a captain, a chef and a guide. The boat moves slowly enough that you can step off, cycle along the towpath and meet it at the next lock. By then the table is set, and someone has found the cheese you liked at the market.',
    },
    benefits: [
      { title: 'Yours Alone', description: 'Take the whole boat for family or old friends, and the hours and menus follow you. Traveling as a couple? Napoléon also sails by the cabin.', image: photo('belmond-lounge') },
      { title: 'A Chef at the Helm of the Table', description: 'Dominique Crenn is culinary curator for the fleet, and each boat has its own chef cooking from the markets you pass.', image: photo('belmond-dining') },
      { title: 'A Pool on the Canal', description: 'Marguerite, Lilas and Pivoine each have a pool on deck. Napoléon has a jacuzzi. The vineyards do the rest.', image: photo('belmond-pool') },
    ],
    destinations: [
      { name: 'Burgundy and Champagne', blurb: 'Mornings in the cellars, afternoons among the painted roofs and market squares, evenings on deck with the bottle you chose that day. These are small places, and a small boat is the way to meet them.', image_url: photo('belmond-burgundy') },
      { name: 'Provence and Bordeaux', blurb: 'Follow the Rhône past papal towers and olive groves, or go west for the great châteaux. Open the shutters and the vines are right there.', image_url: photo('belmond-vineyard') },
    ],
    ships: [
      { name: 'Coquelicot', description: 'Champagne. Three cabins for six guests, and the right address for anyone who thinks Champagne is a place first.', image: photo('belmond-coquelicot') },
      { name: 'Marguerite', description: 'Burgundy. Eight guests and a heated pool, with Christmas sailings in Paris.', image: photo('belmond-marguerite') },
      { name: 'Lilas', description: 'Burgundy. Four cabins, a pool on deck and long lunches beside it.', image: photo('belmond-lilas') },
      { name: 'Pivoine', description: 'Provence. Eight guests, a heated pool and that famous southern light.', image: photo('belmond-pivoine') },
      { name: 'Fleur de Lys', description: 'Burgundy. Six guests, for the smallest and most private of celebrations.', image: photo('belmond-fleur-de-lys') },
      { name: 'Napoléon', description: 'The Rhône and Provence. Six cabins for twelve guests, the largest of the boats.', image: photo('belmond-napoleon') },
    ],
    gallery: ['belmond-hero', 'belmond-deck', 'belmond-marguerite', 'belmond-coquelicot'].map(photo),
  },
  {
    name: 'Aqua Expeditions', slug: 'aqua-expeditions',
    tagline: 'The Amazon and the Mekong, up close',
    description: 'Small ships with floor-to-ceiling windows, skiffs that slip into the flooded forest, and a very good dinner waiting when you come back.',
    hero: photo('aqua-hero'),
    intro: {
      eyebrow: 'Aqua Expeditions',
      heading: 'Where the river is the wild part',
      body: 'At first light the skiff cuts its engine and the forest starts talking. A naturalist points, and what looked like a branch turns out to be a sloth. An hour later you are in a cool, quiet suite with the river sliding past the glass. Aqua Expeditions takes no more than forty guests on its river ships, which means you hear the guide, you see the bird, and nobody is standing in front of you.',
    },
    benefits: [
      { title: 'Two Outings a Day', description: 'Naturalists and local guides lead excursions morning and afternoon, by skiff, on foot and by kayak.', image: photo('aqua-naturalist') },
      { title: 'Suites That Face the River', description: 'Wide windows and calm rooms, so the view keeps going after the excursion ends.', image: photo('aqua-suite') },
      { title: 'Food With a Sense of Place', description: 'Pedro Miguel Schiaffino shapes the menus in the Amazon and Benjamin Cross on the Mekong, both cooking from what grows nearby.', image: photo('aqua-lounge') },
    ],
    destinations: [
      { name: 'The Peruvian Amazon', blurb: 'Black water so still it doubles the sky, creeks that open only when the river rises, and wildlife that has never learned to be shy. You sail deep into it and sleep well anyway.', image_url: photo('aqua-amazon-forest') },
      { name: 'The Mekong', blurb: 'Cambodia and Vietnam from the water. Floating villages, golden temple roofs and monks in saffron robes on their morning walk, reached by private tender.', image_url: photo('aqua-pagoda') },
    ],
    ships: [
      { name: 'Aqua Nera', description: 'The Peruvian Amazon. Twenty suites for forty guests, with a crew of forty. That is one for each of you.', image: photo('aqua-nera') },
      { name: 'Aria Amazon', description: 'The Peruvian Amazon. Sixteen suites and thirty-two guests, so everyone is out on the water within minutes.', image: photo('aqua-aria-amazon') },
      { name: 'Aqua Mekong', description: 'Cambodia and Vietnam. Twenty suites, a plunge pool and a spa for the hot afternoons.', image: photo('aqua-mekong') },
    ],
    gallery: ['aqua-skiff', 'aqua-kayak', 'aqua-tender', 'aqua-hero'].map(photo),
  },
  {
    name: 'Avalon Waterways', slug: 'avalon-waterways',
    tagline: 'The bed faces the river',
    description: 'Most ships put the view behind you. Avalon turned the bed around and opened the wall, so the first thing you see each morning is Europe going by.',
    hero: photo('avalon-hero'),
    logos: {
      white: `${LOGOS}/white transparent/cruise/avalonWaterways-white-600.png`,
      black: `${LOGOS}/black transparent/cruise/avalonWaterways-black-600.png`,
    },
    intro: {
      eyebrow: 'Avalon Waterways',
      heading: 'Wake up to it',
      body: 'Think about how a river day really goes. You are ashore for the cathedral and the cellar, and then you are back, shoes off, with a glass of something local and an hour before dinner. That hour is where Avalon shines. In a Panorama Suite the window runs wall to wall and slides wide open, and the room becomes a balcony with a bed in it. The Danube, the Rhine, the Rhône, the Douro: you see them all from the pillow.',
    },
    benefits: [
      { title: 'The Panorama Suite', description: 'At 200 square feet, about thirty percent larger than the river cruise average, with two full decks of them on each Suite Ship.', image: photo('avalon-suite') },
      { title: 'An Easy Living Room', description: 'Deep sofas, long windows and a bar that remembers you. It is where the ship gathers before dinner.', image: photo('avalon-lounge') },
      { title: 'The Top Deck', description: 'A lounger, a blanket if you need one, and a bridge or two passing overhead.', image: photo('avalon-sky-deck') },
    ],
    ships: [
      { name: 'The Suite Ships of Europe', description: 'A fleet of around fifteen on the Danube, Rhine, Rhône, Seine and beyond, with Avalon Alegria on the Douro.' },
      { name: 'Avalon Saigon and MS Farah', description: 'Saigon sails the Mekong through Vietnam and Cambodia. MS Farah sails the Nile, temple to temple.' },
      { name: 'Delfin III', description: 'The Peruvian Amazon with just 44 guests, for travelers who have already done the Danube.' },
    ],
    gallery: ['avalon-hero', 'avalon-suite', 'avalon-lounge', 'avalon-sky-deck'].map(photo),
  },
  {
    name: 'American Cruise Lines', slug: 'american-cruise-lines',
    tagline: 'The rivers that made the country',
    description: 'Leave the passport in the drawer. Follow Lewis and Clark down the Columbia, or drift the Mississippi from town to town on a riverboat of no more than 180 guests.',
    hero: photo('american-hero'),
    intro: {
      eyebrow: 'American Cruise Lines',
      heading: 'The great trip you can drive to',
      body: 'We tend to save our wonder for places that need a flight and a phrasebook. Then you stand on deck in the Columbia River Gorge with a glass of Oregon pinot, and a waterfall comes off the cliff beside you. These are small riverboats on storied American water, with a balcony of your own and history told in the towns where it happened.',
    },
    benefits: [
      { title: 'A Balcony of Your Own', description: 'Every stateroom on the newer riverboats has a private balcony, so the river is always one door away.', image: photo('american-columbia-ship') },
      { title: 'The First Night Is Handled', description: 'A hotel night before you sail is included. Fly in, sleep well, and start the trip rested.', image: photo('american-deck') },
      { title: 'Wine Country First', description: 'Add a few days among the Willamette Valley wineries before you board in Portland. We would.', image: photo('american-multnomah') },
    ],
    destinations: [
      { name: 'The Columbia and the Snake', blurb: 'Portland to Clarkston in nine days, or the Gorge in seven. Evergreen cliffs give way to golden hills and vineyards, and the river changes color along with them.', image_url: photo('american-columbia-gorge') },
      { name: 'The Mississippi', blurb: 'The lower river for jazz, gumbo and live oaks. The upper river for bluffs, eagles and the small towns Mark Twain wrote down. Both are better slowly.', image_url: photo('american-riverboat') },
    ],
    ships: [
      { name: 'The Modern Riverboats', description: 'American Jazz, Melody, Symphony and Serenade, each with around 180 guests and bright, wide-windowed lounges.' },
      { name: 'The Paddlewheelers', description: 'American Splendor and American Pride. The classic silhouette, for 180 and 150 guests.' },
      { name: 'The New Arrivals', description: 'American Encore joined in 2026. American Anthem is due on the Columbia and Snake in April 2027.' },
    ],
    gallery: ['american-hero', 'american-columbia-ship', 'american-mississippi', 'american-columbia-gorge'].map(photo),
  },
  {
    name: 'French Country Waterways', slug: 'french-country-waterways',
    tagline: 'Six nights, a dozen guests, very good Burgundy',
    description: 'Four hotel barges on the canals of France, made for people who believe a week is best measured in vineyards.',
    hero: photo('fcwl-hero'),
    intro: {
      eyebrow: 'French Country Waterways',
      heading: 'For those who read the label',
      body: 'More than two dozen wines are poured over the week, and over half of them come from Grand Cru and Premier Cru vineyards. That tells you most of what you need to know. The rest is canal water, plane trees, a chef coming back from the market, and eight to twelve people who start as strangers and end up trading addresses. The barges sail from late March to October, six nights at a time.',
    },
    benefits: [
      { title: 'The Wine List Is the Itinerary', description: 'Corton-Charlemagne with the lobster, a Meursault at lunch. The bar is open and the pours are serious.', image: photo('fcwl-dinner') },
      { title: 'One Starred Dinner Ashore', description: 'Each week includes an evening at a Michelin-starred table, such as Les Crayères in Reims or Lameloise in Burgundy.', image: photo('fcwl-crayeres') },
      { title: 'Bicycles at the Ready', description: 'Every barge carries its own. Ride ahead along the towpath and wait for her at the next lock.', image: photo('fcwl-lock') },
    ],
    destinations: [
      { name: 'The Côte d’Or, aboard Adrienne', blurb: 'The golden slope of Burgundy, where the village names read like a very good wine list. Dinner ashore is at Lameloise.', image_url: photo('fcwl-adrienne') },
      { name: 'Alsace-Lorraine, aboard Horizon II', blurb: 'Half French, half something older. Timbered villages, crisp whites and an evening at Villa René Lalique.', image_url: photo('fcwl-horizon') },
      { name: 'The Upper Loire, aboard Nenuphar', blurb: 'A gentler, greener France between the Loire and Burgundy, with dinner at Maison Medard in Boulleret.', image_url: photo('fcwl-nenuphar') },
      { name: 'Champagne, aboard Princess', blurb: 'Chalk cellars, vineyard towns and a table at Les Crayères in Reims, one of the great dining rooms of France.', image_url: photo('fcwl-princess') },
    ],
    ships: [],
    gallery: [],
  },
  {
    name: 'Heritage Line', slug: 'heritage-line',
    tagline: 'The Mekong, the way it used to be sailed',
    description: 'Carved wood, four-poster beds and slow brown water. Small ships in Vietnam, Cambodia and Laos, each one built with a story in mind.',
    hero: photo('heritage-hero'),
    intro: {
      eyebrow: 'Heritage Line',
      heading: 'A slower century',
      body: 'Step aboard and the light goes amber. There are carved rails, deep cushions and a lamp lit in the corner, and beyond them a farmer leading his oxen home along the bank. Heritage Line builds ships that belong to the rivers they sail. The Jahan nods to British India, Anouvong to old Laos. You go ashore to temples and weaving villages, and you come back to a cold towel and a drink with a view.',
    },
    benefits: [
      { title: 'Rooms With a Past', description: 'Carved headboards, polished floors and doors that open to the river. No two ships feel alike.', image: photo('heritage-suite') },
      { title: 'A Pool in the Middle of the Mekong', description: 'The Jahan has a pool laid in mosaic tile. Her Noble Suites add a jacuzzi on a private balcony.', image: photo('heritage-pool') },
      { title: 'Long Tables, White Linen', description: 'Dinner in a timbered dining room, with local flavors on the plate and the river going dark outside.', image: photo('heritage-dining') },
    ],
    destinations: [
      { name: 'The Lower Mekong', blurb: 'Seven nights between Vietnam and Cambodia. Ox carts and stilt houses, floating markets and silk weavers, with the temples of Angkor close at hand.', image_url: photo('heritage-ox-cart') },
      { name: 'The Upper Mekong', blurb: 'Laos, between Huay Xai and Luang Prabang, in three unhurried nights. Limestone, jungle and hardly another boat. Longer routes carry on to Vientiane.', image_url: photo('heritage-laos') },
    ],
    ships: [
      { name: 'The Jahan', description: 'Vietnam and Cambodia. Twenty-six cabins, a pool deck and a club lounge out of British India.', image: photo('heritage-jahan') },
      { name: 'Jayavarman', description: 'Vietnam and Cambodia. Intimate and elegant, with a butler for the top suites.', image: photo('heritage-jayavarman') },
      { name: 'Anouvong', description: 'Laos. Only ten staterooms and suites, for the quiet stretch of the river.', image: photo('heritage-hero') },
    ],
    gallery: ['heritage-hero', 'heritage-lounge', 'heritage-jayavarman', 'heritage-laos'].map(photo),
  },
  {
    name: 'Abercrombie & Kent', slug: 'abercrombie-kent',
    tagline: 'The Nile, with someone who can read the walls',
    description: 'Small ships between Luxor and Aswan, an Egyptologist at your side, and tombs opened when the crowds have gone home.',
    hero: photo('ak-hero'),
    intro: {
      eyebrow: 'Abercrombie & Kent',
      heading: 'Egypt, unhurried',
      body: 'There is a moment on the Nile, usually around five, when the desert turns the color of apricots and a felucca crosses the bow without a sound. You will remember it longer than the pyramids. Abercrombie & Kent sails this stretch with small ships and an Egyptologist on hand from the first temple to the last. You see Karnak early, Philae slowly, and dinner is on deck as the light goes.',
    },
    benefits: [
      { title: 'Doors That Open for You', description: 'On Nile Seray, private openings of the tombs of Tutankhamun and Amenhotep III, without the line.', image: photo('ak-valley-of-the-kings') },
      { title: 'Your Own Egyptologist', description: 'Someone who can read the walls out loud. It changes everything you are looking at.', image: photo('ak-philae') },
      { title: 'Dinner on Deck', description: 'Lanterns, linen and the hills going violet across the water.', image: photo('ak-sunset-deck') },
    ],
    destinations: [
      { name: 'Luxor', blurb: 'Karnak at first light, before the heat and the tour buses. The columns are taller than you imagine, and with the right guide they start to speak.', image_url: photo('ak-karnak') },
      { name: 'Aswan', blurb: 'The river widens, the islands turn green and white sails lean into the wind. You will spend an hour on a felucca here with nothing to do, and that is the point.', image_url: photo('ak-aswan') },
    ],
    ships: [
      { name: 'Nile Seray', description: 'The newest. Thirty-two suites for sixty-four guests, sailing four nights from Luxor to Aswan.' },
      { name: 'Sun Boat III', description: 'Up to thirty-six guests in 1920s style, with a plunge pool on the top deck.' },
      { name: 'Sun Boat IV', description: 'The larger sister, with forty cabins and suites and the same easy pace between Luxor and Aswan.' },
      { name: 'Nile Adventurer', description: 'Thirty-two cabins and suites on the classic route between the temples.' },
      { name: 'Zein Nile Chateau', description: 'Six cabins, twelve guests, one party. Take the whole boat and set your own hours.' },
      { name: 'Pure Amazon', description: 'A different river altogether. The same quiet care, carried into the Peruvian rainforest.' },
    ],
    gallery: ['ak-aswan', 'ak-luxor', 'ak-ship', 'ak-dining'].map(photo),
  },
]

const RIVER_LINES: CruiseLine[] = LINES.map(({ hero, gallery, logos, ...line }, i) => ({
  ...line,
  id: `wwt-${line.slug}`,
  logo_url: logos?.black ?? null,
  logo_url_white: logos?.white ?? null,
  logo_url_black: logos?.black ?? null,
  hero_image_url: hero,
  cruise_types: ['river'],
  highlights: [],
  slider_images: gallery,
  sort_order: 1000 + i,
}))

/** The lines that exist only on this site. Empty for every other advisor. */
export function getRiverLines(agent: AgentLayout | null): CruiseLine[] {
  return agent?.bespoke_layout === 'wwt' ? RIVER_LINES : []
}
