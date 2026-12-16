import type { MockAgent } from '@/lib/mock-data'

/**
 * Demo agent for Your Travel Center (YTC) Spokane — Demo 3.
 * Replicates the real YTC agency identity using the T2 template with YTC branding.
 */
export const DEMO_YTC_AGENT: MockAgent = {
  id: 'ytc-demo',
  full_name: 'Your Travel Center',
  agency_name: 'Your Travel Center',
  tagline: 'Full-service global travel planning — Spokane\'s most trusted advisors for luxury hotels, cruises, and bespoke trips.',
  email: 'spokane@ytc.com',
  phone: '(509) 327-9585',
  address: '27 E Augusta Ave. Spokane, WA 99207',
  cst_number: undefined,
  instagram_url: '#',
  facebook_url: '#',
  youtube_url: undefined,
  custom_domain: null,
  avatar_url: null,
  tier: 'agency',
  logo_url: '/assets/ytc/ytc-white-800.png',
  logo_url_dark: '/assets/ytc/ytc-black-800.png',
  nav_links: [
    { label: 'About',    href: '/about' },
    { label: 'Cruises', href: '/find-cruise' },
    { label: 'Hotels',  href: '/book-hotel' },
    { label: 'Villas',  href: '/book-villa' },
    { label: 'Contact', href: '/contact' },
  ],
}
