/**
 * Sites shown in "The work" on the homepage and on /for-advisors.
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
    thumbnail: '/demos/eden.png',
    external: true,
  },
  {
    slug: 'wine-and-wellness-travel',
    name: 'Wine & Wellness Travel',
    kind: 'Live',
    line: 'Wine country, wellness retreats, villas, and river cruises with VIP hotel benefits.',
    href: 'https://wineandwellnesstravel.com',
    thumbnail: '/demos/wine_and_wellness-v2.jpg',
    external: true,
  },
  {
    slug: 'vista',
    name: 'Vista',
    kind: 'Template',
    line: 'Cinematic widescreen, serif typography, antique gold accents.',
    href: '/t2/t2-demo',
    thumbnail: '/demos/demo-homepage-thumbs-web-optimized/demo-luxuryTravel-homepage-thumbs-1.webp',
  },
  {
    slug: 'meridian',
    name: 'Meridian',
    kind: 'Template',
    line: 'Editorial sans-serif, warm ivory, bronze italics, generous whitespace.',
    href: '/t3/t3-demo',
    thumbnail: '/demos/demo-homepage-thumbs-web-optimized/demo-meridian-homepage-thumbs-3.webp',
  },
  {
    slug: 'casa-solis',
    name: 'Casa Solis',
    kind: 'Custom build',
    line: 'Warm ivory and burnt ochre for a boutique Italian specialist.',
    href: '/t4/casa-solis',
    thumbnail: '/demos/demo-homepage-thumbs-web-optimized/demo-casaSolis-homepage-thumbs-2.webp',
  },
  {
    slug: 'coast-and-compass',
    name: 'Coast & Compass Travel',
    kind: 'Template',
    line: 'Small-ship voyages and coastal escapes with a slideshow hero.',
    href: '/t2/coast-compass-demo',
    thumbnail: '/demos/demo-homepage-thumbs-web-optimized/demo-CoastCompass-homepage-thumbs-4.webp',
  },
  {
    slug: 'ytc',
    name: 'Your Travel Center',
    kind: 'Agency',
    line: 'A Spokane agency on the Vista template with its own identity.',
    href: '/t2/ytc-demo',
    thumbnail: '/demos/ytc.png',
  },
  {
    slug: 'lido-collective',
    name: 'The Lido Collective',
    kind: 'Agency',
    line: 'An invitation-only collective with an advisor directory and a searchable cruise catalog.',
    href: '/t2/lido-collective',
    thumbnail: '/media/cruises/orient-express-sailing-yacht/Orient-Express-Sailing-Yachts-Corinthian-Exterior-Wind-Luxigon.jpg',
  },
]
