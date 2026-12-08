import type { MockAgent } from '@/lib/mock-data'

/**
 * Demo agent for Template 3 — "Modern Editorial" (Belmond-inspired).
 * Sans-serif design system, generous whitespace, warm ivory + bronze palette.
 */
export const DEMO_T3_AGENT: MockAgent = {
  id: 't3-demo',
  full_name: 'Eleanor Price',
  first_name: 'Eleanor',
  agency_name: 'Meridian Travel',
  tagline: 'Luxury travel planning for a small list of clients — refined itineraries, preferred hotel programs, and VIP perks.',
  tier: 'starter',
  email: 'hello@meridiantravel.com',
  phone: '+1 (800) 555-0103',
  address: '1 Beacon Street, Suite 1800, Boston, MA 02108',
  cst_number: 'XXXXXXXX-XX',
  instagram_url: '#',
  facebook_url: '#',
  youtube_url: undefined,
  tiktok_url: undefined,
  website_url: 'https://meridiantravel.com',
  custom_domain: null,
  avatar_url: null,
  bio: 'A former hotelier turned advisor, Eleanor founded Meridian Travel after two decades inside luxury hospitality — most recently as guest experience director at one of Europe\'s most celebrated private-island resorts. Her relationships span three generations of the industry, from general managers and head butlers to head chefs and front-of-house teams. The result is the kind of access that no algorithm can replicate: the suite that was never listed, the table no one else can book, the guide who usually only works privately for a single family.',
  travel_specialties: [
    'Luxury',
    'Honeymoons & Romance',
    'Wellness & Spa',
    'Culinary & Wine',
    'Cultural & Heritage',
    'Solo Travel',
  ],
  destination_specialties: [
    'Europe',
    'Mediterranean',
    'Asia-Pacific',
    'South Pacific',
    'Africa',
    'Antarctica',
  ],
  preferred_suppliers: [
    'Virtuoso',
    'Aman',
    'Belmond',
    'Rosewood',
    'Four Seasons',
    'Regent Seven Seas',
    'Silversea',
    'Lindblad Expeditions',
  ],
  travel_types: [
    'Bespoke Itineraries',
    'Luxury Villas',
    'Expedition Cruises',
    'Rail Journeys',
    'Escorted Tours',
  ],
}
