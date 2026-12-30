'use client'

import { useState } from 'react'
import Image from 'next/image'

interface WWT2BenefitsProps {
  title: string
  body: string
  benefits: { title: string; description: string; image: string }[]
}

/**
 * A photo beside the numbered benefits. Pointing at, tapping or tabbing to a
 * benefit brings up its photo. On phones each benefit carries its own photo.
 */
export function WWT2Benefits({ title, body, benefits }: WWT2BenefitsProps) {
  const [active, setActive] = useState(0)

  return (
    <section className="wwt-band-alt wwt-cl-benefits">
      <div className="wwt-shell wwt-cl-head">
        <h2 className="wwt-display wwt-h1">{title}</h2>
        <p className="wwt-body">{body}</p>
      </div>
      <div className="wwt-shell wwt-cl-benefits-row">
        <div className="wwt-cl-benefits-photo" aria-hidden="true">
          {benefits.map((b, i) => (
            <Image key={b.title} src={b.image} alt="" fill sizes="(max-width: 900px) 1px, 48vw" data-on={i === active} />
          ))}
        </div>
        <ol>
          {benefits.map((b, i) => (
            <li key={b.title} data-on={i === active} onMouseEnter={() => setActive(i)}>
              <div className="wwt-cl-benefit-photo">
                <Image src={b.image} alt="" fill sizes="(max-width: 900px) 100vw, 1px" />
              </div>
              <span className="wwt-display wwt-cl-benefit-num" aria-hidden="true">{i + 1}</span>
              <div>
                <h3>
                  <button type="button" onFocus={() => setActive(i)} onClick={() => setActive(i)}>{b.title}</button>
                </h3>
                <p>{b.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
