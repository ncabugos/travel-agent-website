# Wine & Wellness Travel

- Account: `14385e4b-7dbe-4642-88b8-1a1a0279f5d2`, t2, `bespoke_layout = wwt`
- Domain: wineandwellnesstravel.com (live)
- Custom: home page, nav, footer, `/find-cruise` and `/santa-barbara`. Every other page is the standard t2 page.
- Images are shared supplier photos in `public/media/`, except the Santa Barbara page (`public/sites/wine-and-wellness/santa-barbara/`).
- Legal pages: `public/legal/tenants/14385e4b-7dbe-4642-88b8-1a1a0279f5d2/`
- Longer notes: `notes/flagship-redesign.md`, `notes/seo.md`
- `v1-unused/` is the first home page design. Nothing uses it.

Moved here 2026-12-07 from `components/t2/wwt2/`, `components/t2/wwt/`, `app/t2/wwt2.css` and `app/t2/[agentId]/wwt-home*.tsx`. Older notes may still use those paths.

## Home page (Dec 2026)

`pages/home.tsx` was simplified so wine is one trip style among several. Sections, in order:

1. Hero: full-screen photos, two-line headline low in the frame, scroll cue.
2. Introduction: one sentence, one line, Start Planning button.
3. Ways to travel: heading and link on the left, eight portrait cards that scroll sideways
   (Hotels, Villas, Wellness, River Cruises, Yachts, Private Jets, Safaris, Santa Barbara).
   Labels match the nav.
4. Safaris: same layout with Micato Safaris, Abercrombie & Kent and African Travel. This block is
   static (names, lines and image paths are in the file). The safari pages read `private_journeys`.
5. Virtuoso benefits: wide photo with a panel over its lower edge.
6. Journal: centred heading and button, up to three portrait cards.

Layout reference (Dec 2026): miravalresorts.com, at Nick's request. Only the layout was taken: the
header (two lines and Menu, outlined Enquire, clear over the hero), the hero, the card rails, the
panel over a photo, and square buttons with a long arrow. Colours and fonts are unchanged
(`--wwt-*` tokens, Cormorant and Inter), and no Miraval photos or wording are used.

The header is transparent only on pages that contain an element with `data-wwt-hero` (the home
hero today) and turns solid once the page scrolls. Every other page keeps the solid bar. To give
another page the clear header, put `data-wwt-hero` on its full-bleed dark hero and remove that
page's top offset.

`.wwt-btn` and `.wwt-link` in `styles.css` add the arrow on every bespoke page. Shared t2 pages
(safaris, hotels, contact and so on) still use the shared t2 buttons.

The scrollytelling sections from the June 2026 redesign (river journey, stays panels, atlas,
villas, chapter rail, parallax, count-up) were removed with their components.
`notes/flagship-redesign.md` describes them as history only.

Safari photos are in `public/media/safaris/<slug>/`, with every source in
`public/media/safaris/SOURCES.md`. They come from the operators' public sites. Swap in files from
the partner portals when available.

## Logo (Dec 2026)

Nick's W mark is `components/WWT2Mark.tsx` (takes the text color). The header shows the mark and name, then the mark alone after scrolling and on phones. The footer shows the gold seal and the browser tab shows `ww-icon.png`, both in `public/sites/wine-and-wellness/logo/`.

## Cruise types (Dec 2026)

The menu and footer have the same four groups. Cruises lists Yachts, River, Ocean and Expedition Cruises from
`cruise-types.ts`, each linking to its chapter on `/find-cruise` (`#yacht`, `#river`, `#ocean`, `#expedition`), then
All Cruise Lines. The old `/find-cruise/types/<slug>` pages redirect to the same chapters. `/yachts` is still live and
linked from the home page card.

## Cruise partners page (Dec 2026)

`/find-cruise` groups every cruise line into four chapters: Yacht, Expedition, River and Ocean. Layout: `pages/find-cruise.tsx` and `.wwt-cp-*` in `styles.css`. Copy, box order, box shapes and photo choices: `cruise-chapters.ts`.

- Nick's rules: every box lines up, the stories stay on the four cruise types, and cruise lines carry no description. Only the four big boxes have one line. Big boxes may be sold as sponsored spots later.
- A line that is inactive in `cruise_lines` drops off the page. A new one joins the first chapter that matches its `cruise_types`.
- `ritz-carlton-yacht-exterior.jpg` is a 2400px copy of `public/media/cruises/ritz-carlton-yacht/EV_2023_Exterior_010.jpg`.

## Santa Barbara page (Dec 2026)

Goal: activity leads that Nick forwards to Gold Coast Adventure Co., and bookings for local hotels. Plan: `tasks/santa-barbara-page.md`.

- Copy, hotel list and partner caption: `santa-barbara-content.ts`. Hotel names and photos come from `luxury_hotels`.
- Leads go to the agency inbox only, subject `[Santa Barbara]`. Nothing is sent to Gold Coast automatically.
- Gold Coast is named once, in the caption at the bottom of the page.
- A sent form fires `generate_lead` in GA4.

Photo sources:

| File | Source | License |
| --- | --- | --- |
| `hero.jpg` | Zekai Wu, unsplash.com/photos/JpSaot2H1M0 | Unsplash License |
| `beach.jpg` | Nir Himi, unsplash.com/photos/u5-tx9FKkgs | Unsplash License |
| `wine-tour.jpg` | Jester7777, Wikimedia Commons, `File:Santa Ynez Valley.JPG` | Public domain |
| `surf-lesson.jpg`, `boat-charter.jpg`, `horseback-ride.jpg`, `guided-hike.jpg`, `e-bike-tour.jpg`, `day-wine-country.jpg`, `day-ranch-ride.jpg` | gcadventureco.com | Gold Coast Adventure Co. Nick approved use Dec 16, 2026; confirm with Gold Coast |

## Wellness page: Miraval and Canyon Ranch (Dec 2026)

The wellness page is `app/t2/[agentId]/experiences/page.tsx` (the `isWwt` branch). Miraval and Canyon Ranch are in `WELLNESS_RESORT_BRANDS` there. They are not hotel programs: each resort is a row in `luxury_hotels`, and the cards link to the resort pages. A resort that is not active in the table is left off the card. Photos and sources: `public/media/wellness/`.

## Booking banner on journal articles (Dec 2026)

Every article ends with a photo, a headline, a proof line for that type of travel and a Book now button. Copy, photos and the rules that pick the type: `booking-banners.ts`. Layout: `components/JournalBookingBanner.tsx`. It shows only when `bespoke_layout = wwt`.

Book now opens `/contact?trip=<type>`, which fills in "Destination of Interest" so the enquiry email names the type of trip.

## Windstar and Four Seasons jet photos (Dec 2026)

`cruise_lines` and `private_journeys` are shared by every advisor. `supplier-photos.ts` swaps in Nick's photos on this site only (`bespoke_layout = wwt`). Four Seasons photos come from the advisor brochures already in `public/media/private-jets/`. Windstar photos were downloaded from windstarcruises.com on Dec 30, 2026, resized to 2400px or less:

| File in `public/sites/wine-and-wellness/cruises/` | Source file on Windstar's site |
| --- | --- |
| `windstar-tahiti-yachts.jpg` | `S_Spirit_Breeze_Tahiti_03-Edited-2.jpg` |
| `windstar-wind-surf-santorini.jpg` | `Carousel_WHERE_WILL_YOU_GO_Greece1.webp` |
| `windstar-yacht-sunset.jpg` | `Wind-Spirit.jpg` |
| `windstar-wind-surf-at-sea.jpg` | `SU_SEA_087.jpg` |

Star Clippers photos came from starclippers.com the same day. Paths are under `https://www.starclippers.com/images/`:

| File in `public/sites/wine-and-wellness/cruises/` | Source file on Star Clippers' site |
| --- | --- |
| `star-clippers-royal-clipper-sailing.jpg` | `our-fleet/Roya-Clipper-Sailing.png` |
| `star-clippers-twin-ships.jpg` | `our-fleet/Twin-Tall-Ships-Across-the-Open-Sea.png` |
| `star-clippers-royal-clipper-cliffs.jpg` | `homepage/royal-clipper-social.jpg` |
| `star-clippers-deck-golden-hour.jpg` | `homepage/Come-Closer-to-the-Sea/fewer-guests.webp` |
| `star-clippers-royal-clipper.jpg` | `photogallery/royal-clipper/Full_Sails.jpg` |
| `star-clippers-star-clipper.jpg` | `photogallery/star-clipper-flyer/Full_Sail.jpg` |
| `star-clippers-star-flyer.jpg` | `photogallery/star-clipper-flyer/At_Sea.jpg` |
| `star-clippers-caribbean-beach.jpg` | `homepage/destinations/destinations-caribbean.webp` |
| `star-clippers-bowsprit.jpg` | `homepage/Come-Closer-to-the-Sea/standing-on-bowsprit.webp` |
| `star-clippers-snorkel.jpg` | `homepage/Come-Closer-to-the-Sea/water-sports-snorkel.webp` |
| `star-clippers-greek-fortress.jpg` | `photogallery/star-clipper-flyer/Square_Sails.jpg` |
| `star-clippers-bandol.jpg` | `photogallery/royal-clipper/Anchoring_in_Bandol.jpg`, cropped |
