# Student Portal — Section 1 Card Redesign & Published-Only Results Empty State (Step 2 Frontend) Report

**Date:** 2026-12-13  
**Project:** `macs-school-website` (Next.js 16.5.1 App Router)  
**Scope:** Guardian-friendly 2×2 card grid redesign for Section 1 (`Student Information`), crisp Present/Permanent address separation in A4 Profile Print helper, and reassuring published-only empty state for Section 3 (`Exam Result`). Zero edits made to `macs-school` (Laravel), `index.html`, `src/app/globals.css`, `src/app/layout.tsx`, `package-lock.json`, `.env.local`, or `src/app/api/*`.

---

## 1. Files Modified in Step 2 (`3` Source Files + `1` Untracked Report)

1. **`src/components/sections/StudentPortalDashboard.tsx`**
   - **Section 1 (`#section-info`) Redesign:**
     - Removed category filter pills (`সব তথ্য` / `ব্যক্তিগত ও একাডেমিক` / `পরিবার ও অভিভাবক` / `ঠিকানা ও পরিচয়পত্র`), search box (`infoSearch`), `infoCategory` state, `infoColumns` definition, `<ResponsiveTable>`, serial numbers, pagination bar, and now-unused Section 1 imports.
     - Kept Section 1 title bar with **Print Profile (`প্রোফাইল প্রিন্ট`)**, top Identity Hero Card (authenticated `/api/student/photo`, status badge, Student ID/Class/Section/Roll/Blood, and the 3 live KPI badges), and the **Academic History** sub-card intact.
     - Added a scannable **2×2 responsive card grid** (`grid-cols-1 lg:grid-cols-2 gap-4`) using pure Tailwind v4 utilities, existing `@theme` tokens, Lucide icons, and semantic `<dl>` rows:
       1. **ব্যক্তিগত তথ্য / Personal Details (`User`):** Full Name (EN), Full Name (BN), formatted Date of Birth, localized Gender, Blood Group rose pill badge, localized Religion.
       2. **একাডেমিক তথ্য / Academic Details (`GraduationCap`):** Student ID badge (`tabular-nums`), Class & Section, Class Roll, Shift, Campus & Branch, Academic Session.
       3. **পরিবার ও অভিভাবক / Family & Guardian (`Users`):** Father's Name (EN/BN), Mother's Name (EN/BN), Guardian Name, masked Emergency & SMS Mobile with bilingual SMS helper note underneath.
       4. **ঠিকানা ও পরিচয়পত্র / Address & Identity (`MapPin`):** Present Address, Permanent Address (cleanly displays *"বর্তমান ঠিকানার অনুরূপ"* / *"Same as Present Address"* pill when identical to Present Address), masked Birth Certificate No., masked RFID Card No.
     - Empty/null fields consistently render `"—"` (`text-slate-400`).
   - **Section 3 (`#section-result`) Published-Only Empty State:**
     - When `modulesAvailable.results === true` and `resultsData.exams.length === 0`, hides the empty `0 / 0 / —` KPI strip, exam filter dropdown, search input, and empty marks table, and renders a calm bilingual official notice card (`ShieldCheck` icon, *"এখনো কোনো পরীক্ষার ফলাফল প্রকাশিত হয়নি"* / *"No Exam Results Published Yet"*).
     - Preserves the top hero `Avg GPA` `"—"` fallback when `profile.kpis.avgGpa === null`, and leaves published-exam KPI cards, exam summary cards, marksheet modal, and subject marks table completely untouched when `resultsData.exams.length > 0`.
2. **`src/data/studentPortalData.ts`**
   - Kept `buildStudentInfoRows(profile)` intact for `StudentTablePrintSheet.tsx` (`"profile"` A4 print mode, zero hardcoded PII) and split Present Address (`08`) and Permanent Address (`09`, with identical-address deduplication) into separate crisp rows (`10` rows total, fitting cleanly on a single printed A4 page).
3. **`src/types/studentPortal.ts`**
   - Extended `StudentPortalResultsData.visibilityPolicy` union to `"portal_published" | "marks_present" | "published_only"` to match Step 1's Laravel backend contract.

### Current Working Tree (`macs-school-website` — `git status --short`)
```text
 M next.config.ts
 M src/app/login/page.tsx
 M src/components/layout/FloatingActionButtons.tsx
 M src/components/layout/MainNavbar.tsx
 M src/components/layout/MobileNavDrawer.tsx
 M src/components/layout/SiteFooter.tsx
 M src/components/layout/SiteHeader.tsx
 M src/components/modals/GlobalModals.tsx
 D src/components/modals/LoginModal.tsx
 M src/components/sections/StudentLoginPageClient.tsx
 M src/components/sections/StudentPortalDashboard.tsx
 M src/components/sections/StudentTablePrintSheet.tsx
 M src/context/SiteUIContext.tsx
 M src/data/studentPortalData.ts
 M src/lib/server/erpClient.ts
 M src/lib/server/websiteSecurity.ts
?? src/app/api/student/
?? src/app/portal/
?? src/components/sections/PortalUnavailableView.tsx
?? src/lib/server/studentPortal.ts
?? src/lib/server/studentSession.ts
?? src/proxy.ts
?? src/types/studentPortal.ts
?? student_portal_phase2a2_report.md
?? student_portal_phase2b2_report.md
?? student_portal_profile_redesign_report.md
?? tests/studentPortalSecurity.test.mjs
?? website_management_phase1b_report.md
```

---

## 2. Verification Results

| Gate | Command / Check | Result |
|---|---|---|
| **Security & Contract Tests** | `node --test tests/websiteSecurity.test.mjs tests/studentPortalSecurity.test.mjs` | **10 passed, 0 failed** (`2` suites) |
| **TypeScript Check** | `npx tsc --noEmit` | **0 errors** (`exit 0`) |
| **ESLint Check** | `npm run lint` | **0 errors, 0 warnings** (`exit 0`) |
| **Production Build & ISR** | `npm run build` (Next.js 16.5.1 Turbopack) | **Passed (`exit 0`)** — `/` & `/notices` preserved as `○ Static (5m ISR, 1y expire)`; `/portal`, `/login`, `/api/student/*` remain `ƒ Dynamic` |
| **Guard Files Untouched** | `git diff -- index.html src/app/globals.css src/app/layout.tsx package-lock.json src/app/api` | **0 diffs** |
| **Zero-Leakage Scan** | Scanned `.next/static/` & all `"use client"` files for ERP tokens/HMAC secrets, `/api/v1/website`, `127.0.0.1:8000`, `macs_student_session`, `X-MACS-*`, `pos_print_url`, and sample student PII | **0 secret / ERP / session / PII leaks** *(only pre-existing generic form placeholders in `AdmissionModal.tsx` and `StudentLoginPageClient.tsx`)* |
| **Cross-Repo Isolation** | `macs-school` working tree check | **0 modifications** during Step 2 |
