/**
 * Relaxury Travel by Josie: destination pages and client Q&As.
 *
 * Copy is Josie's own, from her Google Doc "Relaxury website: destination pages
 * and Q&As" (2026-12-25). Photos are supplier photography until she sends her
 * own. Each page also lists hotels from the shared `luxury_hotels` table,
 * matched by `hotels` below.
 */

export interface RelaxuryFaq {
  q: string
  a: string
}

/** One hotel Josie picked for a destination page. */
export interface RelaxuryHotelPick {
  name: string
  place: string
  /** Row in `luxury_hotels`: the card links to its page and uses its photo. */
  slug: string
}

export interface RelaxuryDestination {
  slug: string
  name: string
  /** Search title, before the site name is added. */
  title: string
  description: string
  heading: string
  body: string[]
  /** Author of a quote in RELAXURY.testimonials to show on the page. */
  quoteAuthor?: string
  facts: { label: string; text: string }[]
  faqs: RelaxuryFaq[]
  /** Which rows of `luxury_hotels` belong to this destination. */
  hotels: { country?: string; regions?: string[] }
  /** Josie's own picks, in her order. When set, these are shown instead of the `hotels` filter. */
  hotelPicks?: RelaxuryHotelPick[]
  image: string
  imageAlt: string
}

export const RELAXURY_DESTINATIONS: RelaxuryDestination[] = [
  {
    slug: 'italy',
    name: 'Italy',
    title: 'Luxury Italy Travel Advisor',
    description:
      'Custom Italy trips from Rome and Tuscany to the Amalfi Coast and Sicily, planned by Josie Schiavone with Virtuoso and SmartFlyer hotel perks.',
    heading: 'Italy, planned around how you like to travel',
    body: [
      'Italy is the trip most people dream about longest, and the one most often crammed too tight. Josie plans it at a relaxed pace: fewer hotel changes, a private driver between stops, private guides where they matter, and long lunches left open on purpose.',
      "She books Italy's best hotels through her preferred programs, so you arrive with upgrades when available, daily breakfast and a hotel credit. Rome, Florence and Venice pair well with a slower countryside stay in Tuscany or Umbria, then the sea on the Amalfi Coast, Puglia or Sicily. Between stops, your driver can build in a winery lunch or a hill town on the way.",
    ],
    facts: [
      { label: 'Best time', text: 'April to June and September to October for warm days and fewer crowds. July and August are busy and hot, but ideal on the coast.' },
      { label: 'How long', text: '10 to 14 days for two or three regions. A week works well for one city and one coast or countryside stay.' },
      { label: 'Great for', text: 'Honeymoons, milestone birthdays, multigenerational families, and food and wine lovers.' },
    ],
    faqs: [
      { q: 'How many places should we visit in 10 days?', a: 'Usually three. More than that and you spend your trip packing and in transit.' },
      { q: 'How do we get between regions?', a: 'With a private driver, door to door. Between Rome, Florence and Milan, a first-class high-speed train with private transfers at each end is often quicker, and Josie arranges both.' },
      { q: 'Can you get us into the best restaurants and wineries?', a: 'Yes. Josie books tables, private tastings and cooking experiences ahead, so the moments that sell out are already in your plan.' },
    ],
    hotels: { country: 'Italy' },
    hotelPicks: [
      { name: 'Hotel de la Ville', place: 'Rome', slug: 'hotel-de-la-ville-a-rocco-forte-hotel-italy' },
      { name: 'Hotel Savoy', place: 'Florence', slug: 'hotel-savoy-a-rocco-forte-hotel-italy' },
      { name: 'Castiglion del Bosco', place: 'Montalcino, Tuscany', slug: 'castiglion-del-bosco-a-rosewood-hotel-italy' },
      { name: 'Baglioni Hotel Luna', place: 'Venice', slug: 'baglioni-hotel-luna-italy' },
      { name: 'Il San Pietro di Positano', place: 'Amalfi Coast', slug: 'il-san-pietro-di-positano-italy' },
      { name: 'Caruso', place: 'Ravello, Amalfi Coast', slug: 'caruso-a-belmond-hotel-amalfi-coast-italy' },
      { name: 'San Domenico Palace', place: 'Taormina, Sicily', slug: 'san-domenico-palace-taormina-a-four-seasons-hotel-italy' },
    ],
    image: '/media/hotel-programs/como-hotels/Como-hero-tuscany-2200.jpg',
    imageAlt: 'Hilltop estate in the Tuscan countryside',
  },
  {
    slug: 'portugal',
    name: 'Portugal',
    title: 'Luxury Portugal Travel Advisor',
    description:
      'Custom Portugal trips to Lisbon, Sintra, Porto, the Douro Valley and the Algarve, planned by Josie Schiavone with VIP hotel perks.',
    heading: "Portugal, from Lisbon's hills to the Douro's vineyards",
    body: [
      'Portugal packs a lot into a short flight from the East Coast: a lively capital, palace towns, wine country and beaches. Josie plans it so each stop has room to breathe, with private drivers between regions and guides who know where to skip the lines.',
      'A classic route starts in Lisbon with a day in Sintra, then heads north to Porto and a few nights in a Douro Valley wine estate. Add the Algarve or the Alentejo for beach and countryside time.',
    ],
    quoteAuthor: 'Joanne',
    facts: [
      { label: 'Best time', text: 'April to June and September to October. The Douro harvest runs in September.' },
      { label: 'How long', text: '8 to 12 days for Lisbon, Porto and the Douro. Add 3 to 4 days for the beach.' },
      { label: 'Great for', text: 'First trips to Europe, couples, wine lovers, and families who want an easy pace.' },
    ],
    faqs: [
      { q: 'Is Portugal good for a first trip to Europe?', a: "Yes. Distances are short, the food is wonderful, and it's easy to get around with a driver." },
      { q: 'How do we see Sintra without the crowds?', a: 'Go early with a private guide and pre-booked palace times. Josie arranges both.' },
      { q: 'How do we get between Lisbon, Porto and the Douro?', a: 'With a private driver, so you can stop for lunch along the way and arrive at your Douro estate without changing cars.' },
    ],
    hotels: { country: 'Portugal' },
    image: '/sites/relaxury/destinations/portugal-lisbon.jpg',
    imageAlt: 'Tiled square in the Chiado district of Lisbon',
  },
  {
    slug: 'greece',
    name: 'Greece',
    title: 'Luxury Greece and Greek Islands Travel Advisor',
    description:
      'Custom Greek island trips to Athens, Santorini, Paros, Naxos, Mykonos and beyond, planned by Josie Schiavone with VIP hotel perks and full-day greeters who make island travel easy.',
    heading: 'Greece and the islands, at an island pace',
    body: [
      'The Greek islands look simple on a map and get complicated fast: connections between islands, schedules that change, and hotels that fill a year out. Josie works with a trusted Athens-based partner to handle the details, with private transfers at every stop and premium seats on fast ferries or short flights between islands. On travel days, a full-day greeter takes you point to point, from your hotel to the port and on to your next hotel, so all you have to do is show up!',
      'Most trips start with a night or two in Athens, then two or three islands. Santorini brings the caldera views, while Paros, Naxos, Tinos and Milos feel quieter and more local. Mykonos suits travelers who want beach clubs and nightlife.',
    ],
    facts: [
      { label: 'Best time', text: 'May, June and September for warm water without peak crowds. July and August are hottest and busiest, and the island winds pick up.' },
      { label: 'How long', text: '10 to 14 days for Athens plus two or three islands.' },
      { label: 'Great for', text: "Honeymoons, friends' trips, families with older kids, and anyone who loves the sea." },
    ],
    faqs: [
      { q: 'How many islands should we visit?', a: 'Two or three. Each move takes most of a day, so more islands means more cost and less beach.' },
      { q: 'How do we get between islands?', a: 'By fast ferry with premium seats or a short flight, depending on the route. For ferry days, Josie can book you a full-day greeter who takes you from your hotel to the port and on to your next hotel.' },
      { q: 'When should we book?', a: 'For May to September, as early as you can. The best island hotels often fill nearly a year ahead.' },
    ],
    hotels: { country: 'Greece' },
    hotelPicks: [
      { name: 'Four Seasons Astir Palace', place: 'Athens', slug: 'four-seasons-astir-palace-hotel-athens-greece' },
      { name: 'Canaves Epitome', place: 'Santorini', slug: 'canaves-epitome-greece' },
      { name: 'Canaves Oia Suites', place: 'Santorini', slug: 'canaves-oia-suites-greece' },
      { name: 'Kalesma', place: 'Mykonos', slug: 'kalesma-mykonos-greece' },
      { name: 'Mykonos Grand', place: 'Mykonos', slug: 'mykonos-grand-hotel-resort-greece' },
      { name: 'Parilio', place: 'Paros', slug: 'parilio-a-member-of-design-hotels-greece' },
    ],
    image: '/media/hotel-programs/featured/marriott-international-luminous/05-mystique-a-luxury-collection-hotel-santorini.jpg',
    imageAlt: 'Clifftop pool above the caldera in Santorini',
  },
  {
    slug: 'japan',
    name: 'Japan',
    title: 'Luxury Japan Travel Advisor',
    description:
      'Custom Japan trips to Tokyo, Kyoto, Kanazawa and traditional ryokan, planned by Josie Schiavone with private guides and VIP hotel perks.',
    heading: "Japan, beyond the first-timer's checklist",
    body: [
      'Japan rewards good planning more than almost anywhere. Josie handles the parts that trip people up: first-class seats on the bullet train, luggage sent ahead between hotels, restaurant bookings that open weeks ahead, and private guides and drivers who meet you at each stop.',
      'A first trip usually pairs Tokyo with Kyoto. For something less crowded, Josie adds a night or two in a traditional ryokan with hot spring baths, or the bullet train to Kanazawa and its gardens, crafts and seafood.',
    ],
    quoteAuthor: 'Nomi',
    facts: [
      { label: 'Best time', text: 'Late March to early April for cherry blossoms, and October to November for fall color. Both book up early.' },
      { label: 'How long', text: '10 to 14 days for Tokyo, Kyoto and one more stop.' },
      { label: 'Great for', text: 'First trips to Asia, food lovers, families with older kids, and design and culture lovers.' },
    ],
    faqs: [
      { q: 'Is the bullet train the best way to travel?', a: "Between cities, usually yes. It's fast, smooth and right in the city center. Josie books Green Car first-class seats, with a private guide or driver to meet you at each end." },
      { q: 'What is a ryokan stay like?', a: 'A traditional inn with tatami rooms, hot spring baths and a multi-course dinner. One or two nights is a highlight for most travelers.' },
      { q: 'What do we do with our luggage on the train?', a: "Send it ahead. Japan's luggage forwarding is reliable, and Josie builds it into the plan." },
    ],
    hotels: { country: 'Japan' },
    hotelPicks: [
      { name: 'The Okura Tokyo', place: 'Tokyo', slug: 'the-okura-tokyo-japan' },
      { name: 'Bvlgari Hotel Tokyo', place: 'Tokyo', slug: 'bvlgari-hotel-tokyo-japan' },
      { name: 'Capella Kyoto', place: 'Kyoto', slug: 'capella-kyoto-japan' },
      { name: 'Hakone Gora Karaku', place: 'Hakone', slug: 'hakone-gora-karaku-japan' },
      { name: 'Gen Hakone Gora', place: 'Hakone', slug: 'gen-hakone-gora-japan' },
      { name: 'Korinkyo', place: 'Kanazawa', slug: 'korinkyo-japan' },
    ],
    image: '/sites/relaxury/destinations/japan-kyoto.jpg',
    imageAlt: 'Woman in a blue kimono beside a garden pond in Kyoto',
  },
  {
    slug: 'patagonia',
    name: 'Patagonia',
    title: 'Luxury Patagonia Travel Advisor: Chile and Argentina',
    description:
      'Custom Patagonia trips to Torres del Paine, El Calafate and El Chaltén, often paired with Buenos Aires or Santiago, planned by Josie Schiavone.',
    heading: 'Patagonia, wild days and comfortable nights',
    body: [
      "Patagonia is one of the last great wild places, and it's remote. Josie plans it with trusted local partners in Chile and Argentina, with private transfers and guides, so the long travel days run smoothly and you spend your time outdoors.",
      'On the Chilean side, all-inclusive lodges near Torres del Paine include guided hikes, meals and transfers. On the Argentine side, El Calafate and the Perito Moreno Glacier pair with hiking near El Chaltén. Most trips start or end with a few nights in Buenos Aires or Santiago, and some add the Chilean or Argentine wine country.',
    ],
    facts: [
      { label: 'Best time', text: 'October to April, the southern spring and summer. December to February is warmest and busiest, and the wind is strong year-round.' },
      { label: 'How long', text: '10 to 14 days, including a city stop on each end.' },
      { label: 'Great for', text: 'Active couples, families with teens, nature and wildlife lovers, and milestone adventures.' },
    ],
    faqs: [
      { q: 'Do we need to be serious hikers?', a: 'No. Lodges offer easy walks up to full-day hikes, and you choose each morning.' },
      { q: 'Chile or Argentina?', a: 'Many trips do both. Torres del Paine is in Chile, and the glaciers and El Chaltén are in Argentina. Josie plans the border crossing for you.' },
      { q: "What's included at the lodges?", a: "Most Patagonia lodges are all-inclusive, with meals, drinks, guided excursions and airport transfers. Josie explains each lodge's style so you choose the one that suits you." },
    ],
    // Patagonia is a region, not a country: the southern provinces of Chile and Argentina.
    hotels: {
      regions: [
        'Magallanes y de la Antartica Chilena',
        'Aisen del General Carlos Ibanez del Campo',
        'Los Lagos',
        'Santa Cruz',
        'Tierra del Fuego',
        'Río Negro',
      ],
    },
    hotelPicks: [
      { name: 'Awasi Patagonia', place: 'Torres del Paine', slug: 'awasi-patagonia-relais-chateaux-chile' },
      { name: 'EOLO', place: 'El Calafate', slug: 'eolo-argentina' },
      { name: 'Pristine Camps', place: 'El Calafate', slug: 'pristine-el-calafate-luxury-camp-argentina' },
      { name: 'Explora El Chaltén', place: 'El Chaltén', slug: 'explora-el-chaltn-argentina' },
      { name: 'Four Seasons Buenos Aires', place: 'Buenos Aires', slug: 'four-seasons-hotel-buenos-aires-argentina' },
      { name: 'The Singular Santiago', place: 'Santiago', slug: 'the-singular-santiago-chile' },
    ],
    image: '/sites/relaxury/destinations/patagonia-ushuaia.jpg',
    imageAlt: 'Mountains above a forested hillside in Ushuaia',
  },
  {
    slug: 'hawaii',
    name: 'Hawaii',
    title: 'Luxury Hawaii Travel Advisor: Maui, Big Island, Kauai',
    description:
      'Custom Hawaii trips with hotel rooms or hotel residences on Maui, the Big Island, Kauai and Lanai, planned by Josie Schiavone with Four Seasons and STARS hotel perks.',
    heading: 'Hawaii, the right island for your trip',
    body: [
      'Each Hawaiian island feels different, and choosing the right one matters more than choosing the hotel. Josie matches the island to how you like to travel, then books hotel rooms or hotel residences through her preferred programs for added perks like daily breakfast and resort credits.',
      "Maui is the easy all-rounder, with beaches, Haleakalā and great restaurants. The Big Island's Kona Coast has some of Hawaii's most exclusive resorts. Kauai is green and best for nature lovers, and Lanai is pure seclusion. Josie books both hotel rooms and hotel residences. A residence adds a kitchen and room to spread out, with the same hotel service.",
    ],
    quoteAuthor: 'Stephen',
    facts: [
      { label: 'Best time', text: 'April to May and September to October for good weather and quieter resorts. Winter brings whale season and the holiday crowds.' },
      { label: 'How long', text: '7 to 10 days for one island. Add 4 to 5 days for a second.' },
      { label: 'Great for', text: 'Honeymoons, multigenerational families, milestone birthdays, and a winter escape without a passport.' },
    ],
    faqs: [
      { q: 'Which island should we choose?', a: "Tell Josie what a perfect day looks like and she'll match the island. Most first-timers love Maui." },
      { q: 'Hotel room or hotel residence?', a: 'Either works, and Josie books both. A room keeps it simple, and a residence adds a kitchen and space for families and groups, with the same pools, dining and service.' },
      { q: 'Do we need dinner reservations?', a: 'For the best-known restaurants, yes, and they fill fast. Josie books them when she books your stay.' },
    ],
    hotels: { regions: ['Hawaii'] },
    image: '/media/hotel-programs/four-seasons/fs-hawaii-1500.jpg',
    imageAlt: 'Palm-lined lagoon and beach in Hawaii',
  },
]

export const getRelaxuryDestination = (slug: string): RelaxuryDestination | undefined =>
  RELAXURY_DESTINATIONS.find((d) => d.slug === slug)

/** Questions clients ask about working with Josie. Shown on /faq. */
export const RELAXURY_FAQS: RelaxuryFaq[] = [
  {
    q: 'Why use a travel advisor instead of booking online?',
    a: "You get one person who plans every detail and stays with you until you're home. Through her partnership with SmartFlyer and Virtuoso, Josie also gets perks at top hotels that you can't get on your own, like upgrades when available, daily breakfast and hotel credits.",
  },
  {
    q: 'What details do you take care of?',
    a: "All of them, so you don't have to. In Iceland, one driver-guide stays with you the whole trip, weaving the story of the island from touchdown to takeoff. In Greece, a full-day greeter takes you from point to point, so the ferries are easy. In Ibiza, a nightlife host arranges your clubs and tables and stays with your group all night. Wherever you go, Josie lines up the right people before you arrive.",
  },
  {
    q: 'Does it cost more to book hotels through Josie?',
    a: 'No. Hotel rates are usually the same as booking direct, and the perks come at no extra cost. Hotels pay Josie a commission.',
  },
  {
    q: 'Will you look for good value?',
    a: "Always. Josie puts your budget where you'll feel it, like the right suite, a great guide or an unforgettable dinner, and won't have you pay for things that don't add to your trip.",
  },
  {
    q: 'Is there a planning fee?',
    a: 'Yes. Planning fees start at $300 per trip. The fee covers designing your personalized itinerary.',
  },
  {
    q: 'What perks do I get at hotels?',
    a: 'It depends on the hotel and program, but often a room upgrade when available, daily breakfast for two, a hotel credit for dining or the spa, and early check-in or late checkout when available.',
  },
  {
    q: 'How does planning work?',
    a: 'Fill out the traveler profile. Josie reviews it and sets up a complimentary call. She designs your trip, sends a proposal, and books hotels, flights, guides and reservations once you approve.',
  },
  {
    q: 'How far ahead should I plan?',
    a: 'For Europe in summer, the Greek islands and Japan in cherry blossom season, 9 to 12 months. For most other trips, 4 to 6 months is comfortable. Josie can still help with shorter notice.',
  },
  {
    q: 'Do you book flights?',
    a: 'Yes, including business and first class and private jet charter.',
  },
  {
    q: 'Do you offer travel insurance?',
    a: 'Yes. Josie can quote travel insurance for your trip and recommends it for most international travel.',
  },
  {
    q: "What if something goes wrong while I'm traveling?",
    a: 'Before you leave, Josie gives you local contacts for fast help after hours. During your trip, you can call or text her for emergencies.',
  },
  {
    q: 'Why is some pricing shown as one package rate?',
    a: 'Some partners and countries give bundled rates that protect their contracted prices with local suppliers. Your proposal may show one rate for the package rather than a line for each part.',
  },
  {
    q: 'Do you only work with travelers in Washington, D.C.?',
    a: 'No. Josie is based in the Washington, D.C. area, and works with travelers anywhere in the world.',
  },
]
