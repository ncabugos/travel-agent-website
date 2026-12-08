# One folder per client website

Goal: every individual client website lives in its own folder, separate from the Elite Advisor Hub platform code. Asked for 2026-12-07. Status: all three moved. Eden is content only; its images and the shared template stay put.

## Where things are today

| Site | Account | Code today | Images today |
| --- | --- | --- | --- |
| Relaxury (Josie) | t2, `bespoke_layout = relaxury`, no domain yet | `lib/sites/`, `components/t2/relaxury/`, `app/t2/relaxury.css`, `relaxury-*.tsx` files inside `app/t2/[agentId]/`, `lib/actions/traveler-profile.ts` | `public/assets/relaxury/` |
| Wine & Wellness | t2, `bespoke_layout = wwt`, live domain | `components/t2/wwt/`, `components/t2/wwt2/`, `app/t2/wwt2.css`, `wwt-home*.tsx` inside `app/t2/[agentId]/` | spread across `public/media/` and `public/demos/` |
| Eden | `frontend` template, live domain | It is the whole `frontend` template: `app/frontend/[agentId]/` (14 files), `components/home/`, `components/layout/` (12 files), `components/hotel-programs/HotelDirectoryEden.tsx`. Eden copy is hardcoded in about 23 files. | `public/assets/eden/` (184 files), `public/media/eden/` (18) |

## Target layout

```
sites/
  README.md            index: site, owner, domain, account id, template
  relaxury/
    content.ts         copy, images, settings
    traveler-profile.ts
    pages/             home, about, contact, plan-a-trip
    components/        nav, footer, press, form
    actions/           form submit
    styles.css
    NOTES.md           plan, open items (moved from tasks/)
  wine-and-wellness/   same shape
  eden/                same shape
public/sites/
  relaxury/  wine-and-wellness/  eden/
```

Everything outside `sites/` and `public/sites/` is the Elite Advisor Hub platform.

Two things cannot move, because Next.js requires them where they are:
- Route files stay in `app/`. Each keeps a one-line branch that loads the page from `sites/<name>/pages/`.
- Images stay under `public/`, so each site has a second folder at `public/sites/<name>/`.

## Order of work

One PR per site, each with no visible change.

### 1. Relaxury
- [x] Merge PR 28 first (it edits the same files)
- [x] Move code into `sites/relaxury/`, update imports
- [x] Move images to `public/sites/relaxury/`, update `content.ts`
- [x] After the PR deploys: update her `avatar_url` / `logo_url` in the `agents` row to the new path
- [x] Add `sites/README.md` and the rule to CLAUDE.md so new sites start in `sites/`
- [x] Verify: tsc, eslint, build; home, about, contact, form and hotels return 200, find-cruise still 404; viewed at 500 / 768 / 1280; images load from the new path

### 2. Wine & Wellness
- [x] Move `wwt2/`, `wwt2.css`, `wwt-home-v2.tsx` into `sites/wine-and-wellness/`
- [x] `wwt/` and `wwt-home.tsx` (the first version) are not imported anywhere. Moved to `sites/wine-and-wellness/v1-unused/` pending a decision to delete.
- [x] Leave shared photos in `public/media/` where other sites or the catalogue use them (all of its images are shared)
- [x] Verify on the live domain after deploy (home, about, contact, hotels and journal load)

### 3. Eden (code only, done 2026-12-07)

What the mapping found:
- `frontend` is not Eden's private site. It is the platform's default starter template: the Stripe webhook puts every new Single Agent signup on it, onboarding offers it, and the `demo-agent` demo runs on it. The template stays where it is.
- Eden's own content is hardcoded inside that template: the whole About page (team of seven, story), home page slides and testimonials, logos in the nav, Instagram and YouTube handles, fallback email, SEO text.
- Because of that, every other account on `frontend` shows Eden's content. Confirmed on the one other account today ("My Agency", starter, no domain): its About page shows John and Kasra. This is a separate finding, not fixed by this move.

Scope: move Eden-only content and page bodies into `sites/eden/`. No image moves. No database writes. No visible change on any site, including the leak above.

- [x] Operator lifts the "never touch Eden" rule for this move
- [x] Left `lib/seo.ts`, `components/seo/JsonLd.tsx` and `app/frontend/[agentId]/hotels/[hotelSlug]/page.tsx` out of this PR
- [x] `sites/eden/content.ts`: one `isEden(agent)` helper (replaces 4 hardcoded id checks; reuse `EDEN_AGENT_ID`), team list, about copy, home slides, testimonials, social handles, fallback email, SEO strings, and the `EDEN` image constants from `lib/media-library.ts`
- [x] `sites/eden/pages/about.tsx`: the About page body. The route file keeps rendering it for every `frontend` account, as it does today
- [x] Template components (`components/home/*`, `components/layout/*`, `HotelDirectoryEden`) stay in place and read their Eden defaults from `sites/eden/content.ts`
- [x] Every `/assets/eden/` and `/media/eden/` string stays byte-identical
- [x] `sites/eden/NOTES.md` and a row in `sites/README.md`
- [x] Verify: tsc, build, then compare visible text and image lists before and after on three sites: Eden (Host header), the "My Agency" account, and `demo-agent`. They must match exactly
- [ ] Check edenforyourworld.com after deploy

Follow-ups, not in this PR:
- [x] Other `frontend` accounts showed Eden's team, logo and testimonials. Fixed 2026-12-07: they now get neutral content from their own account record. Details in `sites/eden/NOTES.md`.
- Eden is keyed by account id, not `bespoke_layout`. Switching needs a production write and changes onboarding behaviour.
- Eden's images stay at `public/assets/eden/` and `public/media/eden/`.

## Risks
- Image URLs saved in the database break if files move and rows are not updated. Highest for Eden.
- Eden and Wine & Wellness are live. Each move ships alone so a problem is easy to trace and revert.
- Lido and YTC are platform demos, not client sites. They stay with the platform.

## Review
- Relaxury (PR 32): moved, live preview checked.
- Wine & Wellness (PR 33): moved, live domain checked. Scroll animations below the first screen not checked.
- Eden: content and About page moved to `sites/eden/`. The shared `frontend` template stays with the platform. Text, images, links and meta tags compared before and after on six pages (home, about, press, journal, resources, contact) for Eden, the other `frontend` account and `demo-agent`: no differences. One hotel program page compared against the live site: same. Not compared: journal post pages and hotel detail pages, which this change does not touch.
- Found along the way: other `frontend` accounts show Eden's content. Open item in `sites/eden/NOTES.md`.
- Template fix: Eden and `demo-agent` compared before and after on six pages each, no differences. The other `frontend` account checked on five pages and one hotel program page for any Eden name, address, phone, licence number, award or image: none left except the default share image set in `lib/seo.ts`. Home, About and a program page viewed across 375, 768 and 1280, with no sideways overflow at any width. The mobile menu was not opened.
