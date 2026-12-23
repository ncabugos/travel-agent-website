# Relaxury launch checklist (relaxury.travel)

Written 2026-12-08 for RX-05. Nothing here has been done. Each step needs Nick's go-ahead. Josie confirmed relaxury.travel in December 2026. DNS checked 2026-12-23: registered and hosted at GoDaddy (ns71/ns72.domaincontrol.com), web records point at Squarespace, email is Google (MX aspmx.l.google.com).

## Before launch

- [x] Josie confirms the domain (relaxury.travel).
- [ ] Josie gives access to GoDaddy, or changes the web records herself.
- [x] Placeholders replaced with real testimonials and destinations (2026-12-23).
- [ ] Privacy policy and terms in `public/legal/tenants/e0beccda-862c-413d-a988-757344261ea7/`, then set `legalPages: true`. Needed before GA4 goes on.
- [ ] Note her current DNS records (screenshot) so they can be restored.

## Launch day

1. **Vercel:** add `relaxury.travel` and `www.relaxury.travel` to the project. Pick one as primary (apex, to match the live rows) and redirect the other.
2. **DNS:** change only the web records: in GoDaddy, replace the four Squarespace A records on `@` (198.49.23.144, 198.49.23.145, 198.185.159.144, 198.185.159.145) and the `www` CNAME (ext-cust.squarespace.com) with the values Vercel shows. Leave MX, SPF, DKIM and DMARC alone. Her email runs on this domain.
3. **Database:** set `agents.custom_domain = 'relaxury.travel'` for `e0beccda-862c-413d-a988-757344261ea7`. Use the apex form, no `www`, no protocol (same as Eden and WWT). Middleware maps both apex and `www`. Do not set it earlier: it makes the preview URL redirect to the domain.
4. **Wait up to 5 minutes** for the middleware domain cache to refresh.
5. **Turnstile:** add `relaxury.travel` and `www.relaxury.travel` to the allowed hostnames (the shared hotel pages use the native lead form).

## Check after launch

- [ ] `https://relaxury.travel/` shows her home page. The preview URL `/t2/e0beccda-…` 301s to the domain.
- [ ] Page source has no `noindex`. It drops automatically once `custom_domain` is set (`lib/seo.ts`).
- [ ] Old Squarespace URLs return 301 to their new pages. Spot-check `/meet-josie` (to `/about`), `/get-started` (to `/contact`), `/our-partners` (to `/book-hotel`), `/news/2018/12/4/exploring-napa-and-sonoma-the-duvine-way` (to `/`). The full map is `legacyRedirects` in `sites/relaxury/content.ts`. It covers every URL in her Squarespace sitemap as of 2026-12-08. These redirects only run on her own domain, so they cannot be tested before step 3.
- [ ] `/destinations`, `/find-cruise` and the other blocked sections return 404.
- [ ] Send a test email to josie@relaxury.travel and confirm it arrives.
- [ ] Create her GA4 property and set `ga_measurement_id`.
- [ ] Add the domain to Search Console and submit `/sitemap.xml`.
- [ ] She cancels Squarespace only after the site and her email are confirmed working.
