import type { CruiseLine } from '@/lib/cruise-lines'
import { EXPEDITION_LINES } from './expedition-lines'
import { RIVER_LINES } from './river-lines'
import type { SiteLine } from './site-lines-shared'
import { YACHT_LINES } from './yacht-lines'

/**
 * Cruise lines on this site only. `cruise_lines` is shared by every advisor, so
 * these stay out of the database. If one is added there later with the same
 * slug, the database row wins and the copy here is ignored.
 */
interface AgentLayout { bespoke_layout?: string | null }

const toCruiseLines = (lines: SiteLine[], type: string): CruiseLine[] =>
  lines.map(({ hero, gallery, logos, ...line }, i) => ({
    ...line,
    id: `wwt-${line.slug}`,
    logo_url: logos?.black ?? null,
    logo_url_white: logos?.white ?? null,
    logo_url_black: logos?.black ?? null,
    hero_image_url: hero,
    cruise_types: [type],
    highlights: [],
    slider_images: gallery,
    sort_order: 1000 + i,
  }))

const SITE_LINES = [
  ...toCruiseLines(YACHT_LINES, 'yacht'),
  ...toCruiseLines(EXPEDITION_LINES, 'expedition'),
  ...toCruiseLines(RIVER_LINES, 'river'),
]

/** Empty for every other advisor. */
export function getSiteLines(agent: AgentLayout | null): CruiseLine[] {
  return agent?.bespoke_layout === 'wwt' ? SITE_LINES : []
}
