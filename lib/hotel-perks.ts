/**
 * The booking perks a hotel detail page shows, and that its JSON-LD repeats.
 *
 * A hotel gets perks only when its brand maps to a hotel program
 * (PROGRAM_HOTEL_COMPANIES) AND that program is in the advisor's program list
 * (getAgentHotelPrograms, the same list the site's program pages use). Hotels
 * with no brand, or a brand no program covers, get nothing: there is no
 * Virtuoso program row yet, so we don't invent Virtuoso amenity copy.
 */
import { applyAgencyTokens, getAgentHotelPrograms, type HotelProgram, type HotelProgramBenefit } from '@/lib/hotel-programs'
import { PROGRAM_HOTEL_COMPANIES, type LuxuryHotel } from '@/lib/hotels'

export interface HotelPerks {
  program: HotelProgram
  benefits: HotelProgramBenefit[]
  bookingNote: string | null
}

/**
 * Marriott's luxury brands map to two programs. Ritz-Carlton STARS covers
 * Ritz-Carlton hotels only; every other Marriott luxury hotel gets Luminous.
 * Six Senses hotels are filed under IHG, whose other brands have no program,
 * so they are matched by name.
 */
function programSlugForHotel(hotel: Pick<LuxuryHotel, 'name' | 'hotel_company'>): string | null {
  if (!hotel.hotel_company) return null
  if (hotel.hotel_company === 'IHG Hotels & Resorts') {
    return /^six senses\b/i.test(hotel.name) ? 'six-senses' : null
  }
  const slugs = Object.entries(PROGRAM_HOTEL_COMPANIES)
    .filter(([, brand]) => brand === hotel.hotel_company)
    .map(([slug]) => slug)
  if (slugs.length <= 1) return slugs[0] ?? null
  const isRitz = /ritz-carlton/i.test(hotel.name)
  return slugs.find(s => (s === 'ritz-carlton-stars') === isRitz) ?? slugs[0]
}

export async function getHotelPerks(
  agent: { id: string; agency_name?: string | null },
  hotel: Pick<LuxuryHotel, 'name' | 'hotel_company'>,
): Promise<HotelPerks | null> {
  const slug = programSlugForHotel(hotel)
  if (!slug) return null
  const programs = await getAgentHotelPrograms(agent.id)
  const program = programs.find(p => p.slug === slug)
  if (!program || program.benefits.length === 0) return null
  return {
    program,
    benefits: program.benefits.map(b => ({
      title: applyAgencyTokens(b.title, agent.agency_name) ?? b.title,
      description: applyAgencyTokens(b.description, agent.agency_name) ?? b.description,
    })),
    bookingNote: applyAgencyTokens(program.booking_notes, agent.agency_name),
  }
}
