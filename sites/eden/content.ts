/**
 * Eden For Your World: site content.
 *
 * Everything here is Eden's own: team, copy, image references, social
 * handles, SEO text. The pages and components that render it are the shared
 * `frontend` template (app/frontend, components/home, components/layout),
 * which today uses this content as its default for every account.
 *
 * Image files are not in this folder. They stay at public/assets/eden/ and
 * public/media/eden/, and the paths below must not change.
 */

const BASE = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL ?? '').replace(/\/$/, '')
const m = (path: string) => `${BASE}${path}`

/** Eden For Your World account id (DB record via migration 021). */
export const EDEN_AGENT_ID = '2e18df43-171a-4565-b840-aade259cab69'

export const isEden = (agent: { id: string }) => agent.id === EDEN_AGENT_ID

/**
 * True for the accounts that render Eden's content in the `frontend`
 * template: Eden itself and the `demo-agent` showcase, which is an Eden-style
 * demo. Every other account on the template gets neutral content built from
 * its own account record.
 */
export const showsEdenContent = (agent: { id: string }) =>
  isEden(agent) || agent.id === 'demo-agent'

// ─── Brand images ────────────────────────────────────────────────────────────

export const EDEN = {
  // Logos
  logoGold:         m('/media/eden/logos/eden-gold-header.png'),
  logoWing:         m('/media/eden/logos/eden-wing-gold.png'),
  condeNast2026:    m('/media/eden/logos/conde-nast-2026.png'),
  virtuoso:         m('/media/eden/logos/virtuoso-new.png'),

  // Home page category cards
  cruisesCard:      m('/media/eden/cruises-card.jpg'),
  destinationsCard: m('/media/eden/destinations-card.jpg'),
  hotelsCard:       m('/media/eden/hotels-card.jpg'),
  youtubeBg:        m('/media/eden/youtube-bg.jpg'),
  collageFooter:    m('/media/eden/collage-footer.jpg'),

  // Team
  teamCircle:       m('/media/eden/team/team-eden-circle.png'),

  // Instagram placeholders (used until real IG API data loads)
  instagram: [
    m('/media/eden/instagram/eden-instagram-1.jpeg'),
    m('/media/eden/instagram/eden-instagram-2.jpeg'),
    m('/media/eden/instagram/eden-instagram-3.jpeg'),
    m('/media/eden/instagram/eden-instagram-4.jpeg'),
    m('/media/eden/instagram/eden-instagram-5.jpeg'),
    m('/media/eden/instagram/eden-instagram-6.jpeg'),
  ],
} as const

export const EDEN_WHITE_LOGO = '/assets/eden/logos/eden-new-white-header-350-reduced.png'

// ─── Contact and social ──────────────────────────────────────────────────────

export const EDEN_FALLBACK_EMAIL = 'info@edenfyw.com'
export const EDEN_PHONE = '+1 (562) 856-8603'
export const EDEN_ADDRESS = '5318 E. 2nd St. #520, Long Beach, CA 90803'
export const EDEN_CST_NUMBER = '2097184-40'
export const EDEN_AFFILIATION = 'An Affiliate of Montecito Village Travel, A Virtuoso Agency.'
export const EDEN_INSTAGRAM_HANDLE = 'edenforyourworld'
export const EDEN_INSTAGRAM_FEED_ID = 'GqPHxF9OJRx0nsJlqM0T'
export const EDEN_YOUTUBE_HANDLE = 'edenforyourworld'

// ─── SEO text ────────────────────────────────────────────────────────────────

export const EDEN_SEO = {
  about: {
    title: 'About John Oberacker & Team',
    description:
      'Meet the Virtuoso advisors of Eden For Your World — John Oberacker, Kasra Esteghamat & team. 20+ years, 80+ countries, Condé Nast Top Specialists.',
  },
  media: {
    description:
      'Recognition for Eden For Your World — Condé Nast Traveler Top Travel Specialist 2025 & 2026, Virtuoso Most Innovative Advisor, and editorial press.',
    ogDescription:
      "Featured in Condé Nast Traveler, Virtuoso Life and the industry's leading luxury travel publications.",
  },
  resources: {
    description:
      'Four Seasons Preferred, Belmond Bellini, Rosewood Elite, Aman, Mandarin Fan Club & more — invitation-only luxury hotel benefits through Eden For Your World.',
    ogTitle: '18 Invitation-Only Luxury Hotel Programs | Eden For Your World',
    ogDescription:
      'Access exclusive benefits at Four Seasons, Belmond, Dorchester, Rosewood, Mandarin Oriental, Peninsula, Aman, Rocco Forte and more — only through Virtuoso.',
  },
} as const

// ─── Team (About page) ───────────────────────────────────────────────────────

export const EDEN_TEAM = [
  {
    name: 'John Oberacker',
    title: 'Travel Expert',
    bio: 'Condé Nast Top Travel Specialist for 2025 & 2026. With 20+ years crafting extraordinary journeys across 80+ countries, John brings unrivalled access and expertise to every itinerary.',
    image: '/media/eden/team/john-oberacker-badge.jpg',
    instagram: 'https://www.instagram.com/traveltoeden/',
    email: 'john@edenforyourworld.com',
  },
  {
    name: 'Kasra Esteghamat',
    title: 'Travel Expert',
    bio: 'Kasra\'s passion for travel has taken him across six continents. His deep relationships with luxury properties worldwide ensure his clients receive an unmatched level of personalised service.',
    image: '/media/eden/team/kasra-e.jpg',
    instagram: 'https://www.instagram.com/edenforyourworld/',
    email: 'kasra@edenforyourworld.com',
  },
  {
    name: 'Jill Robbins',
    title: 'Travel Expert',
    bio: 'Jill is passionate about connecting clients with experiences that reflect their unique sense of adventure. From European river cruises to remote island escapes, she crafts journeys that resonate deeply.',
    image: '/media/eden/team/JILL-Robins-800x1000.jpg',
    instagram: 'https://www.instagram.com/jilledentravel/',
    email: 'jill@edenforyourworld.com',
  },
  {
    name: 'Dianna Cooper',
    title: 'Travel Expert',
    bio: 'Born and raised in Southern California, Dianna has had the fortune of exploring many beautiful destinations around the globe — all of which have created memories she won\'t soon forget.',
    image: '/media/eden/team/dianna-cooper-virtuoso-800x1000-700x875.jpg',
    instagram: 'https://www.instagram.com/travelfun1/',
    email: 'dianna@edenforyourworld.com',
  },
  {
    name: 'Kim Diaz',
    title: 'Travel Expert',
    bio: 'After graduating from college and spending a summer backpacking through Europe, Kim learned a couple things… there are so many beautiful places beckoning for us to visit, and meeting new people and hearing about their lives, eating their food, drinking their spirits, brings new meaning to "breaking bread".',
    image: '/media/eden/team/KIM-Diaz-800x1000-700x875.jpg',
    instagram: 'https://www.instagram.com/kdiaztravel/',
    email: 'kim@edenforyourworld.com',
  },
  {
    name: 'Erin Ross',
    title: 'Travel Expert',
    bio: 'My love for adventure started young, exploring my home state of California and our National Parks with my family. Growing up my mother became a travel advisor and through her I learned how much there is to experience in the world! I am passionate about helping others make their dream trips come true.',
    image: '/media/eden/team/ErinRoss-800x1000-1-700x875.jpg',
    instagram: 'https://www.instagram.com/erinrosstravel/',
    email: 'erin@edenforyourworld.com',
  },
  {
    name: 'Morghen Martin',
    title: 'Travel Expert',
    bio: 'Morghen’s passion for travel began with summers in France and study-abroad experiences throughout Switzerland, Turkey, Greece, and Italy. These experiences sparked her love for exploring different cultures and destinations. She loves curating personalized travel experiences for her clients and continues to travel whenever possible, seeking new inspiration and discovering unique experiences to share. Her greatest joy is helping others create unforgettable journeys and memories that last a lifetime.',
    image: '/media/eden/team/morghen-m.jpg',
    instagram: 'https://www.instagram.com/motravelco/',
    email: 'morghen@edenforyourworld.com',
  },
  {
    name: 'Kelly Daoud',
    title: 'Air Expert',
    bio: 'Kelly\'s love of travel was ignited by his first trip overseas and has never stopped. He brings thoughtful, personalised service to every client engagement, ensuring seamless travel experiences from start to finish.',
    image: '/media/eden/team/kellyDoud-700x875.jpg',
    instagram: 'https://www.instagram.com/edenfyw_wings/',
    email: 'kelly@edenforyourworld.com',
  },
]

// ─── Home page hero slides ───────────────────────────────────────────────────

export const getEdenHeroSlides = (base: string) => [
  {
    src: '/assets/eden/overwater-bungalow-hero.jpg',
    alt: 'Overwater bungalow at sunset',
    headline: 'Where the World\nBecomes Extraordinary',
    subheadline: 'Bespoke journeys crafted for the discerning traveller.',
    ctaLabel: 'Start Planning',
    ctaHref: `${base}/contact`,
  },
  {
    src: '/media/hero images/four-seasons-taormina-pool-hero.jpg',
    alt: 'Four Seasons Taormina pool overlooking the sea',
    headline: 'Every Detail.\nPerfectly Curated.',
    subheadline: 'From overwater villas to private safari concessions.',
    ctaLabel: 'Explore Programs',
    ctaHref: `${base}/resources`,
  },
  {
    src: '/media/hero images/four-seasons-sayan-hero.jpg',
    alt: 'Four Seasons Sayan resort',
    headline: 'Life is Short.\nTravel Beautifully.',
    subheadline: 'As a Virtuoso member, we unlock exclusive benefits at the world\'s finest hotels.',
    ctaLabel: 'Start Planning',
    ctaHref: `${base}/contact`,
  },
  // Eden-specific slides
  {
    src: '/media/hotel-programs/four-seasons/fs-maui-ocean_suite-3840x2160.jpg',
    alt: 'Four Seasons Maui Ocean Suite',
    headline: 'A Virtuoso\nTravel Agency',
    subheadline: 'Preferred access, exclusive amenities, and a team that\'s been where you want to go.',
    ctaLabel: 'Meet The Team',
    ctaHref: `${base}/about`,
  },
  {
    src: '/media/hero images/four-seasons-yacht-hero.jpg',
    alt: 'Four Seasons yacht at sea',
    headline: 'We\'ve been to\nover 90 countries',
    subheadline: 'Condé Nast Traveler Top Travel Specialists — for good reason.',
    ctaLabel: 'Learn About Us',
    ctaHref: `${base}/about`,
  },
]

// ─── Testimonials (home page) ────────────────────────────────────────────────

export interface EdenTestimonial {
  quote: string
  author: string
  location?: string
}

export const EDEN_TESTIMONIALS: EdenTestimonial[] = [
  {
    quote:
      "These are the guys that people are talking about. They have been there, and done that, and they have made lifelong connections on their way. They can accommodate all of your party's needs and wants. They have personally handled many family and large group travels we have participated in and have been nothing short of blown away at all of the adventures they have arranged for us over the years. Thanks Eden!",
    author: 'Heather Rudy',
    location: 'Long Beach, CA',
  },
  {
    quote:
      'Eden For Your World planned a flawless trip for our family to Italy — every detail was considered, and every property was exceptional. They have an unparalleled network and the expertise to match. We will never book travel any other way.',
    author: 'David & Sarah Whitmore',
    location: 'Newport Beach, CA',
  },
  {
    quote:
      "Working with Eden is genuinely transformative. Our Maldives journey exceeded every expectation — the suite upgrade, the spa credits, the private dinner on the sandbank. None of that happens without a trusted advisor who knows exactly where to call.",
    author: 'Marcus Chen',
    location: 'San Francisco, CA',
  },
  {
    quote:
      "I've used luxury travel agencies my entire adult life, and Eden stands alone. Their Virtuoso connections are second to none. The moment we arrived at every property we were treated as VIPs — not just guests. That is the Eden difference.",
    author: 'Catherine Marlowe',
    location: 'Los Angeles, CA',
  },
]
