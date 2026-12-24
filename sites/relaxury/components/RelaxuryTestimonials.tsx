'use client'

import { useState } from 'react'
import { RELAXURY } from '@/sites/relaxury/content'

/**
 * Client quotes, word for word from Josie's client surveys. One at a time in
 * the logo's double frame, picked by name. On phones the names are hidden and
 * every quote shows as a card in a swipe row (see styles.css).
 */
export function RelaxuryTestimonials() {
  const [active, setActive] = useState(0)

  return (
    <section className="rlx-section">
      <div className="rlx-shell">
        <div className="rlx-head">
          <h2 className="rlx-h2">Testimonials</h2>
        </div>
        <div className="rlx-testimonials">
          <div className="rlx-quotes" id="rlx-quotes">
            {RELAXURY.testimonials.map((t, i) => (
              <figure className="rlx-quote" key={t.author} data-active={i === active}>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  {t.author}
                  <span>{t.trip}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="rlx-quote-names" role="group" aria-label="Choose a testimonial">
            {RELAXURY.testimonials.map((t, i) => (
              <button
                type="button"
                key={t.author}
                aria-pressed={i === active}
                aria-controls="rlx-quotes"
                onClick={() => setActive(i)}
              >
                {t.author}
                <span>{t.trip}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
