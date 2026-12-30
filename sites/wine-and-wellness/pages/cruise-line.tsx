import Image from 'next/image'
import Link from 'next/link'
import { T2HotelGallery } from '@/components/t2/T2HotelGallery'
import { T2PromoBanner } from '@/components/t2/T2PromoBanner'
import { T2RelatedArticles } from '@/components/t2/T2RelatedArticles'
import { T2VideoFilm } from '@/components/t2/T2VideoFilm'
import type { CruiseLine } from '@/lib/cruise-lines'
import type { SupplierPromo } from '@/lib/supplier-promos'
import { cruiseItineraryPath, templatePath } from '@/lib/tenant-paths'
import type { BlogPost } from '@/types/index'
import { cruiseLineCopy } from '@/sites/wine-and-wellness/cruise-line-copy'
import { withShipStories } from '@/sites/wine-and-wellness/ship-stories'
import { Reveal } from '@/sites/wine-and-wellness/components/Reveal'
import { WWT2Benefits } from '@/sites/wine-and-wellness/components/WWT2Benefits'
import { WWT2Fleet } from '@/sites/wine-and-wellness/components/WWT2Fleet'
import { WWT2Panels } from '@/sites/wine-and-wellness/components/WWT2Panels'
import { WWT2Rail } from '@/sites/wine-and-wellness/components/WWT2Rail'

interface CruiseLineViewProps {
  agentId: string
  cruise: CruiseLine
  logoUrl: string | null | undefined
  gallery: string[]
  benefits: { title: string; description: string; image: string }[]
  /** False for the lines on this site only, whose Virtuoso Voyages perks are not confirmed. */
  hasVoyagesPerks: boolean
  promo: SupplierPromo | null
  posts: BlogPost[]
}

/** One template for every cruise line page. The closing call to action comes from the layout. */
export function CruiseLineView({
  agentId, cruise, logoUrl, gallery, benefits, hasVoyagesPerks, promo, posts,
}: CruiseLineViewProps) {
  const copy = cruiseLineCopy(cruise.slug, cruise.cruise_types)
  const base = templatePath('t2', agentId)
  const contact = `${base}/contact?trip=${copy.trip}`
  const destinations = (cruise.destinations ?? []).filter((d) => d.image_url)
  const suites = cruise.suites ?? []
  const onboard = [
    ...(cruise.experiences ?? []).map((e) => ({ name: e.title, line: e.blurb, image: e.image_url, alt: e.title })),
    ...suites.map((s) => ({ name: s.name, line: s.blurb, image: s.image_url, alt: s.name, label: 'Where you sleep' })),
  ].filter((c) => c.image)
  const ships = withShipStories(cruise.slug, cruise.ships ?? [])
  const journeys = cruise.sample_journeys ?? []

  return (
    <>
      <section className="wwt-cl-hero" data-wwt-hero>
        {cruise.hero_image_url && <Image src={cruise.hero_image_url} alt="" fill priority sizes="100vw" />}
        <div className="wwt-shell wwt-cl-hero-copy">
          <div>
            <h1 className="wwt-display">
              {logoUrl
                ? <Image src={logoUrl} alt={cruise.name} width={420} height={140} unoptimized />
                : cruise.name}
            </h1>
            {cruise.tagline && <p className="wwt-display italic">{cruise.tagline}</p>}
          </div>
          {cruise.description && <p className="wwt-cl-hero-text">{cruise.description}</p>}
        </div>
      </section>

      {cruise.intro && (
        <section className="wwt-cl-intro">
          <Reveal className="wwt-shell wwt-cl-split">
            <h2 className="wwt-display wwt-h1">{cruise.intro.heading}</h2>
            <div>
              <p className="wwt-body">{cruise.intro.body}</p>
              <Link href={contact} className="wwt-btn">Plan this voyage</Link>
            </div>
          </Reveal>
        </section>
      )}

      {cruise.video_url && (
        <T2VideoFilm
          videoUrl={cruise.video_url}
          posterUrl={cruise.video_poster_url ?? cruise.hero_image_url}
          heading={`${cruise.name}, in motion`}
        />
      )}

      {destinations.length > 0 && <WWT2Panels {...copy.destinations} destinations={destinations} />}

      {ships.length > 0 && (
        <WWT2Fleet
          title={ships.length === 1 ? `Meet ${ships[0].name}` : copy.fleet.title}
          body={ships.length === 1 ? 'There is only one. Get to know it before you step aboard.' : copy.fleet.body}
          lineName={cruise.name}
          ships={ships}
          linePhotos={gallery.length ? gallery : cruise.hero_image_url ? [cruise.hero_image_url] : []}
        />
      )}

      {onboard.length > 0 && (
        <WWT2Rail captionBelow {...copy.onboard} link={{ label: 'Ask us about cabins', href: contact }} cards={onboard} />
      )}

      {benefits.length > 0 && (
        <WWT2Benefits
          title={hasVoyagesPerks ? 'What comes with booking through us' : 'What sets it apart'}
          body={hasVoyagesPerks
            ? 'We belong to Virtuoso Voyages, so select sailings arrive with extras you will not find when you book on your own. We confirm which apply before you commit.'
            : 'The details you will remember afterward. Tell us how you like to travel, and we will match you with the right route, season and cabin.'}
          benefits={benefits}
        />
      )}

      {journeys.length > 0 && (
        <section className="wwt-cl-voyages">
          <div className="wwt-shell wwt-cl-head">
            <h2 className="wwt-display wwt-h1">{copy.voyages.title}</h2>
            <p className="wwt-body">{copy.voyages.body}</p>
          </div>
          <ul className="wwt-shell">
            {journeys.map((j) => {
              const stops = j.route.split(' · ')
              const photo = j.image_url ?? cruise.hero_image_url
              const nights = j.nights.match(/^(\d+)\s+(.+)$/)
              return (
                <li key={j.slug ?? j.name}>
                  <div className="wwt-cl-voyage-photo">
                    {photo && <Image src={photo} alt="" fill sizes="(max-width: 900px) 100vw, 24vw" />}
                  </div>
                  <div className="wwt-cl-voyage-text">
                    <h3 className="wwt-display">{j.name}</h3>
                    {stops.length > 1
                      ? <ol>{stops.map((s, i) => <li key={`${s}-${i}`}>{s}</li>)}</ol>
                      : <p className="wwt-cl-voyage-route">{j.route}</p>}
                    <p className="wwt-body">{j.blurb}</p>
                    {j.has_details && j.slug && (
                      <Link href={cruiseItineraryPath('t2', agentId, cruise.slug, j.slug)} className="wwt-link">
                        See it day by day
                      </Link>
                    )}
                  </div>
                  <p className="wwt-cl-voyage-nights">
                    {nights ? <><span className="wwt-display">{nights[1]}</span> {nights[2]}</> : j.nights}
                  </p>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {promo && (
        <section className="t2-section">
          <T2PromoBanner promo={promo} agentId={agentId} />
        </section>
      )}

      {gallery.length > 0 && <T2HotelGallery images={gallery} />}

      <T2RelatedArticles posts={posts} heading={`${cruise.name} Stories`} basePath={base} />
    </>
  )
}
