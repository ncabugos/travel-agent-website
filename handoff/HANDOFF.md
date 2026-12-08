# HANDOFF: Relaxury Travel by Josie (client: Josie Schiavone)

| | |
|---|---|
| Client | Josie Schiavone, Luxury Travel Advisor, Relaxury Travel, Washington D.C. Affiliate of SmartFlyer, member of Virtuoso. Email: josie@relaxury.travel |
| Repo | GitHub `ncabugos/travel-agent-website` (Elite Advisor Hub multi-tenant) |
| Branch | `main` (default). Open PR #28 `relaxury-traveler-profile` (traveler profile form at `/plan-a-trip`, larger hotel program logos). Merged PR #27 `relaxury-site`. |
| Preview | https://www.eliteadvisorhub.com/t2/e0beccda-862c-413d-a988-757344261ea7 |
| Last refreshed | Mon Dec 7, 2026, 1:30 PM PT by COO |
| Next client review | Call offered Mon Dec 7 or Tue Dec 8, 2:00 PM ET (11:00 AM PT) on logo and domain. No reply from Josie seen as of Dec 7. |

## 1. Project and repo

> **Paths moved 2026-12-07.** Relaxury files now live in `sites/relaxury/` (`content.ts`, `styles.css`, `pages/home.tsx`, `components/`) and images in `public/sites/relaxury/`. The paths below are the old ones. Work for RX-01 to RX-05 is on branch `relaxury-warmth-sections`.

- Next.js (TypeScript), multi-tenant t2 template. Josie's site is selected by `agents.bespoke_layout = 'relaxury'`; her `agents.id` is `e0beccda-862c-413d-a988-757344261ea7` (`RELAXURY_AGENT_ID`).
- Content: `lib/sites/relaxury.ts` (hero, bios, travel styles, services, press, Q&A, images, `RELAXURY_BLOCKED_SECTIONS`, `legacyRedirects`).
- Theme: `app/t2/relaxury.css`, scoped to `.rlx-page`. Tokens: `--rlx-white #FFFFFF`, `--rlx-cream #FAF5F0`, `--rlx-mist #E4ECEE`, `--rlx-ink #1F3F47`, `--rlx-muted #4F656C`, `--rlx-clay #C8A68F`, `--rlx-line #D9E2E4`. Fonts: Cormorant Garamond (headings), Inter (body).
- Pages/components: `app/t2/[agentId]/relaxury-home.tsx` (home sections: Hero, Affiliation, Meet Josie, Travel styles, What you get, Services, Hotel programs, How it works, Press, CTA), `app/t2/[agentId]/about/relaxury-about.tsx`, `app/t2/[agentId]/contact/relaxury-contact.tsx`, `components/t2/relaxury/` (`RelaxuryNav.tsx`, `RelaxuryFooter.tsx`, `RelaxuryPress.tsx`, `sectionGate.tsx`).
- Images: `public/assets/relaxury/` (`relaxury-josie-1.jpg`, `relaxury-josie-2.jpg`, `relaxury-josie-3.jpg`, `logo/`). Travel styles and contact images are still supplier photos.
- Reference components (t2, other tenants): `components/t2/T2TestimonialsGrid.tsx`, `components/t2/T2DestinationCarousel.tsx`. They use t2 tokens, so build Relaxury versions styled with `rlx-` classes rather than importing them if they clash.
- Plan and history: `tasks/relaxury-site.md`.
- Domain: `middleware.ts` rewrites custom domains and 301s old Squarespace URLs; `lib/seo.ts` sets noindex while no `custom_domain`.

## 2. Source of truth

| Date (PT) | Source | What it asks for |
|---|---|---|
| Tue Nov 24, 2026, 11:54 AM | Josie, earlier thread 1a067f1fda4d2325 | Style reference, her colleague's site https://www.jetsetandtravel.com/: "It's light and airy and sophisticated. I like softer tones as opposed to darker rich tones." |
| Mon Nov 30, 2026, 4:26 PM | Nick, "Website draft v.1" (thread 1a22efeddcf870cb) | Sent draft preview; asked which hotel programs to include. |
| Wed Dec 2, 2026, 9:10 PM | Josie feedback | "Looks good. Maybe too light and airy = boring." Add Testimonials and "Destinations or sample trips". "Will my website link be Eliteadvisorhub or my company name?" "I also want to redo my logo." |
| Fri Dec 4, 2026, 4:06 PM | Nick's sent reply to Josie | Keep soft tones, add warmth and contrast with richer accents and bigger travel imagery. Add Testimonials and a Destinations / Sample Trips section; asked for 3-5 client quotes and destinations. Site will be on her own domain, not EAH; asked if relaxury.travel and where it's registered. Offered logo help. Asked about hotel programs. |

## 3. Constraints and rules

- Keep the soft, light, sophisticated feel Josie liked (jetsetandtravel.com). Add warmth and contrast **within** soft tones: richer but still soft accents, larger imagery. No dark, heavy backgrounds.
- Change only Relaxury files/branches (`relaxury-home.tsx`, `components/t2/relaxury/`, `app/t2/relaxury.css`, `lib/sites/relaxury.ts`). Don't change shared t2 components or demo tenants (t2-demo, Lido, Coast & Compass, YTC, WWT).
- `destinations` is in `RELAXURY_BLOCKED_SECTIONS` in `lib/sites/relaxury.ts` (tier limit). Build Destinations / Sample Trips as a **home-page section**, not the `/destinations` route.
- No em dashes in new copy (repo rule, see `lib/sites/relaxury.ts` header). Placeholder text must be clearly marked as placeholder.
- Don't touch her `agents` row, `custom_domain`, or DNS. Don't deploy to production.

## 4. Tasks (in priority order)

### Priority 1: warmth and contrast

- [x] **RX-01 · Add warmth and contrast (keep soft tones)** (7781ce7)
  - Done: bronze `--rlx-accent #8A5A3B` on rules, card top borders, step numbers, link underlines, nav and footer hover, and button hover. Cream warmed to `#F7EFE6`, new `--rlx-sand #F1E6DA` on the closing band. Contrast: bronze 5.8:1 on white, 5.1 on cream, 4.7 on sand, white on bronze 5.8; ink and muted ink still pass AA. No eyebrows added (house rule).
  - Josie: "Maybe too light and airy = boring." Nick: "I'll keep the soft tones you liked but add some warmth and contrast with richer accents and bigger travel imagery, so it feels elegant but not flat."
  - Change: introduce one richer warm accent (e.g. a deeper terracotta/bronze derived from the clay `#C8A68F`) as a new token such as `--rlx-accent`, used for small headings' eyebrows, rules, button hover and links. Warm up cream slightly if needed. Make the hero image larger (full-bleed or wider column) and use bigger travel imagery in Travel styles / Hotel programs.
  - Likely files: `app/t2/relaxury.css`, `app/t2/[agentId]/relaxury-home.tsx`, `lib/sites/relaxury.ts` (image paths).
  - Done when: home feels warmer and less flat; text contrast still passes WCAG AA (ink on white/cream/mist); no dark full-width sections; other tenants unchanged (before/after screenshots of t2-demo).

- [x] **RX-02 · Bigger travel imagery** (664c4a8)
  - Done: hero photo column widened (7 of 11 columns) and taller, 4:5 on mobile. Travel styles photo widened and square. New full-width photo band before Services. Hotel programs are logos, so no change there. No overflow at 375 or 768.
  - Change: enlarge image blocks on home (hero, travel styles) and use full-width image bands between sections where it adds depth.
  - Note: only 3 of her own photos are in `public/assets/relaxury/`; other slots use supplier photos. More of her own travel photos are waiting on Josie (RX-W5).
  - Likely files: `app/t2/relaxury.css`, `app/t2/[agentId]/relaxury-home.tsx`, `lib/sites/relaxury.ts`.
  - Done when: imagery is visibly larger on desktop and mobile, no layout overflow at 375.

### Priority 2: new sections

- [x] **RX-03 · Testimonials section (data-driven, placeholder)** (c1e1d89)
  - Done: `testimonials` in `sites/relaxury/content.ts`, `RelaxuryTestimonials.tsx`, placed after What you get. Placeholders carry a dashed "Placeholder" tag and are filtered out once `custom_domain` is set; an empty section does not render.
  - Josie: "I think we should add Testimonials and Destinations or sample trips."
  - Change: add `testimonials` array to `lib/sites/relaxury.ts` with fields `quote`, `author` (first name), `trip`, `placeholder: boolean`. Add a Relaxury testimonials component in `components/t2/relaxury/` and place it on home (suggested: after "What you get" or before Press).
  - Placeholder: 3 items, quote text "[Placeholder: client quote]", author "[First name]", trip "[Trip]". Make placeholders visually obvious (e.g. a small "Placeholder" tag) and never ship them to the live domain.
  - Done when: section renders from data; replacing the array with real quotes needs no code change.

- [x] **RX-04 · Destinations / Sample Trips section (data-driven, placeholder)** (e00143b)
  - Done: `sampleTrips` in `content.ts`, `RelaxurySampleTrips.tsx`, placed after Travel styles. Three cards (Italy, South Africa, Spain) so the 3-across grid has no orphan; swipe row on mobile. Same placeholder rule as RX-03. `/destinations` still 404.
  - Change: add `sampleTrips` array to `lib/sites/relaxury.ts` with `title`, `destination`, `summary`, `image`, `imageAlt`, `placeholder`. Add a Relaxury component (image cards, 3 across desktop, swipe on mobile) on home.
  - Placeholder: 3 to 6 cards such as "Italy", "South Africa", "Spain", "Costa Rica" (her stated favorites in her bio), text "[Placeholder: trip description]". Use supplier images already in the repo.
  - Don't unblock the `/destinations` route or add it to nav.
  - Done when: section renders from data; `/destinations` still returns 404 on her site.

### Priority 3: custom domain prep

- [x] **RX-05 · Prep for custom domain (probably relaxury.travel)** (364f7c3)
  - Done: middleware rewrite confirmed. `legacyRedirects` now covers every URL in her Squarespace sitemap (23 added, including old blog posts). Checklist: `handoff/relaxury-launch-checklist.md`. Redirects only run on her domain, so they are untested until `custom_domain` is set.
  - Nick to Josie: "Your site will be on your own domain, not Elite Advisor Hub. The link you have now is just a preview. Is relaxury.travel the domain you'd like to use, and do you know where it's registered...?"
  - Task (code/docs only, no DNS or DB changes): confirm `middleware.ts` rewrite and `legacyRedirects` cover her old Squarespace URLs; write a short launch checklist in `handoff/` listing: add relaxury.travel + www to Vercel, change only A/CNAME web records (leave MX/SPF/DKIM, her email is on the domain), set `custom_domain`, remove noindex, confirm 301s. Do not set `custom_domain`.
  - Done when: checklist written; no production changes.

## 5. Assets

| Asset | Link | Use for |
|---|---|---|
| Style reference (colleague's site) | https://www.jetsetandtravel.com/ | RX-01 |
| Her photos | `public/assets/relaxury/` in repo; email attachments Nov 5 (IMG_7591.JPG, IMG_1393.jpg, IMG_7716.HEIC) | RX-02 |
| Preview | https://www.eliteadvisorhub.com/t2/e0beccda-862c-413d-a988-757344261ea7 | Review |

## 6. Blocked / needs Nick

- [ ] **RX-B1 · Logo redo scope.** Josie wants to redo her logo. Nick offered to "put together a few options". Decide whether a logo redesign is included in her package before promising it. Her current color logo is pale aqua and reads faintly on white (`tasks/relaxury-site.md`).
- [x] **RX-B2 · Which branch to build on.** Resolved: PR #28 was merged, so work started from `main`. PR #28 (`relaxury-traveler-profile`) is still open and changes `relaxury-about.tsx`, `relaxury-contact.tsx`, `layout.tsx`, and adds `RelaxuryTravelerProfileForm.tsx` and `lib/sites/relaxury-traveler-profile.ts`. Decide whether new work starts from `main` or from that branch to avoid conflicts.

## 7. Waiting on Josie

- [ ] RX-W1: 3 to 5 client quotes (first name + trip) for Testimonials.
- [ ] RX-W2: destinations or sample trips she loves selling.
- [ ] RX-W3: which hotel programs to show on the booking page.
- [ ] RX-W4: domain choice (relaxury.travel?) and registrar / who controls DNS.
- [ ] RX-W5: more of her own travel photos, and logo direction (logos she likes or what she dislikes about the current one).

## 8. Definition of done

- [x] `npx tsc --noEmit`, eslint on changed files and `npm run build` pass. (The first build run stopped on the Next.js 16.4.3 security advisory notice; the retry passed. Upgrade is a separate open item in `sites/relaxury/NOTES.md`.)
- [x] Preview deploy: https://travel-agent-website-ks3m0xnxm-cabugosb3-3616s-projects.vercel.app/t2/e0beccda-862c-413d-a988-757344261ea7 (Vercel login required). Her URL above is production and changes only after merge.
- [x] Home checked at 375, 768, 1280. About, Contact, Plan a trip and Hotels pick up the warmer cream: checked at 1280 and 375, no page overflow.
- [x] t2-demo HTML identical before and after apart from a per-request id; no `rlx-` markup on t2-demo.
- [x] `/destinations` still 404 on her site.
- [x] Placeholder content clearly marked and hidden on the live domain.
- [x] Every task checked with a commit hash.

## 9. Done

- 2026-12-08: RX-01 to RX-05 on branch `relaxury-warmth-sections`.
