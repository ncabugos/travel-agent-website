# Eden For Your World

- Account: `2e18df43-171a-4565-b840-aade259cab69`, `frontend` template, no `bespoke_layout`
- Domain: edenforyourworld.com (live)
- Contact: John Oberacker. First paying client.

## What is here

- `content.ts`: team list, home page slides, testimonials, image references, social handles, fallback email, SEO text, and the `isEden()` check.
- `pages/about.tsx`: the About page.

## What is not here

- **The pages and components.** Eden runs on the shared `frontend` template: `app/frontend/[agentId]/`, `components/home/`, `components/layout/`, `components/hotel-programs/HotelDirectoryEden.tsx`. That template is the platform default for Single Agent signups, so it stays with the platform.
- **Images.** They stay at `public/assets/eden/` and `public/media/eden/`. Do not rename or move them: the addresses are used on the live site and may be stored in the database.
- **Some copy.** A few Eden phrases are still written inside template components (`BrandStory`, `TeamIntroBand`, `WhyTravelWithUs`, `SocialFeed` hashtag, `CuratedExperiences` placeholder posts, the Press page awards), each behind the `edenContent` switch. Also Eden's SEO facts in `lib/seo.ts` and address in `components/seo/JsonLd.tsx`, left out because other work was in flight on those files.

## Who sees this content

Eden and the `demo-agent` demo, through `showsEdenContent()` in `content.ts`. Every other account on `frontend` gets neutral content from its own account record (changed 2026-12-07):

- Header: its own logo, or the agency name in text.
- Footer and contact page: its own phone, email, address and licence number, or nothing.
- Home: three general hero slides, no awards badge, no testimonials, no Instagram feed, no journal preview until it has posts.
- About: `components/home/DefaultAbout.tsx`, built from its bio and photo.
- Press: no page and no menu link.
- Journal: no YouTube videos.
- Hotel program pages: a plain gold mark in place of Eden's wing icon.

## Open items

- The full hotel directory was removed from Eden's Resources page on 2026-12-07 (PR 38). Individual hotel pages (`/hotels/<slug>`) still load on Eden's domain by direct address. They are not in the sitemap or linked from the site.
- The default share image for every `frontend` account is still `/assets/eden/overwater-bungalow-hero.jpg`, set in `lib/seo.ts`. Left alone because other work was in flight on that file. It is a generic resort photo, not Eden branding.
- Sections hidden for other accounts (testimonials, team, press, Instagram) have no way for a client to add their own yet. That needs database tables and portal screens.
- The contact form on the `t4` template still lists Eden's advisors in its Preferred Advisor menu (`components/contact/ContactForm.tsx` default list).
- An account with no legal documents gets a 404 on its Privacy Policy and Terms of Service links. This was already the case before the change.
- The header logo path for an account with its own `logo_url` has not been seen working: no account on this template has a logo yet.
- Eden is keyed by account id through `isEden()`. The project rule is to key on `bespoke_layout`. Switching needs a production write and changes onboarding behaviour.

Moved here 2026-12-07 from `lib/media-library.ts`, `app/frontend/[agentId]/` and `components/home/`. No visible change: text, images, links and meta tags were compared before and after on Eden, the other `frontend` account and the `demo-agent` demo.
