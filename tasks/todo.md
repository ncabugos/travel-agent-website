# GA4 report follow-up: content + SEO/GEO (Oct 6, 2026)

Source: GA4 "Generate leads overview", Sep 8 to Oct 5. ~92% of 1,598 "users" are Direct from data-center cities plus a 414-user spike on Oct 4: bots. Real sessions ~190: Google 80, ChatGPT 31, Instagram 21, Bing 15. Leads show 0 because nothing fired a lead event. Search queries empty because Search Console is not linked. No Insights post since Aug 13.

**Code (uncommitted)**
- [x] Consultation form fires `generate_lead` on successful submit
- [x] Tenant layouts (t2/t3/t4/frontend) noindex any slug that is not a real tenant UUID or published demo (`isIndexableTenantSlug`). Fixes soft 404s like `/t2/t2-demoVista/...`
- [x] `postModifiedAt()`: JSON-LD dateModified, OG modified_time, and sitemap lastModified never earlier than published
- [x] `app/llms.txt/route.ts`, tiers from `PUBLIC_TIERS`, posts from DB

**New posts (drafts in /admin/insights, no cover image yet)**
- [x] travel-consortium-vs-host-agency (Oct 6)
- [x] how-luxury-travel-advisors-charge (Oct 13)
- [x] multi-advisor-travel-agency-website: **published Oct 7** with cover, 2 demo screenshots, a three-brand comparison, and 2 animated WebP diagrams (scripts/gen_multi_advisor_media.js, assets in blog-assets). Figure/figcaption CSS in app/insights/[slug]/page.tsx is uncommitted: captions render unstyled on prod until deployed

**Existing posts: staged, needs operator to run**
- [x] `node scripts/fix_insights_2026_10.js --apply` (applied Oct 6: 17/17, DB re-scan clean): old tiers and prices, retired Founding Advisor offer, dead `/beta` links -> /schedule-consultation, how-tiers-stack-modules rewrite, AI-search de-dup, hotel-programs FAQ

**Operator actions (GA4 admin)**
- [ ] Mark `generate_lead` as a key event; link Search Console; filter bot traffic

**Review.** Verified on dev: unknown slugs on all four templates and demos emit `noindex, nofollow`; UUID tenant paths and Eden via its domain stay `index, follow`; curated-editorial-stream now emits dateModified = datePublished (was earlier); /llms.txt returns 200 text/plain with three tiers and 23 post links; /schedule-consultation renders with no console errors (lead event not fired end to end, since a submit writes a real prod lead). tsc clean. Lint clean except require() in the new script, same as the existing scripts. Live post edits were blocked by the auto-mode classifier, so they are staged in the script.

# Search Console sitemap and www host (Dec 8, 2026)

Search Console showed "Couldn't fetch" for the sitemap. The Sitemaps API showed it was downloaded the same day with 44 URLs and 0 errors, so the label was stale. The real fault: sitemap, robots.txt, canonical tags and blog schema used `eliteadvisorhub.com`, which redirects to `www`. Google indexes every page as `www`. Cause: `NEXT_PUBLIC_SITE_URL` is the bare domain in Vercel Production. PR 44.

- [x] One `SITE_URL` in `lib/platform-hosts.ts`, always `https://www.eliteadvisorhub.com` in production; used by sitemap, robots, root layout, insights schema, RSS, llms.txt
- [x] Homepage canonical tag
- [x] Every marketing page uses `buildMarketingMetadata`, so og:url and og:title are the page's own; root layout no longer sets og:url; doubled title suffix removed
- [x] Helper site name corrected to "Elite Advisor Hub"
- [x] UTM parameters removed from the two blog post CTA links; `withUtm` deleted (clicks still tracked by `insights_cta_click`)
- [x] `CLAUDE.md` production URL corrected to www
- [x] Footer and demo banner links point at www
- [ ] After merge: recheck live `sitemap.xml`, `robots.txt`, canonical and og:url on `www`
- [ ] Operator, Search Console: delete the `sitemap.xml.` row (typo from May 21)
- [ ] Operator, Search Console: submit `https://www.eliteadvisorhub.com/sitemap.xml`
- [ ] Operator, Search Console: request indexing for `/for-advisors`, `/for-agencies`, `/demo`, `/get-started` on `www`
- [ ] Optional, Vercel: set `NEXT_PUBLIC_SITE_URL` to the www address and make the bare-domain redirect permanent (308)
- [ ] Decide: unpublish the three posts merged into `ai-search-for-travel-advisors` in July (`geo-for-travel-advisors-get-cited`, `static-website-costs-you-clients`, `is-ai-describing-your-practice-accurately`). They are still `published`, so they sit in the sitemap, RSS, llms.txt and the blog listing, and each one redirects
- [ ] Decide: discard the uncommitted Nov 30 attempt in `.claude/worktrees/seo-www-internal-links` (superseded by PR 44)

**Review.** Local dev-mode run with `VERCEL_ENV=production` and the bare-domain env var: robots and all 44 sitemap URLs are `www`. Of the 44 pages, 41 load, and on each the canonical and og:url equal the sitemap entry. The other three redirect (merged posts, see above; same on the live site). tsc clean. eslint reports one error in `app/schedule-consultation/page.tsx` (`Date.now()` during render), on a line already on main. No production build was run locally. Not proven on the live site until PR 44 deploys.

# Form spam protection (Sept 16, 2026)

Why: marketing pitches getting through contact + support forms and landing in inboxes. Scope approved: content filter, Turnstile, protect support + consultation, close timer gap.

- [x] `lib/spam.ts`: `checkForBot` (honeypot, fill time, Turnstile verify) + `spamContentReason` (links, pitch phrases)
- [x] `components/ui/SpamFields.tsx`: honeypot, client-measured fill time, Turnstile widget (reset after each submit)
- [x] Contact action: use helpers; content-flagged leads saved with `status = 'spam'`, no email
- [x] Support action: bot checks; content-flagged (phrases only, advisors paste links) get `[Spam]` subject, no confirmation email
- [x] Consultation action: bot checks (no email sent from this form, so no content filter)
- [x] Swap inline honeypot/timestamp for `<SpamFields />` in 5 tenant forms; add to Support + Consultation forms
- [x] `.env.local.example`: Turnstile keys
- [x] Verify: content filter against both real spam samples + legit messages; tsc; lint; build; browser submits with Cloudflare test keys

**Review.** Content filter: both real spam samples flagged, 4 legit travel/support messages clean. Browser (dev, Cloudflare test keys): real submit passes bot checks on /support and t2-demo; 500ms fill time, missing fill time, and filled honeypot all silently dropped (logged); always-fail secret shows "could not verify" on /support and /schedule-consultation and resets the widget; widget present on t2-demo home lead form, t3-demo, casa-solis. Visible challenge fits layouts, gets spacing, and switches to compact under 300px (t3 mobile form is 215px). Fresh page loads have no console errors. tsc, lint, build clean. Not exercised end to end: content-flagged contact submission writing `status = 'spam'` (would write to prod `inquiries`). Not in scope: Studio form (has its own honeypot, no Turnstile).

**Go-live (operator):** create a Turnstile widget in Cloudflare with hostnames eliteadvisorhub.com, edenforyourworld.com, wineandwellnesstravel.com; set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY` in Vercel; redeploy. Add each new advisor custom domain to the widget (free plan: 10 hostnames per widget).

# Tenant page caching (Sept 16, 2026)

Why: Supabase Disk IO warning. Tenant pages hit the DB on every visit. Plan: ~/.claude/plans/playful-yawning-lynx.md

- [x] ISR on `[agentId]` layouts (frontend, t2, t3, t4) + empty `generateStaticParams` on nested `[slug]`/`[hotelSlug]` pages
- [x] `lib/revalidate-tenant-sites.ts` helper
- [x] Call helper from every write route (agents, Stripe webhook, blog, categories, preferences, selections, promos)
- [x] `/api/agent-portal/revalidate` + call from portal profile save
- [x] React `cache()` on `getAgentProfile` and `getAgentGaMeasurementId`
- [x] Verify: tsc, lint, build route table, `x-nextjs-cache: HIT`, invalidation, contact form
- [x] Contact pages set to `force-dynamic` (they read `?hotel=`; ISR made them 500)

**Review.** Build shows every tenant route as ● (ISR). Local prod server: second request `x-nextjs-cache: HIT` on t2/t3/t4/frontend demos, nested journal and hotel pages, and WWT via Host header. Revalidation proven with a temporary route (deleted): all entries went MISS then HIT. Contact pages render with `?hotel=`. `/api/agent-portal/revalidate` returns 401 without a session. tsc clean; lint unchanged vs HEAD. Not yet done: check Supabase edge log volume 24h after deploy against the ~11k/day baseline.

# Meridian (T3) UI overhaul — plan

## Tier matrix change — May 2026 (logged for cross-session visibility)

- **Curated editorials are now hard-gated to Growth+.** Starter no longer gets the 1-post/month
  curated drumbeat; the journal module (M18) stays on Starter for advisor-written posts only.
  Upgrade to Growth is the only path to the curated stream.
- **Tiers are described by features, not by template.** Marketing surfaces should say
  "custom-branded site, features per tier" — never "Starter gets the frontend template" or
  "Growth gets Vista or Meridian." The internal template each build sits on is an implementation
  detail.
- **Agency's headline differentiator is the Agent Directory.** Call it out by name on every
  surface that compares tiers.
- Updated in this sweep: `CLAUDE.md` §3 · `Elite_Advisor_Hub_Feature_Matrix.xlsx` (Sheets 1 + 2,
  M18 + M32) · `components/marketing/MarketingPricing.tsx` · `components/marketing/MarketingCuratedEditorial.tsx`
  · `app/agent-portal/register/page.tsx` · `Beta_Invite_Personal_Email.md` ·
  `EAH_Onboarding_Email_Templates.md` (Email 1).
- Not touched: `app/templates/page.tsx` and `components/marketing/MarketingBrandedWebsite.tsx` —
  those are template showcases by purpose, not tier explainers.

## Done already (committed `ea27673`)
- [x] Removed "How to book" banner from program detail page
- [x] Removed eyebrow `———` dashes on program detail page (added `t3-eyebrow-plain` modifier)

## Workstream A — Hotel program detail page modules
Make T3 program detail match T2's content depth. Currently 6 sections; T2 has richer modules.

- [ ] **A1.** Add a "Featured properties" module — surface 4–6 representative hotels in the program with photo + name + city. T2 has `T2FeaturedProperties`; build `T3FeaturedProperties` in the Meridian aesthetic (editorial cards, less product-y).
- [ ] **A2.** Add a "Related journal posts" rail — pull 3 latest posts tagged with the brand or category. Reuse the existing `T3JournalTeaser` component or build a slim variant.
- [ ] **A3.** Inline the eligibility/booking notes lower in the CTA copy or as a small italic line under the CTA — don't lose the info, just don't banner it.
- [ ] **A4.** Add a quiet "Other programs you might consider" strip — 3 sibling programs from the same category with logo + name. Closes the loop instead of dead-ending at the CTA.

## Workstream B — Design-system standardization
Token-up the ad-hoc values that are causing inconsistency.

- [ ] **B1.** Add `--t3-content-narrow: 760px`, `--t3-content-prose: 820px`, `--t3-content-default: 1200px` tokens; sweep pages to replace inline `maxWidth: 760/820/1200` with these.
- [ ] **B2.** Add gap tokens: `--t3-gap-tight: 24px`, `--t3-gap: 48px`, `--t3-gap-loose: 80px`. Sweep grid `gap`/`rowGap` calls.
- [ ] **B3.** Standardize section vertical rhythm — most sections use `--t3-section-pad`; about page quote section + hero variants don't. Audit + normalize.
- [ ] **B4.** Standardize breakpoints: pick **single set** of `1024px` (tablet) + `720px` (phone). Currently pages use 600/640/720/900/1000/1024 inconsistently. Sweep all `@media` and inline breakpoint strings.

## Workstream C — Mobile polish
- [ ] **C1.** Fix fixed-pixel heights that don't scale: `app/t3/[agentId]/contact/page.tsx:15` (140px nav spacer), `about` quote section `minHeight: 520`.
- [ ] **C2.** Replace fixed `fontSize: 10/12/13/14` strings with `clamp()` or class tokens. Most offenders in `book-hotel/page.tsx` and `find-cruise/page.tsx`.
- [ ] **C3.** Audit grids that jump 3-col → 1-col with no 2-col tablet step (find-cruise listing, about stats). Add intermediate breakpoint.
- [ ] **C4.** Verify nav tap targets ≥ 44px and verify all CTAs are reachable on iPhone SE width (375px).

## Workstream D — Thin pages
- [ ] **D1.** Contact page (currently 2 sections): add a "what to expect" 3-step strip + a small testimonial above the form.
- [ ] **D2.** Plan-a-trip (3 sections): add a service tier comparison or a quote/proof block before the form.
- [ ] **D3.** Journal index (1 section): add an editor's intro paragraph + featured-post hero slot above the grid.

## Verification approach
After each workstream:
- Browser preview at 375px / 768px / 1280px widths
- Spot-check at least 3 program slugs (Aman, Four Seasons, Marriott)
- `tsc --noEmit` clean
- One commit per workstream, screenshots in commit body

---

# Business Model v2 — Phase 1 (July 2026)

Strategy: docs/business-model-v2.md (land $79 site / expand via portal / monetize supplier network).

- [x] docs/business-model-v2.md written (canonical)
- [x] lib/pricing.ts — central display-pricing constants (base, modules, services, agency)
- [x] Stripe: starter → $59 interim price ID (shared w/ founding-starter), no setup fee, 30-day trial + payment_method_collection on public starter checkout; webhook sets `trialing` for trialed standard checkouts
- [x] MarketingPricing.tsx rewritten — one plan + modules + services + agency, "with our compliments" voice, no toggle/ribbon/green badges
- [x] MarketingClosingCTA scarcity line → complimentary-30-days; "Explore Tiers" → "Explore Pricing"
- [x] ConsultationForm labels → v2 (tier submit values unchanged); billing toggle removed (monthly-only)
- [x] Portal billing page + admin AgentSubscriptionPanel stale prices fixed
- [x] Portal Services & Modules page (request-based ordering via edit_requests) + nav entry
- [x] brand-positioning.md + CLAUDE.md §3 updated

## Operator to-dos (Stripe dashboard)
- [x] Dedicated base $59/mo price live (price_1TvlHU6lYeMpqwzvVyDg1H42, 2026-07-21) — swapped into TIER_PRICES.starter.monthly
- [x] **$79/mo live price** price_1UDsH76lYeMpqwzvvcrVbrqg wired into `TIER_PRICES.starter.monthly` (2026-09-09)
- [ ] Optional: $790/yr annual price if annual billing returns
- [x] Beta/founding funnel retired — /beta page, waitlist form/action, and waitlist email removed 2026-07-21; inbound links repointed to /#pricing

## Phase 2 — module entitlement backend (built 2026-07-21)
- [x] Migration 053: agent_modules table + RLS + agents.active_modules cache (applies via CI on push)
- [x] lib/tier-features: featureAllowed(tier, modules, feature) — tier bundle OR à-la-carte module
- [x] MODULE_PRICES map in lib/stripe.ts (EMPTY — modules stay request-only until operator mints the 5 prices)
- [x] /api/agent-portal/modules GET/POST/DELETE — prorated Stripe subscription items on the base sub
- [x] Webhook reconciles subscription items → agent_modules (+ cancels all on subscription.deleted)
- [x] Portal Services page: self-serve add/remove with request-flow fallback
- [x] Gates wired: T2 villa page, cruise directory split, Instagram section, nav/footer links, and the curated editorial stream in lib/blog.ts (now truly Growth+/module-gated; base plan sees own posts only)

## Phase 2 operator to-dos (Stripe dashboard)
- [x] 5 live module prices created + wired into MODULE_PRICES 2026-07-21 (price_1TvsG4…–price_1TvsG7…)

## Remaining backlog
- [ ] T3/T4 enforcement gaps (pre-existing): hotel directory ungated everywhere; T4 testimonials/Instagram hardcoded; T3/T4 cruise ungated
- [ ] Trial-expiry gating on subscription_status (middleware) + dunning on invoice.payment_failed
- [ ] Auto-provisioning (prerequisite for trial volume)
- [ ] Supplier media kit at ~30 advisors

## Homepage conversion redesign — Aug 2026 (branch fix/lead-capture-and-contact-obfuscation)
Source: `../Landing-Page-Conversion-Research.md`. Principles applied: clear benefit headline, one primary
goal (start the 30 days) with subordinate secondaries, direct-to-checkout CTA + click-trigger microcopy,
static hero (no slideshow), social proof strip above the fold, Hero → Problem → Plan → Proof → Benefits →
Offer → FAQ → CTA order, sticky mobile CTA, FAQ objection handling, purple reserved for CTAs (Von Restorff),
16px+ body, warm neutrals only.

- [x] CheckoutButton: accept `className`/`style` overrides
- [x] Hero rewrite (static image, left-aligned, checkout CTA, microcopy, proof strip)
- [x] MarketingHowItWorks (problem + 3-step plan)
- [x] MarketingProof (Eden For Your World in production + founder line + numbers)
- [x] MarketingFAQ (+ FAQPage JSON-LD)
- [x] MarketingStickyCTA (mobile-only, after hero)
- [x] Features/Demos restyle (no purple on non-CTA, no tier badges, 16px body)
- [x] Reorder sections; drop StudioBanner from `/`
- [x] MarketingClosingCTA primary → checkout; MarketingPricing CTA copy → first person
- [x] Verify: tsc, 375/768/1280 screenshots

Review (2026-08-17): tsc + eslint clean; verified 375/768/1280 via headless-Chrome CDP full-page captures
(Browser-pane screenshots went stale when the pane was hidden). Not done on purpose: no testimonial quote
(none exists yet — slot noted in MarketingProof); StudioBanner + HeroSlideshow left in place but unused on `/`.
Known dev-env: POST /api/stripe/checkout returns "No such price" locally (live price ID + test key) — pre-existing.
- [x] Web Interface Guidelines pass (2026-08-18): AA contrast sweep, `<main>` + skip link, `scroll-padding-top`,
      inert nav sheet + sticky CTA, nav focus management, CheckoutButton error/aria-busy state, demo thumbs → next/image,
      Curated Editorial rail keyboard/click controls (`ScrollRailControls`), sticky CTA hides over closing/footer,
      focus-visible rings, reduced-motion gating, `role="list"`, tabular nums, semantic lists in Pricing/Studio promo
- [ ] Pre-existing lint errors (not homepage): StudioBanner/StudioInquiryForm/StudioServices `set-state-in-effect`, SupportForm unescaped `'`

---

## Hotel-programme catalogue repair — 2026-08-31

Triggered by "Six Senses has no image content" on wineandwellnesstravel.com/book-hotel/six-senses.
Root cause was data, not assets: the shared `hotel_programs` rows were incomplete.

- [x] Six Senses: `image_url` + 11 `slider_images` from `public/media/hotel-programs/six-senses`
- [x] Jumeirah Passport, Preferred Hotels & Resorts, Couture: hero + 10 slides each
- [x] Benefits filled for the 4 programmes that had `benefits: []` — all 24 now have them
- [x] **Cross-tenant brand leak fixed.** 19 rows hardcoded "Eden for Your World" in
      `eligibility_notes` / `booking_notes`, and the t2 book-hotel + find-cruise promo fallbacks
      hardcoded it in template code. `hotel_programs` is a single global catalogue shared by every
      advisor, so it now uses the `{{agency_name}}` token (same convention as blog shortcodes),
      resolved per-advisor via `applyAgencyTokens()` in `lib/hotel-programs.ts`.
- [x] `Couture` → `Couture by Langham`. The row described it as "the most exclusive tier of the
      Preferred collection", which is wrong — the logo and `public/media/hotel-programs/couture-by-langham`
      confirm it is Langham Hospitality Group's advisor programme.
- [x] `T2BenefitsGrid` redesigned: white band, centred, no cards/borders/fills. Flex-wrap rather
      than a fixed grid so an incomplete final row stays centred (programmes carry 4–8 benefits).

### Needs operator verification
Benefit copy for Six Senses / Jumeirah / Preferred / Couture was written from the standard
preferred-partner amenity structure these programmes publish, not from the consortium portal.
The credit lines say "typically USD 100 equivalent" — confirm the real value per programme before
treating them as a client-facing promise.

---

## Wellness / Yachts / Jets / Safaris build — 2026-08-31

### Shipped (8d9c601, live)
- [x] `/experiences` rebuilt as the Wellness page. The `isWWT` branch keyed on
      `agentId === 'wwt-demo'`, which never matched the real agent, so the live site
      had been serving the MOCK_SUPPLIER_PRODUCTS placeholders (Tuscany / Maldives /
      Patagonia). `supplier_products` is declared by migration 012 but absent from the
      DB, so that mock fallback is always the live path.
- [x] `/yachts` — new route, four flagship lines, nav + footer entry.
- [x] Migration 055 — benefits on Ritz-Carlton / Four Seasons / Orient Express,
      suites on the latter two.
- [x] **T2LeadForm + T2LeadFormLight were decorative** — preventDefault(), no `name`
      attributes, no network call. Eight live pages silently discarded every lead.
      Both now post to `submitContactForm`; `agentId` threaded from all call sites.

### Shipped in this pass
- [x] Migration 056 `private_journeys` + RLS (public read on `is_active`, super_admin
      read-all, writes via service role only).
- [x] Migration 057 seeds Four Seasons Private Jet, Abercrombie & Kent, Micato Safaris.
- [x] `/private-jets` + `/safaris` with shared detail component; cross-type slugs 404.
- [x] Nav is now 9 entries.

### Shipped 2026-09-02: Four Seasons Private Jet content + imagery
- [x] Brochure imagery (265 files, 6 itineraries) in `public/media/private-jets/four-seasons-private-jet/`.
- [x] Migration `20260902134913_four_seasons_private_jet_content` (applied via MCP, file
      saved under the recorded version): jet hero, 8-image cabin gallery, 4 region cards
      with photos, 9 itineraries in departure order with dates, stops, day counts,
      published per-person prices and brochure PDFs, refreshed intro / on-board copy.
- [x] `T2JourneyDetail`: itinerary cards (image, dates, stops, destinations count, brochure
      link) in a 2-col grid; region cards take an `image_url`; jet-specific section headings.
- [x] `JourneyItinerary` gained `dates`, `stops`, `brochure_url`; `JourneyExperience` gained `icon`.
- [ ] Operator: decide whether the six advisor-edition brochure PDFs should stay publicly
      linked (they carry Four Seasons direct contact details). One SQL update removes
      `brochure_url` from `sample_journeys` if not.
- [ ] Operator: move `_incoming-*.zip` (26 MB) and `_manifest/` out of `public/` before the
      next deploy, and delete the two 403 placeholder files `jet/JTT_600_original.jpg` and
      `video/fs-private-jet-request.mp4` (they are Akamai "Access Denied" HTML, not media).

### Needs operator action
1. **Photography for A&K and Micato.** Four Seasons is done (above). The two safari pages
   still render a typographic hero and skip the gallery until files land. Source from
   each supplier's partner/media portal — not the public marketing site. Drop zones and
   expected filenames: `public/media/private-jets/README.md`.
2. **Verify Micato pricing** ($20,700–$45,100 per person) before it is quoted. Taken
   from micato.com, not from a rate sheet.
3. **Verify the hotel-programme benefit copy** for Six Senses / Jumeirah / Preferred /
   Couture — still outstanding from the earlier pass.
4. `supplier_products` (migration 012) is recorded in migration history but the table
   does not exist. Either create it or delete the dead `getSupplierProducts()` path.

# Auth email branding + magic link fix (2026-09-08)

Trigger: nick@wineandwellnesstravel.com login test. Unbranded "Confirm Your Signup" email; link
clicked but no session created; agents row created with email = null.

## Root causes (verified in Supabase auth logs + DB)
1. Magic link is PKCE. OTP requested in Firefox, link opened in Chrome. Verifier cookie lives in the
   first browser, so `exchangeCodeForSession` fails in the second. Any client who opens the email on
   another device hits this.
2. Live `handle_new_user` trigger is the migration 001 body (no `email`, no `role`). Migration 019's
   version never landed (history drift). Every self-signup creates an `agents` row the app cannot
   find, because every lookup is by email. Two orphans: nick@wineandwellnesstravel.com (09-08),
   josie@relaxury.travel (09-03, a real prospect who signed in and saw "not linked").
3. Supabase built-in SMTP: 2 emails per hour. Blocks any real onboarding test.
4. Only `magic_link` has a custom template (navy palette, off style guide). `confirmation` (what new
   signups and register receive), `recovery`, `invite` are Supabase defaults.

## Plan
- [x] Migration: re-apply 019 `handle_new_user` (email + role) and backfill `email` from auth.users
      for rows where it is null. Apply to prod via MCP so history stays in sync.
- [x] Callback: `/api/agent-portal/auth-callback` accepts `token_hash` + `type` and calls
      `verifyOtp`. Keeps `code` branch for Google OAuth. Works in any browser.
- [x] Templates in `docs/supabase-email-templates/`: confirmation, magic-link, recovery. Style guide
      palette (cream, charcoal, purple button, gold rule, divider E8E4DC), plain headers, no dashes.
      Links use `{{ .RedirectTo }}?token_hash={{ .TokenHash }}&type=email`.
- [x] `scripts/push-auth-email-templates.mjs`: pushes subjects + templates via Management API.
- [x] Supabase auth config: custom SMTP via Resend (smtp.resend.com:465, sender = EMAIL_FROM).
- [x] Committed b174d3f on `auth/branded-email-magic-link`, fast-forwarded main, pushed. Vercel building.
- [x] Verified on production: token generated by curl and opened in a separate browser landed on
      /agent-portal/onboarding; a real emailed link (read back from Gmail) created a session.
- [ ] Operator: run the wizard end to end as nick@wineandwellnesstravel.com and confirm the admin
      notification + welcome email arrive.

## Out of scope, flagged
- ~~Stripe webhook could not create an agent for a brand-new checkout email.~~ Fixed 2026-09-09.
- Login page `signInWithOtp` creates accounts for any email (no checkout). Funnel leak.
- CLAUDE.md §10 says "magic-link only, no password reset"; admin and agent both have password reset.

## Review (2026-09-08)
- Shipped b174d3f: callback verifies `token_hash` with verifyOtp; migration re-applies the 019 trigger
  and backfills email (nick@wineandwellnesstravel.com, josie@relaxury.travel); three branded templates
  pushed; SMTP via Resend.
- Sender ended up as `no-reply@mail.eliteadvisorhub.com` with a scoped Resend key
  (id 45b9775a-f2ae-474f-88a7-41ea661d9a84), not nick@eliteadvisorhub.com. Cause: the Gmail connector
  double-decodes quoted-printable, so delivered links looked corrupted (`token_hash-…`). RAW MIME and
  Resend's stored copy were correct the whole time. Kept the subdomain because auth links now go out
  without the click-tracking redirect. Revert is one PATCH of `smtp_admin_email` + `smtp_pass`.
- Proof: bogus token_hash on prod returns the verifyOtp error path; generated token in a separate
  browser -> /agent-portal/onboarding; emailed token from Gmail -> /agent-portal (200).

# Onboarding wizard: uploads, host/network/certifications, full supplier list (2026-09-08)

## Plan
- [x] Migration: `agents` + `logo_url text`, `host_agency text`, `network_affiliations text[]`,
      `certifications text[]`, `inspiration_sites text[]`; public storage bucket `agent-assets`.
- [x] `POST /api/agent-portal/upload?kind=headshot|logo`: session-gated, service-role upload to
      `agent-assets/<agentId>/<kind>-<ts>.<ext>`, jpg/png/webp, 10 MB. Reuses
      `components/admin/ImageUpload` (drop, browse, paste, or URL) via its `uploadEndpoint` prop.
- [x] Wizard becomes a server page that loads the supplier catalog (active hotel programs, cruise
      lines, private journeys) and renders a client `OnboardingWizard`.
- [x] Step 1 Your Info: + Host agency (text), Network affiliations (chips: Virtuoso, Signature,
      Ensemble, Travel Leaders, Serandipians, XO Private, Internova Select, GlobalStar, Affluent
      Traveler Collection, ASTA, Independent), Certifications (chips: CTA, CTC, CTIE, CLIA ACC/MCC/ECC,
      ASTA VTA, Aussie Specialist, Tahiti Tiare, Japan Specialist, Ireland Specialist + "Other").
- [x] Step 2 Branding: Headshot upload, Logo upload (replaces the URL field), Tagline, Template,
      Websites you like (one URL per line, up to 5).
- [x] Step 3 About You: full option lists.
      Specialties (18): Luxury, Honeymoons & Romance, Destination Weddings, Family,
      Multigenerational, Adventure & Expedition, Safari & Wildlife, Wellness & Spa, Culinary & Wine,
      Cultural & Heritage, Ski & Mountain, Golf, Solo Travel, LGBTQ+ Travel, Group Travel,
      Corporate & Incentive, Faith-Based, Accessible Travel.
      Destinations (25): Europe, Mediterranean, British Isles & Ireland, Scandinavia & Iceland,
      Caribbean, Mexico, Central America, South America, Galapagos, USA, Canada, Alaska, Hawaii,
      Japan, Southeast Asia, China & Hong Kong, India & Sri Lanka, Maldives & Indian Ocean,
      Middle East, Africa, Egypt & Morocco, South Pacific & French Polynesia,
      Australia & New Zealand, Antarctica, Arctic.
      Preferred suppliers: every active catalog entry, grouped Hotel programs (24), Cruise lines
      (28), Tour operators (3). Consortia leave this list (they are affiliations now).
      Types of travel (16): Ocean Cruises, River Cruises, Expedition Cruises, Yacht Charters &
      Small Ships, Private Jet Journeys, Safaris, Rail Journeys, Luxury Villas, All-Inclusive
      Resorts, Bespoke Itineraries, Escorted Tours, Self-Drive Touring, Group Travel, Wellness
      Retreats, Honeymoons, Destination Weddings.
- [x] Review step + PUT route + admin notification carry the new fields; admin agent detail page
      shows them so the site can be built from the record.
- [x] Header: EAH logo instead of the "L" box (brand rule); copy loses the dashes.
- [x] Verified on the dev server as nick@wineandwellnesstravel.com: upload route returns public
      URLs for both kinds (400 on a bad kind), steps 2 to 5 carry every new field, supplier
      groups 24 / 28 / 3 from the catalog, 375px has no overflow, no console errors.
- [ ] Operator: submit the wizard on production and confirm the row, the admin notification,
      and the welcome email.

## Not in this pass
- Portal profile page does not yet edit the new fields or upload images.
- `agent_hotel_program_selections` does not exist in the database; migration 023 is in the repo
  but was never applied (same drift as 019). The admin Hotel Programs panel and the portal
  hotel-programs page read from it.
- Onboarding stores supplier names in `preferred_suppliers`; it does not seed the per-advisor
  hotel program curation used by the public site.

# First-time payer provisioning (2026-09-09)

Checkout for a brand-new email left no usable record: the webhook's insert omitted `agents.id`
(no default, FK to auth.users) and failed, so Stripe IDs were lost and no signup notification fired.

## Plan
- [x] Webhook `checkout.session.completed`, new-email branch: create the Supabase auth user
      (`auth.admin.createUser`, email confirmed, full_name in metadata) so the trigger creates the
      agents row; then write tier, plan, template, Stripe IDs, status; post the signup notification.
- [x] Send the sign-in link right away (`signInWithOtp` from the server, redirect to the portal
      callback) so the payer goes from checkout to the wizard without asking for a link.
- [x] Checkout `success_url` lands on `/agent-portal/login?from=checkout`, which explains that the
      link is in their inbox.
- [x] Verify locally: signed synthetic event against the dev webhook, real Supabase user for a
      plus-addressed Gmail, email read back, row checked, test user removed.

Verified 2026-09-09 on the dev server against prod Supabase: synthetic signed event for a fresh email
created the auth user + agents row (tier, template, Stripe IDs, trialing), posted the signup
notification, and the sign-in email arrived in 2s; its link landed on /agent-portal/onboarding. A
second identical event took the update branch (one row, customer id updated, no second
notification). Test user removed.

## 2026-09-14 — Admin "Add Agent" invite flow

- [x] `POST /api/admin/agents` invites via `auth.admin.inviteUserByEmail` (trigger creates the agents row; tier/template set after)
- [x] Add Agent modal on `/admin/agents` (name, agency, email, tier, template)
- [x] Branded `invite.html` auth template (`type=invite`), pushed live with the push script
- [x] Verified end to end with a plus-address: invite email → callback links auth_user_id → onboarding wizard prefilled → submit → dashboard. Test user and notification row deleted afterwards.
- [ ] Not verified with a live admin session (admin login is password-based): open Admin > Agents > Add Agent once and send a real invite.

## 2026-09-15 — Admin overhaul + pricing removal (plan: ~/.claude/plans/shiny-mapping-gosling.md)

- [x] Pricing removed from public site, Studio, and emails; primary CTA is Request a consultation
- [x] /admin/settings: account, password, alert email (platform_settings table, migration 20260914235329)
- [x] Admin sidebar grouped (Advisors / Content / Catalog), unique icons, client-side navigation, badges
- [x] Agents, journal, promos, pillars, request detail now server-rendered; catalog pages use standard chrome
- [x] Middleware caches the super-admin role lookup for 5 minutes
- [ ] Pre-existing lint: `any` in app/admin/page.tsx and categories page; setState-in-effect in StudioInquiryForm

## 2026-09-15 — Homepage redesign (plan: ~/.claude/plans/shiny-mapping-gosling.md)

- [x] Monochrome marketing tokens: Inter Tight display, flat purple CTA only, 2px corners, no gradients or shadows
- [x] Homepage rebuilt: hero, networks, platform spec list, catalog (1,805 hotels / 103 countries / 28 lines), work, editorial, how it works, founder, questions, insights, closing
- [x] Nav (overlay over hero, white on scroll) and footer (charcoal, three columns) restyled sitewide
- [x] Verified: tsc, eslint (only pre-existing Studio/Support findings), 1440 and 375 views, no forbidden phrases, all links resolve
- [ ] Operator sign-off on copy and layout, then commit
- [ ] Follow-up: restyle /studio, /templates, /schedule-consultation, /insights to the same system

## 2026-09-15 — System extended to Studio, Templates, Consultation, brand guide, emails

- [x] /studio, /templates, /schedule-consultation restyled (hairline lists, square photos, flat purple CTA, 2px inputs)
- [x] brand/EAH_Brand_Style_Guide.html rewritten in the new system (principles, type, color, shape, buttons, imagery, email, downloads)
- [x] Four Supabase auth templates on one skeleton, pushed live; all Resend emails on one shell via renderBrandedEmail; scripts/preview-emails.ts renders the set to scratch/emails
- [x] Verified: tsc, eslint (StudioServices animation-hook findings are pre-existing), style sweeps on all three pages, email renders in headless Chrome
- [x] /insights (index, article, category, author), /support, /privacy, /terms restyled to the system (2026-09-15)

## 2026-09-22 — Three-tier pricing on the homepage

- [x] `PUBLIC_TIERS` added to lib/pricing.ts (Starter $1,499/$59 · Boutique Agency $2,500/$79 · Agency $4,999 setup, monthly quoted per site count) with the operator's revised feature lists
- [x] `MarketingPricing` section on the homepage after How it works: three cards, middle card inverted and lifted with "Most popular", one purple CTA, checkmark lists, freelance-build anchor line
- [x] "Pricing" added to the marketing nav; consultation form tier labels aligned to the new names
- [x] Verified: tsc, eslint, 1280 and 375 views, no console errors, no horizontal scroll on phone
- [ ] Stripe: per-tier prices + setup-fee line items; portal billing page still shows the $79 no-setup base plan
- [ ] Decide whether the 30-day complimentary period survives alongside setup fees
- [ ] Not built yet but listed: YouTube integration, CRM integration, white-label, per-advisor lead routing, affiliate site management

## Operator notification gaps (2026-10-05)

Spec: NOTIFICATION_AUDIT_FIX.md. All sends route through `getAdminNotificationEmail()` and never fail the caller.

- [x] Consultation form emails the operator (`sendConsultationNotification`, ASAP in subject)
- [x] Advisor edit requests email the operator (`sendEditRequestNotification`)
- [x] Stripe signup + cancellation email the operator (`sendBillingEventNotification`); `admin_notifications` stays source of truth
- [x] Advisor contact-form leads BCC the operator
- [x] Success/failure logged at every call site
- [x] `consultation_requests.status` default confirmed `'new'` NOT NULL on live DB
- [x] Daily digest cron `/api/cron/notification-digest` + `vercel.json` (13:00 UTC)
- [ ] Set `CRON_SECRET` in Vercel production env, then deploy
- [ ] Manual: submit consultation (starter/ASAP, agency), edit request, Stripe test signup; bad RESEND_API_KEY still returns success
- [ ] `invoice.payment_failed` handler does not exist yet (P1 dunning); wire `eventType: 'payment_failed'` when it lands
- [ ] Optional: per-row `notified_at` tracking if the full digest gets noisy
- [ ] Reply to Dara Teller (waiting since 2026-09-26)

## Checkout to account linking (2026-10-06)

Zero checkouts have ever linked in production (no agent has a Stripe ID, admin_notifications is empty). Josie paid $59 on 2026-10-03 with an unlinked, un-onboarded account.

- [x] Webhook: case-insensitive email match; existing accounts get linked, notified, and sent a sign-in link
- [x] Webhook: unlinkable checkouts and subscription events alert the operator (billing_unlinked)
- [x] Webhook: subscription events self-link by customer email when the checkout was missed
- [x] Webhook: invoice.payment_failed and trial_will_end notify the operator
- [x] Daily digest lists advisors with onboarding not finished (60-day window)
- [ ] Stripe Dashboard: confirm live endpoint is https://www.eliteadvisorhub.com/api/stripe/webhook (apex 307s), events enabled, signing secret matches Vercel STRIPE_WEBHOOK_SECRET; check Sep 3 and Oct 3 delivery log
- [ ] Repair Josie's agents row (customer cus_VC1UucMVV2pUe7, name, status active)
- [ ] Contact Josie: finish onboarding or pause billing
- [ ] Decide: agents.subscription_status default 'trialing' -> 'inactive' (migration)
- [ ] Decide: login page signInWithOtp creates accounts for any typed email (shouldCreateUser)
- [ ] Verify with `stripe login` + `stripe listen` + `stripe trigger checkout.session.completed`
