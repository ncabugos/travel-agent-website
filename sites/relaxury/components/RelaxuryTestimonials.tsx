import { RELAXURY } from '@/sites/relaxury/content'

/** Client quotes, word for word from Josie's client surveys. */
export function RelaxuryTestimonials() {
  return (
    <section className="rlx-section">
      <div className="rlx-shell">
        <div className="rlx-head">
          <h2 className="rlx-h2">Testimonials</h2>
        </div>
        <div className="rlx-quotes">
          {RELAXURY.testimonials.map((t) => (
            <figure className="rlx-quote" key={t.author}>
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
