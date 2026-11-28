# SKIEESTORE V2

Next.js App Router + TypeScript + Tailwind CSS + Lucide React + Supabase JS.

## Local setup

1. Install dependencies: `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Set the existing Supabase project's URL and anon/publishable key.
4. Run `npm run dev`.

The public catalog reads the existing tables `xpaypoint_games`, `xpaypoint_products`, and `xpaypoint_flash_sales`. No database schema or Auth changes are made. When the public Supabase environment variables are absent, the homepage uses a small local catalog fallback and the detail page remains viewable without purchasable products.

Never expose a Supabase service-role key in browser code or any `NEXT_PUBLIC_*` variable.

## Cloudflare Pages

- Framework preset: **Next.js**
- Production branch: `main`
- Build command: `npx @cloudflare/next-on-pages@1`
- Build output directory: `.vercel/output/static`
- Compatibility flag: `nodejs_compat`

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Cloudflare Pages environment variables for both Production and Preview. Use only the public anon/publishable key. The build adapter is also available as `npm run pages:build`.

## Current checkout boundary

The top-up page reads active products and any currently active flash-sale price. The payment method selector and purchase button are UI only; no order creation, payment gateway request, or supplier fulfillment is triggered yet.
