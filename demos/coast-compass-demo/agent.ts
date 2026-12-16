import type { MockAgent } from '@/lib/mock-data'

/**
 * Coast & Compass Travel — canonical T2 Vista (Growth) demo.
 * Coastal escapes and small-ship voyage specialist. Persona-named
 * slug paired with the standard Growth homepage composition; copy is
 * branched in app/t2/[agentId]/page.tsx via a per-slug content map.
 * Nav omits /book-villa: villas are a Custom-tier surface, not Growth.
 */
export const DEMO_COAST_COMPASS_AGENT: MockAgent = {
  id: 'coast-compass-demo',
  full_name: 'Marin Halloway',
  first_name: 'Marin',
  agency_name: 'Coast & Compass Travel',
  tagline: 'Small-ship voyages and coastal escapes — composed for travelers who measure trips in moments, not miles.',
  email: 'marin@coastandcompass.com',
  phone: '+1 (415) 555-0142',
  address: '88 Battery Street, Suite 1100, San Francisco, CA 94111',
  cst_number: 'XXXXXXXX-XX',
  instagram_url: 'https://www.instagram.com/coastandcompass',
  facebook_url: 'https://www.facebook.com/coastandcompass',
  youtube_url: undefined,
  tiktok_url: undefined,
  website_url: 'https://www.coastandcompass.com',
  custom_domain: null,
  avatar_url: null,
  tier: 'growth',
  bio: "I came to advisory work after a decade at sea — first as expedition staff on small-ship voyages in the Norwegian fjords and the Inside Passage, then as a guest-experience lead for a private-yacht operator in the Mediterranean and the Cyclades. I founded Coast & Compass because the best trips I helped pull off were never about the brochure: they were about the captain who knew which anchorage caught the morning light, the chef who quietly prepared an extra course because she remembered a guest's allergy, the tender driver who waited an extra fifteen minutes because someone wasn't ready to leave a particular cove. I plan small-ship voyages and coastal stays for a short list of clients each year, with Virtuoso access to every ship worth boarding and every harbor-side hotel worth knowing — and I am on call before, during, and after every journey, so you can stop planning and start being somewhere.",
  travel_specialties: [
    'Small-Ship Voyages',
    'Yacht & Expedition Cruising',
    'Coastal Escapes',
    'River Cruising',
    'Honeymoons & Romance',
    'Multi-Generational Travel',
  ],
  destination_specialties: [
    'Mediterranean',
    'Norwegian Fjords',
    'Dalmatian Coast & Cyclades',
    'Galápagos & Antarctic Peninsula',
    'Inside Passage & Alaska',
    'Seychelles & Indian Ocean',
  ],
  preferred_suppliers: [
    'Virtuoso',
    'Aman at Sea',
    'Belmond',
    'Ponant',
    'Seabourn',
    'Silversea',
    'Lindblad Expeditions',
    'Orient Express Sailing Yachts',
    'Scenic Eclipse',
  ],
  travel_types: [
    'Small-Ship Voyages',
    'Expedition Cruises',
    'Private Yacht Charters',
    'Coastal Hotel Stays',
    'River Journeys',
    'Bespoke Itineraries',
  ],
  nav_links: [
    { label: 'About',       href: '/about' },
    { label: 'Voyages',     href: '/experiences' },
    { label: 'Hotels',      href: '/book-hotel' },
    { label: 'Cruises',     href: '/find-cruise' },
    { label: 'Plan a Trip', href: '/plan-a-trip' },
    { label: 'Journal',     href: '/journal' },
    { label: 'Contact',     href: '/contact' },
  ],
}
