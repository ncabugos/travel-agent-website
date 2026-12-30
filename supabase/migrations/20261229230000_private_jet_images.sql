-- Private jet imagery: a hero photo for A&K and Privé Jets, a thumbnail for
-- every published jet itinerary, and a separate index-row photo for Four
-- Seasons so its row no longer repeats the index header.
--
-- card_image_url is the photo on an operator's row of the index page. Null
-- falls back to hero_image_url.

alter table public.private_journeys
  add column if not exists card_image_url text;

update public.private_journeys set
  card_image_url = '/media/private-jets/four-seasons-private-jet/international-intrigue/jet/guest-relaxing-in-cabin-seat.jpg'
where slug = 'four-seasons-private-jet';

update public.private_journeys set
  hero_image_url = '/media/private-jets/abercrombie-kent-private-jet/hero-2000.jpg'
where slug = 'abercrombie-kent-private-jet';

update public.private_journeys set
  hero_image_url = '/media/private-jets/prive-jets/hero-1920.jpg'
where slug = 'prive-jets';

-- Itinerary thumbnails, matched on operator slug and itinerary name. Only
-- itineraries with no image are touched.
with img(slug, name, url) as (values
  ('four-seasons-private-jet', 'Coastlines and Culture',
   '/media/private-jets/four-seasons-private-jet/international-intrigue/jet/window-toast-inflight-SPREAD.jpg'),
  ('abercrombie-kent-private-jet', 'Africa: Across a Continent by Private Jet',
   '/media/private-jets/abercrombie-kent-private-jet/africa-across-a-continent.jpg'),
  ('abercrombie-kent-private-jet', 'Epic Islands and Landscapes: Around the World by Private Jet',
   '/media/private-jets/abercrombie-kent-private-jet/epic-islands-and-landscapes.jpg'),
  ('abercrombie-kent-private-jet', 'Wild Wonders: Around the World by Private Jet',
   '/media/private-jets/abercrombie-kent-private-jet/wild-wonders.jpg'),
  ('abercrombie-kent-private-jet', 'Hidden Horizons: A Private Jet Journey',
   '/media/private-jets/abercrombie-kent-private-jet/hidden-horizons.jpg'),
  ('abercrombie-kent-private-jet', 'The Seven Continents by Private Jet: One Extraordinary World',
   '/media/private-jets/abercrombie-kent-private-jet/the-seven-continents.jpg'),
  ('abercrombie-kent-private-jet', 'Wildlife Safari: Around the World by Private Jet',
   '/media/private-jets/abercrombie-kent-private-jet/wildlife-safari.jpg'),
  ('abercrombie-kent-private-jet', 'Beyond the Map: Around the World by Private Jet',
   '/media/private-jets/abercrombie-kent-private-jet/beyond-the-map.jpg'),
  ('aman-jet-expeditions', 'The Grandest Tour',
   '/media/private-jets/aman-jet-expeditions/the-grandest-tour.jpg'),
  ('aman-jet-expeditions', 'Around the World in Three Continents',
   '/media/private-jets/aman-jet-expeditions/around-the-world-in-three-continents.jpg'),
  ('aman-jet-expeditions', 'Cultural Treasures of Asia',
   '/media/private-jets/aman-jet-expeditions/cultural-treasures-of-asia.jpg'),
  ('aman-jet-expeditions', 'China''s UNESCO Treasures',
   '/media/private-jets/aman-jet-expeditions/chinas-unesco-treasures.jpg'),
  ('aman-jet-expeditions', 'From Islands to Ancient Worlds',
   '/media/private-jets/aman-jet-expeditions/from-islands-to-ancient-worlds.jpg')
)
update public.private_journeys p set
  sample_journeys = (
    select jsonb_agg(
      case
        when i.url is not null and coalesce(e->>'image_url', '') = ''
          then e || jsonb_build_object('image_url', i.url)
        else e
      end
      order by ord
    )
    from jsonb_array_elements(p.sample_journeys) with ordinality as t(e, ord)
    left join img i on i.slug = p.slug and i.name = e->>'name'
  )
where p.slug in (select slug from img)
  and jsonb_typeof(p.sample_journeys) = 'array'
  and jsonb_array_length(p.sample_journeys) > 0;
