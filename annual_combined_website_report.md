# Phase 2 Public Website Report (`macs-school-website`): Annual → Combined 3-Terms Publishing + Multi-Branch Dynamic Result Search

**Locked Options:** `1A` (Explicit `result_mode` + `branch_id`), `2A` (All active branches in `Select Branch`, clean empty-state for unpublished branches), `3B` (Direct PDF modal flow — zero JSON `/preview` route or on-screen marks table), `4A` (`Combined 3-Terms` / `সমন্বিত ফলাফল` badge on exam pill; Public Website scope only).

**Scope Status:** Strictly `macs-school-website` (`6` modified tracked files + this untracked report). **`macs-school` was NOT modified during Phase 2.** No `git commit` or `git push` was run.

---

## 1. Exact Modified Files (`git diff --stat`)

```text
 src/app/api/results/report/route.ts             |  44 ++++-
 src/components/modals/ResultMarksheetModal.tsx  | 106 +++++++++--
 src/components/sections/ResultSearchSection.tsx | 224 ++++++++++++++++++++++--
 src/data/siteData.ts                            |   7 +
 src/lib/server/publicResults.ts                 | 130 ++++++++++++--
 src/types/publicResults.ts                      |  25 +++
 6 files changed, 479 insertions(+), 57 deletions(-)
```

### Summary of Changes
1. **`src/types/publicResults.ts`** — Added `PublicResultMode` (`"single" | "combined"`), `resultMode` on both `PublicResultClassOption` and `PublicResultExamOption`, `PublicResultBranch`, `defaultBranchId` & `branches` on `PublicResultFiltersData` (retaining `sessions`), `PublicResultReportRequest` (`branchId?`), and `resultMode?` / `branchName?` on `PublicResultPdfPreview`.
2. **`src/lib/server/publicResults.ts`** — Normalized `defaultBranchId`, ALL `branches[]` (preserving unpublished branches such as `Ekdanto Branch` with `sessions: []`), and exam/class `resultMode`, with safe backwards-compatible fallback if a legacy payload omits `branches[]`. Preserved `fetchErpJson("/api/v1/website/results/filters", { tags: ["results-filters"], revalidate: 300 })` so `/` stays `5m` ISR static.
3. **`src/app/api/results/report/route.ts`** — Validated positive integer `branchId`, forwarded it in the signed ERP request to `POST /api/v1/website/results/report-pdf`, mapped `422 RESULT_BRANCH_REQUIRED` cleanly, and passed through ONLY sanitized headers (`Content-Type: application/pdf`, sanitized `Content-Disposition`, `Cache-Control: private, no-store`, `Pragma: no-cache`, `X-Content-Type-Options: nosniff`, `X-Result-Mode: single | combined`).
4. **`src/data/siteData.ts`** — Added bilingual `UI_LABELS.resultSearch` keys: `branchLabel`, `branchPlaceholder`, `combinedBadge`, and `branchEmptyState`.
5. **`src/components/sections/ResultSearchSection.tsx`** —
   - Added custom `<SearchableSelect id="inline-res-branch">` directly **before** `inline-res-class` with `BRANCH_LABEL_BN` (`Jalalpur Branch` → `জালালপুর শাখা`, `Ekdanto Branch` → `একদন্ত শাখা`, raw ERP name fallback for future branches).
   - Cascaded `branch → session → exam → class → section`, defaulting to `defaultBranchId` (`Jalalpur Branch`).
   - Kept `Select Branch` visible and enabled when an unpublished branch (e.g., `Ekdanto Branch`) is selected, showing a clean bilingual empty-state card.
   - Balanced responsive grid: 1-col mobile, 2-col tablet (`sm`), `lg:grid-cols-4` desktop without section (`Branch | Class | Roll/ID | Button`), or balanced 2-row `lg:grid-cols-3` desktop with section (`Branch | Class | Section` on row 1, `Roll/ID (col-span-2) | Button` on row 2).
   - Added subtle `সমন্বিত ফলাফল` / `Combined 3-Terms` badge directly on exam pills where `exam.resultMode === "combined"`.
   - Sent `branchId` to `POST /api/results/report`, handled `RESULT_BRANCH_REQUIRED` bilingually, and resolved `resultMode` from `X-Result-Mode` (fallback: class → exam `resultMode`).
6. **`src/components/modals/ResultMarksheetModal.tsx`** — Accepted `resultMode` (default `"single"`) and optional `branchName`. For `"combined"`, displayed the `Combined 3-Terms` / `সমন্বিত ৩ টার্ম` badge, updated desktop banner + modal title + mobile PDF-ready card copy (`A4 Landscape`), and used `progress-report-combined-3terms-<id>.pdf` fallback filename. Kept `"single"` (`1st Term` / `2nd Term`) unchanged.

---

## 2. Verification Results

- **`npx tsc --noEmit`:** `0` errors (also verified `0` occurrences of `any` across all 5 modified TS/TSX files).
- **`npm run lint` (`eslint .`):** `0` errors, `0` warnings.
- **`node --test`:** **`12/12 passed`** (`2` suites, `0` failed, `252.6ms`).
- **`npm run build` (Next.js 16.5.1 Turbopack):** Clean production build — `/` remains **`○ (Static) Revalidate: 5m, Expire: 1y`**, `/notices` remains **`○ (Static) 5m 1y`**, `/api/results/report` is **`ƒ (Dynamic)`**.
  - *(Note: Build log emitted `[website-erp] Upstream request failed (404) for /api/v1/website/teachers`, which is unrelated to this phase and safely handled by fallback.)*
- **`.next/static/` Secret & ERP URL Leak Scan:** **`CLEAN: 0 leaks across 25 static asset files`** (`MACS_ERP_*`, `MACS_REVALIDATE_SECRET`, `macs.injaazh.com`, `127.0.0.1:8000`, `/api/v1/website/`, `/results/generate`).

---

## 3. Local End-to-End Test & Live Deployment Steps

### Local End-to-End Check
1. Start ERP (`macs-school` on `:8000`), open `/website/results`, select **`Jalalpur Branch`** + **`Annual Exam 2026`** (defaults to `Combined 3-Terms`), and publish a class (e.g., `Eight`).
2. Start Next.js (`macs-school-website`) and open `/#result-search-section`:
   - Confirm **`Select Branch`** renders **before** `Select Class` on desktop and mobile.
   - Confirm **`Jalalpur Branch`** shows `Annual Exam 2026` with **`সমন্বিত ফলাফল` / `Combined 3-Terms`** badge and streams the 1-page A4 Landscape Combined 3-Terms PDF inside `ResultMarksheetModal`.
   - Switch to **`Ekdanto Branch`** and confirm the clean empty-state notice appears with zero errors.
   - Toggle `বাংলা` / `EN` and confirm branch names, badges, labels, and modal copy update cleanly.

### Live Deployment Order
1. Deploy & migrate **`macs-school`** first (`php artisan migrate --force`, then `php artisan config:clear && php artisan view:clear && php artisan route:clear` or cache rebuild), keeping **only** the 15 scoped Phase 1 files staged (exclude `docs/*`, `PH411_FIX_01_02.patch`, `storage/fonts/installed-fonts.json`, and untracked `*.md` reports).
2. Deploy **`macs-school-website`** (the 6 modified files above), run `npm run build` + restart the Next.js service (e.g., PM2/aaPanel Node app).
3. Publish `Annual Exam 2026` for `Jalalpur Branch` from `/website/results` (auto-fires signed `results-filters` webhook to expire `/` cache).
