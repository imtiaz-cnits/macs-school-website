# Website Management — Phase 1B Implementation & Verification Report (`macs-school-website`)

**Date:** 2026-12-10  
**Project:** `D:\Running Works\04. Clients Back-end Projects - 2025\PHP - Laravel\MACS School\macs-school-website` (Next.js `16.5.1` App Router / React `19.3.1` / TypeScript `6.0.3` / Tailwind CSS `4.3.5`)  
**Scope:** Connect live **Notices** and **News & Events** from Phase 1A (`macs-school`) via Server-to-Server BFF, same-origin `/api/media/[...path]` binary proxy, and Next.js 16 signed `POST /api/revalidate` webhook — with zero UI redesign and zero ERP route/domain leakage.  
**Project 1 (`macs-school`):** Strictly untouched (`0` edits).

---

## 1. Guardrail Compliance Checklist

- [x] **Project 2 Only:** Zero files touched in `macs-school`.
- [x] **Strictly Notices & News/Events Only:** Wired ONLY `GET /api/v1/website/notices`, `GET /api/v1/website/events`, `GET /api/v1/website/media/{notices|events}/{path}`, and `POST /api/revalidate`. No other CMS modules touched.
- [x] **Zero UI Redesign & `AGENTS.md` Compliance:** `index.html` and `src/app/globals.css` completely untouched; zero custom CSS, zero custom DOM JS, and existing layout/styling/typography/components preserved verbatim.
- [x] **Zero ERP Route / Domain / Secret Leakage:** Removed `NEXT_PUBLIC_API_BASE_URL` and `fetchFromApi()` from `src/lib/api.ts`; zero `NEXT_PUBLIC_*` ERP vars; zero client components import server ERP modules; all rendered media/PDF URLs use same-origin `/api/media/...`.
- [x] **Git Hygiene:** Pre-existing `package-lock.json` diff untouched; zero stray root scripts; no `git commit` / `git push` run.

---

## 2. File Inventory (`macs-school-website`)

### Modified Existing Files (7)
| File | Purpose |
|---|---|
| `next.config.ts` | Added `images.qualities: [75, 85]` (fixes Next.js 16 strict quality check for `OptimizedImage` `quality={85}`), lowered `minimumCacheTTL` to `86400`, added HTTP security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy`) |
| `src/types/index.ts` | Added optional `attachmentName?: string` on `NoticeItem` and optional `mediaUrl?: string` on `NewsEventItem` |
| `src/lib/api.ts` | Removed `NEXT_PUBLIC_API_BASE_URL` and dead `fetchFromApi()`; updated `triggerResourceDownload()` to allow same-origin `/api/media/(notices|events)/...` (appending `?download=1`) and validated `https://` URLs with safe demo fallback |
| `src/app/page.tsx` | Converted to async Server Component (`export const revalidate = 300`) fetching `Promise.all([getPublicNotices(), getPublicEvents()])` and passing typed props into `<NewsAndNoticeSection />` |
| `src/app/notices/page.tsx` | Converted to async Server Component (`export const revalidate = 300`) fetching `Promise.all([getPublicNotices(), getPublicEvents()])` and passing typed props into `<NoticePageClient />` |
| `src/components/sections/NewsAndNoticeSection.tsx` | Added optional `notices` / `events` props (defaulting to `NOTICES_DATA` / `NEWS_EVENTS`), safe empty-events handling, and attachment filename passthrough — zero visual changes |
| `src/components/sections/NoticePageClient.tsx` | Added optional `notices` / `events` props (defaulting to `NOTICES_DATA` / `NEWS_EVENTS`), null-safe `fileSize` / `details` / `attachmentName` handling, and empty-events guard — zero visual changes |

### Created Files (7)
| File | Purpose |
|---|---|
| `.env.example` *(gitignored by `.env*` rule)* | Documented server-only env placeholders: `MACS_ERP_API_URL`, `MACS_ERP_API_TOKEN`, `MACS_ERP_HMAC_SECRET`, `MACS_REVALIDATE_SECRET` |
| `src/lib/server/websiteSecurity.ts` | Pure Node crypto/validation helpers: `signErpRequest()` (canonical HMAC-SHA256 matching Laravel `AuthenticateWebsiteApi`, stripping query string from signed path), `validateMediaRequestPath()`, `normalizeAllowedMediaMime()` (blocks SVG), `buildSafeMediaProxyUrl()`, `verifyRevalidateWebhook()` (`timingSafeEqual`, ±120s window), `filterRevalidatePayload()` (tag & path allowlists) |
| `src/lib/server/erpClient.ts` | Server-only signed ERP client (`fetchErpJson` with `5s` timeout + Next.js ISR tags & graceful `null` fallback; `fetchErpMedia` with `8s` timeout + `cache: "no-store"`) |
| `src/lib/server/websiteContent.ts` | Typed server loaders `getPublicNotices()` (`tags: ["notices"]`) & `getPublicEvents()` (`tags: ["events"]`), mapping `mediaKey` strictly to same-origin `/api/media/...` and falling back to `NOTICES_DATA` / `NEWS_EVENTS` only when ERP is unconfigured or unreachable |
| `src/app/api/media/[...path]/route.ts` | Same-origin binary media proxy validating buckets (`notices` PDF only, `events` JPG/PNG/WebP only; SVG & traversal rejected with JSON `404`), streaming with `X-Content-Type-Options: nosniff`, `Cache-Control: public, max-age=31536000, immutable`, and `inline`/`attachment` PDF disposition (`?download=1`) |
| `src/app/api/revalidate/route.ts` | Signed Laravel → Next.js webhook verifying `X-MACS-Webhook-Timestamp` (±120s) + `X-MACS-Webhook-Signature`, allowlisting tags (`notices`, `ticker`, `events`) & paths (`/`, `/notices`), and calling Next.js 16 `revalidateTag(tag, { expire: 0 })` (`mode: "expire"`) or `revalidateTag(tag, "max")` (`mode: "max"`) + `revalidatePath()` |
| `tests/websiteSecurity.test.mjs` | Node native test suite verifying canonical signing, media security, and webhook HMAC verification |

### `git status --short` (`macs-school-website`)
```text
 M next.config.ts
 M package-lock.json              (pre-existing diff, untouched)
 M src/app/notices/page.tsx
 M src/app/page.tsx
 M src/components/sections/NewsAndNoticeSection.tsx
 M src/components/sections/NoticePageClient.tsx
 M src/lib/api.ts
 M src/types/index.ts
?? src/app/api/media/
?? src/app/api/revalidate/
?? src/lib/server/
?? tests/
?? website_management_phase1b_report.md
```
*(Note: `.env.example` exists on disk and is ignored by `.gitignore`'s `.env*` rule.)*

---

## 3. Verification Gate Results

| Check | Command | Result |
|---|---|---|
| **Security & Contract Tests** | `node --test tests/websiteSecurity.test.mjs` | **3 / 3 passed, 0 failed** (`14ms`) |
| **TypeScript Typecheck** | `npx tsc --noEmit` | **0 errors** |
| **ESLint** | `npm run lint` | **0 errors, 0 warnings** |
| **Production Build** | `npm run build` (Next.js 16.5.1 Turbopack) | **Compiled & generated 8/8 pages cleanly** (`/` & `/notices` ISR `5m`; `/api/media/[...path]` & `/api/revalidate` dynamic; zero `images.qualities` warnings) |
| **Client Leakage Scan (`src/`)** | Grep `NEXT_PUBLIC_API_BASE_URL` across `src/` | **0 matches** |
| **Client Import Isolation** | Grep `erpClient\|websiteContent\|MACS_ERP_API\|MACS_REVALIDATE\|/api/v1/website` across all 36 `"use client"` files | **0 matches** |
| **Production Bundle Scan (`.next/static/`)** | Grep all ERP env names & `/api/v1/website` across built browser JS chunks | **0 matches** |

---

## 4. Local End-to-End Test Checklist (ERP `:8000` + Next.js `:3000`)

1. **Generate 3 matching 64-char hex secrets** and add them to both env files (never use `NEXT_PUBLIC_`):
   - `macs-school/.env`:
     ```env
     WEBSITE_API_TOKEN=<secret_1>
     WEBSITE_API_HMAC_SECRET=<secret_2>
     WEBSITE_REVALIDATE_URL=http://127.0.0.1:3000/api/revalidate
     WEBSITE_REVALIDATE_SECRET=<secret_3>
     ```
     Then run `php artisan config:clear` inside `macs-school`.
   - `macs-school-website/.env.local`:
     ```env
     MACS_ERP_API_URL=http://127.0.0.1:8000
     MACS_ERP_API_TOKEN=<secret_1>
     MACS_ERP_HMAC_SECRET=<secret_2>
     MACS_REVALIDATE_SECRET=<secret_3>
     ```
2. **Start both servers:**
   - ERP: `php artisan serve --host=127.0.0.1 --port=8000` (inside `macs-school`)
   - Website: `npm run build && npm run start` (or `npm run dev`) on `http://127.0.0.1:3000` (inside `macs-school-website`)
3. **Verify live vertical slice:**
   - Log into ERP (`http://127.0.0.1:8000`) → `Website Management` → `Notices`: publish a bilingual notice with a PDF attachment (try both normal and `Urgent`).
   - Open `http://127.0.0.1:3000/` and `http://127.0.0.1:3000/notices`: confirm the live notice appears immediately (via `POST /api/revalidate`), click **Download** and confirm the PDF loads strictly from `http://127.0.0.1:3000/api/media/notices/...` with **zero** `127.0.0.1:8000` or `/api/v1/website` requests in browser DevTools Network tab.
   - Publish a bilingual event in `Website Management` → `News & Events`: confirm instant update on `/` and `/notices`.
   - Unpublish or delete the notice in ERP: confirm immediate removal from the public website via `mode: "expire"`.
