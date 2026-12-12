<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- The document is `lang="fa" dir="rtl"`; use RTL-aware layout and Farsi Dari copy. Why: the whole site is Persian.
- Shared site chrome and reusable blocks live in `src/components/site/`; header and footer are rendered once in `src/routes/__root.tsx`. Why: every page reuses them.
- Everything the owner may change later (WhatsApp number and messages, price, discount, instructor, videos, student media, chapter titles, VIP info slots) is read from `src/lib/site-config.ts`; pages never hard-code these. Why: the owner asked for all of it to stay editable in one place.
- Price maths, WhatsApp link building and digit formatting are pure functions in `src/lib/site-rules.ts`, covered by `src/test/site-rules.test.ts`. Why: these are business rules.
- Long-form copy lives in `src/content/*.ts` as typed data; route files only render it. Why: keeps texts editable without touching layout.
- Unconfirmed content is a `null` slot rendered as a visible "coming soon" placeholder, never invented text. Why: owner forbids invented facts.
- Brand colours beyond shadcn defaults are the `nav`, `ink`, `gold-deep` tokens and gold gradient utilities in `src/styles.css`. Why: keeps components free of hard-coded colours.
- Owner-uploaded media goes through `lovable-assets` pointers in `src/assets/*.asset.json`; generated images stay as normal files there. Why: keeps the repo light.
- Routes use flat dot naming (`vip-course.index.tsx`, `vip-course.benefits.tsx`) with no parent layout file. Why: one convention per project.

