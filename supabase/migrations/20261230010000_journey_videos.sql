-- Operator films on journey detail pages.
--
-- videos is a list of { url, title, poster_url }. url is a YouTube or Vimeo
-- link. The page shows the poster and only loads the player on click. An empty
-- list renders nothing, so every other operator is unchanged.
--
-- African Travel's two films are the ones embedded on its own campaign page,
-- https://africantravelinc.com/campaigns/ati, read 2026-12-29. Titles are the
-- YouTube titles, shortened. Posters are the films' own poster frames, saved in
-- public/media/safaris/african-travel/ and listed in SOURCES.md.

alter table public.private_journeys
  add column if not exists videos jsonb not null default '[]'::jsonb;

update public.private_journeys set
  videos = $q$[
    {"url": "https://www.youtube.com/watch?v=9iUhhI6uldE", "title": "A Day on Safari", "poster_url": "/media/safaris/african-travel/film-a-day-on-safari.jpg"},
    {"url": "https://www.youtube.com/watch?v=qN2SH7FjjjE", "title": "50 Years of Luxury Safaris", "poster_url": "/media/safaris/african-travel/film-50-years.jpg"}
  ]$q$::jsonb,
  updated_at = now()
where slug = 'african-travel';
