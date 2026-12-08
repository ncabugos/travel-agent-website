# One folder per client website

Goal: every individual client website lives in its own folder, separate from the Elite Advisor Hub platform code. Asked for 2026-12-07. Status: Relaxury and Wine & Wellness moved (steps 1 and 2). Eden not started.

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
- [ ] Verify on the live domain after deploy

### 3. Eden
- [ ] Needs the "never touch Eden" rule lifted for this move only
- [ ] Decide first: is `frontend` Eden's site, or a template other advisors get? A second account is on it today.
- [ ] Move Eden components and hardcoded copy into `sites/eden/`
- [ ] Before moving any image: find every database row that stores an `/assets/eden/` or `/media/eden/` URL (posts, media library, account row) and update them in the same release, or keep redirects from the old paths
- [ ] Verify on the live domain after deploy

## Risks
- Image URLs saved in the database break if files move and rows are not updated. Highest for Eden.
- Eden and Wine & Wellness are live. Each move ships alone so a problem is easy to trace and revert.
- Lido and YTC are platform demos, not client sites. They stay with the platform.

## Review
(to fill in after each step)
