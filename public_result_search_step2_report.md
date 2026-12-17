# Step 2 Verification Report (`macs-school-website`) — Live Public Dynamic Result Search & Same-Origin Official Academic Progress Report PDF Modal

> **Repository:** `D:\Running Works\04. Clients Back-end Projects - 2025\PHP - Laravel\MACS School\macs-school-website`
> **Scope:** Project 2 (`macs-school-website`) Frontend & BFF ONLY — Zero edits in `macs-school`, zero changes to guarded files (`index.html`, `src/app/globals.css`, `src/app/layout.tsx`, `package-lock.json`, `.env.local`, `src/app/api/media/[...path]/route.ts`), zero `git commit`/`git push`.
> **Date:** 2026-12-13

---

## 1. Exact Created & Modified Files (`git status --short`)

### Created (`3` files)
1. `src/types/publicResults.ts` — Strict TypeScript contracts (`PublicResultSectionOption`, `PublicResultClassOption`, `PublicResultExamOption`, `PublicResultSessionOption`, `PublicResultFiltersData`, `PublicResultPdfPreview`).
2. `src/lib/server/publicResults.ts` — Server-only ISR fetcher `getPublicResultFilters()` calling `GET /api/v1/website/results/filters` with `tags: ["results-filters"]`, `revalidate: 300`, returning an empty fallback on unconfigured/offline ERP (zero demo student fallback).
3. `src/app/api/results/report/route.ts` — Same-origin `POST /api/results/report` BFF (`export const dynamic = "force-dynamic"`), enforcing `isSameOriginMutation`, hidden honeypot `website_hp`, input validation (`normalizeResultIdentifier`), `X-Forwarded-Client-IP` forwarding, `requestErpBinary` (`20s` timeout), strict `application/pdf` MIME check + stream cancellation on invalid media, sanitized `Content-Disposition` filename, `Retry-After` / `retryAfterSeconds` passthrough on `429`, and `Cache-Control: private, no-store, no-cache, must-revalidate` on every response.

### Modified (`17` files)
1. `src/lib/server/websiteSecurity.ts` — Added `"results-filters"` to `ALLOWED_REVALIDATE_TAGS`, plus `normalizeResultIdentifier()` (Bangla `০–৯` → `0–9`) and `sanitizePdfFilename()` (blocks traversal/header injection).
2. `src/lib/server/erpClient.ts` — Added `requestErpBinary()` (`cache: "no-store"`, HMAC-signed `POST`, `X-Forwarded-Client-IP`, `20s` timeout, `application/pdf` content-type validation + error body parsing).
3. `next.config.ts` — Added `/api/results/:path*` no-store + `nosniff` security header rule.
4. `src/components/ui/SearchableSelect.tsx` — Added backward-compatible `disabled?: boolean` and bilingual `emptyText` support.
5. `src/components/ui/Modal.tsx` — Extended `maxWidth` with `"4xl"` and `"5xl"` for comfortable desktop A4 PDF viewing.
6. `src/app/page.tsx` — Added `getPublicResultFilters()` to existing `Promise.all([...])` and passed `resultFilters` to `<ResultSearchSection />` while preserving `export const revalidate = 300` (static ISR).
7. `src/components/sections/ResultSearchSection.tsx` — Replaced 4 hardcoded category tabs, stale classes/years, Roll `"101"` default, and `RESULTS_DB["101"]` silent fallback with live published term pills, cascading Class + conditional Section (auto-shown only when `> 1` section exists, e.g., Class Eight `Section A`/`Section B`), Roll Number or Student ID input, anti-bot honeypot, inline bilingual error alerts (`404`/`409`/`422`/`429`/`503`), calm empty state when `0` exams are published, and strict `URL.revokeObjectURL` cleanup.
8. `src/components/modals/ResultMarksheetModal.tsx` — Replaced legacy HTML transcript modal with hybrid `maxWidth="5xl"` **Official Academic Progress Report PDF Modal** (Desktop embedded `blob:` `<iframe>` + **Download PDF**, **Open in New Tab**, **Print**; Mobile official ready-card with full-width Download & Open buttons).
9. `src/data/siteData.ts` — Removed fake `RESULTS_DB` (`Tanvir Ahmed`, `Nusrat Jahan Mim`), `RESULT_CATEGORY_ITEMS`, `RESULT_CLASSES`, `RESULT_YEARS`, and `"ডেমো: 101 বা 102"` label copy.
10. `src/types/index.ts` — Removed unused legacy `ResultCategoryKey`, `SubjectMark`, `StudentResult`, `MarksheetViewData`.
11. `src/context/SiteUIContext.tsx` — Removed unused `activeResultCat`, `setActiveResultCat`, `marksheetData`, `openMarksheetModal`, `closeMarksheetModal`.
12. `src/components/modals/GlobalModals.tsx` — Removed global `<ResultMarksheetModal />` (now cleanly mounted locally in `ResultSearchSection` for zero global re-renders and tight Blob URL lifecycle management).
13. `src/components/layout/MainContentWrapper.tsx` — Removed legacy `marksheetData` print-hide coupling.
14. `src/components/layout/MainNavbar.tsx` — Reconciled desktop "ফলাফল / Results" dropdown to **Result Search** (`/#result-search-section`), **SSC Success** (`/#ssc-success`), and **Student Portal** (`/portal` or `/login`).
15. `src/components/layout/MobileNavDrawer.tsx` — Reconciled mobile "ফলাফল / Results" accordion to the same 3 clean destinations.
16. `src/components/sections/ContactPageClient.tsx` — Updated FAQ answer to match the live published term + class + conditional section + Roll/Student ID PDF search.
17. `tests/websiteSecurity.test.mjs` — Added tests for `"results-filters"` revalidation tag allowlist, `normalizeResultIdentifier()`, and `sanitizePdfFilename()`.

---

## 2. Verification Gate Results

| Check | Result |
| :--- | :--- |
| `node --test tests/websiteSecurity.test.mjs tests/studentPortalSecurity.test.mjs` | **`12/12` passed (`0` failed)** |
| `npx tsc --noEmit` | **`0` errors** |
| `npm run lint` (`eslint .`) | **`0` errors, `0` warnings** |
| `npm run build` (`next build` 16.5.1 Turbopack) | **Compiled cleanly in `2.2s`** — `/` (`○ Static, 5m ISR, 1y expire`), `/notices` (`○ Static, 5m ISR, 1y expire`), `/api/results/report` (`ƒ Dynamic`) |
| Zero-Leakage Scan (`.next/static/` & all `"use client"` files in `src/`) | **`0` hits** for `macs.injaazh.com`, `/results/generate`, `/api/v1/website`, `RESULTS_DB`, `Nusrat Jahan Mim`, `MACS_ERP_API_TOKEN`, `MACS_ERP_HMAC_SECRET`, `MACS_REVALIDATE_SECRET` *(note: `"Tanvir Ahmed"` only remains as a generic name-input placeholder in untouched `AdmissionModal.tsx` L114/L260 & `ContactPageClient.tsx` L423)* |
| Guarded Files Diff (`index.html`, `globals.css`, `layout.tsx`, `package-lock.json`, `api/media/[...path]/route.ts`) | **`0` diffs** |

---

## 3. Local End-to-End Test Checklist (Before Git Commit & Deployment)

1. **Start both servers locally:**
   ```powershell
   # Terminal 1 (macs-school):
   php artisan serve --host=127.0.0.1 --port=8000

   # Terminal 2 (macs-school-website):
   npm run build
   npm run start
   ```
2. **Verify Live Filters & Fail-Closed Publication:**
   - Open `http://localhost:3000/#result-search-section` and verify ONLY exams/classes published in ERP **Website Management → Published Results** appear (unpublished `Annual Exam 2026` is absent).
   - Select a single-section class (e.g. `Play`) → Section dropdown stays hidden; select `Class Eight` (when published) → `Section A` / `Section B` dropdown appears automatically.
3. **Verify Official PDF Preview, Download & Print:**
   - Enter a valid Roll Number (ASCII `1` or Bangla `১`) or Student ID (e.g. `24120P00057`) and click **ফলাফল দেখুন**.
   - Verify the request goes strictly to `POST http://localhost:3000/api/results/report` (DevTools Network tab — zero `127.0.0.1:8000` or ERP URLs), returns `200 application/pdf` with `Cache-Control: private, no-store`, and opens the **Academic Progress Report** PDF inside the modal with working **PDF ডাউনলোড করুন**, **নতুন ট্যাবে খুলুন**, and **প্রিন্ট করুন** buttons.
   - Enter an invalid roll (e.g. `9999`) → verify inline bilingual `404` alert (NO silent Roll `101` fallback!).
4. **Verify Instant Cache Revalidation Webhook:**
   - Publish or unpublish a class in ERP `http://127.0.0.1:8000/website/results`, then refresh `http://localhost:3000/` → verify the class appears/disappears immediately in the homepage dropdowns.
