import type { GalleryPhoto } from '@/sites/wine-and-wellness/components/WWT2Masonry'
import { ROSEWOOD_MIRAMAR_BEACH } from './rosewood-miramar-beach'

export interface ShowcaseCard {
  name: string
  line: string
  image: string
  alt: string
}

/**
 * Everything on a hotel showcase except the review itself. The title, dates,
 * SEO fields and the review text are the journal article's own, so they are
 * still edited and published in the portal.
 */
export interface HotelShowcase {
  name: string
  location: string
  address: { street: string; city: string; region: string; postalCode: string; country: string }
  hero: { image: string; alt: string }
  /** Four, so the row stays even. */
  facts: { figure: string; label: string }[]
  verdict: { title: string; body: string }
  bestFor: string[]
  thinkTwice: string[]
  practical: { label: string; text: string }[]
  film: { src: string; poster: string; title: string; description: string }
  rooms: { title: string; body: string; list: { name: string; blurb: string; image_url: string }[] }
  dining: { title: string; body: string; cards: ShowcaseCard[] }
  /** A multiple of three, so the rows stay even. */
  experiences: { title: string; body: string; cards: ShowcaseCard[] }
  /** Four columns with the same mix of upright and wide photos. */
  gallery: { title: string; columns: GalleryPhoto[][] }
  history: {
    title: string
    chapters: { title: string; paragraphs: string[]; image: string; alt: string }[]
    timeline: { year: string; text: string }[]
  }
  /** A multiple of three. Paraphrase; link to the source. */
  critics: { title: string; body: string; list: { source: string; verdict: string; text: string; href: string }[] }
  benefits: { title: string; body: string; note: string; list: { title: string; description: string; image: string }[] }
  faqs: { q: string; a: string }[]
  credit: string
}

/** Keyed by the journal article's slug. */
const HOTEL_SHOWCASES: Record<string, HotelShowcase> = {
  'rosewood-miramar-beach-review': ROSEWOOD_MIRAMAR_BEACH,
}

export function getHotelShowcase(slug: string): HotelShowcase | undefined {
  return Object.hasOwn(HOTEL_SHOWCASES, slug) ? HOTEL_SHOWCASES[slug] : undefined
}
