'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSwipe } from '@/hooks/useSwipe'
import { EDEN_TESTIMONIALS as TESTIMONIALS } from '@/sites/eden/content'

export function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0)
  const [fading, setFading] = useState(false)

  const goTo = useCallback((i: number) => {
    if (i === current) return
    setFading(true)
    setTimeout(() => {
      setCurrent(i)
      setFading(false)
    }, 450)
  }, [current])

  const next = useCallback(() => goTo((current + 1) % TESTIMONIALS.length), [current, goTo])
  const prev = useCallback(() => goTo((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length), [current, goTo])

  useEffect(() => {
    const interval = setInterval(next, 7000)
    return () => clearInterval(interval)
  }, [next])

  const swipeHandlers = useSwipe(next, prev)

  const t = TESTIMONIALS[current]
  const serif = 'var(--font-serif)'
  const sans = 'var(--font-sans)'

  return (
    <section
      {...swipeHandlers}
      style={{
        background: '#F5F3F0',
        padding: '120px 24px',
        touchAction: 'pan-y',
      }}
    >
      <div style={{ maxWidth: '920px', margin: '0 auto', textAlign: 'center' }}>
        {/* Section label */}
        <p
          style={{
            fontFamily: sans,
            fontSize: '9px',
            letterSpacing: '0.38em',
            textTransform: 'uppercase',
            color: '#B5945A',
            marginBottom: '48px',
          }}
        >
          Client Testimonials
        </p>

        {/* Large decorative open-quote */}
        <div
          style={{
            fontFamily: serif,
            fontSize: '80px',
            lineHeight: 0.6,
            color: 'rgba(181,148,90,0.2)',
            marginBottom: '32px',
            userSelect: 'none',
          }}
          aria-hidden="true"
        >
          &ldquo;
        </div>

        {/* Quote */}
        <blockquote
          style={{
            margin: 0,
            padding: 0,
            opacity: fading ? 0 : 1,
            transition: 'opacity 0.45s ease',
          }}
        >
          <p
            style={{
              fontFamily: serif,
              fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
              fontWeight: 300,
              fontStyle: 'italic',
              lineHeight: 1.85,
              color: 'var(--charcoal)',
              marginBottom: '36px',
            }}
          >
            {t.quote}
          </p>

          {/* Gold rule */}
          <div
            style={{
              width: '32px',
              height: '1px',
              background: '#B5945A',
              margin: '0 auto 24px',
            }}
          />

          {/* Author */}
          <cite
            style={{
              fontStyle: 'normal',
              fontFamily: sans,
              fontSize: '10px',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: '#B5945A',
            }}
          >
            {t.author}
            {t.location && (
              <span style={{ color: 'var(--warm-gray)', marginLeft: '12px' }}>
                — {t.location}
              </span>
            )}
          </cite>
        </blockquote>

        {/* Dot navigation */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '10px',
            marginTop: '56px',
          }}
        >
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              style={{
                width: i === current ? '28px' : '6px',
                height: '2px',
                background: i === current ? '#B5945A' : 'rgba(181,148,90,0.3)',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                transition: 'width 0.4s ease, background 0.4s ease',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
