import Image from 'next/image'
import Link from 'next/link'
import { T2CruiseCollectionLinks } from '@/components/t2/T2CruiseSections'
import { getCruiseCollections } from '@/lib/cruise-itineraries'
import { getCruiseLines } from '@/lib/cruise-lines'
import type { AgentProfile } from '@/lib/suppliers'
import { templatePath } from '@/lib/tenant-paths'
import { CRUISE_CHAPTERS, type CruiseBox } from '@/sites/wine-and-wellness/cruise-chapters'
import { getRiverLines } from '@/sites/wine-and-wellness/river-lines'
import { withCruisePhotos } from '@/sites/wine-and-wellness/supplier-photos'

const PLACED = new Set(CRUISE_CHAPTERS.flatMap((c) => c.boxes.map((b) => b.slug)))

/** All cruise lines in four chapters: yacht, expedition, river, ocean. */
export default async function FindCruiseView({ agent }: { agent: AgentProfile }) {
  const [dbLines, collections] = await Promise.all([getCruiseLines(), getCruiseCollections(agent.id)])
  const allLines = [...getRiverLines(agent), ...dbLines]
  const lines = new Map(allLines.map((line) => [line.slug, withCruisePhotos(line, agent)]))
  const base = `${templatePath('t2', agent.id)}/find-cruise`

  // A line added in the admin after this page was laid out joins the first chapter it fits.
  const extras = allLines
    .filter((line) => !PLACED.has(line.slug))
    .map((line) => ({
      slug: line.slug,
      chapter: CRUISE_CHAPTERS.find((c) => line.cruise_types.includes(c.id))?.id ?? 'ocean',
    }))

  return (
    <>
      <div className="wwt-cp-shell wwt-cp-row wwt-cp-intro">
        <h1 className="wwt-display">Our Luxury Cruise Partners</h1>
        <div>
          <p className="wwt-cp-text">
            Every voyage starts with one question: how do you want to feel out there? Here are four ways to
            answer it, and the {lines.size} cruise lines we trust with each. Book through us and Virtuoso perks,
            onboard credits and VIP experiences come with you.
          </p>
          <nav className="wwt-cp-jump" aria-label="Ship types">
            {CRUISE_CHAPTERS.map((c) => <a key={c.id} href={`#${c.id}`}>{c.title}</a>)}
          </nav>
        </div>
      </div>

      {CRUISE_CHAPTERS.map((chapter, i) => {
        const boxes: CruiseBox[] = [
          ...chapter.boxes,
          ...extras.filter((e) => e.chapter === chapter.id).map((e) => ({ slug: e.slug, size: '' })),
        ]
        return (
          <section key={chapter.id} id={chapter.id} className={`wwt-cp-chapter${chapter.dark ? ' is-dark' : ''}`}>
            <div className="wwt-cp-hero">
              <Image
                src={chapter.image} alt={chapter.alt} fill sizes="100vw" priority={i === 0}
                style={{ objectPosition: chapter.focus }}
              />
              <h2 className="wwt-display wwt-cp-shell">{chapter.title}</h2>
            </div>
            <div className="wwt-cp-shell wwt-cp-row wwt-cp-story">
              <p className="wwt-display">{chapter.lead}</p>
              <p className="wwt-cp-text">{chapter.body}</p>
            </div>
            <div className="wwt-cp-shell wwt-cp-grid">
              {boxes.map((box) => {
                const line = lines.get(box.slug)
                if (!line) return null
                const photo = box.image ?? line.hero_image_url
                const large = box.shape && box.shape !== 'tall'
                return (
                  <Link key={box.slug} href={`${base}/${box.slug}`} className={`wwt-cp-box${box.shape ? ` is-${box.shape}` : ''}`}>
                    <div className="wwt-cp-photo">
                      {photo && (
                        <Image
                          src={photo} alt="" fill style={{ objectPosition: box.focus }}
                          sizes={`(max-width: 640px) 100vw, (max-width: 1000px) ${large ? '100vw' : '50vw'}, ${large ? '66vw' : '33vw'}`}
                        />
                      )}
                    </div>
                    <div className="wwt-cp-caption">
                      <div>
                        <h3 className="wwt-display">{line.name}</h3>
                        {box.size && <p className="wwt-cp-size">{box.size}</p>}
                      </div>
                      {box.line && <p className="wwt-cp-line">{box.line}</p>}
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>
        )
      })}

      <div className="wwt-cp-collections">
        <T2CruiseCollectionLinks collections={collections} agentId={agent.id} />
      </div>
    </>
  )
}
