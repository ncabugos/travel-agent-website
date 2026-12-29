-- Add seven hotels requested by an advisor that are not in the Virtuoso feed, and
-- replace four cover images that no longer loaded or showed the wrong picture.
-- Facts are from each hotel's own website (December 2026). Covers are in the
-- hotel-covers bucket. Idempotent: inserts skip existing slugs; updates are keyed on slug.

insert into public.luxury_hotels (
  hotel_id, name, slug, city, state_region, country, neighborhood,
  hotel_company, hotel_type, room_count, room_style,
  vibe, experiences, description, cover_image_url, detail_url, is_active, sort_order
) values
(
  'EAH-001', 'EOLO', 'eolo-argentina', 'El Calafate', 'Santa Cruz', 'Argentina', null,
  null, 'Hotel or Resort', 17, null,
  'Casual', array['Adventure','Local Immersion'],
  'EOLO is a 17-room hotel on a 10,000-acre estancia between El Calafate and the Perito Moreno Glacier, about an hour from El Calafate airport. Every room looks out over the Patagonian steppe. The hotel is a member of Relais & Chateaux and is open from October to April.',
  'https://zcllngvctqthvqaupxyt.supabase.co/storage/v1/object/public/hotel-covers/eolo-argentina.jpg',
  'https://www.eolopatagonia.com/', true, 1811
),
(
  'EAH-002', 'Pristine El Calafate Luxury Camp', 'pristine-el-calafate-luxury-camp-argentina', 'El Calafate', 'Santa Cruz', 'Argentina', null,
  null, 'Lodge, Ranch, Camp', null, null,
  'Casual', array['Adventure','Local Immersion'],
  'Pristine El Calafate is a camp of geodesic dome suites at Estancia Dos Lagos, about an hour from the town of El Calafate. The domes face Lago Argentino, with views of the Perito Moreno Glacier and the Patagonian steppe. The camp is open from October to April.',
  'https://zcllngvctqthvqaupxyt.supabase.co/storage/v1/object/public/hotel-covers/pristine-el-calafate-luxury-camp-argentina.jpg',
  'https://pristinecamps.com/en/destinations/el-calafate-santa-cruz/', true, 1812
),
(
  'EAH-003', 'The Singular Santiago', 'the-singular-santiago-chile', 'Santiago', 'Region Metropolitana', 'Chile', 'Lastarria',
  null, 'Hotel or Resort', 62, null,
  'Sophisticated', array['City Life','Local Immersion','Wellness'],
  'The Singular Santiago is a 62-room hotel in the Lastarria neighborhood of central Santiago. It has a rooftop bar and pool facing San Cristobal Hill, a spa, and a restaurant serving Chilean cuisine. The hotel is a member of The Leading Hotels of the World.',
  'https://zcllngvctqthvqaupxyt.supabase.co/storage/v1/object/public/hotel-covers/the-singular-santiago-chile.jpg',
  'https://www.thesingular.com/santiago/', true, 1813
),
(
  'EAH-004', 'Capella Kyoto', 'capella-kyoto-japan', 'Kyoto', 'Kyoto', 'Japan', 'Miyagawa-cho',
  'Capella Hotel Group', 'Hotel or Resort', 89, null,
  'Zen', array['Local Immersion','City Life','Wellness'],
  'Capella Kyoto has 89 rooms, including 29 suites, in the Miyagawa-cho district beside Kenninji Temple. The four-storey building was designed by Kengo Kuma & Associates with Brewin Design Office, and its rooms are set around a courtyard. Six of the suites have their own onsen.',
  'https://zcllngvctqthvqaupxyt.supabase.co/storage/v1/object/public/hotel-covers/capella-kyoto-japan.jpg',
  'https://capellahotels.com/en/capella-kyoto', true, 1814
),
(
  'EAH-005', 'Hakone Gora Karaku', 'hakone-gora-karaku-japan', 'Hakone', 'Kanagawa', 'Japan', 'Gora',
  null, 'Hotel or Resort', 70, null,
  'Zen', array['Wellness','Local Immersion'],
  'Hakone Gora Karaku is a 70-room hot spring hotel in Gora, Hakone. Every room has a private open-air hot spring bath. The hotel has several hot spring baths, a spa, a guest lounge and terraces with views over the Hakone mountains and Sagami Bay.',
  'https://zcllngvctqthvqaupxyt.supabase.co/storage/v1/object/public/hotel-covers/hakone-gora-karaku-japan.jpg',
  'https://gora-karaku.orixhotelsandresorts.com/', true, 1815
),
(
  'EAH-006', 'Gen Hakone Gora', 'gen-hakone-gora-japan', 'Hakone', 'Kanagawa', 'Japan', 'Gora',
  null, 'Hotel or Resort', 18, null,
  'Zen', array['Wellness','Local Immersion'],
  'Gen Hakone Gora is an 18-room hot spring auberge in Gora, Hakone. Every room has an open-air bath fed by the hot spring, and meals are served in the room. Rooms look out to the mountains around Hakone.',
  'https://zcllngvctqthvqaupxyt.supabase.co/storage/v1/object/public/hotel-covers/gen-hakone-gora-japan.jpg',
  'https://www.gen-hakone.com/eng/top.html', true, 1816
),
(
  'EAH-007', 'Korinkyo', 'korinkyo-japan', 'Kanazawa', 'Ishikawa', 'Japan', 'Katamachi',
  null, 'Hotel or Resort', null, null,
  'Zen', array['Local Immersion','City Life','Wellness'],
  'Korinkyo is a small hotel in central Kanazawa, in a renovated former craft gallery building with an arched facade. It has its own distillery, a sauna and bath, and a restaurant.',
  'https://zcllngvctqthvqaupxyt.supabase.co/storage/v1/object/public/hotel-covers/korinkyo-japan.jpg',
  'https://www.korinkyo.com/top-en', true, 1817
)
on conflict (slug) do nothing;

update public.luxury_hotels set cover_image_url = 'https://zcllngvctqthvqaupxyt.supabase.co/storage/v1/object/public/hotel-covers/awasi-patagonia-relais-chateaux-chile.jpg', updated_at = now() where slug = 'awasi-patagonia-relais-chateaux-chile';
update public.luxury_hotels set cover_image_url = 'https://zcllngvctqthvqaupxyt.supabase.co/storage/v1/object/public/hotel-covers/baglioni-hotel-luna-italy.jpg', updated_at = now() where slug = 'baglioni-hotel-luna-italy';
update public.luxury_hotels set cover_image_url = 'https://zcllngvctqthvqaupxyt.supabase.co/storage/v1/object/public/hotel-covers/mykonos-grand-hotel-resort-greece.jpg', updated_at = now() where slug = 'mykonos-grand-hotel-resort-greece';
update public.luxury_hotels set cover_image_url = 'https://zcllngvctqthvqaupxyt.supabase.co/storage/v1/object/public/hotel-covers/il-san-pietro-di-positano-italy-view.jpg', updated_at = now() where slug = 'il-san-pietro-di-positano-italy';
