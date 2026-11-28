# SKIEESTORE V2

Next.js App Router + TypeScript + Tailwind CSS + Lucide React + Supabase JS.

## Local setup

1. Install dependencies: `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from the existing Supabase project.
4. Run `npm run dev`.

The browser loads the catalog, game details, product list, and active flash-sale prices directly from the existing Supabase Data API. It reads `xpaypoint_games`, `xpaypoint_products`, and `xpaypoint_flash_sales`. No database schema or Auth changes are made. When public Supabase variables are absent, the homepage shows a small local fallback catalog.

Never expose a Supabase `service_role` or secret key in browser code or any `NEXT_PUBLIC_*` variable.

## Cloudflare Pages (static export)

- Framework preset: **Next.js (Static HTML Export)**
- Production branch: `main`
- Build command: `npm run pages:build`
- Build output directory: `out`

The Pages build enables Next.js static export through `CLOUDFLARE_PAGES_EXPORT=1`. The catalog and top-up detail are fetched in the browser, so the build does not need Supabase credentials and does not query Supabase during prerendering.

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Cloudflare Pages environment variables for both Production and Preview.

## Cloudflare Workers (OpenNext)

The Workers adapter is configured separately in `wrangler.workers.jsonc`.

- Build: `npm run workers:build`
- Local preview: `npm run workers:preview`
- Deploy: `npm run workers:deploy`

Set the same two public Supabase variables in the Worker environment. OpenNext runs the Next.js app using Cloudflare Workers static assets in `.open-next/assets`; the Worker entrypoint is `.open-next/worker.js`.

## Build checks

- `npm run build`: standard Next.js production build.
- `npx tsc --noEmit`: TypeScript check.
- GitHub Actions runs both checks on pushes and pull requests to `main`.

## Current checkout boundary

The top-up page reads active products and currently active flash-sale prices. The payment method selector and purchase button are UI only; no order creation, payment gateway request, or supplier fulfillment is triggered yet.
