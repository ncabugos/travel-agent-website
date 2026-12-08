import type { RelaxuryTestimonial } from '@/sites/relaxury/content'

/** Client quotes. Placeholder items carry a visible tag. */
export function RelaxuryTestimonials({ items }: { items: RelaxuryTestimonial[] }) {
  if (items.length === 0) return null
  return (
    <section className="rlx-section">
      <div className="rlx-shell">
        <div className="rlx-head">
          <h2 className="rlx-h2">Testimonials</h2>
        </div>
        <div className="rlx-grid rlx-grid-3">
          {items.map((t, i) => (
            <figure className="rlx-quote" key={i}>
              {t.placeholder && <span className="rlx-placeholder-tag">Placeholder</span>}
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                {t.author}
                <span>{t.trip}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
