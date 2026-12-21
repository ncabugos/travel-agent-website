/**
 * Sites shown in "The work" on the homepage and on /for-advisors.
 *
 * Thumbnails live in public/demos/thumbs/<slug>.webp. Keep them uniform: a
 * 1335x871 viewport capture of the live homepage, scrolled to top, demo banner
 * hidden, cropped from the top to 1335x834 (16:10).
 */
export interface Demo {
  slug: string
  name: string
  kind: 'In production' | 'Live' | 'Template' | 'Custom build' | 'Agency'
  line: string
  href: string
  thumbnail: string
  external?: boolean
}

export const DEMOS: Demo[] = [
  {
    slug: 'eden',
    name: 'Eden For Your World',
    kind: 'In production',
    line: 'A Virtuoso advisor site on the platform since April 2026.',
    href: 'https://www.edenforyourworld.com',
    thumbnail: '/demos/thumbs/eden.webp',
    external: true,
  },
  {
    slug: 'wine-and-wellness-travel',
    name: 'Wine & Wellness Travel',
    kind: 'Live',
    line: 'Wine country, wellness retreats, villas, and river cruises with VIP hotel benefits.',
    href: 'https://wineandwellnesstravel.com',
    thumbnail: '/demos/thumbs/wine-and-wellness-travel.webp',
    external: true,
  },
  {
    slug: 'vista',
    name: 'Vista',
    kind: 'Template',
    line: 'Cinematic widescreen, serif typography, antique gold accents.',
    href: '/t2/t2-demo',
    thumbnail: '/demos/thumbs/vista.webp',
  },
  {
    slug: 'meridian',
    name: 'Meridian',
    kind: 'Template',
    line: 'Editorial sans-serif, warm ivory, bronze italics, generous whitespace.',
    href: '/t3/t3-demo',
    thumbnail: '/demos/thumbs/meridian.webp',
  },
  {
    slug: 'casa-solis',
    name: 'Casa Solis',
    kind: 'Custom build',
    line: 'Warm ivory and burnt ochre for a boutique Italian specialist.',
    href: '/t4/casa-solis',
    thumbnail: '/demos/thumbs/casa-solis.webp',
  },
  {
    slug: 'coast-and-compass',
    name: 'Coast & Compass Travel',
    kind: 'Template',
    line: 'Small-ship voyages and coastal escapes with a slideshow hero.',
    href: '/t2/coast-compass-demo',
    thumbnail: '/demos/thumbs/coast-and-compass.webp',
  },
  {
    slug: 'ytc',
    name: 'Your Travel Center',
    kind: 'Agency',
    line: 'A Spokane agency on the Vista template with its own identity.',
    href: '/t2/ytc-demo',
    thumbnail: '/demos/thumbs/ytc.webp',
  },
  {
    slug: 'lido-collective',
    name: 'The Lido Collective',
    kind: 'Agency',
    line: 'An invitation-only collective with an advisor directory and a searchable cruise catalog.',
    href: '/t2/lido-collective',
    thumbnail: '/demos/thumbs/lido-collective.webp',
  },
]
