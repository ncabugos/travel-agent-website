# Client websites

One folder per client website. Everything outside `sites/` and `public/sites/` is the Elite Advisor Hub platform. Demo sites live in `demos/`; see `demos/README.md`.

| Folder | Client | Domain | Account id | Template |
| --- | --- | --- | --- | --- |
| `relaxury/` | Relaxury Travel by Josie (Josie Schiavone) | not launched | `e0beccda-862c-413d-a988-757344261ea7` | t2, `bespoke_layout = relaxury` |
| `wine-and-wellness/` | Wine & Wellness Travel | wineandwellnesstravel.com | `14385e4b-7dbe-4642-88b8-1a1a0279f5d2` | t2, `bespoke_layout = wwt` |
| `eden/` | Eden For Your World (John Oberacker) | edenforyourworld.com | `2e18df43-171a-4565-b840-aade259cab69` | `frontend` (shared template; folder holds content only) |

Eden's images stay at `public/assets/eden/` and `public/media/eden/`. See `eden/NOTES.md`.

## What a site folder holds

```
sites/<name>/
  content.ts      copy, image paths, settings
  pages/          one file per page
  components/     nav, footer and other parts only this site uses
  actions/        form submissions
  styles.css
  NOTES.md        plan, history, open items (longer notes go in notes/)
public/sites/<name>/   photos (JPG) and logos (PNG)
```

## Two things that live elsewhere

- Route files stay in `app/`. Each has a short branch that loads the page from `sites/<name>/pages/`.
- Name, email, phone and social links come from the client's row in the `agents` table.

## Starting a new client site

1. Create `sites/<name>/` and `public/sites/<name>/`.
2. Set `agents.bespoke_layout` to `<name>` and branch on that value, never on the account id or URL.
3. Add a row to the table above.
