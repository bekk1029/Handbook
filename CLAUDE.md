# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # Install dependencies
npm run dev       # Start dev server at http://localhost:3000
npm run build     # Production build
npm run start     # Run production build
npm run migrate   # Upload screenshots to Supabase Storage and seed the issues table
```

No test runner is configured.

## Architecture

This is a Next.js 14 app (App Router) with Supabase as the backend. It is an internal IT Support Handbook — a searchable, tabbed reference of known issues with problem/solution/cause/screenshots.

**Data flow:**
- `app/page.js` — async Server Component; fetches all issues from Supabase ordered by `tab` then `sort_order`, passes them to the client component. `revalidate = 0` means no caching — every page load hits Supabase.
- `app/Handbook.js` — `"use client"` component; owns all UI state (active tab, expanded card, search). Filters issues client-side.
- `lib/supabase.js` — single shared Supabase client using `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` env vars; falls back to hardcoded values if env vars are absent.

**Database (`schema.sql`):**
Single table `issues` with columns: `id`, `tab` (integer 1–3), `title`, `category`, `problem`, `solution`, `cause`, `note`, `image_urls` (text[]), `sort_order`, `created_at`. RLS is enabled with open policies (anon key can read/write everything — intentional for internal use).

**Tabs:** Issues are grouped into 3 tabs defined by `TAB_LABELS` in `Handbook.js`:
- Tab 1: Хуулга / Данс / Хүү
- Tab 2: Нууц / Харилцагч
- Tab 3: Зээл батлах алдаа

**Categories** each have a color scheme defined in `categoryColors` in `Handbook.js`. Adding a new category requires adding an entry there.

**Migration script (`scripts/migrate.mjs`):** Uploads all `.png` files from `screenshots/` to the `screenshots` Supabase Storage bucket, then wipes and re-inserts the full `issues` dataset with image URLs. The issue data is hardcoded in `buildIssues()` — to add/edit issues without code changes, use Supabase Dashboard → Table Editor instead.

## Environment

Copy `.env.local.example` to `.env.local` and set:
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```
The Supabase project also requires a public `screenshots` Storage bucket created manually via Dashboard.
