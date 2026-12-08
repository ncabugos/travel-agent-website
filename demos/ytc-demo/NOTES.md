# Your Travel Center demo

- URL: `/t2/ytc-demo`
- Template: t2, agency tier

## What is here

- `agent.ts`: the profile.
- `advisors.ts`: the advisor list for the Advisors pages.
- `pages/home.tsx`, `pages/about.tsx`: the home and About pages.
- `components/YTCPartnerTabs.tsx`: the partner logo tabs on the home page.

## What is not here

- **Theme.** Colours are set inline by a `ytc-demo` branch in `app/t2/[agentId]/layout.tsx`. `app/t2/globals-ytc.css` also holds a Your Travel Center theme, but no code file imports it.
- **Advisors pages.** `app/t2/[agentId]/advisors/` is shared t2 code with Your Travel Center copy in it.
- **Images.** `public/assets/ytc/`.

Moved here 2026-12-07 from `app/t2/[agentId]/`, `components/t2/` and `lib/agency-advisors.ts`. No visible change.
