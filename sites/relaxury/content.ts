/**
 * Relaxury Travel by Josie: site content.
 *
 * Selected by `agents.bespoke_layout = 'relaxury'`. Everything the schema has no
 * column for lives here: hero, travel styles, services, press, Q&A, planning
 * fee. The traveler profile form is in traveler-profile.ts. Name, email, phone and Instagram come from
 * the agents row.
 *
 * Copy is the client's own, edited for the house rules (no em dashes, plain
 * labels). Items marked `confirmed: false` are held back until she confirms them.
 */

export const RELAXURY_LAYOUT = 'relaxury'

/** Josie Schiavone's agents.id. Used only where the row is not loaded (SEO facts, middleware). */
export const RELAXURY_AGENT_ID = 'e0beccda-862c-413d-a988-757344261ea7'

/** t2 route segments this site does not offer (Single Agent tier). */
export const RELAXURY_BLOCKED_SECTIONS = [
  'find-cruise',
  'book-villa',
  'experiences',
  'private-jets',
  'yachts',
  'safaris',
  'destinations',
  'advisors',
] as const

export interface RelaxuryPressItem {
  outlet: string
  title: string
  year: string
  href?: string
  confirmed: boolean
}

/**
 * Placeholder items (`placeholder: true`) show only on the preview URL. Once
 * `custom_domain` is set they are filtered out, and a section with nothing
 * left is not rendered. Replace them with real content in this file; no code
 * change is needed.
 */
export interface RelaxuryTestimonial {
  quote: string
  /** First name only. */
  author: string
  trip: string
  placeholder: boolean
}

export interface RelaxurySampleTrip {
  title: string
  destination: string
  summary: string
  image: string
  imageAlt: string
  placeholder: boolean
}

export const RELAXURY = {
  advisor: {
    name: 'Josie Schiavone',
    firstName: 'Josie',
    title: 'Founder & Luxury Travel Advisor',
    city: 'Washington, D.C.',
    iata: '33674255',
  },

  affiliationLine: 'An affiliate of SmartFlyer, a member of Virtuoso',

  /** Label for every link to the traveler profile form on /plan-a-trip. */
  profileCta: 'Fill out your traveler profile',

  planningFee: 'Planning fees start at $300 per trip.',

  /**
   * Footer links to /privacy-policy and /terms-of-service. Those pages read
   * public/legal/tenants/<agentId>/*.md, which she does not have yet. Set to
   * true once both files exist.
   */
  legalPages: false as boolean,

  // Her own photos and logo are in public/sites/relaxury/. The travel styles
  // and contact images are still supplier photography.
  images: {
    hero: '/sites/relaxury/relaxury-josie-3.jpg',
    heroAlt: 'Josie Schiavone walking beside an oceanfront pool at sunset',
    /** Keeps her in frame when the wide photo is cropped to the tall hero panel. */
    heroPosition: '38% center',
    styles: '/media/hero images/four-seasons-taormina-pool-hero.jpg',
    stylesAlt: 'Hotel pool above the Sicilian coast',
    about: '/media/hero images/four-seasons-CapFerrat_garden-hero.jpg',
    aboutAlt: 'Hotel garden on the French Riviera',
    /** Full-width photo band between home sections. Supplier photography. */
    band: '/media/hero images/four-seasons-CapFerrat-pool-hero.jpg',
    bandAlt: 'Seaside pool on the French Riviera',
    contact: '/media/hero images/four-seasons-taormina-suite-hero.jpg',
    contactAlt: 'Suite terrace with a view of Taormina',
    /** Portrait of Josie on the home page. Null falls back to agents.avatar_url. */
    headshot: '/sites/relaxury/relaxury-josie-1.jpg' as string | null,
    /** Portrait of Josie on the about page. Null falls back to `headshot`. */
    aboutPortrait: '/sites/relaxury/relaxury-josie-2.jpg' as string | null,
    /** Logo PNG. Null renders the name as a wordmark. */
    logo: '/sites/relaxury/logo/relaxury-color-no_sub.png' as string | null,
    og: '/sites/relaxury/relaxury-josie-3.jpg',
  },

  hero: {
    title: 'Relaxed luxury travel, thoughtfully designed',
    lead: 'From first call to final checkout, Josie Schiavone plans every detail of your trip.',
  },

  tagline: 'Relaxed luxury travel, thoughtfully designed, from first call to final checkout.',

  shortBio:
    "Josie Schiavone is the founder of Relaxury Travel, an affiliate of SmartFlyer. Based in Washington, D.C., she has traveled to all seven continents and spent more than a decade designing luxury trips for honeymooners, families, and executive groups. Her relationships with the world's best hotels mean her clients arrive as VIPs, with upgrades, amenities, and insider access built in.",

  longBio: [
    'Josie Schiavone has been traveling since she was two and a half, and her passport now holds stamps from all seven continents. Work and leisure have taken her across Europe, India, Japan, Kenya, Nepal, Dubai, Canada, Alaska, Ecuador, Guatemala, the Bahamas, and the Dominican Republic, among other places. Her favorites remain Italy, South Africa, Spain, Costa Rica, and her home country, the United States.',
    "She began her career coordinating high-touch group, incentive, and leisure travel for the Young Presidents' Organization (YPO), a global network of more than 25,000 chief executives. That work taught her to plan for discerning travelers who expect every detail handled, and it remains part of her practice today.",
    'As founder of Relaxury Travel and an affiliate of SmartFlyer, a Virtuoso member agency, Josie pairs that experience with access: preferred rates, room upgrades, complimentary breakfast, resort credits, and VIP recognition at top properties worldwide. She travels constantly with her own family to inspect hotels and test experiences before recommending them to clients.',
  ],

  travelStyles: [
    'Honeymoons and couples’ getaways',
    'Family travel and multigenerational trips',
    'Luxury hotels and resorts, with VIP amenities',
    'Complex, multi-destination itineraries',
    'Milestone celebrations and girls’ getaways',
  ],

  benefits: [
    { title: 'Preferred rates', text: 'Rates negotiated through SmartFlyer and Virtuoso.' },
    { title: 'Room upgrades', text: 'Upgrades at top hotels and resorts, when available.' },
    { title: 'Complimentary breakfast', text: 'Daily breakfast for two at partner properties.' },
    { title: 'Resort credits', text: 'Credits for dining, spa, or activities during your stay.' },
    { title: 'VIP recognition', text: 'The hotel knows you are coming and who sent you.' },
  ],

  services: [
    'Custom itinerary design',
    'Hotel and resort booking with Virtuoso and SmartFlyer amenities',
    'Flights, including private jet charter',
    'Restaurant reservations, private guides, and experiences',
    'Group and incentive program planning',
  ],

  steps: [
    { title: 'Tell Josie about your trip', text: 'Fill out your traveler profile: where, when, and how you like to travel.' },
    { title: 'Review your itinerary', text: 'Josie designs the trip and books hotels, flights, guides, and reservations.' },
    { title: 'Travel as a VIP', text: 'Arrive to upgrades and amenities, with Josie on call until final checkout.' },
  ],

  // Waiting on 3 to 5 client quotes from Josie (first name and trip).
  testimonials: [
    { quote: '[Placeholder: client quote]', author: '[First name]', trip: '[Trip]', placeholder: true },
    { quote: '[Placeholder: client quote]', author: '[First name]', trip: '[Trip]', placeholder: true },
    { quote: '[Placeholder: client quote]', author: '[First name]', trip: '[Trip]', placeholder: true },
  ] as RelaxuryTestimonial[],

  // Waiting on Josie for the trips she loves selling. Destinations are three of
  // the favorites in her bio. Photos are supplier photography.
  sampleTrips: [
    {
      title: '[Placeholder: trip name]',
      destination: 'Italy',
      summary: '[Placeholder: trip description]',
      image: '/media/hotel-programs/como-hotels/Como-hero-tuscany-2200.jpg',
      imageAlt: 'Hilltop estate in the Tuscan countryside',
      placeholder: true,
    },
    {
      title: '[Placeholder: trip name]',
      destination: 'South Africa',
      summary: '[Placeholder: trip description]',
      image: '/media/hotel-programs/featured/one-and-only-hotels-and-resorts/02-one-only-cape-town.jpg',
      imageAlt: 'Hotel in Cape Town below Table Mountain',
      placeholder: true,
    },
    {
      title: '[Placeholder: trip name]',
      destination: 'Spain',
      summary: '[Placeholder: trip description]',
      image: '/media/hotel-programs/jumeirah/jumeirah-mallorca-gallery-2.jpg',
      imageAlt: 'Rooftop pool above the mountains of Mallorca',
      placeholder: true,
    },
  ] as RelaxurySampleTrip[],

  press: [
    {
      outlet: 'The Washington Post',
      title: 'How you can reduce your carbon footprint when you travel',
      year: '2019',
      href: 'https://www.washingtonpost.com/lifestyle/travel/how-you-can-reduce-your-carbon-footprint-when-you-travel/2019/11/27/7293a146-0b07-11ea-bd9d-c628fd48b3a0_story.html',
      confirmed: true,
    },
    {
      // Client lists this as a win; the article on her SmartFlyer profile lists
      // nominees. Held back until she confirms the wording.
      outlet: 'Virtuoso Awards',
      title: 'Top Wellness Advisor',
      year: '2024',
      confirmed: false,
    },
  ] as RelaxuryPressItem[],

  askAbout: [
    'Her five World Cups',
    'Snorkeling between two tectonic plates in Iceland',
    'Playing elephant polo in Nepal',
    'The Pushkar Camel Fair in Rajasthan',
    'The 110 roller coasters she has ridden around the world',
  ],

  qa: [
    {
      q: 'Most memorable travel experience?',
      a: "Snorkeling between the North American and Eurasian tectonic plates in Iceland's Silfra fissure. Breathtakingly cold and unforgettable.",
    },
    {
      q: 'Perfect vacation day?',
      a: 'Sun, sand, ocean, good food, and great people. And of course, thinking about which clients would love it too.',
    },
    {
      q: 'Favorite travel tip?',
      a: 'Ask locals where to go. They know the best restaurants, sunset spots, and coffee shops.',
    },
  ],

  social: {
    linkedin: 'https://www.linkedin.com/in/josie-schiavone-1336215/',
    smartflyer: 'https://www.smartflyer.com/agent/josie-schiavone',
    // Not rendered until the client confirms this is her page.
    facebook: { href: 'https://www.facebook.com/relaxury.travel', confirmed: false },
  },

  /** Old Squarespace paths on relaxury.travel and where they go on the new site. */
  legacyRedirects: {
    '/meet-josie': '/about',
    '/about-us': '/about',
    '/who-we-are': '/about',
    '/who-we-are-1': '/about',
    '/traveler-reviews': '/about',
    '/our-partners': '/book-hotel',
    '/leisure-services': '/',
    '/group-services': '/',
    '/photo-gallery': '/',
    '/get-started': '/contact',
    // Added 2026-12-08 from her Squarespace sitemap.
    '/home': '/',
    '/home-1': '/',
    '/our-services': '/',
    '/our-services-1': '/',
    '/our-services-2': '/',
    '/reviews': '/about',
    '/take-action': '/contact',
    // Old blog posts. Her journal is hidden until she publishes, so they go home.
    '/news': '/',
    '/news/2018/12/4/how-to-make-the-best-out-of-your-trip-to-vancouver-amp-whistler-canada': '/',
    '/news/2018/12/4/booking-flights-and-air-canada-dreamliner-experience': '/',
    '/news/2018/12/4/exploring-napa-and-sonoma-the-duvine-way': '/',
    '/our-services-blog': '/',
    '/our-services-blog/2018/12/10/corporate-travel': '/',
    '/our-services-blog/2018/12/13/wedding-clients': '/',
    '/our-services-blog/2018/12/13/golf-clients': '/',
    '/our-services-blog/2018/12/13/group-clients': '/',
    '/our-services-blog-2': '/',
    '/our-services-blog-2/2019/1/11/ypo': '/',
    '/our-services-blog-2/2018/12/10/leisure-travel': '/',
    // Unused Squarespace template pages still in her sitemap.
    '/home-alt-bedford': '/',
    '/what-we-do-bedford': '/',
    '/contact-bedford': '/contact',
    '/projects-bedford': '/',
  } as Record<string, string>,
} as const

/** Drops placeholder items once the site is on its own domain. */
export function visibleItems<T extends { placeholder: boolean }>(
  items: readonly T[],
  agent: { custom_domain?: string | null },
): T[] {
  return agent.custom_domain ? items.filter((i) => !i.placeholder) : [...items]
}

/** True when this agent's site is the Relaxury build. */
export const isRelaxury = (agent: { bespoke_layout?: string | null } | null | undefined): boolean =>
  agent?.bespoke_layout === RELAXURY_LAYOUT

/** True when a t2 route segment is switched off for this agent's site. */
export function bespokeBlocksSection(
  agent: { bespoke_layout?: string | null } | null | undefined,
  section: string,
): boolean {
  // Wine & Wellness Travel has no About copy yet; the shared t2 page is demo text.
  if (agent?.bespoke_layout === 'wwt') return section === 'about'
  return isRelaxury(agent) && (RELAXURY_BLOCKED_SECTIONS as readonly string[]).includes(section)
}
