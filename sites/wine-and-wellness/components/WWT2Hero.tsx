interface WWT2HeroProps {
  /** First line, set small in tracked capitals. */
  headline: string
  /** Second line, set large in italic serif. */
  headlineItalic: string
  /** 1 to 3 images; they crossfade on a slow cycle (pure CSS, no JS). */
  images: string[]
  /** In-page anchor the scroll cue jumps to. */
  cueHref: string
  cueLabel: string
}

const SLOT = 7 // seconds per image
const FADE = 1.6

/**
 * Full-bleed hero: photos crossfade behind a centred two-line headline that
 * sits low in the frame, with a scroll cue under it. The header is transparent
 * over this section (it looks for data-wwt-hero) and turns solid on scroll.
 */
export function WWT2Hero({ headline, headlineItalic, images, cueHref, cueLabel }: WWT2HeroProps) {
  const slides = images.slice(0, 3)
  const cycle = slides.length * SLOT

  return (
    <section className="wwt2-hero" data-wwt-hero>
      <div
        className="wwt2-hero-media"
        style={{ backgroundImage: `url("${slides[0]}")` }}
        aria-hidden="true"
      >
        {slides.length > 1 &&
          slides.map((src, i) => (
            <div
              key={src}
              className="wwt2-hero-slide"
              style={{
                backgroundImage: `url("${src}")`,
                animationDelay: `${i * SLOT}s`,
                animationDuration: `${cycle}s`,
              }}
            />
          ))}
      </div>
      <div className="wwt2-hero-scrim" aria-hidden="true" />

      <div className="wwt2-hero-copy">
        <h1 className="wwt2-hero-title">
          <span className="wwt2-hero-title-main">{headline}</span>
          <span className="wwt2-hero-title-italic">{headlineItalic}</span>
        </h1>
        <a href={cueHref} className="wwt2-hero-cue" aria-label={cueLabel}>
          <span className="wwt2-hero-cue-line" aria-hidden="true" />
        </a>
      </div>

      <style>{`
        .wwt2-hero {
          position: relative; overflow: hidden;
          display: flex; align-items: flex-end; justify-content: center;
          min-height: 100svh;
          background: var(--wwt-night); color: var(--wwt-on-night);
        }
        .wwt2-hero-media, .wwt2-hero-slide, .wwt2-hero-scrim { position: absolute; inset: 0; }
        .wwt2-hero-media, .wwt2-hero-slide { background-size: cover; background-position: center; }
        .wwt2-hero-slide {
          opacity: 0;
          animation-name: wwt2-hero-fade;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
        }
        /* ${SLOT}s per photo, ${FADE}s crossfade, 3-photo cycle. */
        @keyframes wwt2-hero-fade {
          0%     { opacity: 0; }
          ${((FADE / (SLOT * 3)) * 100).toFixed(2)}%  { opacity: 1; }
          ${((SLOT / (SLOT * 3)) * 100).toFixed(2)}%  { opacity: 1; }
          ${(((SLOT + FADE) / (SLOT * 3)) * 100).toFixed(2)}% { opacity: 0; }
          100%   { opacity: 0; }
        }
        /* Dark at the top for the header, darker at the foot for the headline. */
        .wwt2-hero-scrim {
          background: linear-gradient(to bottom, rgba(0,0,0,0.66), rgba(0,0,0,0.3) 14%, rgba(0,0,0,0.12) 32%, rgba(0,0,0,0.22) 55%, rgba(0,0,0,0.7));
        }
        .wwt2-hero-copy {
          position: relative; z-index: 1; text-align: center;
          padding: 8rem var(--wwt-gutter) clamp(1.5rem, 4vh, 2.5rem);
        }
        .wwt2-hero-title { margin: 0; }
        .wwt2-hero-title-main {
          display: block;
          font-family: var(--wwt-sans); font-weight: 400;
          font-size: clamp(0.75rem, 1vw, 0.875rem);
          text-transform: uppercase; letter-spacing: 0.24em;
        }
        .wwt2-hero-title-italic {
          display: block; margin-top: clamp(0.8rem, 2vh, 1.4rem);
          font-family: var(--wwt-serif); font-weight: 300; font-style: italic;
          font-size: clamp(2.9rem, 7vw, 6rem); line-height: 1.05;
          text-shadow: 0 1px 40px rgba(0,0,0,0.35);
        }
        .wwt2-hero-title-italic::first-letter { text-transform: uppercase; }
        .wwt2-hero-cue {
          display: flex; justify-content: center; align-items: flex-end;
          width: 64px; height: 96px; margin: clamp(1.2rem, 3vh, 2rem) auto 0;
          position: relative; color: inherit;
        }
        /* A thin line that ends in a ring. */
        .wwt2-hero-cue::after {
          content: ''; position: absolute; bottom: 0; left: 50%;
          width: 46px; height: 46px; margin-left: -23px;
          border: 1px solid rgba(255,255,255,0.55); border-radius: 50%;
          transition: border-color 350ms var(--wwt-ease);
        }
        .wwt2-hero-cue:hover::after { border-color: #fff; }
        .wwt2-hero-cue-line {
          display: block; width: 1px; height: 72px; margin-bottom: 23px;
          background: currentColor; transform-origin: top;
          animation: wwt2-hero-cue 2.6s var(--wwt-ease) infinite;
        }
        @keyframes wwt2-hero-cue {
          0%, 100% { transform: scaleY(0.55); opacity: 0.6; }
          50%      { transform: scaleY(1);    opacity: 1; }
        }
        @media (max-width: 700px) {
          .wwt2-hero { min-height: 88svh; }
        }
        @media (prefers-reduced-motion: reduce) {
          .wwt2-hero-slide, .wwt2-hero-cue-line { animation: none; }
        }
      `}</style>
    </section>
  )
}
