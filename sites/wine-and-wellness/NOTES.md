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

## Ship cards that were repeated, generic or empty (Dec 2026)

Each ship below had no photo, a photo shared with another ship, or a photo of something else. Replaced on this site only, from each line's own site on Dec 30, 2026, cropped to 16:9. The Legend of the Seas and Star Explorer files are named as renders by their lines (Star Explorer as an AI render), and other new ships may be renders too. Swap in real photos once the lines publish them.

Still without a good photo: Azamara Quest and Onward, Queen Anne, Le Boréal, River Beatrice, S.S. Emilie, AmaKaia and Regatta. Their sites had no usable photo or refused the download.

| File in `public/sites/wine-and-wellness/cruises/ships/` | Source |
| --- | --- |
| `amawaterways-amasiena.jpg` | https://cdn.builder.io/api/v1/assets/eddad68ed57b4f8fb3d8a9411b32c38a/germany-cologne-amasiena-sun-deck-bridge.jpg?width=1600&quality=85&format=webp |
| `celebrity-celebrity-beyond.jpg` | https://assets.dm.rccl.com/is/image/RoyalCaribbeanCruises/beyond_edge_900x900?wid=1600&fmt=jpg |
| `celebrity-celebrity-xcite.jpg` | https://assets.dm.rccl.com/is/image/RoyalCaribbeanCruises/xcite_edge_900x900?wid=1600&fmt=jpg |
| `cunard-queen-mary-2.jpg` | Already in the shared library: `/media/cruises/cunard/cunard-featured-new_york-1200x628.jpg`, cropped |
| `lindblad-national-geographic-resolution.jpg` | https://assets.lindblad.com/transform/cb1be0bd-0620-4328-b42d-b11d270d6529/Ship-NG-Resolution-Exterior-Chile-Tierra-del-Fuego-Beagle-Channel-DV-CL24-429?io=transform:fill,width:1600,height:1000 |
| `lindblad-national-geographic-endurance.jpg` | https://assets.lindblad.com/transform/54f6a143-bec1-40a7-973e-0eb19b708358/Ship-NG-Endurance-Exterior-END0031?io=transform:fill,width:1600,height:1000 |
| `lindblad-national-geographic-venture.jpg` | https://assets.lindblad.com/transform/437a7caf-5895-42aa-a2ad-ec7c56e3334c/Ship_NG_Venture_Exterior_060?io=transform:fill,width:1600,height:1000 |
| `norwegian-norwegian-prima.jpg` | https://www.ncl.com/adobe/dynamicmedia/deliver/dm-aid--a0cd15d3-45f5-48da-affb-dd7eec7812c5/NCL-Prima-Exterior-ship-CF000286-edit-jpg.webp?width=1600 |
| `norwegian-norwegian-aqua.jpg` | https://www.ncl.com/adobe/dynamicmedia/deliver/dm-aid--7875b57f-31ff-4606-9188-947a3e044e04/NCL-Aqua-Aerials-SeaTrial-057-jpg.webp?width=1600 |
| `norwegian-norwegian-luna.jpg` | https://www.ncl.com/adobe/dynamicmedia/deliver/dm-aid--7f62d659-72d1-4079-ad65-e797152c47a6/NCL-Luna-Cruise-Hero-shippage-jpg.webp?width=1600 |
| `norwegian-norwegian-viva.jpg` | https://www.ncl.com/adobe/dynamicmedia/deliver/dm-aid--d175ea5c-4a46-421a-bbdc-a9c3eeffeb06/NCL-Viva-Cruise-Hero-shippage-jpg.webp?width=1600 |
| `norwegian-norwegian-bliss.jpg` | https://www.ncl.com/adobe/dynamicmedia/deliver/dm-aid--cf5919c8-4be6-46dc-a2b6-6fcf0f896788/NCL-Bliss-Cruise-Hero-shippage-jpg.webp?width=1600 |
| `norwegian-pride-of-america.jpg` | https://www.ncl.com/adobe/dynamicmedia/deliver/dm-aid--4a43313c-76c2-4d2e-9edb-fbceea144f56/NCL-POA-Cruise-Aerial-At-Sea-jpg.webp |
| `oceania-vista.jpg` | https://www.oceaniacruises.com/sites/default/files/vista-Module-Left-Mobile-736x414.jpg |
| `oceania-allura.jpg` | https://www.oceaniacruises.com/sites/default/files/Hero-Mobile-767x480-oceania-allura.jpg |
| `princess-sun-princess.jpg` | https://assets.princess.com/is/image/princesscruises/princess-sun-banner |
| `princess-star-princess.jpg` | https://assets.princess.com/is/image/princesscruises/star-princess-dewas-glacier-alaska-1220x686?wid=1600&fmt=jpg |
| `regent-seven-seas-seven-seas-prestige.jpg` | https://www.rssc.com/sites/default/files/ShipsLanding_Prestige_Desktop.jpg |
| `regent-seven-seas-seven-seas-splendor.jpg` | https://www.rssc.com/sites/default/files/SPL_Desktop_654x344.jpg |
| `regent-seven-seas-seven-seas-grandeur.jpg` | https://www.rssc.com/sites/default/files/ShipsLanding_Grandeur_Desktop_new.jpg |
| `royal-caribbean-star-of-the-seas.jpg` | https://assets.dm.rccl.com/is/image/RoyalCaribbeanCruises/star-of-the-seas-sailing-900-900?wid=1600&fmt=jpg |
| `royal-caribbean-legend-of-the-seas.jpg` | https://assets.dm.rccl.com/is/image/RoyalCaribbeanCruises/legend-of-the-seas-daytime-aft-view-vertical-render-700-530-2-2?wid=1600&fmt=jpg |
| `silversea-silver-nova.jpg` | https://cdn.sanity.io/images/rd0y3pad/production/6feba447f9e14d81e18d82a43b538bd5aef0a31b-8192x6144.jpg?w=1600&q=85&fm=jpg |
| `silversea-silver-ray.jpg` | https://cdn.sanity.io/images/rd0y3pad/production/3429871fc3f45cc59f40be12faebf62ca56db6b4-4939x3550.jpg?w=1600&q=85&fm=jpg |
| `uncruise-wilderness-legacy.jpg` | https://uncruise.com/cdn/shop/articles/Wilderness_Legacy.png |
| `uncruise-safari-endeavour.jpg` | https://uncruise.com/cdn/shop/files/SEN_Nav.jpg |
| `uncruise-wilderness-discoverer.jpg` | https://uncruise.com/cdn/shop/articles/Wilderness_Discoverer.png |
| `uncruise-wilderness-explorer.jpg` | https://uncruise.com/cdn/shop/files/Wilderness_Explorer.png |
| `uncruise-safari-voyager.jpg` | https://uncruise.com/cdn/shop/files/SVO_Nav.jpg |
| `uncruise-wilderness-adventurer.jpg` | https://uncruise.com/cdn/shop/articles/Wilderness_Adventurer.png |
| `uncruise-la-pinta.jpg` | https://uncruise.com/cdn/shop/articles/La_Pinta.png |
| `uncruise-safari-explorer.jpg` | https://uncruise.com/cdn/shop/files/SFX_Nav_1.jpg |
| `uncruise-safari-quest.jpg` | https://uncruise.com/cdn/shop/articles/Safari_Quest.png |
| `windstar-wind-star.jpg` | https://vault.windstarcruises.com/image/upload/t_powerpoint-16x9/v1660859716/Ships/Wind%20Class/Wind%20Star-Wind%20Spirit/Exterior/SP_ST_SEA_036_cc.jpg |
| `windstar-star-pride.jpg` | https://vault.windstarcruises.com/image/upload/t_powerpoint-16x9/v1681842610/Ships/Star%20Plus%20Class/Exterior/Star%20Pride/Destinations/Europe/Star_Pride_in_Argostoli_04.jpg |
| `windstar-star-seeker.jpg` | https://media.internal.windstarcruises.com/5KSeeker_Miami_Aerial_0066_2_CLEAN11520x6480-2.jpg |
| `windstar-star-explorer.jpg` | https://vault.windstarcruises.com/image/upload/t_web-1440x602/v1757442063/2025%20Campaigns/2025_Q3_EBO_Summer_2027/Photo/Northern_Europe/StarExplorer_Andalsnes_AI_Render.jpg |
