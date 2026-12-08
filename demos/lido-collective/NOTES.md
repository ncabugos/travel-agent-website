# The Lido Collective demo

- URL: `/t2/lido-collective`
- Template: t2, agency tier

## What is here

- `agent.ts`: the profile.
- `content.ts`: destinations and journal entries.
- `advisors.ts`: the advisor list.
- `pages/`: home, destinations, destination detail, advisors, find-cruise, plan-a-trip.
- `components/`: nav, mobile nav, contact block, advisors directory, partner network, press bar, Instagram mosaic, services, reveal animation.

## What is not here

- **Route files.** They stay in `app/t2/[agentId]/`. The `destinations` routes exist only for this demo and return 404 for any other site.
- **Nav and footer wiring.** A `lido-collective` branch in `app/t2/[agentId]/layout.tsx`.
- **Styles.** The Lido block in `app/t2/globals-t2.css`.
- **Logos.** `public/demos/the-lido-collective/`.
- **The original build plan.** `docs/lido-collective-plan.md`.

Moved here 2026-12-07 from `app/t2/[agentId]/`, `components/t2/`, the former `lib/lido-content.ts`, and `lib/agency-advisors.ts`. No visible change.
