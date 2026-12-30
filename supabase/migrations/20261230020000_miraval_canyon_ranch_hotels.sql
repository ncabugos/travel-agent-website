-- Add five wellness resorts to the hotel directory: Miraval Arizona, Miraval
-- Austin, and Canyon Ranch Tucson, Lenox and Austin.
--
-- Miraval Berkshires and Miraval The Red Sea are already in luxury_hotels.
-- Canyon Ranch Las Vegas and Fort Worth are day spas, not resorts, and are
-- left out.
--
-- Sources, read 2026-12-29:
--   miravalresorts.com (home, /arizona, /austin): setting, what a stay
--     includes, adults only.
--   canyonranch.com (home, /tucson, /lenox, /austin, /locations): setting,
--     what a stay includes, Michelin Keys.
--   virtuoso.com hotel pages for all five: each is listed as a Virtuoso hotel.
--     hotel_id, room_count, room_style, vibe, experiences and detail_url are
--     taken from those pages, in the same shape as the rest of the feed.
--     Canyon Ranch Austin is listed there as a Virtuoso Preview property.
-- Copy is written from those facts, not lifted.
--
-- Miraval rows use hotel_company 'Hyatt Hotels Corporation', matching the two
-- Miraval rows already in the table. Canyon Ranch rows use 'Canyon Ranch'.
--
-- Covers are in public/media/wellness/; sources are listed in
-- public/media/wellness/SOURCES.md.
--
-- Idempotent: inserts skip existing slugs. All literals are dollar-quoted.

insert into public.luxury_hotels (
  hotel_id, name, slug, city, state_region, country, neighborhood,
  hotel_company, hotel_type, room_count, room_style,
  vibe, experiences, description, cover_image_url, detail_url, is_active, sort_order
) values
(
  $q$6163665$q$, $q$Miraval Arizona Resort & Spa$q$, $q$miraval-arizona-resort-spa-united-states$q$,
  $q$Tucson$q$, $q$Arizona$q$, $q$United States$q$, $q$Tucson$q$,
  $q$Hyatt Hotels Corporation$q$, $q$Hotel or Resort$q$, 145, $q$Indigenous$q$,
  $q$Zen$q$, array[$q$Adventure$q$, $q$Seclusion$q$, $q$Wellness$q$],
  $q$Miraval Arizona is an all-inclusive wellness resort for adults on 400 acres of Sonoran Desert near Tucson. A stay includes meals, a daily schedule of yoga, fitness, hiking and meditation, use of the Life in Balance Spa, and a resort credit for spa treatments and private sessions. A shared shuttle from Tucson International Airport is included, and the resort is gratuity-free.$q$,
  $q$/media/wellness/miraval/miraval-arizona.jpg$q$,
  $q$https://www.virtuoso.com/hotels/6163665/miraval-arizona-resort-spa$q$, true, 1818
),
(
  $q$16050866$q$, $q$Miraval Austin$q$, $q$miraval-austin-united-states$q$,
  $q$Austin$q$, $q$Texas$q$, $q$United States$q$, null,
  $q$Hyatt Hotels Corporation$q$, $q$Hotel or Resort$q$, 121, $q$Contemporary$q$,
  $q$Zen$q$, array[$q$Adventure$q$, $q$Seclusion$q$, $q$Wellness$q$],
  $q$Miraval Austin is an all-inclusive wellness resort for adults in the Texas Hill Country, near the Balcones Canyonlands Preserve. A stay includes meals, a daily schedule of wellbeing classes, use of the Life in Balance Spa, and a resort credit for spa treatments and private sessions. The resort has its own farm, runs a shared shuttle from Austin-Bergstrom International Airport, and is gratuity-free.$q$,
  $q$/media/wellness/miraval/miraval-austin.jpg$q$,
  $q$https://www.virtuoso.com/hotels/16050866/miraval-austin$q$, true, 1819
),
(
  $q$6163738$q$, $q$Canyon Ranch Tucson$q$, $q$canyon-ranch-tucson-united-states$q$,
  $q$Tucson$q$, $q$Arizona$q$, $q$United States$q$, $q$Tucson$q$,
  $q$Canyon Ranch$q$, $q$Hotel or Resort$q$, 176, $q$Contemporary$q$,
  $q$Zen$q$, array[$q$Adventure$q$, $q$Seclusion$q$, $q$Wellness$q$],
  $q$Canyon Ranch Tucson is the flagship Canyon Ranch resort, an all-inclusive wellness resort in the foothills of the Santa Catalina Mountains. A stay includes all meals, more than 35 activities a day, four pools and the spa facilities, with physicians, nutritionists and exercise experts on staff. The resort holds Three Michelin Keys.$q$,
  $q$/media/wellness/canyon-ranch/canyon-ranch-tucson.jpg$q$,
  $q$https://www.virtuoso.com/hotels/6163738/canyon-ranch-tucson$q$, true, 1820
),
(
  $q$6164308$q$, $q$Canyon Ranch Lenox$q$, $q$canyon-ranch-lenox-united-states$q$,
  $q$Lenox$q$, $q$Massachusetts$q$, $q$United States$q$, $q$Berkshires$q$,
  $q$Canyon Ranch$q$, $q$Hotel or Resort$q$, 126, $q$Classic$q$,
  $q$Zen$q$, array[$q$Adventure$q$, $q$Seclusion$q$, $q$Wellness$q$],
  $q$Canyon Ranch Lenox is an all-inclusive wellness resort in the Berkshires, set around the Bellefontaine Mansion. A stay includes all meals, more than 35 activities a day, the pools and the spa facilities. Summer adds paddle boarding and canoeing, and winter adds cross-country skiing. The resort holds Two Michelin Keys.$q$,
  $q$/media/wellness/canyon-ranch/canyon-ranch-lenox.jpg$q$,
  $q$https://www.virtuoso.com/hotels/6164308/canyon-ranch-lenox$q$, true, 1821
),
(
  $q$18369929$q$, $q$Canyon Ranch Austin$q$, $q$canyon-ranch-austin-united-states$q$,
  $q$Spicewood$q$, $q$Texas$q$, $q$United States$q$, null,
  $q$Canyon Ranch$q$, $q$Preview Collection$q$, 141, $q$Contemporary$q$,
  $q$Zen$q$, array[$q$Adventure$q$, $q$Seclusion$q$, $q$Wellness$q$],
  $q$Canyon Ranch Austin is the newest Canyon Ranch resort, in the Texas Hill Country on Lake Travis. Its spa covers 40,000 square feet, which Canyon Ranch describes as the largest in Texas. The resort also has a dedicated women's wellness practice.$q$,
  $q$/media/wellness/canyon-ranch/canyon-ranch-austin.jpg$q$,
  $q$https://www.virtuoso.com/hotels/18369929/canyon-ranch-austin-a-virtuoso-preview-property$q$, true, 1822
)
on conflict (slug) do nothing;
