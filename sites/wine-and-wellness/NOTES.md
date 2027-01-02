# Wine & Wellness Travel

- Account: `14385e4b-7dbe-4642-88b8-1a1a0279f5d2`, t2, `bespoke_layout = wwt`
- Domain: wineandwellnesstravel.com (live)
- Custom: home page, nav, footer, `/find-cruise`, every `/find-cruise/<slug>` page and `/santa-barbara`. Every other page is the standard t2 page.
- Images are shared supplier photos in `public/media/`, except the Santa Barbara page (`public/sites/wine-and-wellness/santa-barbara/`).
- Legal pages: `public/legal/tenants/14385e4b-7dbe-4642-88b8-1a1a0279f5d2/`
- Longer notes: `notes/flagship-redesign.md`, `notes/seo.md`
- `v1-unused/` is the first home page design. Nothing uses it.

Moved here 2026-12-07 from `components/t2/wwt2/`, `components/t2/wwt/`, `app/t2/wwt2.css` and `app/t2/[agentId]/wwt-home*.tsx`. Older notes may still use those paths.

## Home page (Dec 2026)

`pages/home.tsx` was simplified so wine is one trip style among several. Sections, in order:

1. Hero: full-screen photos, two-line headline low in the frame, scroll cue.
2. Introduction ("Who we are"): heading, two short story paragraphs, a closing line, Start Planning button.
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

## Cruise line pages (Dec 2026)

Every `/find-cruise/<slug>` page uses one layout, `pages/cruise-line.tsx`. The shared route file branches to it when `bespoke_layout = wwt`; other advisors keep the standard t2 page. Nick asked for this because the old card grids looked generic, with Miraval and Four Seasons Yachts as references. Only layout ideas were taken.

| Section | Component | Content from |
| --- | --- | --- |
| Destinations, panels that open | `WWT2Panels` | `destinations` |
| Fleet, one large photo and a strip of ships | `WWT2Fleet` | `ships` |
| Life on board, the home page card rail | `WWT2Rail` with `captionBelow` | `experiences`, then `suites` |
| Benefits, a photo that follows the list | `WWT2Benefits` | `benefits` and `cruise-benefit-photos.ts` |
| Voyages, ports on a line | in the page | `sample_journeys` |

- Section headings change with the type of ship: `cruise-line-copy.ts`.
- The large number beside a ship is read from its description ("95 suites", "Up to 199 guests"). No figure in the text means no number.
- Ship stories are in `ship-stories.ts` and replace the short shared descriptions on this site only. Each is a figure and a story, with facts checked in December 2026 against the line's own pages and cruise trade sites. A null figure means none was confirmed. "S.S. Sacy" (Uniworld) is not on the line's ships page and is hidden, and "River Beatrice" shows as "S.S. Beatrice", both with Nick's OK. "AmaKaia" (AmaWaterways) is not on the fleet lists we checked, so its story says planned.
- A ship without a photo shows one from the line, labelled "Pictured: <line>".
- The offer banner shows only when there is a live promo. The footer carries the closing call to action.

## Destination pages (Jan 2027)

`/destinations/italy`, `/destinations/tuscany`, `/destinations/france` and `/destinations/greece`. One template
(`pages/destination.tsx`); all copy, photos and settings are in `destinations.ts`.
Add an entry there and the page, sitemap and enquiry form pick it up.

- **Hotel list** ("All 186 hotels in Italy") is live from `luxury_hotels`, grouped by
  the areas in `destinations.ts`. City wins over region, because two Sardinia hotels
  are filed under `Toscana` and three hotels have no region. `country` decides
  which hotels are read. A place inside a country, like Tuscany, sets `parent` and uses
  the area of its parent with the same id. Two Provence hotels (Gargas, Mane) are filed
  under `Midi-Pyrenees`, so Provence is listed by city.
- **Villas**: `senese-italy` and `villa-pamina-italy` have broken photos at onefinestay,
  and a few villas share one photo, so they are not featured.
  The villa list for France is all Paris apartments, so that section says so.
  There are no Greek villas in the list, so Greece leaves the section out.
- **Photos** are the hotels' own, so a photo next to an activity shows the hotel, not
  the activity. Truffle hunting and pasta making still need real ones.
- **Experiences** are worded as "on request". No partner is named until one is confirmed.
- Facts to recheck each year: Venice day visitor fee (cda.ve.it), ETIAS, hotel seasons,
  Aman at Sea's first sailing. Sources: visittuscany.com (harvest, truffle fair),
  rosewoodhotels.com, borgosantopietro.com, Trainline and Rail Europe (train times),
  travelerstoday.com (Venice 2027), cruiseindustrynews.com (Amangati). France:
  thetrainline.com and viamo.net (train times), connexionfrance.com (lavender), france.fr
  (harvest), perfectlyprovence.co (truffle market), guide.michelin.com (stars, rooms),
  luxurytraveladvisor.com (Le Ponant 2027). Greece: athenstourism.org (ferries), visitgreece.gr
  (Santorini wine), lonelyplanet.com and ricksteves.com (seasons), officeholidays.com (Easter,
  changes every year), aman.com, guide.michelin.com, and for 2027 sailings luxurytraveladvisor.com
  (Windstar), cruiseindustrynews.com (Star Clippers), prnewswire.com (Ritz-Carlton),
  fourseasonsyachts.com.

## Destinations page (Jan 2027)

`/destinations`: `pages/destinations.tsx`, with copy, photos and groupings in `destinations-index.ts`.

- **Search** matches guides, the areas inside them, every country and US state, then
  hotels through `/api/hotels`. Other spellings are in `ALIASES`. Text that finds
  nothing is carried into "Trip or destination" on the enquiry form.
- **Trip styles**: each has 3, 6 or 9 places so the rows of three fill.
- **Regions**: counts are live. A country added to `luxury_hotels` must be added to
  `REGIONS` too, or it only shows through search of its hotels.
- A place without a guide opens the hotel directory filtered: `/book-hotel?country=`,
  `?region=` (US states) or `?search=`. The directory is shared by all t2 sites; without
  one of those in the link it behaves as before.
- **When a guide is added**: set `guide` in `PLACES` and `REGIONS`, and add it to the
  menu and footer.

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

Book now opens `/contact?trip=<type>`, which fills in "Trip or destination" so the enquiry email names the type of trip.

## Enquiry forms (Dec 2026)

Every form on this site uses `components/WWT2EnquiryForm.tsx`, except Santa Barbara, which has its own. Other advisors keep the shared t2 forms.

- After sending, the form fades out and a "Received" message with a drawn check mark takes its place: `components/WWT2Received.tsx`. If the email fails, the form stays with everything the visitor typed.
- Each enquiry names the page it came from, in the email ("Sent from page") and in the portal message ("Sent from:"). A form on a page reports that page. The contact page reports the page whose link was clicked, stored for the tab by `components/EnquirySourceTracker.tsx`. Someone who opens the contact page directly has no page to report.
- "Trip or destination" fills in from the page: the hotel, cruise line or journey name, or a plain name for section pages. The list is in `enquiry-source.ts`. Add new section pages there.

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

## Benefit card photos on the cruise line pages (Dec 2026)

The six numbered Virtuoso Voyages cards show photos from that cruise line, on this site only. The list is in `cruise-benefit-photos.ts`, in card order; `withBenefitPhotos` in `supplier-photos.ts` applies it. Paths under `/media/cruises/` were already in the shared library. The others were downloaded from each line's own site on Dec 30, 2026 and cropped to 3:2, 1200px wide or less. A new cruise line shows the shared photos until it gets an entry.

Cunard and Azamara have few onboard photos, because their sites could not be downloaded from. Most of their cards show ships and ports.

| File in `public/sites/wine-and-wellness/cruises/benefits/` | Source |
| --- | --- |
| `windstar-host.jpg` | windstarcruises.com photo library, bridge visit |
| `windstar-reception.jpg` | windstarcruises.com photo library, bartender |
| `windstar-credit.jpg` | windstarcruises.com photo library, Compass Rose bar |
| `windstar-shore.jpg` | windstarcruises.com photo library, Bora Bora beach party |
| `windstar-dining.jpg` | windstarcruises.com photo library, Amphorae dinner, Star Seeker |
| `windstar-spa.jpg` | windstarcruises.com photo library, spa, Star Seeker |
| `regent-seven-seas-reception.jpg` | https://www.rssc.com/sites/default/files/Explorer_LeadGen_Desktop.jpg |
| `regent-seven-seas-dining.jpg` | https://www.rssc.com/sites/default/files/C138_EXP_Prime_7_Desktop.jpg |
| `regent-seven-seas-spa.jpg` | https://www.rssc.com/sites/default/files/M2_Body-Beauty_1440x434.jpg |
| `silversea-host.jpg` | https://cdn.sanity.io/images/rd0y3pad/production/2ee5bde7f94bfe74f90aa31fb775de41f669ac40-8192x5464.jpg?w=1600&q=85&fm=jpg |
| `silversea-reception.jpg` | https://cdn.sanity.io/images/rd0y3pad/production/8f6c0d56c02945d19e12b74b5e92c1f710a1075d-5120x3415.jpg?w=1600&q=85&fm=jpg |
| `silversea-credit.jpg` | https://cdn.sanity.io/images/rd0y3pad/production/8cfa3b7f43d453209d7905fbd70622bf88eb9b57-5120x3413.jpg?w=1600&q=85&fm=jpg |
| `silversea-dining.jpg` | https://cdn.sanity.io/images/rd0y3pad/production/e4c0f440b075358d4ad9f978a2993042cba147ec-3800x1500.jpg?w=1600&q=85&fm=jpg |
| `silversea-spa.jpg` | https://cdn.sanity.io/images/rd0y3pad/production/11133d65cb2a98164558aee6da77fb1f097e5e2c-5120x3415.jpg?w=1600&q=85&fm=jpg |
| `seabourn-dining.jpg` | https://www.seabourn.com/content/sbn/us/en/onboard-experiences/activity/the-restaurant/_jcr_content/root/container/hero/image.coreimg.jpeg/1746028403663/c030-dining-onboardactivitytile-therestaurant-v1-191015-compressor.jpeg |
| `seabourn-spa.jpg` | https://www.seabourn.com/content/sbn/us/en/onboard-experiences/activity/the-spa-at-seabourn/_jcr_content/root/container/hero/image.coreimg.jpeg/1764110755512/sbn-spa-female-massage-2864x1047.jpeg |
| `oceania-host.jpg` | https://www.oceaniacruises.com/sites/default/files/library-736x520_0.jpg |
| `oceania-reception.jpg` | https://www.oceaniacruises.com/sites/default/files/the-ultimate-beverage-package-right-Mobile-736x520.jpg |
| `oceania-credit.jpg` | https://www.oceaniacruises.com/sites/default/files/bar-and-lounges-736x520.jpg |
| `oceania-shore.jpg` | https://www.oceaniacruises.com/sites/default/files/life-on-board-Left-Mobile-736x414.jpg |
| `oceania-dining.jpg` | https://www.oceaniacruises.com/sites/default/files/life-on-board-cusine-Left-Mobile-736x414.jpg |
| `celebrity-spa.jpg` | https://assets.dm.rccl.com/is/image/RoyalCaribbeanCruises/celebrity/new-images/CEL-BY-yoga-2560x1440.jpg?wid=1600&fmt=jpg |
| `holland-america-dining.jpg` | https://www.hollandamerica.com/content/hal/us/en/onboard-experiences/dining/pinnacle-grill/_jcr_content/root/container/competitorlist/image.coreimg.jpeg/1782862243494/c138-pinnacle-grill-background.jpeg |
| `norwegian-spa.jpg` | https://www.ncl.com/adobe/dynamicmedia/deliver/dm-aid--54938b4b-1adc-4f45-a891-4bd9958af12e/ncl-viva-cruise-thermal-suite-relaxation-area.jpg?quality=85&width=1600 |
| `royal-caribbean-dining.jpg` | https://assets.dm.rccl.com/is/image/RoyalCaribbeanCruises/chops-grille-couple-wine-steak-date-night-vacation?wid=1600&fmt=jpg |
| `lindblad-host.jpg` | https://assets.lindblad.com/transform/7feb97f7-d562-471e-a02e-c7babfd5a947/Ship-NG-Islander-II-Interior-Cove-Lounge-MR00126?io=transform:fill,width:1200,height:800 |
| `lindblad-credit.jpg` | https://assets.lindblad.com/transform/c884f669-f7d5-40b4-900b-8097513d7a91/Ship-NG-Endurance-Resolution-Exterior-Igloo-Antarctica-ANT22-20409?io=transform:fill,width:1200,height:800 |
| `lindblad-dining.jpg` | https://assets.lindblad.com/transform/626179a3-0273-4d57-844e-f69fc969781e/Ship-NG-Resolution-Interior-Kitchen-Galley-DV-F-309?io=transform:fill,width:3000,height:1500 |
| `lindblad-spa.jpg` | https://assets.lindblad.com/transform/9c43bc85-ede2-434d-aa4b-cebb0a4f8d01/Ship-Delfin-III-Interior-Spa-DAC-016?io=transform:fill,width:1200,height:800 |
| `uncruise-host.jpg` | https://uncruise.com/cdn/shop/files/UnCruise-5737.jpg?width=1600 |
| `uncruise-reception.jpg` | https://uncruise.com/cdn/shop/files/Safari_Quest_lounge_2.jpg?width=1600 |
| `uncruise-credit.jpg` | https://uncruise.com/cdn/shop/files/image_1_1.webp?width=1600 |
| `uncruise-dining.jpg` | https://uncruise.com/cdn/shop/files/Sustainable_Dining.jpg?width=1600 |
| `uncruise-spa.jpg` | https://uncruise.com/cdn/shop/files/Wellness_Fitness_Relaxation.jpg?width=1600 |
| `princess-reception.jpg` | https://assets.princess.com/is/image/princesscruises/crown-grill-hands-toasting?wid=1600&fmt=jpg |
| `princess-credit.jpg` | https://assets.princess.com/is/image/princesscruises/crown-grill-wine-tasting?wid=1600&fmt=jpg |
| `princess-shore.jpg` | https://assets.princess.com/is/image/princesscruises/Kayaking-Alaska-Princess-Cruises:16x9?wid=1600&fmt=jpg |
| `princess-dining.jpg` | https://assets.princess.com/is/image/princesscruises/crown-grill-tables?wid=1600&fmt=jpg |
| `princess-spa.jpg` | https://assets.princess.com/is/image/princesscruises/wellness-couple-massage?wid=1600&fmt=jpg |
| `star-clippers-host.jpg` | https://www.starclippers.com/images/photogallery/star-clipper-flyer/Bridge.jpg |
| `star-clippers-reception.jpg` | https://www.starclippers.com/images/homepage/Come-Closer-to-the-Sea/smaller-ports.webp |
| `star-clippers-credit.jpg` | https://www.starclippers.com/images/photogallery/star-clipper-flyer/Edwardian_Library.jpg |
| `star-clippers-shore.jpg` | https://www.starclippers.com/images/photogallery/royal-clipper/Watersports.jpg |
| `star-clippers-dining.jpg` | https://www.starclippers.com/images/photogallery/royal-clipper/Dining_Service.jpg |
| `star-clippers-spa.jpg` | https://www.starclippers.com/images/photogallery/royal-clipper/Spa.jpg |
| `explora-journeys-host.jpg` | https://dm.explorajourneys.com/is/image/ExploraProd/The-Perfect-Host-2?wid=1600&fmt=jpg |
| `explora-journeys-reception.jpg` | https://dm.explorajourneys.com/is/image/ExploraProd/Wine-Tasting-22?wid=1600&fmt=jpg |
| `explora-journeys-credit.jpg` | https://dm.explorajourneys.com/is/image/ExploraProd/The-Cellar-4?wid=1600&fmt=jpg |
| `explora-journeys-shore.jpg` | https://dm.explorajourneys.com/is/image/ExploraProd/Serene-Med-KV?wid=1600&fmt=jpg |
| `explora-journeys-dining.jpg` | https://dm.explorajourneys.com/is/image/ExploraProd/Anthology-9-1?wid=1600&fmt=jpg |
| `explora-journeys-spa.jpg` | https://dm.explorajourneys.com/is/image/ExploraProd/Hero-17?wid=1600&fmt=jpg |
| `viking-host.jpg` | https://assets.viking.com/is/image/viking/Living-Room-Star-Chair-Library-1:16x9-widest?wid=1600&fmt=jpg |
| `viking-reception.jpg` | https://assets.viking.com/is/image/viking/Wintergarden-Star-Tea-Service-1:16x9-widest?wid=1600&fmt=jpg |
| `viking-credit.jpg` | https://assets.viking.com/is/image/viking/Torshavn-Sea-Chairs-Bar-Counter-1:16x9-widest?wid=1600&fmt=jpg |
| `viking-dining.jpg` | https://assets.viking.com/is/image/viking/Aquavit-Terrace-Sea-Table-Settings-1:16x9-widest?wid=1600&fmt=jpg |
| `viking-spa.jpg` | https://assets.viking.com/is/image/viking/Nordic-Spa-Ocean-Ship-Thermal-Pool-RND-1:16x9-widest?wid=1600&fmt=jpg |

## Ship photos that were not of the ship (Dec 2026)

The shared ship cards for these three showed a railway timetable, a museum report and a selfie. Replaced on this site only, from each line's own site on Dec 30, 2026, cropped to 16:10:

| File in `public/sites/wine-and-wellness/cruises/` | Source |
| --- | --- |
| `scenic-eclipse-ii-sunset.jpg` | scenic.cruises, Scenic Eclipse II page, `scenic_eclipse_ii_sunset_australia_1400x700` |
| `lindblad-national-geographic-explorer.jpg` | expeditions.com, National Geographic Explorer page, `Ship-NG-Explorer-Exterior-EXP122a` |
| `holland-america-nieuw-statendam.jpg` | hollandamerica.com, Nieuw Statendam page, `c134-nieuw-statendam-ship-hero.jpg` |

## River lines added from Virtuoso's list (Dec 2026)

Nine river lines on Virtuoso's cruise page that were missing here: Tauck, Riverside, Belmond, French Country Waterways, Avalon, American Cruise Lines, Aqua Expeditions, Heritage Line, Abercrombie & Kent. Copy and photos are in `river-lines.ts` (read through `site-lines.ts`), on this site only, because `cruise_lines` is shared by every advisor. They show on `/find-cruise`, their own `/find-cruise/<slug>` page and the sitemap. If a line is added to `cruise_lines` later with the same slug, the database row wins.

- Their pages show "What sets it apart" instead of the Virtuoso Voyages cards, because perks for these lines are not confirmed.
- Ship counts, guest numbers and 2026 to 2028 arrivals came from each line's own site, Cruisemapper and trade news on Dec 30, 2026. Recheck the "new in 2026" and "due in 2027" ship copy each year.
- French Country Waterways and American Cruise Lines publish small photos only. Replace them if a press kit arrives.

| File in `public/sites/wine-and-wellness/cruises/river/` | Source |
| --- | --- |
| `tauck-hero.jpg` | https://www.tauck.com/-/media/Tauck/Collection/Hero-Images/Collection_RiverFleet_banner.jpg |
| `tauck-suite.jpg` | https://www.tauck.com/-/media/Tauck/Collection/Highlights/Collections_RiverFleet_Cat7.jpg |
| `tauck-compass-rose.jpg` | https://www.tauck.com/-/media/Tauck/Collection/Highlights/Collections_RiverFleet_CompassRose.jpg |
| `tauck-sun-deck.jpg` | https://www.tauck.com/-/media/Tauck/Collection/Highlights/Collections_RiverFleet_SunDeck.jpg |
| `tauck-dining.jpg` | https://www.tauck.com/-/media/Tauck/Collection/Highlights/Collections_RiverFleet_Dining.jpg |
| `tauck-wachau.jpg` | https://www.tauck.com/-/media/Tauck/Editorial/Images/SEO-Pages/River-Cruise-Guides/River-Cruises-Parent-Page/BestOf.jpg |
| `tauck-seine.jpg` | https://www.tauck.com/-/media/Tauck/Editorial/Images/SEO-Pages/River-Cruise-Guides/River-Cruises-Parent-Page/RiverFacts.jpg |
| `tauck-budapest.jpg` | https://www.tauck.com/-/media/Tauck/Editorial/Images/SEO-Pages/River-Cruise-Guides/River-Cruises-Parent-Page/River_Image_HERO.jpg |
| `tauck-durnstein.jpg` | https://www.tauck.com/-/media/Tauck/Products/Hero-Images/RD_22_banner.jpg |
| `riverside-hero.jpg` | https://riverside-cruises.com/assets/local/Ravel-Debussy-Co/SCH4549_RHI.webp |
| `riverside-suite.jpg` | https://riverside-cruises.com/assets/local/Ravel-Debussy-Co/RIVERSIDE6646_V2_LowRes.jpg |
| `riverside-vintage-room.jpg` | https://riverside-cruises.com/assets/local/Mozart/ADCrystalMozartOct2016-114.webp |
| `riverside-pool.jpg` | https://riverside-cruises.com/assets/local/Mozart/ADCrystalMozartOct2016-029.webp |
| `riverside-danube.jpg` | https://riverside-cruises.com/assets/local/Destinations/_1536xAUTO_crop_center-center_none/Passau_2022-12-12-112119_ayrq.webp |
| `riverside-arles.jpg` | https://riverside-cruises.com/assets/local/Destinations/_1536xAUTO_crop_center-center_none/arles.webp |
| `riverside-mozart.jpg` | https://riverside-cruises.com/assets/local/Mozart/_1536xAUTO_crop_center-center_none/ADCrystalMozartOct2016-027.webp |
| `riverside-ravel.jpg` | https://riverside-cruises.com/assets/local/Ravel-Debussy-Co/CrystalBachAug2017023.webp |
| `riverside-debussy.jpg` | https://riverside-cruises.com/assets/local/Ravel-Debussy-Co/PalmCourt089.webp |
| `riverside-drachenburg.jpg` | https://riverside-cruises.com/assets/local/Destinations/bonn.jpg |
| `riverside-dinner.jpg` | https://riverside-cruises.com/assets/local/Ravel-Debussy-Co/RIVERSIDE7887_V2_LowRes.jpg |
| `belmond-hero.jpg` | https://img.belmond.com/f_auto/t_2580x1299/photos/lbb/lbb-les-bateaux-belmond-belmond-boat-hero01.jpg |
| `belmond-deck.jpg` | https://img.belmond.com/f_auto/t_2580x1299/photos/lbb/lbb-cql-gst-deck04.jpg |
| `belmond-lounge.jpg` | https://img.belmond.com/f_auto/t_2580x1299/photos/lbb/lbb-mgr-gst-lounge01.jpg |
| `belmond-dining.jpg` | https://img.belmond.com/f_auto/t_2580x1299/photos/lbb/lbb-fle-din-dining-room05.jpg |
| `belmond-pool.jpg` | https://img.belmond.com/f_auto/t_2580x1299/photos/lbb/lbb-lil-gst-deck03.jpg |
| `belmond-burgundy.jpg` | https://img.belmond.com/f_auto/t_2580x1299/photos/lbb/lbb-fle-lei-activity-burgundy05.jpg |
| `belmond-vineyard.jpg` | https://img.belmond.com/f_auto/t_2580x1299/photos/lbb/lbb-alo-lei-activity-chateaux-yquem02.jpg |
| `belmond-coquelicot.jpg` | https://img.belmond.com/f_auto/t_2580x1299/photos/lbb/lbb-cql-ext03.jpg |
| `belmond-marguerite.jpg` | https://img.belmond.com/f_auto/t_2580x1299/photos/lbb/lbb-mgr-ext02.jpg |
| `belmond-lilas.jpg` | https://img.belmond.com/f_auto/t_2580x1299/photos/lbb/lbb-lil-ext04.jpg |
| `belmond-pivoine.jpg` | https://img.belmond.com/f_auto/t_2580x1299/photos/lbb/lbb-piv-ext01.jpg |
| `belmond-fleur-de-lys.jpg` | https://img.belmond.com/f_auto/t_2580x1299/photos/lbb/lbb-fle-ext04.jpg |
| `belmond-napoleon.jpg` | https://img.belmond.com/f_auto/t_2580x1299/photos/lbb/lbb-nap-ext01.jpg |
| `aqua-hero.jpg` | https://d20knvk822eu5a.cloudfront.net/s3fs-public-optimized/2024-03/Aqua%20Nera_Top%20banner_Desktop.jpg.webp |
| `aqua-amazon-forest.jpg` | https://d20knvk822eu5a.cloudfront.net/s3fs-public-optimized/2024-01/Amazon%20-%20Mirrored%20Forest%20-%2002.jpg.webp |
| `aqua-skiff.jpg` | https://d20knvk822eu5a.cloudfront.net/s3fs-public-optimized/2024-01/Amazon%20-%20Skiff%20Tour%20-%2026.jpg.webp |
| `aqua-naturalist.jpg` | https://d20knvk822eu5a.cloudfront.net/s3fs-public-optimized/2024-01/Amazon%20-%20Skiff%20Tour%20-%2028.jpg.webp |
| `aqua-aria-amazon.jpg` | https://d20knvk822eu5a.cloudfront.net/s3fs-public-optimized/2024-01/Aria%20Amazon%20-%20Vessel%20-%2011.jpg.webp |
| `aqua-mekong.jpg` | https://d20knvk822eu5a.cloudfront.net/s3fs-public-optimized/2024-02/Aqua%20Mekong_Exterior_Frontview.jpg.webp |
| `aqua-suite.jpg` | https://d20knvk822eu5a.cloudfront.net/s3fs-public-optimized/static-assets/ships/aqua-nera/suites/suite-with-daybed.webp.webp |
| `aqua-lounge.jpg` | https://d20knvk822eu5a.cloudfront.net/s3fs-public-optimized/2024-03/Aqua%20Nera%20-%20Saloon_header%20banner.jpg.webp |
| `aqua-nera.jpg` | https://d20knvk822eu5a.cloudfront.net/s3fs-public-optimized/2024-03/Aqua%20Nera_09_0.jpg.webp |
| `aqua-kayak.jpg` | https://d20knvk822eu5a.cloudfront.net/booking-optimized/sites/default/files/2024-03/Mekong_Kayaking%20Excursion_08.jpg.webp |
| `aqua-pagoda.jpg` | https://d20knvk822eu5a.cloudfront.net/booking-optimized/sites/default/files/2024-03/Mekong_Scenary_08.JPG.webp |
| `aqua-tender.jpg` | https://d20knvk822eu5a.cloudfront.net/booking-optimized/sites/default/files/2024-03/Mekong_Tender%20Tour_21.jpg.webp |
| `avalon-hero.jpg` | https://delivery.gfobcontent.com/api/public/content/8fe477f3bbd641d6828475ff987838b4?v=ddf3e592 |
| `avalon-suite.jpg` | https://delivery.gfobcontent.com/api/public/content/747ed74511c24e5189a64548de84b775?v=d2d4b121 |
| `avalon-lounge.jpg` | https://delivery.gfobcontent.com/api/public/content/fa91cc3d0bcc4cc88e086700bfe51348?v=b82e7260 |
| `avalon-sky-deck.jpg` | https://delivery.gfobcontent.com/api/public/content/8746e51e893741c89dcc0a2df886c4af?v=8dc3d1e2 |
| `american-hero.jpg` | https://www.americancruiselines.com/getContentAsset/142d74c5-438b-429e-a7d8-db045d0d34bc/bd9e9f4d-9bd3-4fd9-b768-227495ff59c1/MSR-Gradient-Promo.jpg |
| `american-columbia-ship.jpg` | https://www.americancruiselines.com/getContentAsset/7cc89f3f-31c4-4ae9-b99f-c2c328e8bbfb/bd9e9f4d-9bd3-4fd9-b768-227495ff59c1/ACL_880x440_CSR-SHIPS1.jpg |
| `american-riverboat.jpg` | https://www.americancruiselines.com/getContentAsset/67f6b1c2-d1bd-4b9a-bef4-7b9b1b4ae085/bd9e9f4d-9bd3-4fd9-b768-227495ff59c1/acl_700x500_historic_mississippi-240415.jpg |
| `american-columbia-gorge.jpg` | https://www.americancruiselines.com/getContentAsset/05d7bfb3-d67b-4212-9fe5-a7c2af55e931/bd9e9f4d-9bd3-4fd9-b768-227495ff59c1/featured-content-columbia-snake-rivers.jpg |
| `american-multnomah.jpg` | https://www.americancruiselines.com/getContentAsset/2520f692-ff9e-46d3-96f0-6babc334101a/bd9e9f4d-9bd3-4fd9-b768-227495ff59c1/ACL_Website_Overview_700x500_CSR1.jpg |
| `american-deck.jpg` | https://www.americancruiselines.com/getContentAsset/588602d2-5f9b-49f4-8670-9adef93f5a05/bd9e9f4d-9bd3-4fd9-b768-227495ff59c1/ACL_Website_Overview_700x500_CSR_GORGE1.jpg |
| `american-mississippi.jpg` | https://www.americancruiselines.com/getContentAsset/542dbcf4-296c-4588-af28-bde3fd58f468/bd9e9f4d-9bd3-4fd9-b768-227495ff59c1/ACL_880x440_MSR-SHIPS1.jpg |
| `fcwl-hero.jpg` | https://www.fcwl.com/wp-content/uploads/routes-bg.jpg |
| `fcwl-horizon.jpg` | https://www.fcwl.com/wp-content/uploads/fleet-jumbo.jpg |
| `fcwl-dinner.jpg` | https://www.fcwl.com/wp-content/uploads/fine-dinining-2024.jpg |
| `fcwl-crayeres.jpg` | https://www.fcwl.com/wp-content/uploads/les-crayeres-food-and-wine.jpg |
| `fcwl-adrienne.jpg` | https://www.fcwl.com/wp-content/uploads/2015/11/adrienne-photo.jpg |
| `fcwl-nenuphar.jpg` | https://www.fcwl.com/wp-content/uploads/nenuphar-img.jpg |
| `fcwl-princess.jpg` | https://www.fcwl.com/wp-content/uploads/princess-photo.jpg |
| `fcwl-lock.jpg` | https://www.fcwl.com/wp-content/uploads/horizon-photo.jpg |
| `heritage-hero.jpg` | https://heritage-line.com/wp-content/uploads/2026/06/20260908-i-homepage-i-anouvong-2.jpg |
| `heritage-jayavarman.jpg` | https://heritage-line.com/wp-content/uploads/2024/02/Heritage-Line-vietnam-and-cambodia-lower-mekong-ship-jayavarman-banner2.jpg |
| `heritage-jahan.jpg` | https://heritage-line.com/wp-content/uploads/2021/03/heritage-line-vietnam-and-cambodia-lower-mekong-ship-the-jahan-banner.jpg |
| `heritage-suite.jpg` | https://heritage-line.com/wp-content/uploads/2024/02/Heritage-Line-I-Lower-Mekong-I-Ship-I-Jayavarman-I-Signature-Suite-05.jpg |
| `heritage-lounge.jpg` | https://heritage-line.com/wp-content/uploads/2023/09/Heritage-Line-Laos-Upper-Mekong-Ship-Anouvong-Facility-Bar-Lounge-01.jpg |
| `heritage-ox-cart.jpg` | https://heritage-line.com/wp-content/uploads/2020/08/Heritage-Line-Vietnam-and-Cambodia-Lower-Mekong-experiences-guests-enjoying-a-oxcart-ride-in-the-Tonle-river-country-side.jpg |
| `heritage-laos.jpg` | https://heritage-line.com/wp-content/uploads/2023/09/Heritage-Line-I-Laos-Upper-Mekong-I-Experiences-I-Scenery-13-scaled.jpg |
| `heritage-pool.jpg` | https://heritage-line.com/wp-content/uploads/2024/02/heritage-line-vietnam-and-cambodia-lower-mekong-ship-jayavarman-facility-pool2.jpg |
| `heritage-dining.jpg` | https://heritage-line.com/wp-content/uploads/2024/02/Heritage-Line-vietnam-and-cambodia-lower-mekong-highlights-ship-jayavarman7.jpg |
| `ak-hero.jpg` | https://cdn.sanity.io/images/bsiop5ln/production/`…`, hash starts `5ef76247` |
| `ak-sunset-deck.jpg` | https://cdn.sanity.io/images/bsiop5ln/production/`…`, hash starts `51b82ab9` |
| `ak-dining.jpg` | https://cdn.sanity.io/images/bsiop5ln/production/`…`, hash starts `40d4287d` |
| `ak-lounge.jpg` | https://cdn.sanity.io/images/bsiop5ln/production/`…`, hash starts `655e901a` |
| `ak-ship.jpg` | https://cdn.sanity.io/images/bsiop5ln/production/`…`, hash starts `160db354` |
| `ak-karnak.jpg` | https://cdn.sanity.io/images/bsiop5ln/production/`…`, hash starts `07dfbaab` |
| `ak-valley-of-the-kings.jpg` | https://cdn.sanity.io/images/bsiop5ln/production/`…`, hash starts `22556022` |
| `ak-aswan.jpg` | https://cdn.sanity.io/images/bsiop5ln/production/`…`, hash starts `6e668cad` |
| `ak-luxor.jpg` | https://cdn.sanity.io/images/bsiop5ln/production/`…`, hash starts `bb95b3bf` |
| `ak-philae.jpg` | https://cdn.sanity.io/images/bsiop5ln/production/`…`, hash starts `91d69509` |

## Yacht and expedition lines added from Virtuoso's list (Dec 2026)

Twelve more lines, set up the same way as the river lines. Yachts: SeaDream, Sea Cloud, The Moorings (`yacht-lines.ts`). Expedition: Atlas, Swan Hellenic, Quark, Aurora, HX, Hurtigruten, Australis, Coral, Intrepid (`expedition-lines.ts`). `site-lines.ts` joins all three files for the pages and the sitemap.

- Migration 034 removed Sea Cloud as no longer a partner. Confirm it before promoting it.
- Recheck each year: SeaDream III, Coral Geographer moving to Indonesia (early 2028), and World Voyager, which Atlas owns and Quark charters for Antarctica.
- Facts came from each line's own site, Virtuoso's supplier pages, Cruisemapper and trade news on Dec 30, 2026.
- Coral Expeditions publishes few landscape photos where we can reach them. Replace the ship photo on "Close to the Rock" if a press kit arrives.

| File in `public/sites/wine-and-wellness/cruises/` | Source |
| --- | --- |
| `yacht/seadream-hero.jpg` | https://static.seadream.com/assets/homepage/panels/marina-and-watersports.jpg |
| `yacht/seadream-marina.jpg` | https://static.seadream.com/images/about/gallery/signature/signature_4.jpg |
| `yacht/seadream-beds.jpg` | https://static.seadream.com/images/about/gallery/yachts/yachts_9.jpg |
| `yacht/seadream-dining.jpg` | https://static.seadream.com/images/about/gallery/service/service_8.jpg |
| `yacht/seadream-med.jpg` | https://static.seadream.com/images/about/gallery/yachts/yachts_4.jpg |
| `yacht/seadream-caribbean.jpg` | https://static.seadream.com/assets/homepage/panels/service.jpg |
| `yacht/seadream-g1.jpg` | https://static.seadream.com/images/about/gallery/yachts/yachts_7.jpg |
| `yacht/seadream-g2.jpg` | https://static.seadream.com/images/about/gallery/signature/signature_6.jpg |
| `yacht/seadream-g3.jpg` | https://static.seadream.com/images/about/gallery/signature/signature_8.jpg |
| `yacht/seacloud-hero.jpg` | https://www.seacloud.com/wp-content/uploads/PHOTO-2022-10-26-20-53-02.jpg |
| `yacht/seacloud-rigging.jpg` | https://www.seacloud.com/wp-content/uploads/Original-SCS_PE_Guests_241-1680x1120.jpg |
| `yacht/seacloud-dining.jpg` | https://www.seacloud.com/wp-content/uploads/Original-SCS_PE_Guests_013-1680x1120.jpg |
| `yacht/seacloud-cabin.jpg` | https://www.seacloud.com/wp-content/uploads/SeaCloudSpirit_DeLuxeLidoOutsideCabin_No406_CatC_001-min-1680x1090.jpg |
| `yacht/seacloud-med.jpg` | https://www.seacloud.com/wp-content/uploads/SCII_SD_Italy_Portofino_001-1680x1120.jpg |
| `yacht/seacloud-caribbean.jpg` | https://www.seacloud.com/wp-content/uploads/2021/07/SeaCloud_Kreuzfahrten_Dom.-Republik_Punta-Cana-1680x1142.jpg |
| `yacht/seacloud-g1.jpg` | https://www.seacloud.com/wp-content/uploads/Original-SCS_ZO_042-1-1680x1152.jpg |
| `yacht/seacloud-g2.jpg` | https://www.seacloud.com/wp-content/uploads/2021/07/SeaCloud_Kreuzfahrten_SeaCloud2_Sonnenuntergang_Vordeck-1680x1120.jpg |
| `yacht/seacloud-g3.jpg` | https://www.seacloud.com/wp-content/uploads/PHOTO-2022-10-26-20-53-01-4.jpg |
| `yacht/moorings-hero.jpg` | https://res.cloudinary.com/enchanting/moorings-web/2025/09/Moorings-5200-Exterior-5.jpg |
| `yacht/moorings-crew.jpg` | https://res.cloudinary.com/enchanting/moorings-web/2023/06/TM_crewed_2400x1200px.png |
| `yacht/moorings-food.jpg` | https://res.cloudinary.com/enchanting/moorings-web/2022/10/2015_gourmet_wraps_on_crewed_moorings_5800_2400x1200_web.jpg |
| `yacht/moorings-deck.jpg` | https://res.cloudinary.com/enchanting/moorings-web/2022/10/crewed_5800_cocktails_served_on_flybridge_2400x1200_web.jpg |
| `yacht/moorings-caribbean.jpg` | https://res.cloudinary.com/enchanting/moorings-web/2026/11/Hybris-TM_Bahamas-Abacos_Day-3_Setup-04_0084.jpg |
| `yacht/moorings-med.jpg` | https://res.cloudinary.com/enchanting/moorings-web/2016/10/Med_General_Hybris-2019_TM_Corfu_Patrick_Bennett-0980_2400x1200.jpg |
| `yacht/moorings-g1.jpg` | https://res.cloudinary.com/enchanting/moorings-web/2022/10/bvi_kamper_crewed_dinner_with_kids_moorings_5800_2400x1200_web.jpg |
| `yacht/moorings-g2.jpg` | https://res.cloudinary.com/enchanting/moorings-web/2025/10/Food_03.jpg |
| `yacht/moorings-g3.jpg` | https://res.cloudinary.com/enchanting/moorings-web/2026/08/TM-464PC-4.jpg |
| `expedition/atlas-hero.jpg` | https://d1phntfht1ipwy.cloudfront.net/content/uploads/2025/02/Expeditions-hero-1.jpg |
| `expedition/atlas-zodiac.jpg` | https://d1phntfht1ipwy.cloudfront.net/content/uploads/2024/10/ZODIAC-OPERATORS-.jpg |
| `expedition/atlas-suite.jpg` | https://d1phntfht1ipwy.cloudfront.net/content/uploads/2023/10/Journey-Suite-hero.jpg |
| `expedition/atlas-kayak.jpg` | https://d1phntfht1ipwy.cloudfront.net/content/uploads/2024/10/Kayak-Guides.jpg |
| `expedition/atlas-antarctica.jpg` | https://d1phntfht1ipwy.cloudfront.net/content/uploads/2023/10/expedition-experiences-203611647_Camping.jpeg |
| `expedition/atlas-arctic.jpg` | https://d1phntfht1ipwy.cloudfront.net/content/uploads/2024/10/AdobeStock_294843225-Geiranger-Norway.jpg |
| `expedition/atlas-g1.jpg` | https://d1phntfht1ipwy.cloudfront.net/content/uploads/2023/09/antarctica-featured.jpg |
| `expedition/atlas-g2.jpg` | https://d1phntfht1ipwy.cloudfront.net/content/uploads/2024/10/Waters-Edge.jpg |
| `expedition/atlas-g3.jpg` | https://d1phntfht1ipwy.cloudfront.net/content/uploads/2023/10/AOV_WNA_APRES_SEA_IMGL543923229_RGB_150dpi_V2.jpeg |
| `expedition/swan-hero.jpg` | https://media.swanhellenic.com/media/Antarctica%20V0626_140326_False%20Bay%20Vega%20ship%20Drone_Adam%20Laister_DJI_20260314153528_0060_D.jpg |
| `expedition/swan-lecture.jpg` | https://media.swanhellenic.com/media/Lecture.webp |
| `expedition/swan-lounge.jpg` | https://media.swanhellenic.com/media/sh-vega-VALPCA26-ship-20.jpg |
| `expedition/swan-dining.jpg` | https://media.swanhellenic.com/media/sh-diana-BERLON26-ship-2.jpg |
| `expedition/swan-polar.jpg` | https://media.swanhellenic.com/media/Antarctica_MIN08FEB2022_50.jpg |
| `expedition/swan-culture.jpg` | https://media.swanhellenic.com/media/Agadir_SS_6378%20(1).jpg |
| `expedition/swan-g1.jpg` | https://media.swanhellenic.com/media/Antarctica%2027%20V3525121909%20-%20Cierva%20Cove%20-%20Ship%20-%2022_12_2025%20-%20Rodolphe%20Villevieille_R5W_7867.jpg |
| `expedition/swan-g2.jpg` | https://media.swanhellenic.com/media/Polar%20bear_130A9170-1.jpg |
| `expedition/swan-g3.jpg` | https://media.swanhellenic.com/media/DSC09350.jpg |
| `expedition/quark-hero.jpg` | https://res.cloudinary.com/enchanting/quark-web/2025/02/00_HERO_Antarctica-by-Helicopter_Crossing-the-Circle_Ultramarine_9B6A2856_michellesole.jpg |
| `expedition/quark-helicopter.jpg` | https://res.cloudinary.com/enchanting/quark-web/2019/12/Canadian-Arctic_BT7I4543.jpg |
| `expedition/quark-guides.jpg` | https://res.cloudinary.com/enchanting/quark-web/2025/04/More-Guides-Per-Guest_Staff_Interacting_4M9A3732_michellesole-2.jpg |
| `expedition/quark-hike.jpg` | https://res.cloudinary.com/enchanting/quark-web/2024/09/bestof-davidmerronimg-1498.jpg |
| `expedition/quark-georgia.jpg` | https://res.cloudinary.com/enchanting/quark-web/2019/08/ANT-South-Georgia.jpeg |
| `expedition/quark-arctic.jpg` | https://res.cloudinary.com/enchanting/quark-web/2024/09/005_SpitsbergenCircumnavigation-Hero_Exterior_4M9A8371_michellesole-copy_0.jpg |
| `expedition/quark-g1.jpg` | https://res.cloudinary.com/enchanting/quark-web/2024/09/Bestof-DavidMerronIMG_9059-min.jpg |
| `expedition/quark-g2.jpg` | https://res.cloudinary.com/enchanting/quark-web/2024/09/Quark-Expeditions_PenguinsSlidingWater_21A7406_Credit-DaveMerron5B935D.jpg |
| `expedition/quark-g3.jpg` | https://res.cloudinary.com/enchanting/quark-web/2019/08/ANT_Tail.jpeg |
| `expedition/aurora-hero.jpg` | https://www.aurora-expeditions.com/getContentAsset/563a8525-0ac8-4dee-8a13-09744694a20d/8e265d97-ee24-47b6-a823-0d8b4ca7c908/The-Greg-Mortimer-in-Antarctica,-Tyson-Mayr.jpg?language=en |
| `expedition/aurora-xbow.jpg` | https://www.aurora-expeditions.com/getContentAsset/e26d8d14-c867-47f6-b2a3-1de9e504f58a/8e265d97-ee24-47b6-a823-0d8b4ca7c908/Douglas-Mawson,-Nov-2025-2.jpg?language=en |
| `expedition/aurora-activity.jpg` | https://www.aurora-expeditions.com/getContentAsset/9f23234e-3381-4e6a-ac26-39332b0b5d42/8e265d97-ee24-47b6-a823-0d8b4ca7c908/Kayaking-in-the-Antarctic-Peninsula,-Tyson-Mayr-min.jpg?language=en |
| `expedition/aurora-landing.jpg` | https://www.aurora-expeditions.com/getContentAsset/dc3d32a9-74f9-4016-bd00-7971c7720c59/8e265d97-ee24-47b6-a823-0d8b4ca7c908/Passengers,-Neko-Harbour,-Antarctica,-Adrian-Wlodarczyk.jpg?language=en |
| `expedition/aurora-antarctica.jpg` | https://www.aurora-expeditions.com/getContentAsset/e48702ad-7f04-4c6a-ac4b-394fcc66feff/8e265d97-ee24-47b6-a823-0d8b4ca7c908/Gentoo-Penguins-Neko-Harbour-Antarctica-Adrian-Wlodarczyk-scaled.jpg?language=en |
| `expedition/aurora-arctic.jpg` | https://www.aurora-expeditions.com/getContentAsset/b9ca9693-f31b-4f0e-847b-917e77761708/8e265d97-ee24-47b6-a823-0d8b4ca7c908/Polar-Bear,-Spitsbergen,-Al-Bakker-(1).jpg?language=en |
| `expedition/aurora-g1.jpg` | https://www.aurora-expeditions.com/getContentAsset/125d776c-4d94-4c8e-b06b-24765ed02722/8e265d97-ee24-47b6-a823-0d8b4ca7c908/Zodiac-Cruising-Antarctica-Jamie-Lafferty-scaled.jpg?language=en |
| `expedition/aurora-g2.jpg` | https://www.aurora-expeditions.com/getContentAsset/f2bc3fb4-705a-41da-84ff-0ce4a62ef21c/8e265d97-ee24-47b6-a823-0d8b4ca7c908/Snorkelling-at-Portal-Point,-Antarctica,-Scott-Portelli.jpg?language=en |
| `expedition/aurora-g3.jpg` | https://www.aurora-expeditions.com/getContentAsset/368fa05d-86e0-45d9-a718-f20182a63760/8e265d97-ee24-47b6-a823-0d8b4ca7c908/Dining-Room%2C-Sylvia-Earle%2C-Richard-I%27Anson.jpg?language=en |
| `expedition/hx-hero.jpg` | https://images.eu.ctfassets.net/vy34d8u43l9r/2s9nUHQKwE5sKKBrUTLXMT/0621a24cf4f56bcdb07990f9aebc31a0/MS_Spitsbergen_-_20250620-Monacobreen-Mushamna-and-Moffen-DSC05994-byTimoHeinz.webp?q=85&w=2400&fm=jpg |
| `expedition/hx-science.jpg` | https://images.eu.ctfassets.net/vy34d8u43l9r/NpW9X0Hfmv4nacnyfTIcQ/a470c570be794137d794999a3c82949f/Science_Center_-_MS_Fram_-_02_-_Espen_Mills.jpg?q=85&w=2400&fm=jpg |
| `expedition/hx-lounge.jpg` | https://images.eu.ctfassets.net/vy34d8u43l9r/5oqpLSbmTVptgU3jwwIKri/24ade24dce20e0cdbeb0f076bcd2e5a9/Explorer_Lounge_-_MS_Fram_-_09_-_Espen_Mills.jpg?q=85&w=2400&fm=jpg |
| `expedition/hx-hottub.jpg` | https://images.eu.ctfassets.net/vy34d8u43l9r/2hn1whdCHFlNtCTfvrcJ1P/6b17d49953dd5c2254d5d919d554a3e7/Hot-tub-MS-Fram-HGR-157985_1920-Photo_Kim_R__rmark.jpg?q=85&w=2400&fm=jpg |
| `expedition/hx-antarctica.jpg` | https://images.eu.ctfassets.net/vy34d8u43l9r/1gfWN67HOp4nAPspj3us1p/640094538a05a92c701cd1fa8ab51bba/.Antarctica_Lemaire_Channel_MS_Fridtjof_Nansen_HX_44945_Photo_Espen_Mills__1_.jpg?q=85&w=2400&fm=jpg |
| `expedition/hx-arctic.jpg` | https://images.eu.ctfassets.net/vy34d8u43l9r/45YzDVwY8kpaJCgHsb5qN7/f694cb7a1f0a84acb0a405f6fc717329/Sea_Day_Svalbard_HX_34875_Photo_Espen_Mills.jpg?q=85&w=2400&fm=jpg |
| `expedition/hx-g1.jpg` | https://images.eu.ctfassets.net/vy34d8u43l9r/7kx3sAd1iUzQJ9UH34nuzL/d99cd5f4f19b205e90632d1d4afae70f/MSFram_1920x1080_v2_1.jpg?q=85&w=2400&fm=jpg |
| `expedition/hx-g2.jpg` | https://images.eu.ctfassets.net/vy34d8u43l9r/2VT6rloaeNFPP92mFTpXaf/69625f10988217e8a7f5605aaec3fea7/HX_NorthwestPassage20250823_2888__1_.jpg?q=85&w=2400&fm=jpg |
| `expedition/hx-g3.jpg` | https://images.eu.ctfassets.net/vy34d8u43l9r/4sQ7fY58SeU4BXDyNGNrBo/1a1d6e61cb1ece457da2d52981de8c5b/adb546cb-cae8-4240-9c75-08d6b8e70408.jpg?q=85&w=2400&fm=jpg |
| `expedition/hurtigruten-hero.jpg` | https://images.ctfassets.net/7mmwp5vb96tc/48PXLBpZnHlH7qSKsdtiyf/21c93bf0a97d03e7c2e162a321c4a7f9/MAIN-HERO_MS-Finnmarken_Reine_Summer-Kayak_Drone_July24_01_1920x1080.jpg?q=85&w=2400&fm=jpg |
| `expedition/hurtigruten-dining.jpg` | https://images.ctfassets.net/7mmwp5vb96tc/4c5oYf5ZtRwgEC61xBBPbw/613ecf853e95d9416bd7a4aa419724f4/Dining_Trollfjord_Norway_The_North_Cape_Line_HGR_166443_Espen_Mills.jpg?q=85&w=2400&fm=jpg |
| `expedition/hurtigruten-ashore.jpg` | https://images.ctfassets.net/7mmwp5vb96tc/7xP2F8qOLvsZkyXxO1UK6R/17671e7e69b1006d95c9fedd473ac848/kayaking-reine-lofoten-excursion-Espen_Mills.jpg?q=85&w=2400&fm=jpg |
| `expedition/hurtigruten-team.jpg` | https://images.ctfassets.net/7mmwp5vb96tc/3WBZGpvh0EYZB3FLXl2Fo0/5b2cd8b1dc6636cda8ee60618cd17058/MS_Midnatsol_team_edit.jpg?q=85&w=2400&fm=jpg |
| `expedition/hurtigruten-lofoten.jpg` | https://images.ctfassets.net/7mmwp5vb96tc/123512/df12caf1060f498f48586e5c99203a3d/reine_lofoten_norway_hgr_161103_getty_images-2.jpg?q=85&w=2400&fm=jpg |
| `expedition/hurtigruten-north.jpg` | https://images.ctfassets.net/7mmwp5vb96tc/42ybLlHVA3Mc9Fkw63F3Fz/23e0bb63407a78fb09b03b8c91b65e4c/Norway_The_North_Cape_Line_HGR_166387_Photo_Espen_Mills.JPG?q=85&w=2400&fm=jpg |
| `expedition/hurtigruten-g1.jpg` | https://images.ctfassets.net/7mmwp5vb96tc/123479/c9463804a2e47a25d7b031ca9d6eae0a/pulpit_rock_lysefjord_norway_hgr_157412_tommy_simonsen.jpg?q=85&w=2400&fm=jpg |
| `expedition/hurtigruten-g2.jpg` | https://images.ctfassets.net/7mmwp5vb96tc/5fyPhlQPAPLYNdUUfn6lDm/b2d13fb5bee8bf8bc973997388483f79/Senja_Norway_HGR_161113_1920_Photo_Getty_Images.jpg?q=85&w=2400&fm=jpg |
| `expedition/hurtigruten-g3.jpg` | https://images.ctfassets.net/7mmwp5vb96tc/108347/7b515ddf741235ceef78e547afa305d6/alesund-norway-hgr-151077-photo_jan_hvizdal.jpg?q=85&w=2400&fm=jpg |
| `expedition/australis-hero.jpg` | https://www.australis.com/wp-content/uploads/2025/02/Copia-de-_PLA6160-2_web.jpg |
| `expedition/australis-capehorn.jpg` | https://www.australis.com/wp-content/uploads/2025/02/jme-29291_web.jpg |
| `expedition/australis-lounge.jpg` | https://www.australis.com/wp-content/uploads/2025/02/20221110_141332_web.jpg |
| `expedition/australis-cabin.jpg` | https://www.australis.com/wp-content/uploads/2025/02/KAT1611_web.jpg |
| `expedition/australis-glacier.jpg` | https://www.australis.com/wp-content/uploads/2025/02/A017513-copia_web.jpg |
| `expedition/australis-penguins.jpg` | https://www.australis.com/wp-content/uploads/2025/02/La_Isla_Magdalena_web.jpg |
| `expedition/australis-g1.jpg` | https://www.australis.com/wp-content/uploads/2025/02/Copia-de-Alberto-Angostini-Cabo-de-Hornos_51_web.jpg |
| `expedition/australis-g2.jpg` | https://www.australis.com/wp-content/uploads/2025/02/PLA2878_web.jpg |
| `expedition/australis-g3.jpg` | https://www.australis.com/wp-content/uploads/2025/02/timeless-landscapes_web.jpg |
| `expedition/coral-hero.jpg` | https://images.ctfassets.net/dh1mj5tox5rr/5gSlkSbSK7tqvNrYItCo0Z/a9eef3540b050646555f9afb311d2c6b/Image_-_hero_-_Coral_Adventurer_-_4x3.jpg?w=2400&q=85&fm=jpg |
| `expedition/coral-tender.jpg` | https://images.ctfassets.net/dh1mj5tox5rr/1PJzB7f0zoFyP3BQRSLi7F/ad46c330491e0e5d61a303ee76bb9d29/Image_-_hero_-_Coral_Geographer_-_4x3.jpg?w=2400&q=85&fm=jpg |
| `expedition/coral-guide.jpg` | https://images.ctfassets.net/dh1mj5tox5rr/6Ry2HGPnKLvhhkieEd7hVQ/6b48438ca9c23798db0c16ecdafe2929/Image_-_Crew_Highlight_-_Phillip_Goyma.png?w=2400&q=85&fm=jpg |
| `expedition/coral-stateroom.jpg` | https://images.ctfassets.net/dh1mj5tox5rr/3zd2UvUim3cKbFzb6jy2y/9ef2d4dcba7041344f810206a9f57823/DSC_2743.jpg?w=2400&q=85&fm=jpg |
| `expedition/coral-kimberley.jpg` | https://images.ctfassets.net/dh1mj5tox5rr/4naYz2KmBo2fIPH8kPmgTl/eba21eb1582085e1507ec7ba325a5783/DAY_8_MONTY_RED_CONE_06.05__27_.jpg?w=2400&q=85&fm=jpg |
| `expedition/coral-reef.jpg` | https://images.ctfassets.net/dh1mj5tox5rr/2ovcgVG919ZjKJPtCs7ezi/97d5774bcb700cd08cac5e9f228743aa/Image_-_Hero_-_Science_and_Conservation_-_4x3.jpg?w=2400&q=85&fm=jpg |
| `expedition/coral-g1.jpg` | https://images.ctfassets.net/dh1mj5tox5rr/2JUbxBHuQHhA7J8NTQ89gV/28e66ec066487823ff0a4672630399fa/Image_-_hero_-_Coral_Discoverer_-_4x3.jpg?w=2400&q=85&fm=jpg |
| `expedition/coral-g2.jpg` | https://images.ctfassets.net/dh1mj5tox5rr/7yLUq9lYEGlgDBIPgu6nNb/d6c024e94d4ef2aafe9e8155353c63f5/Image_-_Crew_Highlight_-_Stella_Freund.png?w=2400&q=85&fm=jpg |
| `expedition/coral-g3.jpg` | https://images.ctfassets.net/dh1mj5tox5rr/3iOIeYYaBQqVhqIPX3ZgV7/715c1021aba49c9eedc1bb194c1a8963/Image_-_Crew_Highlight_-_Jacob_Davies.png?w=2400&q=85&fm=jpg |
| `expedition/intrepid-hero.jpg` | https://www.intrepidtravel.com/v3/assets/blt0de87ff52d9c34a8/blt8f1a49cc91bd4ff1/67eb0fb5ce32ac672c6050a4/Intrepid-Travel-croatia_dubrovnik_castle-fortress-sea_ss-130815833.jpg?width=2400&quality=85&format=jpg |
| `expedition/intrepid-boat.jpg` | https://www.intrepidtravel.com/v3/assets/blt0de87ff52d9c34a8/blta1dede0ac2cb5af9/6a72b931988707ab2f5e21c0/Intrepid-Travel-croatia-adventure-cruising-aurora-boat-exterior_IMGP61-1100x735.jpg?width=2400&quality=85&format=jpg |
| `expedition/intrepid-leader.jpg` | https://www.intrepidtravel.com/v3/assets/blt0de87ff52d9c34a8/blt3b297cb3d798086e/67ec5f7f85ddb880f068cb68/Intrepid-Travel-Croatia-Split-leader-and-local-guide-laughing.jpg?width=2400&quality=85&format=jpg |
| `expedition/intrepid-snorkel.jpg` | https://www.intrepidtravel.com/v3/assets/blt0de87ff52d9c34a8/bltb1eaa7ff3e4cf807/681e855ba98662ce833e58c6/Intrepid-Travel-Ecuador-Galapagos-Isabela-Island-Punta-Vicente-Roca-Snorkelling-Underwater-man-swimming-with-sea-turtle.jpg?width=2400&quality=85&format=jpg |
| `expedition/intrepid-croatia.jpg` | https://www.intrepidtravel.com/v3/assets/blt0de87ff52d9c34a8/blta16e8f0f7268df5f/6a73c9c1a3cdcb7cbbf44f63/Intrepid-Travel-Croatia-Brac-island-marina-village-buildings-boats-palms-shutterstock-720509206.jpg?width=2400&quality=85&format=jpg |
| `expedition/intrepid-galapagos.jpg` | https://www.intrepidtravel.com/v3/assets/blt0de87ff52d9c34a8/bltb718df6454035255/67527bf33d5ac69e1bde1bef/Intrepid-Travel-Ecquador-Galapagos-Sombrero-Island-beach-landing-sea-lions-01.jpg?width=2400&quality=85&format=jpg |
| `expedition/intrepid-g1.jpg` | https://www.intrepidtravel.com/v3/assets/blt0de87ff52d9c34a8/bltb4e835b5480e925a/67527bf519b904634c92ab8d/Intrepid-Travel-Ecquador-Galapagos-Fernandina-Island-marine-iguana-on-rock.jpg?width=2400&quality=85&format=jpg |
| `expedition/intrepid-g2.jpg` | https://www.intrepidtravel.com/v3/assets/blt0de87ff52d9c34a8/bltb9745db1b297fb72/649cecca60f461233ad936a4/Intrepid-Travel-croatia-adventure-cruising-aurora-sundeck_IMGP6345-1100x735.jpg?width=2400&quality=85&format=jpg |
| `expedition/intrepid-g3.jpg` | https://www.intrepidtravel.com/v3/assets/blt0de87ff52d9c34a8/bltf6e1246ab65e5a9a/6865cfe790912c2a35a812e7/Intrepid-Travel-Ecuador-Galapagos-Isabela-Island-Punta-Vicente-Roca-zodiac-excursion-group-with-leader-jacinto.jpg?width=2400&quality=85&format=jpg |

## Hotel showcases (Jan 2027)

A journal article about one hotel, with its own layout: film, rooms, dining, experiences, masonry gallery, history, critics, Rosewood Elite (or other program) benefits and questions. Layout: `pages/hotel-showcase.tsx`, `components/WWT2Film.tsx`, `components/WWT2Masonry.tsx` and `.wwt-hs-*` in `styles.css`.

To add a hotel:

1. Write the review as a normal journal article. Title, excerpt, cover, SEO fields and the review text all come from there.
2. Copy `hotel-showcases/rosewood-miramar-beach.ts`, change the content, and add it to the list in `hotel-showcases/index.ts` under the article's slug. Without an entry the article uses the standard layout.
3. Put photos in `public/sites/wine-and-wellness/hotels/<hotel>/` and a short silent film (mp4, under about 5 MB) in `public/media/wine-and-wellness/`. An mp4 anywhere else returns a 404 on the custom domain, because `middleware.ts` only skips `/media/` and image files.
4. Keep the counts: four facts, experiences and critics in threes, four gallery columns with the same mix of upright and wide photos. The columns then end level.

Paraphrase reviews and link to them. Don't write that Nick stayed somewhere unless he says so.

Rosewood Miramar Beach facts were checked January 1, 2027. Sources: rosewoodhotels.com (press releases of May 7 and June 22, 2026, dining, pools, experiences and awards pages), caruso.com, Forbes Travel Guide, MICHELIN Guide, Time Out (October 2024), Business Insider (February 2025), Fodor's, Sunset (September 2026, rates), Santa Barbara Vintage Photography, Santa Barbara Independent, Santa Barbara Magazine and Haute Residence (history), Noozhawk (building plans). Room counts differ between sources (152 to 161); 152 is the hotel's own 2026 figure. Elite benefits match the Rosewood Elite row in `hotel_programs`.

Photos come from Rosewood's own image library, `https://picasso.rosewoodhotelgroup.com/transform/<id>/<name>`. The film is the hero video on the hotel's home page, with the sound removed. `hero-from-the-water.jpg` is a crop of the same photo as `gallery-swim-raft.jpg`.

| File in `public/sites/wine-and-wellness/hotels/rosewood-miramar-beach/` | Source |
| --- | --- |
| `cover-beach-houses.jpg` | `2cc7e2f9-d043-4c3c-9302-8a361a9341c3/RWSBM_Global_3-0_Brand-com_Assets_Experience_Beach_Sup_1-1` |
| `room-beach-house.jpg` | `597d981b-59c9-4423-9a0f-66371084cf5b/RWSBM_3-0_Brand-com_Assets_Beach-House-King` |
| `room-garden-bungalow.jpg` | `5be1bdf0-ff2e-4008-bc10-0aacc1179b73/RWSBM_3-0_Brand-com_Assets_Accommodations_Garden-Bungalow_Patio` |
| `room-lanai.jpg` | `66bc5e3b-d0df-4983-b280-36e6a2b15617/RWSBM_3-0_Brand-com_Assets_Accommodations_LanaiKing_Room` |
| `room-manor-house.jpg` | `e168e36e-7d02-4b6d-b06a-3ab68dfd2f1e/RWSBM_3-0_Brand-com_Assets_Accommodations_MiramarSuite_Room` |
| `dining-carusos.jpg` | `91ccc786-e185-44cb-ba48-ea4b863f47ff/RWSBM_3-0_Brand-com_Assets_Dining_Carusos_06` |
| `dining-ama-sushi.jpg` | `113ac33c-d897-4d7e-9d0b-dde6ad5d093e/RWSBM_3-0_Brand-com_Assets_Facilities_Interior_AMASushi` |
| `dining-revere-room.jpg` | `dc75ebe3-674a-4f5c-931a-a1a42bc56f85/RWSBM_3-0_Brand-com_Assets_Facilities_Interior_TheRevereRoom_DiningRoom` |
| `dining-manor-bar.jpg` | `8447e12b-2d4c-459e-a41b-76a52df96f18/RWSBM_3-0_Brand-com_Assets_Facilities_Interior_TheManorBar` |
| `dining-beach-bar.jpg` | `4dc287d9-c028-432a-b65b-a94722024e44/RWSBM_3-0_Brand-com_Assets_Facilities_Exterior_MiramarBeachBar` |
| `dining-frontemare.jpg` | `8317af03-1140-42af-a97d-1a0c2f0cfb2c/RWSBM_3-0_Brand-com_Assets_Facilities_Food-and-beverage_Dining_FronteMare_SeanBertrand_2` |
| `experience-sapore-di-stelle.jpg` | `ac03516d-ba0f-4b23-a511-0ab961fb2234/RWSBM_3-0_Brand-com_Assets_Experiences_BeachDinners_BlakeBronstad_1` |
| `experience-surf.jpg` | `0d018616-3440-4350-9cb1-3118be596cee/RWSBM_3-0_Brand-com_Assets_Resort_Exterior_Beachfront` |
| `experience-sense-spa.jpg` | `e34e80f8-68c1-457f-b44c-2ce95ad4c752/RWSBM_3-0_Brand-com_Assets_Spa_PlungePool_1` |
| `experience-beekeeping.jpg` | `20fc1089-4bb7-4efa-8f92-a17e55665db3/RWSBM_3-0_Brand-com_Assets_Experiences_Bees_miramarbees` |
| `experience-book-concierge.jpg` | `cc7111f6-d035-4047-abca-e50d7df7e077/RWSBM_Facilities_Interior_TheStudy` |
| `experience-explorers.jpg` | `c63d351f-bc6e-4d9f-bff2-dee084f1a371/RWSBM_3-0_Brand-com_Assets_Experiences_Lifestyle_FamilyBeach_BlakeBronstad_2` |
| `history-manor-foyer.jpg` | `1938e8e4-ff67-4992-be47-abd730d3c1eb/RWSBM_Facilities_ManorHouseGrandFoyer-2` |
| `history-carusos-sunset.jpg` | `fc19bc6c-657f-44b0-b962-44b82627fe29/RWSBM_Global_3-0_Brand-com_Assets_3-0_Brand-com_Assets_Facilities_Interior_Caruso-s_DiningRoom` |
| `elite-breakfast.jpg` | `0aa56b52-b4ab-4172-ba54-c73f22fc1111/RWSBM_3-0_Brand-com_Assets_Dining_RevereRoom_Dishes-5` |
| `elite-upgrade.jpg` | `7ada22a6-c9f0-4f80-aee1-17feb0ede641/RWSBM_3-0_Brand-com_Assets_Accomodations_AmbassadorSuite_NEW-5` |
| `elite-welcome.jpg` | `41eaff3d-1d5a-42d9-a445-e659cbd8175b/RWSBM_3-0_Brand-com_Assets_Associate_F-B` |
| `miramar-jolly.jpg` | `a781134b-64a4-491e-8a52-a3013d1ff2f3/RWSBM_3-0_Brand-com_Assets_Resort_Exterior_FontDrive_Jolly` |
| `elite-bungalow-suite.jpg` | `3d1a6efe-d45d-4b89-8378-dad158395bc9/RWSBM_3-0_Brand-com_Assets_Accommodations_GardenBungalowSuite_Room` |
| `elite-spa.jpg` | `023e90bf-3e63-4023-acee-c500fcdced66/RWSBM_3-0_Brand-com_Assets_Facilities_Wellness_HotStone_BlakeBronstad_1` |
| `gallery-beach-umbrellas.jpg` | `ad8e4342-eff1-49e3-8dd8-567868a05620/RWSBM_BeachHouse-5` |
| `gallery-cabana-pool.jpg` | `bc985f63-ab0a-47fb-a9aa-fc189b28ef88/RWSBM_3-0_Brand-com_Assets_Facilities_Wellness_PoolandBeach_CabanaPool` |
| `gallery-revere-table.jpg` | `42a76806-65f4-4ab4-95c5-0a1b54da96cb/RWSBM_F-B_Dining_Revere-1` |
| `gallery-great-lawn.jpg` | `8005e577-e950-4798-bff0-610766049e0b/_3-0_Brand-com_Assets_Facilities_Exterior_GreatLawn_1` |
| `gallery-carusos-dish.jpg` | `0f56c70c-ff60-495f-b43b-f9a74458e652/RWSBM_Global_3-0_Brand-com_Assets_Dining_Carusos_09` |
| `gallery-terrace.jpg` | `23e1c657-10bc-410a-bc1c-bddb8a074a91/RWSBM_3-0_Brand-com_Assets_Accommodations_BeachHouse_Terrace_King_Patio_1` |
| `gallery-discovery-green.jpg` | `b5721aed-3e7f-4e2c-961b-d9a9fa17eb16/RWSBM_Rebrand_DiscoveryGreen_25-1` |
| `gallery-swim-raft.jpg` | `58a65d92-9971-4579-b293-62be137a64ec/RWSBM_3-0_Brand-com_Assets_Facilities_Beachfront_Destination` |
| `gallery-evening-sky.jpg` | `a62f32eb-25d0-44ac-8770-f23c2bf4dfe3/RWSBM_Facilities_Beachfront_Destination` |
| `gallery-ama-garden.jpg` | `11544d07-5dbc-46b1-8dc2-f57a6c98fb9a/RWSBM_3-0_Brand-com_Assets_Facilities_Exterior_AMASushi` |
| `gallery-sashimi.jpg` | `08ce7e3e-c330-4bde-a774-e371f940dead/RWSBM_AMASushi_FoodandBeverage_1-age_1` |
| `gallery-sunset.jpg` | `e196ec7f-012f-454a-a5e5-629355fdfd71/RWSBM_Destination_Beach_2` |
| `gallery-wine-cellar.jpg` | `4a1e2ba5-cef6-4f94-8ca5-dc779c4da222/RWSBM_FoodandBeverage_WineCellar-13` |
| `gallery-pasta.jpg` | `ba7f3379-70c0-4b1d-9646-fbc2f5ee677d/RWSBM_Experiences_Caruso-s_Menu` |
| `gallery-manor-pool.jpg` | `aac26056-6c82-42e7-9475-81562edb9d1e/RWSBM_3-0_Brand-com_Assets_Facilities_Exterior_ManorPool` |
