> Moved 2026-12-07: this site's files now live in `sites/relaxury/` and `public/sites/relaxury/`. Older paths below (`lib/sites/`, `components/t2/relaxury/`, `app/t2/relaxury.css`, `public/assets/relaxury/`) are history.

# Relaxury Travel by Josie: starter site plan (2026-11-30)

Client: Josie Schiavone, Single Agent tier (internal key `starter`).
Status: plan only. Nothing built, no database rows changed.

## What we found

- Josie already has an account. `agents.id = e0beccda-862c-413d-a988-757344261ea7`, email `josie@relaxury.travel`, tier `starter`, template `frontend`, subscription `active`, Stripe linked. `agency_name` is still the placeholder "My Agency" and onboarding was never completed. No invite is needed.
- Her current site is live on Squarespace at relaxury.travel. Her email runs on the same domain, so the DNS cutover must leave mail records alone.
- The `frontend` template (the code default for starter) is Eden's site with Eden's logo, photos, testimonials and phone hardcoded. It cannot be reused without editing Eden's components, which is off limits.
- On t2, a tenant with no bespoke code shows placeholder content: advisor name "John Oberacker", a stock headshot, and Eden's image as the social share image. `logo_url`, `avatar_url`, `host_agency` and `network_affiliations` are stored but never rendered.
- Nothing in the schema holds: palette, fonts, hero image, planning fee, external inquiry link, press, awards, Q&A, LinkedIn, IATA number.
- Production has no CHECK constraint on `agents.template`, so moving her row to `t2` is allowed.

## Recommended approach

Build on **t2** with a light theme and her content keyed on `bespoke_layout = 'relaxury'` (never on agent id or pathname). Scope: one scoped CSS token file, one content config file, and small page branches. Far smaller than the WWT build.

Alongside it, fix the generic t2 placeholders so the next starter client needs less work.

## Design direction

Reference: jetsetandtravel.com. What makes it feel light: white and warm cream backgrounds, one deep ink colour for all text, a pale blue accent used only as a background, a high-contrast serif for headings, a light sans for body, small uppercase letterspaced nav and buttons, generous spacing.

We take the feel, not the palette or the fonts. The reference fonts are licensed Adobe fonts, and the owner is a SmartFlyer colleague, so a copy would be noticed.

| Token | Value | Use |
|---|---|---|
| Background | `#FFFFFF` | Page |
| Soft background | `#FAF5F0` warm cream | Alternating sections |
| Tint | `#E4ECEE` pale mist | Affiliation strip, cards, footer |
| Ink | `#1F3F47` deep blue green | All text, buttons, links |
| Muted ink | `#4F656C` | Captions, meta text |
| Accent | `#C8A68F` soft clay | Thin rules and small details only, never text |

- Headings: Cormorant Garamond, regular weight, sentence case.
- Body: Inter, light weight.
- Nav and buttons: Inter, uppercase, letterspaced. Buttons are solid ink with white text, or an ink outline.
- Both fonts are already loaded by t2.
- Photography: bright, daylight, coastal and resort images. No dark overlays on the hero. Text sits on a cream panel beside or below the image, not on top of it.
- Contrast (calculated): ink is 11.3:1 on white, 10.4:1 on cream, 9.4:1 on mist. Muted ink is 6.2, 5.7 and 5.1. All pass WCAG AA. The mist and clay colours are never used for text.

## Site map

| Page | Sections |
|---|---|
| Home | Hero with tagline and "Start planning" button. Affiliation strip (SmartFlyer, Virtuoso). About Josie (short bio, headshot). Travel styles (5). What you get (upgrades, breakfast, resort credits, VIP recognition). Services (5). Hotel programs teaser. Press and recognition. How it works, with the planning fee. Contact band. |
| About | Long bio. Q&A (3). "Ask Josie about" facts. Credentials (SmartFlyer, Virtuoso, IATA). Press. |
| Hotels | Existing t2 hotel program pages, shared catalogue, agency name filled by the `{{agency_name}}` token. |
| Journal | Existing t2 journal. Nav link hidden until her first post is published. |
| Contact | "Start planning" button to her TravelJoy questionnaire, email, phone, city, planning fee line ("Planning fees start at $300 per trip"). |

Not shown on this site (per the Single Agent tier): cruises, plan a trip, villas, experiences, private jets, yachts, safaris, destinations, advisors.

Defaults chosen, change if you disagree:

- **Inquiry path:** TravelJoy is the only inquiry form. The native contact form is left off so leads do not split across two inboxes. This also removes the Turnstile hostname step. **This departs from the tier's "contact form + lead inbox" (module M20): her leads will not appear in the EAH lead inbox.** Alternative: keep the native form as a short "quick question" form under the TravelJoy button.
- **Testimonials:** left off at launch. Her current site has four reviews with no names. Add them if she supplies attributions. Note the pricing page promises testimonials at this tier while `FEATURE_MIN_TIER` gates them at `growth`.
- **Instagram:** footer link only, no feed (same tier mismatch).

## Copy fixes before anything is published

- Tagline has an em dash. Proposed: "Relaxed luxury travel, thoughtfully designed, from first call to final checkout."
- Q&A answers have em dashes. Rewrite with commas and periods.
- "her homecountry of USA" becomes "her home country, the United States".
- All headings follow `memory/` voice rules and `docs/brand-positioning.md`: plain labels, no "dream vacation" (her current homepage uses it).

## Questions for Josie

- [ ] Approve the reworded tagline.
- [ ] Business name: "Relaxury Travel by Josie" everywhere, or "Relaxury Travel" with "by Josie" only in the logo?
- [ ] Award: her notes say "2024 Virtuoso Award Winner: Top Wellness Advisor". The article linked on her SmartFlyer profile lists nominees. Confirm winner or nominee, with a source.
- [ ] Facebook: confirm facebook.com/relaxury.travel is her page. Her own note says only Instagram is confirmed.
- [ ] Years of experience: "more than a decade" or the "12 years" shown on SmartFlyer?
- [ ] Logo as a PNG with transparent background (the one on her current site is from 2019 and low resolution).
- [ ] A current headshot (the two we found are from 2016 and 2018).
- [ ] 6 to 10 of her own travel photos, or approval to use supplier photography.
- [ ] Testimonials with a name or initials and permission to publish.
- [ ] Who controls DNS for relaxury.travel, and where her email is hosted.
- [ ] Old pages she wants kept (Group Services, FAQ, Photo Gallery).

## Build steps

### 1. Setup
- [x] Create branch `relaxury-site` from `main` (leave the uncommitted `tasks/todo.md` edits alone).
- [ ] Save her assets to `public/assets/relaxury/` (logo PNG, photos JPG).

### 2. Generic t2 fixes (help every future tenant)
- [ ] Onboarding wizard (`app/api/agent-portal/onboarding/route.ts:38`) writes `template: body.template || 'frontend'`. If Josie finishes the wizard mid-build it would flip her back to `frontend`. Stop it overwriting an existing non-default template.
- [ ] `getAgentProfile` in `lib/suppliers.ts` also selects `logo_url`, `host_agency`, `network_affiliations`.
- [ ] t2 nav shows `logo_url` when set, linked to the site home, with the agency name as text fallback.
- [ ] Optional, not needed for her site since her home is its own branch: t2 generic home advisor section uses `full_name` and `avatar_url` instead of the "John Oberacker" and stock headshot fallbacks.
- [ ] `T2Footer` builds its affiliation line from `host_agency` and `network_affiliations` when no override is passed.
- [ ] `getSeoFacts` in `lib/seo.ts` stops falling back to Eden's image for other tenants.
- [ ] Add `noindex` for a real tenant with no `custom_domain`, so preview URLs stay out of search.

### 3. Relaxury theme and content
- [ ] `app/t2/relaxury.css`: token overrides scoped to a `.relaxury` wrapper, loaded only when `bespoke_layout === 'relaxury'`.
- [ ] `lib/sites/relaxury.ts`: one typed config holding hero, tagline, travel styles, services, benefits, press, Q&A, facts, planning fee, TravelJoy URL, LinkedIn, IATA number.
- [ ] Home, About and Contact branches in `app/t2/[agentId]/` that render the config with existing t2 components where they fit (`T2Faq`, `T2Footer` and others), plus a small press strip and a "how it works" strip.
- [ ] Nav filter for the page list above. All links go through `lib/tenant-paths.ts`.
- [ ] Hiding a nav link does not remove the page. For her site: return 404 on the t2 routes she does not get (find-cruise, plan-a-trip, book-villa, experiences, private-jets, yachts, safaris, destinations, advisors) and drop them from her sitemap.
- [ ] Shared hotel program and hotel pages: repoint their inquiry buttons to her TravelJoy link and remove links into the blocked pages.
- [ ] 301s for her old Squarespace URLs, scoped to her host in `middleware.ts`: `/meet-josie` and `/about-us` to `/about`, `/get-started` to `/contact`, `/our-partners` to the hotels page, the rest to home.
- [ ] `AGENT_SEO_DATA` entry: name, city, `memberOf` Virtuoso and SmartFlyer, social links, share image.

### 4. Ship the code, then the account data
- [ ] Open a PR, review, merge, confirm the Vercel production deploy. Code goes first: with no row pointing at it, the new layout is inert.
- [ ] Then the row update below (needs your go-ahead, production write).
- [ ] Update her row: `agency_name`, `tagline`, `bio`, `phone`, `instagram_url`, `facebook_url` (once confirmed), specialty arrays, `host_agency = 'SmartFlyer'`, `network_affiliations = {Virtuoso}`, `avatar_url`, `logo_url`, `template = 't2'`, `bespoke_layout = 'relaxury'`, `onboarding_completed_at = now()`.
- [ ] Apply through `apply_migration`, save the file under the ledger version it assigns, then confirm the row in production.
- [ ] Leave `custom_domain` null until launch day. Setting it early redirects the preview URL.

### 5. Verify
- [ ] `npm run build` and lint pass.
- [ ] Her site at 375, 768 and 1280 wide: no placeholder names, photos or Eden assets anywhere.
- [ ] Every "Start planning" button opens the TravelJoy questionnaire. Email and phone links work.
- [ ] Contrast check on ink over white, cream and mist.
- [ ] No change to `t2-demo`, the WWT site, Lido or Eden (before and after screenshots).
- [ ] Share image and page titles show Relaxury, not Eden.

### 6. Review with Josie
- [ ] Send the preview link `eliteadvisorhub.com/t2/e0beccda-862c-413d-a988-757344261ea7`.
- [ ] One round of copy and photo changes.

### 7. Launch
- [ ] Add relaxury.travel and www to the Vercel project.
- [ ] DNS: change only the web records (A and CNAME). Do not touch MX, SPF or DKIM, her email depends on them.
- [ ] Set `custom_domain` on her row in the same form the two live rows use (check apex or www first; the other host redirects to it), confirm the middleware rewrite and that `noindex` is gone.
- [ ] Confirm the old-URL 301s on the live domain.
- [ ] Create her GA4 property and set `ga_measurement_id`.
- [ ] Add the domain to Search Console and submit the sitemap.
- [ ] She cancels Squarespace only after the new site and her email are confirmed working.
- [ ] Close the two open Josie items in `tasks/todo.md` (repair row, contact Josie).

## Review (2026-11-30, build on branch `relaxury-site`, not committed)

Built as a new site on t2, selected by `bespoke_layout = 'relaxury'`. No demo fixture or shared t2 component was changed. Shared t2 route files did get additive Relaxury branches, and nine pass-through layouts now sit in routes the demos use; demo output was checked and is unchanged.

**New files**
- `lib/sites/relaxury.ts`: all her content, image paths, TravelJoy link, blocked sections, old-URL map.
- `app/t2/relaxury.css`: light theme, scoped to `.rlx-page`.
- `components/t2/relaxury/`: nav, footer, press list, section gate.
- `app/t2/[agentId]/relaxury-home.tsx`, `about/relaxury-about.tsx`, `contact/relaxury-contact.tsx`.
- Nine one-line `layout.tsx` files (find-cruise, plan-a-trip, book-villa, experiences, private-jets, yachts, safaris, destinations, advisors) that return 404 only for her site.

**Small additive edits to existing files**
- t2 `layout.tsx`, `page.tsx`, `about/page.tsx`, `contact/page.tsx`: a Relaxury branch each.
- `sitemap.xml/route.ts`: drops her blocked sections.
- `book-hotel/[programSlug]/page.tsx`: "Browse All Hotels" goes to the hotels page on her site.
- `lib/seo.ts`: her SEO facts, and no-index while she has no custom domain.
- `middleware.ts`: 301s for her old Squarespace URLs once the domain is attached.
- Onboarding API: no longer resets the template on a site that has a bespoke layout.

**Verified locally** (with a temporary, since removed, override standing in for the row update)
- Home, About, Contact, Hotels, a hotel program page and Journal render in the light theme at 1280. Home checked at 375 and 500, About at 768. No horizontal overflow. Mobile menu opens and closes.
- No links into blocked sections on any of her pages.
- Blocked sections return 404 on her site and are absent from her sitemap.
- Preview pages carry `noindex`.
- t2-demo, Lido, Coast & Compass, YTC and the WWT site still return 200, including their cruise and yacht pages. No `rlx-` markup on t2-demo.
- `tsc`, eslint on the changed files and `npm run build` pass.

**Changed from the plan**
- The generic t2 fixes in step 2 were skipped: her site has its own nav, footer and pages, so they were not needed and would have touched the demos.
- The native lead forms on the shared hotel pages are left in place. They email her and land in the EAH lead inbox, so the Turnstile hostname step is back on the launch list.
- Virtuoso award and Facebook link are in the config with `confirmed: false` and do not render until she confirms them.

**Still open**
- [x] Her images are in: logo (colour, no subline) in nav and footer, the pool photo as hero and share image, the coconut portrait on home, the boat portrait on About. Travel styles and Contact still use supplier photos.
- [ ] Her colour logo is pale aqua and reads faintly on white. Ask whether she has a darker version.
- [x] PR 27 merged and deployed 2026-11-30. Row updated by direct SQL (no migration, so no ledger entry): first_name, agency_name, tagline, bio, phone, avatar_url, logo_url, instagram_url, travel_specialties, host_agency SmartFlyer, network_affiliations {Virtuoso}, template t2, bespoke_layout relaxury, onboarding_completed_at. Preview verified live and noindex: https://www.eliteadvisorhub.com/t2/e0beccda-862c-413d-a988-757344261ea7
- [ ] Legal pages: `/privacy-policy` and `/terms-of-service` return 404 for her because `public/legal/tenants/<her id>/` has no files. Footer legal links are off (`legalPages: false`) until both documents exist. She needs a privacy policy before GA goes on.
- [ ] Decision for Nick: `/book-hotel` shows the searchable hotel directory and `/hotels/<slug>` pages, which the pricing page lists under Boutique Agency. Leave on or gate for her tier?
- [ ] Journal page heading is the generic t2 one ("Dispatches from the road."). The nav link stays hidden until she publishes; reword before then.
- [ ] Next.js 16.4.3 reports a known security advisory at build time. Upgrade separately.
- [ ] Launch steps (section 7), plus add relaxury.travel to the Turnstile hostnames.

## Traveler profile form (2026-11-30, branch relaxury-traveler-profile, not committed)

- [x] Native form replacing the TravelJoy questionnaire: `lib/sites/relaxury-traveler-profile.ts` (questions), `lib/actions/traveler-profile.ts` (saves to `inquiries`, emails Josie, BCC operator), `components/t2/relaxury/RelaxuryTravelerProfileForm.tsx`
- [x] Page at `/plan-a-trip` (section unblocked, Relaxury branch only)
- [x] Every "Start planning" link now reads "Fill out your traveler profile" and goes to `/plan-a-trip`
- [x] Hotel program logos: 4 columns, larger logos
- [x] tsc and eslint clean; checked at 375, 1040, 1280
- [ ] Not tested: a real submission (it would write to production and email Josie)

Open points
- Leads no longer land in TravelJoy. They arrive by email and are saved to the `inquiries` table.
- Not carried over: the drawn signature and the hotel loyalty program picker. The three agreements are required checkboxes.
- The form collects passport names and birthdates, stored in `inquiries` and sent by email.

## Warmth and new sections (2026-12-08, branch relaxury-warmth-sections)

From Josie's Dec 2 feedback ("too light and airy = boring"). Brief: `handoff/HANDOFF.md`.

- [x] Bronze accent `--rlx-accent #8A5A3B`, warmer cream, sand closing band (RX-01)
- [x] Larger hero and travel styles photos, full-width photo band (RX-02)
- [x] Testimonials and Sample trips from `content.ts`; placeholders show only while `custom_domain` is null (RX-03, RX-04)
- [x] All old Squarespace URLs redirected; launch checklist in `handoff/relaxury-launch-checklist.md` (RX-05)
- [x] Real quotes and destinations from Josie replace the placeholders (2026-12-23)

## Josie's December feedback (2026-12-23, branch relaxury-logo-and-content)

- [x] Logo: her Claude artifact held real SVG and text, so it was rebuilt as outlined vectors in `public/sites/relaxury/logo/2026/` (SVG master and PNG of each). The Frame is in the nav (compact version) and footer (full version). The Seal is for Instagram and print: `relaxury-social-avatar.png` is ready to upload. Fonts: Cormorant Garamond italic, Cinzel, Inter.
- [x] Browser tab icon: an italic R on deep teal. The full seal is unreadable at 16px. This one is ours, not in her mockup.
- [x] "What you get" icons: five line icons in `components/RelaxuryBenefitIcon.tsx`, drawn from the logo's double ring, thin teal lines and four-point star.
- [x] Beige and bronze removed. Grounds are white and three steps of blue-grey (`--rlx-pale`, `--rlx-mist`, `--rlx-tide`), accent is her lighter teal `#2F5A64`. Shared hotel cards' beige loading ground is overridden in `styles.css`.
- [x] Hotel programs: 16 catalogue pages match her list and show as logos on home (`homePrograms`). The other 15 are names only (`otherPrograms`), on home and the hotels page. Not added to `hotel_programs`: every advisor shares that table, and new benefit copy needs verifying.
- [x] Destinations: six photo cards replace Sample trips. Supplier photos.
- [x] Testimonials: five real quotes, word for word. One at a time in the logo's double frame, picked by client name; a swipe row of framed cards on phones. Placeholder code removed.
- [ ] The hotels page also lists eight catalogue programs she did not name: Aman, Six Senses, One&Only, Auberge, COMO, Montage, Rocco Forte, Leading Hotels. Keep or hide?
- [x] `agents.logo_url` updated to `/sites/relaxury/logo/2026/relaxury-frame.png` (2026-12-27, direct SQL, one row).
- [ ] Domain confirmed: relaxury.travel. Steps in `handoff/relaxury-launch-checklist.md`.

## Destination pages and Q&As (2026-12-29, branch relaxury-destinations)

From Josie's Dec 26 email and her Google Doc of page copy.

- [x] Six destination pages at `/destinations/<slug>`: Italy, Portugal, Greece, Japan, Patagonia, Hawaii. Copy, search titles and Q&As are hers, in `destinations.ts`. Home cards link to them. There is no `/destinations` index (that route is Lido-only).
- [x] Each page shows six hotels from `luxury_hotels`: hotels in her programs first, then catalogue order. Patagonia and Hawaii match on `state_region`. Hotels whose cover is a `media.virtuoso.com` link are skipped because those links are dead.
- [x] Common questions page at `/faq` (13 Q&As), linked from the footer. Relaxury only.
- [x] FAQ structured data on all seven pages; all seven are in her sitemap.
- [x] Traveler profile agreement now says planning fees start at $300.
- [x] Hotels page says "1,800+" (shared t2 page, so every t2 site). The directory's "Showing X of 1,821" is a live count and stays.
- [ ] Photos are still supplier photography. Her doc lists photo ideas, not files. The Patagonia photo is Ushuaia.
- [ ] She has not sent her one-line take per destination.
- `/contact` on the old site is the same path here, so it needs no redirect.

## Hotel picks on destination pages (2026-12-29)

Josie sent her own six hotels for Italy, Greece, Patagonia and Japan. They are in `hotelPicks` in
`destinations.ts`, in her order and under her names. Portugal and Hawaii still use the directory filter.

- Every pick has a `slug` in `luxury_hotels`; the card links to that hotel page and uses its photo.
- Seven of her picks were not in the directory and were added on 2026-12-29 (migration
  `20261229203305_advisor_requested_hotels_and_cover_fixes`): EOLO, Pristine El Calafate Luxury Camp, The Singular
  Santiago, Capella Kyoto, Hakone Gora Karaku, Gen Hakone Gora, Korinkyo. Facts and photos are from each hotel's own
  website. They are in the shared directory, so they show on every advisor's site.
- The same migration replaced the cover photos for Baglioni Hotel Luna, Awasi Patagonia, Mykonos Grand and Il San
  Pietro di Positano.
- Room counts left blank: Pristine (its site says 6 in one place and 8 in another) and Korinkyo (not on its site).
- Italy has seven: Josie asked for Castiglion del Bosco (Montalcino, Tuscany) on top of her six. It was already in
  the directory. It sits after Florence.
- Blog page: Josie wants one, after launch.
- Launch day asked for: Tuesday, January 5, 2027.
