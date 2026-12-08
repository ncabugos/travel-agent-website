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
- **Some copy.** A few Eden phrases are still written inside template components (`BrandStory`, `TeamIntroBand`, `SiteNav` social links, `SocialFeed` hashtag, `CuratedExperiences` placeholder posts). Also Eden's SEO facts in `lib/seo.ts` and address in `components/seo/JsonLd.tsx`, left out because other work was in flight on those files.

## Open items

- Every other account on `frontend` shows Eden's team, logo, testimonials and social handles, because the template uses this content as its default. Confirmed 2026-12-07 on one Single Agent account. Needs a neutral default before the next signup lands on `frontend`.
- Eden is keyed by account id through `isEden()`. The project rule is to key on `bespoke_layout`. Switching needs a production write and changes onboarding behaviour.

Moved here 2026-12-07 from `lib/media-library.ts`, `app/frontend/[agentId]/` and `components/home/`. No visible change: text, images, links and meta tags were compared before and after on Eden, the other `frontend` account and the `demo-agent` demo.
