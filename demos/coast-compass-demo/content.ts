/**
 * demos/coast-compass-demo/content.ts
 * Home page copy for the Coast & Compass demo, and the shape that copy takes.
 */

interface ServiceCardCopy {
  title: string
  description: string
  image: string
  cta: { label: string; href: string }
}

export interface PersonaHomeContent {
  hero: {
    image: string
    /** Optional slideshow image set. When present the persona renders a
        centered slideshow hero instead of the standard left-aligned static. */
    slideshowImages?: string[]
    eyebrow?: string
    h1: string
    h2: string
    cta1: { label: string; href: string }
    cta2: { label: string; href: string }
  }
  valueProp: {
    label: string
    heading: string
    body: string
    cta: { label: string; href: string }
  }
  serviceCards: {
    heading: string
    subheading: string
    cards: ServiceCardCopy[]
  }
  advisor: {
    photo: string
    yearsAdvising: number
    countries: number
  }
  testimonials: { quote: string; author: string; context: string }[]
}

export const COAST_COMPASS_CONTENT: PersonaHomeContent = {
  hero: {
    image: '/media/hero images/four-seasons-yacht-hero.jpg',
    slideshowImages: [
      '/media/hero images/four-seasons-yacht-hero.jpg',
      '/media/hero images/four-seasons-yacht-2-hero.jpg',
      '/media/hero images/four-seasons-taormina-pool-hero.jpg',
      '/media/hero images/four-seasons-astir-hero.jpg',
      '/media/hero images/four-seasons-CapFerrat-pool-hero.jpg',
    ],
    eyebrow: 'Curated Luxury Travel',
    h1: 'Effortless at sea. Considered ashore.',
    h2: 'Small-ship voyages and coastal escapes — composed for travelers who measure trips in moments, not miles.',
    cta1: { label: 'Explore Voyages', href: '/experiences' },
    cta2: { label: 'Start Planning',  href: '/plan-a-trip' },
  },
  valueProp: {
    label: 'Why Coast & Compass',
    heading: 'The Coast & Compass Distinction',
    body:
      "We chart a short list of journeys each year — small-ship voyages, private-yacht weeks, and the kind of harbor-side hotels you only hear about from someone who has stayed there. As a member of the invitation-only Virtuoso network, reserved for the top 1% of travel advisors worldwide, we hold privileged partnerships with every ship worth boarding and every coastal house worth knowing. The result is unparalleled access: the cabin held back from inventory, the captain's table reserved on the right night, the tender ashore that waits for you. We are available before, during, and after every voyage, so you can stop planning and start being somewhere.",
    cta: { label: 'Plan a Voyage', href: '/plan-a-trip' },
  },
  serviceCards: {
    heading: 'Composed voyages, curated just for you',
    subheading:
      "Whether you board a small ship in the Cyclades, a Norwegian expedition vessel, or a coastal hotel where the only schedule is the tide — every itinerary comes with Virtuoso perks and a single advisor on call from first call to last night.",
    cards: [
      {
        title: 'Small-Ship Voyages',
        description:
          'Yachts, expedition vessels, and river ships under 250 guests — paced for travelers who would rather know the captain than queue at a buffet.',
        image: '/media/cruises/regent-seven-seas/Regent-hero-Tahiti-2500.jpg',
        cta: { label: 'See Voyages', href: '/find-cruise' },
      },
      {
        title: 'Coastal Escapes',
        description:
          "Harbor-side hotels and private-island houses from the Dalmatian Coast to the Seychelles — unpack once and let the world come to you.",
        image: '/media/hero images/four-seasons-CapFerrat-pool-hero.jpg',
        cta: { label: 'Browse Hotels', href: '/book-hotel' },
      },
      {
        title: 'Expedition Sailing',
        description:
          'Antarctic peninsulas, the Galápagos at golden hour, the Inside Passage in summer — expedition voyages outfitted for guests who travel curious.',
        image: '/media/hero images/four-seasons-astir-hero.jpg',
        cta: { label: 'Find a Ship', href: '/find-cruise' },
      },
      {
        title: 'Schedule a Consultation',
        description:
          "Begin with a short, unhurried conversation. We listen for the trip you've been imagining, then come back with one composed proposal — never a catalogue.",
        image: '',
        cta: { label: 'Get in Touch', href: '/contact' },
      },
    ],
  },
  advisor: {
    photo: '/media/team/agent-isabelle-moreau.png',
    yearsAdvising: 14,
    countries: 52,
  },
  testimonials: [
    {
      quote:
        "Marin built us a fortnight in the Cyclades on a yacht of twelve. We were never once on someone else's schedule. The morning the captain woke us early because the light was right — that is a memory I will keep.",
      author: 'Eliza & Andrew P.',
      context: 'Greek Isles by Yacht, 2024',
    },
    {
      quote:
        "I have booked expedition voyages for fifteen years. This was the first time the cabin we were given was held back, not assigned. That detail alone changed the week.",
      author: 'Dr. Patrick H.',
      context: 'Antarctic Peninsula, 2024',
    },
    {
      quote:
        "Three generations, two coastal hotels, one small ship, no logistics in our inbox. Coast & Compass made it disappear, and we just lived the trip.",
      author: 'The Lindgren Family',
      context: 'Dalmatian Coast & Venice, 2023',
    },
  ],
}
