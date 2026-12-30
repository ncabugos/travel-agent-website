import Image from 'next/image'
import Link from 'next/link'
import { getBlogPosts } from '@/lib/blog'
import { WWT2Hero } from '@/sites/wine-and-wellness/components/WWT2Hero'
import { WWT2Virtuoso } from '@/sites/wine-and-wellness/components/WWT2Virtuoso'
import { WWT2Journal } from '@/sites/wine-and-wellness/components/WWT2Journal'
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
    label: 'The Collection',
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
    label: 'Wine River Cruises',
    path: 'find-cruise',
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
    image: '/media/private-jets/four-seasons-private-jet/african-wonders/jet/jet-exterior-a321neo-runway-sunset.jpg',
    alt: 'Four Seasons Private Jet on the runway at sunset',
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

const TILE_SIZES = '(max-width: 1000px) 50vw, 25vw'
const SAFARI_SIZES = '(max-width: 760px) 100vw, 33vw'

/**
 * Wine & Wellness Travel home page. Five parts: hero, the trip styles as one
 * grid, safaris, Virtuoso benefits, journal. The closing call to action and
 * footer render from the layout. Wine is one style among eight, not the frame.
 */
export default async function WWTHomeV2({ params }: PageProps) {
  const { agentId } = await params
  const posts = await getBlogPosts(agentId)
  const base = `/t2/${agentId}`

  return (
    <>
      <WWT2Hero
        headline="Luxury travel,"
        headlineItalic="personally planned."
        sub="Hotels and villas, wellness resorts, wine regions, yachts, private jets and safaris. Your advisor plans the trip and adds Virtuoso benefits to every stay."
        images={[
          '/media/hero%20images/four-seasons-taormina-pool-hero.jpg',
          '/media/hotel-programs/six-senses/Six_Senses-Featured%20Slider%201500.jpg',
          '/media/safaris/abercrombie-kent/kenya-and-tanzania-safari-adventure.jpg',
        ]}
        primaryCta={{ label: 'Start Planning', href: `${base}/contact` }}
        secondaryCta={{ label: 'Ways to travel', href: '#ways' }}
      />

      <section id="ways" className="wwt-section wwt-home-ways">
        <div className="wwt-shell">
          <Reveal className="wwt-home-head">
            <h2 className="wwt-display wwt-h1">Ways to travel</h2>
            <p className="wwt-body">
              Choose a starting point. Most trips combine two or three of these.
            </p>
          </Reveal>
          <ul className="wwt-home-tiles">
            {STYLES.map((s) => (
              <li key={s.path}>
                <Link href={`${base}/${s.path}`} className="wwt-home-tile">
                  <span className="wwt-home-photo">
                    <Image src={s.image} alt={s.alt} fill sizes={TILE_SIZES} />
                  </span>
                  <span className="wwt-display wwt-home-tile-name">{s.label}</span>
                  <span className="wwt-home-tile-line">{s.line}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wwt-section wwt-band-alt wwt-home-safaris">
        <div className="wwt-shell">
          <Reveal className="wwt-home-head wwt-home-head-split">
            <div>
              <h2 className="wwt-display wwt-h1">Safaris</h2>
              <p className="wwt-body">
                Three safari companies in Kenya, Tanzania, Botswana, South Africa and beyond. Published
                2027 prices start at $7,895 per person.
              </p>
            </div>
            <Link href={`${base}/safaris`} className="wwt-link">
              All safaris
            </Link>
          </Reveal>
          <ul className="wwt-home-safari-grid">
            {SAFARIS.map((s) => (
              <li key={s.slug}>
                <Link href={`${base}/safaris/${s.slug}`} className="wwt-home-tile">
                  <span className="wwt-home-photo wwt-home-photo-wide">
                    <Image src={s.image} alt={s.alt} fill sizes={SAFARI_SIZES} />
                  </span>
                  <span className="wwt-display wwt-home-tile-name">{s.name}</span>
                  <span className="wwt-home-tile-line">{s.line}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WWT2Virtuoso />

      <WWT2Journal posts={posts} base={base} />

      {/* Closing call to action and footer render from the layout. */}

      <style>{`
        .wwt2-page main { padding-top: 0; }
        .wwt2-page .wwt-home-ways,
        .wwt2-page .wwt-home-safaris { padding-block: clamp(4.5rem, 9vw, 8rem); scroll-margin-top: 4rem; }

        .wwt-home-head { margin-bottom: clamp(2rem, 4vw, 3.5rem); }
        .wwt2-page .wwt-home-head .wwt-body { margin: 0.9rem 0 0; max-width: 52ch; }
        .wwt-home-head-split {
          display: flex; justify-content: space-between; align-items: flex-end;
          flex-wrap: wrap; gap: 1.5rem;
        }

        .wwt-home-tiles, .wwt-home-safari-grid {
          list-style: none; margin: 0; padding: 0; display: grid;
          gap: clamp(2.2rem, 4vw, 3.5rem) clamp(1rem, 2.2vw, 2rem);
        }
        .wwt-home-tiles { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        .wwt-home-safari-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }

        .wwt-home-tile { display: block; text-decoration: none; color: inherit; }
        .wwt-home-photo {
          position: relative; display: block; aspect-ratio: 4 / 5;
          overflow: hidden; background: var(--wwt-sand);
        }
        .wwt-home-photo-wide { aspect-ratio: 4 / 3; }
        .wwt-home-photo img { object-fit: cover; transition: transform 900ms var(--wwt-ease); }
        .wwt-home-tile:hover .wwt-home-photo img { transform: scale(1.04); }
        .wwt2-page .wwt-home-tile-name {
          display: block; font-size: var(--wwt-t-h3); line-height: 1.2; margin-top: 1.1rem;
        }
        .wwt-home-tile-line {
          display: block; margin-top: 0.4rem; max-width: 34ch;
          font-family: var(--wwt-sans); font-weight: 300; font-size: 0.9375rem;
          line-height: 1.55; color: var(--wwt-ink-soft);
        }

        @media (max-width: 1000px) {
          .wwt-home-tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 760px) {
          .wwt-home-safari-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 480px) {
          .wwt-home-tile-line { font-size: 0.875rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .wwt-home-photo img { transition: none; }
          .wwt-home-tile:hover .wwt-home-photo img { transform: none; }
        }
      `}</style>
    </>
  )
}
