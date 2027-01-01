import Image from 'next/image'
import Link from 'next/link'
import type { BlogPost } from '@/types/index'
import { BOOKING_BANNERS, tripTypeForPost } from '../booking-banners'

/** "Book now" banner at the end of a journal article. Copy: ../booking-banners.ts */
export function JournalBookingBanner({ post, base, hotel }: {
  post: BlogPost
  base: string
  /** On a hotel showcase: that hotel's photo, and its name in the contact form. */
  hotel?: { name: string; image: string; alt: string }
}) {
  const type = tripTypeForPost(post)
  const banner = BOOKING_BANNERS[type]

  return (
    <aside className="wwt2-book" aria-label="Book this type of trip">
      <div className="wwt2-book-photo">
        <Image src={hotel?.image ?? banner.image} alt={hotel?.alt ?? banner.alt} fill sizes="(max-width: 700px) 100vw, 320px" />
      </div>
      <div className="wwt2-book-panel">
        <h2 className="wwt-display wwt-h2 wwt2-book-title">{banner.headline}</h2>
        <p className="wwt-body wwt2-book-proof">{banner.proof}</p>
        <Link
          href={`${base}/contact?${hotel ? `hotel=${encodeURIComponent(hotel.name)}` : `trip=${type}`}`}
          className="wwt-btn solid"
          data-event="journal_book_now"
          data-prop-trip={type}
        >
          Book now
        </Link>
      </div>

      <style>{`
        .wwt2-book {
          margin-top: 64px; background: var(--wwt-paper);
          display: grid; grid-template-columns: minmax(0, 0.7fr) minmax(0, 1fr);
        }
        .wwt2-book-photo { position: relative; min-height: 340px; background: var(--wwt-sand); }
        .wwt2-book-photo img { object-fit: cover; }
        .wwt2-book-panel {
          padding: clamp(2rem, 4vw, 3rem);
          display: flex; flex-direction: column; justify-content: center; align-items: flex-start;
        }
        .wwt2-page .wwt2-book-title { margin: 0 0 1rem; text-wrap: balance; }
        .wwt2-page .wwt2-book-proof { margin: 0 0 1.8rem; font-size: 1rem; line-height: 1.7; }
        @media (max-width: 700px) {
          .wwt2-book { grid-template-columns: 1fr; margin-top: 48px; }
          .wwt2-book-photo { min-height: 0; aspect-ratio: 16 / 10; }
          .wwt2-book .wwt-btn { width: 100%; }
        }
      `}</style>
    </aside>
  )
}
