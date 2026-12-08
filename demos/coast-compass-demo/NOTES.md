# Coast & Compass Travel demo

- URL: `/t2/coast-compass-demo`
- Template: t2, growth tier

## What is here

- `agent.ts`: the profile.
- `content.ts`: the home page copy (hero, value statement, service cards, advisor stats, testimonials) and the `PersonaHomeContent` type that describes it.

## What is not here

- **The pages.** The standard t2 home page reads `content.ts` through the `PERSONA_CONTENT` map in `app/t2/[agentId]/page.tsx`.
- **Theme.** The Bodoni Moda font and the light lead form are set by `coast-compass-demo` branches in `app/t2/[agentId]/layout.tsx`.

Moved here 2026-12-07 from `app/t2/[agentId]/page.tsx`. No visible change.
