# Client websites

One folder per client website. Everything outside `sites/` and `public/sites/` is the Elite Advisor Hub platform, including the demo sites.

| Folder | Client | Domain | Account id | Template |
| --- | --- | --- | --- | --- |
| `relaxury/` | Relaxury Travel by Josie (Josie Schiavone) | not launched | `e0beccda-862c-413d-a988-757344261ea7` | t2, `bespoke_layout = relaxury` |

Still to move here (see `tasks/site-folders.md`): Wine & Wellness Travel, Eden For Your World.

## What a site folder holds

```
sites/<name>/
  content.ts      copy, image paths, settings
  pages/          one file per page
  components/     nav, footer and other parts only this site uses
  actions/        form submissions
  styles.css
  NOTES.md        plan, history, open items
public/sites/<name>/   photos (JPG) and logos (PNG)
```

## Two things that live elsewhere

- Route files stay in `app/`. Each has a short branch that loads the page from `sites/<name>/pages/`.
- Name, email, phone and social links come from the client's row in the `agents` table.

## Starting a new client site

1. Create `sites/<name>/` and `public/sites/<name>/`.
2. Set `agents.bespoke_layout` to `<name>` and branch on that value, never on the account id or URL.
3. Add a row to the table above.
