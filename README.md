# Unknown Movement — Launch Website

A minimal endurance wear house built around taste, craft, and movement.
Cycling first. Endurance always. EST 2025.

Built from the three brand documents:

1. **Brand Story & Manifesto** — the emotional foundation
2. **Website Content Blueprint** — page-by-page copy and UX direction
3. **The Movement Manual** — brand bible, identity rules, ritual system

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **Tailwind CSS v4** (CSS-first `@theme` tokens)
- **Supabase** (Postgres + RLS) — catalog, orders, and community capture
- **next/font** — Anton (display), Inter (body), IBM Plex Mono (technical labels)

## Run it

```bash
npm install
cp .env.example .env.local   # fill in your Supabase project values
npm run dev                  # http://localhost:3000
npm run build                # production build
```

Without Supabase credentials the site still runs, serving the built-in
launch catalog from `lib/data.ts`. Forms and checkout need the backend.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Apply the migrations in `supabase/migrations/` **in filename order**:
   - With the CLI: `supabase link --project-ref <ref>` then `supabase db push`
   - Or paste each file into the dashboard SQL Editor and run
     `..._initial_schema.sql` first, `..._seed_catalog.sql` second.
3. Copy `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   from Project Settings → API into `.env.local`.

### How the backend is shaped

- **Catalog** (`drops`, `products`, `product_variants`, `notes`) — public
  read via RLS; writes only from the dashboard or service role. Catalog
  reads are ISR-cached for 5 minutes (cache tag: `catalog`).
- **Capture** (`drop_list_signups`, `contact_messages`,
  `unknown_hour_signups`) — insert-only for the public. Nothing can be
  read back through the API.
- **Orders** (`orders`, `order_items`) — no direct public access.
  Checkout goes through the `place_order()` security-definer function:
  every line is priced from the database (never the client), per-size
  stock is decremented atomically, and a product whose last variant
  empties is marked sold out. Moments, not collections.

## Admin panel

A quiet back room at `/admin`, protected by `ADMIN_PASSWORD` (set it in
`.env.local`; sessions are signed, HTTP-only cookies). It talks to Supabase
with `SUPABASE_SERVICE_ROLE_KEY` — server-side only, never sent to the
browser.

| Page | What it does |
| --- | --- |
| `/admin` | Dashboard — revenue, orders, pending count, drop-list size, new enquiries, low-stock alerts |
| `/admin/orders` | Every order with items and shipping; filter by status; one-click pending → paid → fulfilled (or cancel/reopen) |
| `/admin/enquiries` | Contact messages (new → read → replied → archive), Unknown Hour join/lead signups, and the drop list |
| `/admin/catalog` | Per-size stock editing and sold-out toggles — changes reach the storefront within moments |

### Not wired yet (intentional extension points)

- **Payments** — orders land with status `pending`; connect Stripe (or
  similar) and flip status to `paid` from a webhook.
- **Order emails** — send confirmations from a Supabase Edge Function or
  an email API (Resend, Postmark) after `place_order` succeeds.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home — the brand world and first impression |
| `/philosophy` | "Taste. Not fashion." — manifesto, brand lines |
| `/drops` | "Moments, not collections." — current drop + archive |
| `/drops/[slug]` | Drop chapter — mood, story, grid, details, fit guide |
| `/craft` | "Nothing is accidental." — hem, stitches, panels, fit, fabric, branding |
| `/women` | "Built independently. Never adapted." |
| `/unknown-hour` | The ritual — rules, structure, community, join/lead signup |
| `/endurance` | "Cycling first. Endurance always." — category architecture |
| `/manual` | The Movement Manual — positioning, language rules, logo system, palette, photography rules, approval test |
| `/notes` | Notes From The Road — the editorial journal |
| `/notes/[slug]` | Journal entry |
| `/shop` | Simple product access, secondary in feeling |
| `/shop/[slug]` | Product template — story, fit, details, size selection, add to cart |
| `/cart` | The cart |
| `/checkout` | Guest checkout — records the order via `place_order()` |
| `/checkout/confirmation` | Order confirmed, quietly |
| `/contact` | Quiet inbox — real contact form |

## Design tokens (from The Movement Manual)

| Token | Hex | Meaning |
| --- | --- | --- |
| Black | `#000000` | authority, silence, discipline |
| Bone | `#F6F2EA` | warmth, editorial calm, premium softness |
| Stone | `#D8D2C8` | road, dust, concrete, architecture |
| Deep Navy | `#111827` | night rides and technical depth |
| Forest Olive | `#566052` | earth, endurance, quiet nature |
| Signal Accent | `#CCFF00` | used rarely — controlled impact only |

## Content

The live catalog is served from Supabase (`lib/catalog.ts`), with
[`lib/data.ts`](lib/data.ts) as the built-in fallback and the source of the
seed migration. Photography is placeholder imagery from Unsplash (dawn
roads, quiet details, coffee after effort — per the photography rules).
Replace it before launch by updating the image URLs in the `products`,
`drops`, and `notes` tables (and `lib/data.ts` to keep the fallback in step).

> Stay quiet. Stay precise. Stay unknown enough to keep moving.
