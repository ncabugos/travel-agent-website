import Link from 'next/link'
import { getBlogPosts } from '@/lib/blog'
import { WWT2Hero } from '@/sites/wine-and-wellness/components/WWT2Hero'
import { WWT2Virtuoso } from '@/sites/wine-and-wellness/components/WWT2Virtuoso'
import { WWT2Journal } from '@/sites/wine-and-wellness/components/WWT2Journal'
import { WWT2Rail } from '@/sites/wine-and-wellness/components/WWT2Rail'
import { Reveal } from '@/sites/wine-and-wellness/components/Reveal'

interface PageProps {
  params: Promise<{ agentId: string }>
}

/**
 * Trip styles, one tile per page the site has. Labels match WWT2Nav and
 * WWT2Footer; keep the three in sync.
 */
const STYLES: { label: string; path: string; line: string; image: string; alt: string }[] = [
  {
    label: 'Destinations',
    path: 'destinations',
    line: 'Know the feeling but not the place? Begin here.',
    image: '/media/cruises/explora-journeys/explora-amalfi.jpg',
    alt: 'The Amalfi Coast from the water, with a white town under the cliffs',
  },
  {
    label: 'Hotels',
    path: 'book-hotel',
    line: 'Hotels and resorts booked with Virtuoso benefits.',
    image: '/media/hero%20images/four-seasons-taormina-pool-hero.jpg',
    alt: 'Hotel pool terrace above the coast in Taormina, Sicily',
  },
  {
    label: 'Villas',
    path: 'book-villa',
    line: 'Private villas for families and groups.',
    image: '/media/hotel-programs/one-and-only/One&Only_Mandarina_Accomm_VillaPacifico_Pool_1000.jpg',
    alt: 'Private villa pool and terrace above the ocean',
  },
  {
    label: 'Wellness',
    path: 'experiences',
    line: 'Spa and wellness resorts, including Six Senses, Aman and COMO.',
    image: '/media/hotel-programs/six-senses/Six_Senses-Featured%20Slider%201500.jpg',
    alt: 'Open-air spa courtyard with a reflecting pool',
  },
  {
    label: 'River Cruises',
    path: 'find-cruise#river',
    line: 'River cruises through the wine regions of Europe.',
    image: '/media/cruises/uniworld/uniworld-sunset-hero-2000.jpg',
    alt: 'River cruise ship on a wooded river at sunset',
  },
  {
    label: 'Yachts',
    path: 'yachts',
    line: 'Yacht cruises from Four Seasons, Ritz-Carlton and Aman.',
    image: '/media/hero%20images/four-seasons-yacht-hero.jpg',
    alt: 'Pool deck of a yacht at sea',
  },
  {
    label: 'Private Jets',
    path: 'private-jets',
    line: 'Group journeys by private jet, and private charter.',
    image: '/media/private-jets/four-seasons-private-jet/ancient-explorer/jet/window-wing-sunset.jpg',
    alt: 'Sunset over the wing of the Four Seasons Private Jet',
  },
  {
    label: 'Safaris',
    path: 'safaris',
    line: 'Kenya, Tanzania, Botswana and South Africa, in a small group or privately.',
    image: '/media/safaris/abercrombie-kent/kenya-and-tanzania-safari-adventure.jpg',
    alt: 'Elephants crossing a track in Amboseli, Kenya',
  },
  {
    label: 'Santa Barbara',
    path: 'santa-barbara',
    line: 'Hotels, wine tours and outdoor activities in Santa Barbara.',
    image: '/sites/wine-and-wellness/santa-barbara/hero.jpg',
    alt: 'Santa Barbara coastline and Stearns Wharf from the air',
  },
]

/**
 * Safari companies shown on the home page. Static on purpose: the photos ship
 * with the site, so this section never waits on the private_journeys cache.
 * Slugs match private_journeys.slug.
 */
const SAFARIS: { slug: string; name: string; line: string; image: string; alt: string }[] = [
  {
    slug: 'micato-safaris',
    name: 'Micato Safaris',
    line: 'Small groups led by a Micato Safari Director, with all gratuities included.',
    image: '/media/safaris/micato-safaris/hero-2000.jpg',
    alt: 'Lions resting in a tree on the savannah',
  },
  {
    slug: 'abercrombie-kent',
    name: 'Abercrombie & Kent',
    line: 'Small group safaris of up to 18 guests, or the same routes planned privately.',
    image: '/media/safaris/abercrombie-kent/hero-2000.jpg',
    alt: 'Giraffe on the Maasai Mara with hot air balloons behind',
  },
  {
    slug: 'african-travel',
    name: 'African Travel',
    line: 'Private tailor-made safaris, plus escorted and small group departures.',
    image: '/media/safaris/african-travel/hero-2000.jpg',
    alt: 'Zebra and wildebeest herds on the plains',
  },
]

/**
 * Wine & Wellness Travel home page: hero, a short introduction, the trip
 * styles, safaris, Virtuoso benefits and the journal. The closing call to
 * action and footer render from the layout. Wine is one style among many.
 */
export default async function WWTHomeV2({ params }: PageProps) {
  const { agentId } = await params
  const posts = await getBlogPosts(agentId)
  const base = `/t2/${agentId}`

  return (
    <>
      <WWT2Hero
        headline="Extraordinary experiences,"
        headlineItalic="personally planned."
        images={[
          '/media/hero%20images/four-seasons-taormina-pool-hero.jpg',
          '/media/hotel-programs/six-senses/Six_Senses-Featured%20Slider%201500.jpg',
          '/media/safaris/abercrombie-kent/kenya-and-tanzania-safari-adventure.jpg',
        ]}
        cueHref="#intro"
        cueLabel="Scroll to the introduction"
      />

      <section id="intro" className="wwt-band-alt wwt-home-intro">
        <Reveal className="wwt-shell">
          <p className="wwt-eyebrow">Who we are</p>
          <h2 className="wwt-display wwt-h2 wwt-home-intro-title">
            The ones who know which door to knock on
          </h2>
          <p className="wwt-body">
            The extraordinary rarely has a sign out front. It is the bottle a winemaker brings up
            from the back of the cellar. The harbor only a small yacht can slip into. Breakfast on
            the savannah, with elephants for company.
          </p>
          <p className="wwt-body">
            We know where to find it, and how to get you there well: the suite or villa with the
            right view, the private jet that gives you back a day, the wellness resort where you
            finally exhale. As a Virtuoso member agency, we add the quiet extras too, like
            breakfast each morning and a hotel that welcomes you by name.
          </p>
          <p className="wwt-display wwt-home-intro-close">Tell us where. We know the way.</p>
          <Link href={`${base}/contact`} className="wwt-btn solid">
            Start Planning
          </Link>
        </Reveal>
      </section>

      <WWT2Rail
        id="ways"
        title="Ways to travel"
        body="Choose a starting point. Most trips combine two or three of these."
        link={{ label: 'Start planning', href: `${base}/contact` }}
        cards={STYLES.map((s) => ({
          href: `${base}/${s.path}`,
          name: s.label,
          line: s.line,
          image: s.image,
          alt: s.alt,
        }))}
      />

      <WWT2Rail
        alt
        title="Safaris"
        body="Three safari companies in Kenya, Tanzania, Botswana, South Africa and beyond. Published 2027 prices start at $7,895 per person."
        link={{ label: 'All safaris', href: `${base}/safaris` }}
        cards={SAFARIS.map((s) => ({
          href: `${base}/safaris/${s.slug}`,
          name: s.name,
          line: s.line,
          image: s.image,
          alt: s.alt,
        }))}
      />

      <WWT2Virtuoso />

      <WWT2Journal posts={posts} base={base} />

      {/* Closing call to action and footer render from the layout. */}

      <style>{`
        .wwt2-page main { padding-top: 0; }

        .wwt-home-intro { padding-block: clamp(4rem, 8vw, 7rem); text-align: center; scroll-margin-top: 4rem; }
        .wwt2-page .wwt-home-intro-title { max-width: 26ch; margin: 1.2rem auto 2rem; text-wrap: balance; }
        .wwt2-page .wwt-home-intro .wwt-body { margin: 0 auto 1.2rem; max-width: 58ch; line-height: 1.75; text-wrap: balance; }
        .wwt2-page .wwt-home-intro-close {
          font-size: clamp(1.45rem, 2.3vw, 2rem); line-height: 1.35;
          margin: 2rem auto 2.4rem; text-wrap: balance;
        }
      `}</style>
    </>
  )
}
