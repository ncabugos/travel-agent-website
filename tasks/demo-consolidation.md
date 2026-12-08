# Demo consolidation

Goal: all demo content lives in one folder, `demos/`, the same way client sites live in `sites/`.
No demo changes what it shows. No URL changes. No live client site changes.

Status: all four steps done.

## Where demo content was before this work

Seven demos, all rendered from code (none are rows in the `agents` table):

| Demo | URL | Template |
| --- | --- | --- |
| Eden demo | `/frontend/demo-agent` | frontend |
| Vista | `/t2/t2-demo` | t2 |
| Your Travel Center | `/t2/ytc-demo` | t2 |
| Coast & Compass | `/t2/coast-compass-demo` | t2 |
| The Lido Collective | `/t2/lido-collective` | t2 |
| Meridian | `/t3/t3-demo` | t3 |
| Casa Solis | `/t4/casa-solis` | t4 |

Their content was spread over:

- `lib/demo-agents.ts`: the list of demos
- `lib/mock-data.ts`: each demo's profile (name, bio, contact, images), mixed with fallback data real sites also use
- `lib/suppliers.ts`: picks the profile by slug
- `lib/lido-content.ts`: Lido destinations and journal
- `lib/agency-advisors.ts`: YTC and Lido advisor lists
- `lib/hotel-programs.ts`: its own short list of demo slugs
- `app/t2/[agentId]/`: `ytc-home.tsx`, `lido-home.tsx`, `about/ytc-about.tsx`, Coast & Compass content inside `page.tsx`, Lido branches in six route files
- `components/t2/`: nine `Lido*` components and `YTCPartnerTabs`
- `app/t2/globals-t2.css`: a Lido style block
- `public/demos/`: Lido logos, plus the demo thumbnails used on the EAH homepage

## Target layout

```
demos/
  README.md            index of the seven demos, same format as sites/README.md
  registry.ts          the list of demos (moved from lib/demo-agents.ts)
  <slug>/
    agent.ts           the demo's profile
    content.ts         copy and lists only this demo uses
    pages/             page bodies only this demo uses
    components/        parts only this demo uses
    NOTES.md
```

Rules:

- Route files stay in `app/`. Each keeps a short branch that loads the page from `demos/<slug>/pages/`.
- `demos/` may import from the templates and from `sites/eden`. Nothing in `sites/` imports from `demos/`.
- `demos/registry.ts` imports nothing, because the admin post editor and every layout load it.
- Slugs do not change. They are public URLs and are stored in `blog_posts.target_demo_slugs`.

## Steps (one small PR each)

- [x] 1. Registry and profiles. Create `demos/`, move the demo list to `demos/registry.ts`, split the seven profiles out of `lib/mock-data.ts` into `demos/<slug>/agent.ts`. `lib/demo-agents.ts` stays as a one-line re-export so files another session is editing (`lib/seo.ts`) keep working. `lib/suppliers.ts` picks profiles from one map instead of seven `if` lines. Shared fallback data (`MOCK_SUPPLIERS`, `MOCK_IG_POSTS`) stays in `lib/mock-data.ts` because real sites use it.
- [x] 2. The Lido Collective. Moved the home page, content, advisor list and the nine `Lido*` components into `demos/lido-collective/`. Also moved the Lido page bodies for destinations, destination detail, advisors, find-cruise and plan-a-trip into `demos/lido-collective/pages/`; the route files keep the metadata and a one-line branch. Left in place: the Lido nav and footer branch in the t2 layout, the style block in `globals-t2.css`, and the logos in `public/demos/`.
- [x] 3. Your Travel Center and Coast & Compass. Moved the YTC home page, about page, `YTCPartnerTabs` and advisor list into `demos/ytc-demo/`, and the Coast & Compass home content into `demos/coast-compass-demo/content.ts`. Left in place: `app/t2/globals-ytc.css`, the YTC and Coast & Compass theme branches in the t2 layout, and the images in `public/assets/ytc/`.
- [x] 4. Docs. Update the old file paths in `docs/lido-collective-plan.md`. Write `demos/README.md` and a `NOTES.md` per demo. Correct CLAUDE.md sections 5 and 10 (they say demos are seeded database rows, which is not true) and add `demos/` to the repo map.

## Verification

- [x] `npx tsc --noEmit` and `npm run build` pass (steps 1 to 3).
- [x] Before and after compare on a local production build for all seven demo home pages, the Lido and Your Travel Center pages, `/` and `/templates` (steps 1 to 3).
- [x] Same compare for Eden and Wine & Wellness through their own domains, and Relaxury by account id.
- [x] Steps 2 and 3: screenshots at 375, 768 and 1280 for Lido, Your Travel Center and Coast & Compass. Step 1 moved data only, so it compared stylesheet file names instead.
- [x] Other open branches and working copies checked for overlapping files before each push.
- [x] Live pages compared with the before snapshots after each merge.
- [ ] Not run: a hotel program page per template.
- [ ] Not run: anything that needs clicking (mobile menus, cruise filter, contact forms) and browser console errors.

## Not in this plan

- YTC copy in the shared t2 advisors pages (`advisors/page.tsx` and `advisors/[advisorSlug]/page.tsx`). It stays in the template, for the same reason as the Meridian and Casa Solis copy below.
- Meridian and Casa Solis copy. The t3 and t4 templates show those agency names to every site on them (page titles, About pages, home page bio and testimonial). No client is on t3 or t4 today. This is the same problem the `frontend` template had before PR 35 and needs its own plan. Vista is the plain t2 template; its copy is general, and only the fallback agency name is demo-specific.
- Moving images out of `public/demos/`. Paths stay as they are, the same choice made for Eden.
- The homepage thumbnails in `public/demos/`. They are Elite Advisor Hub marketing content, not demo site content.
- Renaming `demo-agent`.
- The short demo list in `lib/hotel-programs.ts` (four of seven demos). Left as is, because unifying it changes what three demos show.

## Open question

The Eden demo (`/frontend/demo-agent`) shows Eden's real content: team, testimonials, press, phone number. Options:

1. Keep it as is. `demos/demo-agent/` holds a short file that points at `sites/eden`. (Recommended for this plan, no visible change.)
2. Retire it and point the homepage card at edenforyourworld.com.
3. Later, give it its own made-up agency content so no client's details appear on a demo.

## Review

Done 2026-12-07 in four pull requests (36, 37, 39, and the docs one).

- All seven demo profiles, the demo list, and the Lido, Your Travel Center and Coast & Compass pages, content and components are in `demos/`.
- Each code step was compared before and after on a local production build and again on the live site. No text, image or link changed on any demo or client site. Details are in each pull request.
- Not checked in any step: anything that needs clicking (mobile menus, the cruise filter, contact forms) and browser console errors.

Still outside `demos/`:

- Meridian and Casa Solis copy written into the t3 and t4 templates, and Your Travel Center copy on the shared t2 advisors pages.
- Theme branches for Lido, Your Travel Center and Coast & Compass in `app/t2/[agentId]/layout.tsx`, `app/t2/globals-t2.css` and `app/t2/globals-ytc.css`.
- Demo images in `public/demos/` and `public/assets/ytc/`.
- The Eden demo's content, which is Eden's real content from `sites/eden`.
- `lib/hotel-programs.ts` keeps its own list of four demo slugs.
