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

const CARD_SIZES = '(max-width: 900px) 72vw, 24vw'

interface RailCard {
  href: string
  name: string
  line: string
  image: string
  alt: string
}

/** A heading and link on the left; portrait photo cards that scroll sideways on the right. */
function Rail(props: {
  id?: string
  alt?: boolean
  title: string
  body: string
  link: { label: string; href: string }
  cards: RailCard[]
}) {
  return (
    <section id={props.id} className={`wwt-home-rail-sec${props.alt ? ' wwt-band-alt' : ''}`}>
      <div className="wwt-home-rail">
        <Reveal className="wwt-home-rail-text">
          <h2 className="wwt-display wwt-h2">{props.title}</h2>
          <p className="wwt-body">{props.body}</p>
          <Link href={props.link.href} className="wwt-link">
            {props.link.label}
          </Link>
        </Reveal>
        <ul className="wwt-home-rail-track">
          {props.cards.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="wwt-home-card">
                <Image src={c.image} alt={c.alt} fill sizes={CARD_SIZES} />
                <span className="wwt-home-card-cap">
                  <span className="wwt-display wwt-home-card-name">{c.name}</span>
                  <span className="wwt-home-card-line">{c.line}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/**
 * Wine & Wellness Travel home page: hero, a short introduction, the trip
 * styles, safaris, Virtuoso benefits and the journal. The closing call to
 * action and footer render from the layout. Wine is one style among eight.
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
          <p className="wwt-display wwt-home-intro-lede">
            Hotels and villas, wellness resorts, wine regions, yachts, private jets and safaris.
          </p>
          <p className="wwt-body">
            Your advisor plans the trip and adds Virtuoso benefits to every stay.
          </p>
          <Link href={`${base}/contact`} className="wwt-btn solid">
            Start Planning
          </Link>
        </Reveal>
      </section>

      <Rail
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

      <Rail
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
        .wwt2-page .wwt-home-intro-lede {
          font-size: clamp(1.45rem, 2.3vw, 2rem); line-height: 1.35;
          max-width: 30ch; margin: 0 auto;
        }
        .wwt2-page .wwt-home-intro .wwt-body { margin: 1.4rem auto 2.4rem; max-width: 46ch; }

        .wwt-home-rail-sec { padding-block: clamp(4.5rem, 9vw, 8rem); scroll-margin-top: 4rem; }
        /* Text lines up with the page shell; the cards run to the right edge. */
        .wwt-home-rail {
          display: grid; align-items: center;
          grid-template-columns: clamp(230px, 24vw, 340px) minmax(0, 1fr);
          gap: clamp(2rem, 4.5vw, 4.5rem);
          padding-left: max(var(--wwt-gutter), calc((100vw - var(--wwt-max)) / 2 + var(--wwt-gutter)));
        }
        .wwt2-page .wwt-home-rail-text .wwt-body { margin: 1rem 0 1.8rem; }
        .wwt-home-rail-track {
          list-style: none; margin: 0; padding: 0 var(--wwt-gutter) 0 0;
          display: flex; gap: clamp(0.75rem, 1.4vw, 1.25rem);
          overflow-x: auto; scroll-snap-type: x proximity; overscroll-behavior-x: contain;
          scrollbar-width: none;
        }
        .wwt-home-rail-track::-webkit-scrollbar { display: none; }
        .wwt-home-rail-track li { flex: 0 0 clamp(220px, 21vw, 300px); scroll-snap-align: start; }
        .wwt-home-card {
          position: relative; display: block; aspect-ratio: 3 / 4.3;
          overflow: hidden; background: var(--wwt-sand);
          color: var(--wwt-on-night); text-decoration: none;
        }
        .wwt-home-card img { object-fit: cover; transition: transform 900ms var(--wwt-ease); }
        .wwt-home-card:hover img { transform: scale(1.04); }
        .wwt-home-card-cap {
          position: absolute; left: 0; right: 0; bottom: 0;
          padding: 5rem 1.2rem 1.2rem;
          background: linear-gradient(to top, rgba(0,0,0,0.78), rgba(0,0,0,0.45) 45%, transparent);
        }
        .wwt2-page .wwt-home-card-name {
          display: block; color: var(--wwt-on-night);
          font-size: clamp(1.3rem, 1.7vw, 1.55rem); line-height: 1.2;
        }
        .wwt-home-card-line {
          display: block; margin-top: 0.4rem;
          font-family: var(--wwt-sans); font-weight: 300; font-size: 0.8125rem;
          line-height: 1.5; color: rgba(255,255,255,0.88);
        }

        @media (max-width: 900px) {
          .wwt-home-rail { grid-template-columns: 1fr; padding-left: 0; gap: 2rem; }
          .wwt-home-rail-text { padding-inline: var(--wwt-gutter); }
          .wwt-home-rail-track { padding-left: var(--wwt-gutter); scroll-padding-left: var(--wwt-gutter); }
          .wwt-home-rail-track li { flex-basis: min(72vw, 300px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .wwt-home-card img { transition: none; }
          .wwt-home-card:hover img { transform: none; }
        }
      `}</style>
    </>
  )
}
