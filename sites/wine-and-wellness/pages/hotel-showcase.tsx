import Image from 'next/image'
import { T2RelatedArticles } from '@/components/t2/T2RelatedArticles'
import { JsonLd, faqSchema } from '@/components/seo/JsonLd'
import type { AgentProfile } from '@/lib/suppliers'
import { canonicalOrigin } from '@/lib/seo'
import type { BlogPost } from '@/types/index'
import { JournalBookingBanner } from '@/sites/wine-and-wellness/components/JournalBookingBanner'
import { Reveal } from '@/sites/wine-and-wellness/components/Reveal'
import { WWT2Benefits } from '@/sites/wine-and-wellness/components/WWT2Benefits'
import { WWT2Film } from '@/sites/wine-and-wellness/components/WWT2Film'
import { WWT2Masonry } from '@/sites/wine-and-wellness/components/WWT2Masonry'
import { WWT2Panels } from '@/sites/wine-and-wellness/components/WWT2Panels'
import { WWT2Rail } from '@/sites/wine-and-wellness/components/WWT2Rail'
import type { HotelShowcase } from '@/sites/wine-and-wellness/hotel-showcases'

interface HotelShowcaseViewProps {
  agent: AgentProfile
  post: BlogPost
  /** The review, already sanitized. */
  bodyHtml: string
  hotel: HotelShowcase
  morePosts: BlogPost[]
  base: string
}

/** Journal article about one hotel. Content: ../hotel-showcases/. */
export function HotelShowcaseView({ agent, post, bodyHtml, hotel, morePosts, base }: HotelShowcaseViewProps) {
  const contact = `${base}/contact?hotel=${encodeURIComponent(hotel.name)}`
  const date = new Date(post.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

  return (
    <main className="wwt-hs">
      <JsonLd data={showcaseSchemas(agent, post, hotel)} />

      <section className="wwt-cl-hero" data-wwt-hero>
        <Image src={hotel.hero.image} alt={hotel.hero.alt} fill priority sizes="100vw" />
        <div className="wwt-shell wwt-cl-hero-copy">
          <div>
            <p className="wwt-hs-kicker">Hotel review, {hotel.location}</p>
            <h1 className="wwt-display">{post.title}</h1>
          </div>
          <div>
            {post.excerpt && <p className="wwt-cl-hero-text">{post.excerpt}</p>}
            <p className="wwt-hs-byline">
              By {agent.full_name}, <time dateTime={post.published_at}>{date}</time>
            </p>
          </div>
        </div>
      </section>

      <section className="wwt-cl-intro">
        <Reveal className="wwt-shell wwt-cl-split">
          <h2 className="wwt-display wwt-h1">{hotel.verdict.title}</h2>
          <p className="wwt-body wwt-hs-verdict">{hotel.verdict.body}</p>
        </Reveal>
        <dl className="wwt-shell wwt-hs-facts">
          {hotel.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd className="wwt-display">{f.figure}</dd>
            </div>
          ))}
        </dl>
      </section>

      <WWT2Film src={hotel.film.src} poster={hotel.film.poster} title={hotel.film.title} />

      <section className="wwt-hs-sec">
        <div className="wwt-shell wwt-hs-review">
          <article dangerouslySetInnerHTML={{ __html: bodyHtml }} />
          <aside aria-label="At a glance">
            <h2>Best for</h2>
            <ul>{hotel.bestFor.map((t) => <li key={t}>{t}</li>)}</ul>
            <h2>Think twice</h2>
            <ul>{hotel.thinkTwice.map((t) => <li key={t}>{t}</li>)}</ul>
            {hotel.practical.map((p) => (
              <div key={p.label}>
                <h2>{p.label}</h2>
                <p>{p.text}</p>
              </div>
            ))}
          </aside>
        </div>
      </section>

      <WWT2Panels title={hotel.rooms.title} body={hotel.rooms.body} destinations={hotel.rooms.list} />

      <WWT2Rail
        alt
        captionBelow
        title={hotel.dining.title}
        body={hotel.dining.body}
        link={{ label: 'Ask me for a table', href: contact }}
        cards={hotel.dining.cards}
      />

      <section className="wwt-hs-sec">
        <div className="wwt-shell wwt-cl-head">
          <h2 className="wwt-display wwt-h1">{hotel.experiences.title}</h2>
          <p className="wwt-body">{hotel.experiences.body}</p>
        </div>
        <ul className="wwt-shell wwt-hs-experiences">
          {hotel.experiences.cards.map((c) => (
            <li key={c.name}>
              <div className="wwt-hs-photo">
                <Image src={c.image} alt={c.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" />
              </div>
              <h3 className="wwt-display">{c.name}</h3>
              <p>{c.line}</p>
            </li>
          ))}
        </ul>
      </section>

      <WWT2Masonry title={hotel.gallery.title} columns={hotel.gallery.columns} />

      <section className="wwt-hs-sec wwt-band-alt">
        <div className="wwt-shell">
          <h2 className="wwt-display wwt-h1 wwt-hs-title">{hotel.history.title}</h2>
          {hotel.history.chapters.map((c) => (
            <div key={c.title} className="wwt-hs-chapter">
              <div className="wwt-hs-photo">
                <Image src={c.image} alt={c.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
              <div>
                <h3 className="wwt-display wwt-h2">{c.title}</h3>
                {c.paragraphs.map((p) => <p key={p} className="wwt-body">{p}</p>)}
              </div>
            </div>
          ))}
          <ol className="wwt-hs-timeline">
            {hotel.history.timeline.map((t) => (
              <li key={t.year}>
                <span className="wwt-display">{t.year}</span>
                {t.text}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wwt-hs-sec">
        <div className="wwt-shell wwt-cl-head">
          <h2 className="wwt-display wwt-h1">{hotel.critics.title}</h2>
          <p className="wwt-body">{hotel.critics.body}</p>
        </div>
        <ul className="wwt-shell wwt-hs-critics">
          {hotel.critics.list.map((c) => (
            <li key={c.source}>
              <p className="wwt-hs-source">{c.source}</p>
              <h3 className="wwt-display">{c.verdict}</h3>
              <p>{c.text}</p>
              <a href={c.href} target="_blank" rel="noopener">
                Read more<span className="sr-only"> from {c.source}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <WWT2Benefits title={hotel.benefits.title} body={hotel.benefits.body} benefits={hotel.benefits.list} />
      <div className="wwt-band-alt wwt-hs-note">
        <p className="wwt-shell">{hotel.benefits.note}</p>
      </div>

      <section className="wwt-hs-sec">
        <div className="wwt-shell wwt-cl-split">
          <h2 className="wwt-display wwt-h1">Questions I get about this hotel</h2>
          <div className="wwt-hs-faq">
            {hotel.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="wwt-shell">
          <JournalBookingBanner
            post={post}
            base={base}
            hotel={{ name: hotel.name, image: post.cover_image_url ?? hotel.hero.image, alt: hotel.name }}
          />
          <p className="wwt-hs-credit">{hotel.credit}</p>
        </div>
      </section>

      <T2RelatedArticles posts={morePosts} heading="More to read" basePath={base} />
    </main>
  )
}

function showcaseSchemas(agent: AgentProfile, post: BlogPost, hotel: HotelShowcase) {
  const origin = canonicalOrigin(agent)
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Hotel',
      name: hotel.name,
      description: hotel.verdict.body,
      image: `${origin}${hotel.hero.image}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: hotel.address.street,
        addressLocality: hotel.address.city,
        addressRegion: hotel.address.region,
        postalCode: hotel.address.postalCode,
        addressCountry: hotel.address.country,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: `${hotel.name}: ${hotel.film.title}`,
      description: hotel.film.description,
      thumbnailUrl: `${origin}${hotel.film.poster}`,
      contentUrl: `${origin}${hotel.film.src}`,
      uploadDate: post.published_at,
    },
    faqSchema(hotel.faqs),
  ]
}
