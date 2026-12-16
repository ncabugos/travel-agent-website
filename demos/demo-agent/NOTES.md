# Eden demo

- URL: `/frontend/demo-agent`
- Template: `frontend`

## What is here

- `agent.ts`: the profile. It uses Eden For Your World's real name and contact details.

## What is not here

- **The content.** Team, testimonials, press, hero slides and images come from `sites/eden/content.ts` through `showsEdenContent()`. This demo shows a real client's content.
- **The pages.** The shared `frontend` template: `app/frontend/[agentId]/`, `components/home/`, `components/layout/`.

## Open items

- This demo shows Eden's real team, testimonials, press and phone number. Options: keep it, retire it and link the homepage card to edenforyourworld.com, or give it made-up content.
- It is also the profile every site falls back to when no database is configured (`lib/suppliers.ts`).
- The slug `demo-agent` is a legacy name. Renaming it changes a public URL and stored blog targeting.
