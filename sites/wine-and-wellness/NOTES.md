# Wine & Wellness Travel

- Account: `14385e4b-7dbe-4642-88b8-1a1a0279f5d2`, t2, `bespoke_layout = wwt`
- Domain: wineandwellnesstravel.com (live)
- Custom: home page, nav, footer and `/santa-barbara`. Every other page is the standard t2 page.
- Images are shared supplier photos in `public/media/`, except the Santa Barbara page (`public/sites/wine-and-wellness/santa-barbara/`).
- Legal pages: `public/legal/tenants/14385e4b-7dbe-4642-88b8-1a1a0279f5d2/`
- Longer notes: `notes/flagship-redesign.md`, `notes/seo.md`
- `v1-unused/` is the first home page design. Nothing uses it.

Moved here 2026-12-07 from `components/t2/wwt2/`, `components/t2/wwt/`, `app/t2/wwt2.css` and `app/t2/[agentId]/wwt-home*.tsx`. Older notes may still use those paths.

## Home page (Dec 2026)

`pages/home.tsx` was simplified so wine is one trip style among several. Sections, in order:

1. Hero
2. Ways to travel: eight tiles that link to the existing pages (The Collection, Villas, Wellness,
   Wine River Cruises, Yachts, Private Jets, Safaris, Santa Barbara). Labels match the nav.
3. Safaris: Micato Safaris, Abercrombie & Kent and African Travel. This block is static (names,
   lines and image paths are in the file). The safari pages read `private_journeys`.
4. Virtuoso benefits
5. Journal

The scrollytelling sections from the June 2026 redesign (river journey, stays panels, atlas,
villas, chapter rail, parallax, count-up) were removed with their components.
`notes/flagship-redesign.md` describes them as history only.

Safari photos are in `public/media/safaris/<slug>/`, with every source in
`public/media/safaris/SOURCES.md`. They come from the operators' public sites. Swap in files from
the partner portals when available.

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
