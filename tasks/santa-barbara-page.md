# Santa Barbara page for Wine & Wellness Travel

Status: approved Dec 16, 2026. Built on branch `wwt-santa-barbara`, not committed or live.

URL: wineandwellnesstravel.com/santa-barbara

## Goals

1. Activity leads that Nick forwards to Gold Coast Adventure Co.
2. Bookings for Santa Barbara area hotels.

## Decisions (Nick, Dec 16)

- All leads go to the Wine & Wellness inbox. Nick forwards them. Nothing is sent to Gold Coast automatically.
- Gold Coast is named once, in a small caption at the bottom of the page. Activity cards do not name them.
- Photos: some of Gold Coast's, plus Unsplash and other free photos, plus Nick's own.

## Page, top to bottom

1. **Hero.** "Santa Barbara Hotels & Private Activities", one sentence, two buttons: Plan my trip, See hotels.
2. **Things to do.** Six cards: Surf lessons, Wine tours, Boat charters, Horseback riding, Guided hikes, E-bike tours. Photo, one sentence, "Add to my trip".
3. **Where to stay.** Six hotels already in the database: Rosewood Miramar Beach, San Ysidro Ranch, El Encanto, Hotel Californian, The Ritz-Carlton Bacara, The Inn at Mattei's Tavern. Photo, area, one sentence, "Request rates", link to the hotel's page.
4. **Sample three-day trip.** Hotel and activities together. Our own itinerary, not Gold Coast's.
5. **Plan your trip.** The form.
6. **Common questions.** Four or five, with FAQ schema.

## Form

- Name, email, phone, dates, group size, children yes/no, activities (checkboxes), hotel (select, includes "Not sure yet" and "I have a hotel"), notes.
- "Add to my trip" and "Request rates" preselect the choice and scroll to the form.
- Every activity request also asks about the hotel, so one lead can serve both goals.
- Email subject: `[Santa Barbara]` plus activities, hotel or both. Activity details sit in one block that can be forwarded as is.
- Line by the submit button: we may share your details with the local company that runs your activity.
- Saved to `inquiries`. No database change.
- Fires a `generate_lead` event to the site's own GA4 property. No form on the site does this today.

## Build

- [x] New worktree and branch from main. Main has unrelated uncommitted work; leave it alone.
- [x] Route `app/t2/[agentId]/santa-barbara/page.tsx`: 404 unless `bespoke_layout === 'wwt'`
- [x] `sites/wine-and-wellness/`: `pages/santa-barbara.tsx`, content file, form component, form action. Site's existing `--wwt-*` styles.
- [x] Reuse the existing bot check, spam check and email sending
- [x] Hotels read from `luxury_hotels` by slug. Confirm each is open before launch (web search only so far; nothing found on Mattei's Tavern).
- [x] Photos in `public/sites/wine-and-wellness/santa-barbara/`, JPG, with a source and license list. Skip any photo showing Gold Coast's name, logo or recognizable guests.
- [x] Menu, footer and sitemap links, for this site only
- [x] Title, description, FAQ, breadcrumb and item list schema
- [x] Update `sites/wine-and-wellness/NOTES.md`

## Copy rules

- Plain headers, no em dashes, direct travel-advisor voice.
- No prices or durations for activities: none are published.
- No hotel perk claims on cards unless the hotel's program confirms them.

## Verify

- [x] Desktop and 375px, no console errors
- [ ] (partly done, see Review: one real submission still to send) Form: activity only, hotel only, both, and missing fields. Test locally without emailing anyone outside the Wine & Wellness inbox.
- [x] Page is 404 on other advisors' sites
- [x] Type check, lint, build
- [ ] Nick approves the page before it is pushed live

## Not in this version

- Separate pages per activity
- Live hotel rates or online checkout
- Automatic forwarding to Gold Coast

## Review (Dec 16, 2026)

- Type check, lint and build pass. Page returns 200 on the WWT domain and 404 on t2-demo and Relaxury. All six hotel detail links return 200.
- Checked at 375, 768 and 1280px: no sideways scroll, no console errors.
- Form: card picks carry into the form, a bad email keeps what was typed, the thank-you message scrolls into view, `generate_lead` fires.
- Lead text checked for activity only, hotel only and both, with the email and database step stubbed. **A real submission has not been sent:** local uses the live database. Send one test after deploy and check the inbox.
- El Encanto is reported open during a multi-year renovation and no longer a Belmond hotel. Confirm the current status with the hotel.
- Follow-up: add this page to `lib/tenant-llms.ts` once that work is merged.
- Follow-up: mark `generate_lead` as a key event in the WWT GA4 property.

## Search and content update (Dec 16, 2026)

Branch `wwt-santa-barbara-seo`. Draft for Nick's review, not live.

- [x] Fuller hotel and activity copy, intro with author and date, 10 traveler questions
- [x] Three-day trip as a side-scrolling photo gallery
- [x] Shorter title, direct hotel links, page in `llms.txt`, six hotels in the sitemap
- [x] Platform author and keyword tags replaced with the agency name on every advisor site (`lib/seo.ts`)
- [x] Type check, lint, build; checked at 375, 768 and 1280px
- [ ] Nick approves the copy
- [ ] Starting prices from Gold Coast
