# Demo sites

One folder per demo site. Demos are Elite Advisor Hub marketing content. They are rendered from the files here, not from rows in the `agents` table.

Client websites live in `sites/`. See `sites/README.md`.

| Folder | Demo | URL | Template | Tier shown |
| --- | --- | --- | --- | --- |
| `demo-agent/` | Eden demo | `/frontend/demo-agent` | frontend | custom |
| `t2-demo/` | Vista (Luxury Travel Co.) | `/t2/t2-demo` | t2 | starter |
| `ytc-demo/` | Your Travel Center | `/t2/ytc-demo` | t2 | agency |
| `coast-compass-demo/` | Coast & Compass Travel | `/t2/coast-compass-demo` | t2 | growth |
| `lido-collective/` | The Lido Collective | `/t2/lido-collective` | t2 | agency |
| `t3-demo/` | Meridian Travel | `/t3/t3-demo` | t3 | starter |
| `casa-solis/` | Casa Solis | `/t4/casa-solis` | t4 | custom |

## What a demo folder holds

```
demos/
  registry.ts        the list of demos (slug, label, template)
  agents.ts          slug to profile
  <slug>/
    agent.ts         the demo's profile: name, contact details, tier
    content.ts       copy and lists only this demo uses
    advisors.ts      advisor list, for agency demos
    pages/           page bodies only this demo uses
    components/      parts only this demo uses
    NOTES.md         what is here, what is not
```

Most demos have only `agent.ts`. Lido and Your Travel Center have their own pages and components.

## Rules

- Slugs do not change. They are public URLs and are stored in `blog_posts.target_demo_slugs`.
- `registry.ts` imports nothing. The admin post editor and every site layout load it.
- `demos/` may import from the templates, `lib/` and `sites/eden`. Nothing in `sites/` imports from `demos/`.
- Route files stay in `app/`. Each keeps a short branch that loads the page from `demos/<slug>/pages/`.
- Images stay where they are: `public/demos/` and `public/assets/ytc/`.

## Two things that live elsewhere

- Meridian and Casa Solis copy is written into the t3 and t4 templates, including the agency name in page titles and About pages. Vista is the plain t2 template with general copy. See "Not in this plan" in `tasks/demo-consolidation.md`.
- The demo thumbnails on the Elite Advisor Hub homepage are in `public/demos/`. They belong to the homepage, not to a demo site.

## Adding a demo

1. Create `demos/<slug>/agent.ts`.
2. Add the slug to `registry.ts` and `agents.ts`.
3. Add a row to the table above and a `NOTES.md`.
