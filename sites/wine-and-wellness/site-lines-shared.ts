import type { CruiseLine } from '@/lib/cruise-lines'

export const SUPPLIER_LOGOS = '/assets/supplier logos'

/** Builds a photo path: sitePhoto('river')('tauck-hero'). */
export const sitePhoto = (folder: string) => (name: string) =>
  `/sites/wine-and-wellness/cruises/${folder}/${name}.jpg`

export type SiteLine = Pick<CruiseLine, 'name' | 'slug' | 'tagline' | 'description'>
  & Required<Pick<CruiseLine, 'intro' | 'benefits' | 'ships'>>
  & Pick<CruiseLine, 'destinations' | 'experiences'>
  & { hero: string; gallery: string[]; logos?: { white: string; black: string } }
