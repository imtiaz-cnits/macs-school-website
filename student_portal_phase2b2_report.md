# Student Portal — Phase 2B-2 (Next.js 16.5.1 BFF & Live Portal UI) Implementation & Verification Report (`macs-school-website`)

**Date:** 2026-12-13  
**Project:** `D:\Running Works\04. Clients Back-end Projects - 2025\PHP - Laravel\MACS School\macs-school-website` (Next.js 16.5.1 App Router / React 19 / Tailwind CSS v4)  
**Scope:** Connecting Verified Phase 2B-1 Laravel Endpoints (`GET /attendance`, `GET /results`, `GET /fees`, and live `/me` KPIs) into `/portal` via Authenticated Next.js BFF Routes, Parallel Server Hydration, Live Attendance Month Switching & Active Schedule, Exam Results Cards & Printable Marksheet Modal, Fee Invoices (with Admission Head Breakdown) & Printable Payment Receipt Modal, and All 4 A4 Print Modes (`profile`, `attendance`, `results`, `fees`).  
**Project 1 (`macs-school`):** Strictly untouched (`0` edits in Phase 2B-2).

---

## 1. Guardrail & Security Compliance Checklist

- [x] **Project 2 Only:** Zero files edited in `macs-school` (Laravel ERP).
- [x] **Design & `AGENTS.md` Compliance:** `index.html`, `src/app/globals.css`, `src/app/layout.tsx`, `package-lock.json`, `.env.local`, and `src/app/api/media/[...path]/route.ts` remained 100% untouched. Existing emerald/amber palette, typography, `<Modal />`, `<ResponsiveTable />`, `<SearchableSelect />`, and A4 print engine were preserved with zero custom CSS or DOM-manipulation JS.
- [x] **Static ISR Preserved on Public Routes:** `/` and `/notices` stay `○` (`5m` ISR, `1y` expire) in `next build`; `/contact` stays `○` Static.
- [x] **Zero Client PII / ERP / Cache Leakage:**
  - All 3 new BFF routes (`/api/student/attendance`, `/api/student/results`, `/api/student/fees`) export `dynamic = "force-dynamic"` and stamp `Cache-Control: private, no-store, no-cache, must-revalidate`, `Pragma: no-cache`, `Vary: Cookie`, and `X-Content-Type-Options: nosniff`.
  - Invalid `?month=` query params on `/api/student/attendance` fail fast with `422` JSON via `isValidAttendanceMonth()` before touching Laravel.
  - `401` upstream responses clear browser cookies (`clearStudentSessionCookies`) and client month-switch/retry handlers redirect cleanly to `/login`.
  - Zero ERP URLs, `pos_print_url`, internal IDs, secrets, or hardcoded sample student records exist anywhere in client components or `.next/static/`.
- [x] **Git Hygiene:** No `git commit`, no `git push`, no `npm install`, zero stray root scripts.

---

## 2. Phase 2B-2 File Inventory (`macs-school-website`)

### Created Files in Phase 2B-2 (3)
| File | Purpose |
|---|---|
| `src/app/api/student/attendance/route.ts` | Authenticated `force-dynamic` `GET` BFF handler with `isValidAttendanceMonth()` `422` validation, `401` cookie clear, and `private, no-store` headers |
| `src/app/api/student/results/route.ts` | Authenticated `force-dynamic` `GET` BFF handler for exam results & subject marks |
| `src/app/api/student/fees/route.ts` | Authenticated `force-dynamic` `GET` BFF handler for fee invoices & consolidated payment receipts |

### Modified Files in Phase 2B-2 (7)
| File | Purpose |
|---|---|
| `src/types/studentPortal.ts` | Updated `StudentPortalKpis` to live numeric types (`attendanceRate`, `avgGpa`, `dueFee`) and added strict TypeScript interfaces matching Phase 2B-1 Attendance, Results, and Fees contracts |
| `src/lib/server/websiteSecurity.ts` | Added pure `isValidAttendanceMonth()` helper (`/^\d{4}-(0[1-9]|1[0-2])$/`) |
| `src/lib/server/studentPortal.ts` | Updated numeric KPI normalization and added server-only loaders `getAuthenticatedStudentAttendance`, `getAuthenticatedStudentResults`, and `getAuthenticatedStudentFees` |
| `src/app/portal/page.tsx` | Added parallel server hydration (`Promise.all`) for enabled modules using a single verified session token, redirecting to `/login` on mid-request revocation and gracefully passing `null` on per-module outage |
| `src/components/sections/StudentPortalDashboard.tsx` | Connected live top KPI badges, Section 2 (Active Schedule bar, live month selector via `/api/student/attendance?month=YYYY-MM`, status filter, KPIs, Missing-Out badge), Section 3 (Exam KPI strip, Exam summary cards, filterable subject table, Printable A4 Academic Marksheet Modal), Section 4 (Fee KPI strip, filterable invoices with expandable Admission Heads breakdown, Official Payment Receipts table, Printable Payment Receipt Modal), and per-module retry cards |
| `src/components/sections/StudentTablePrintSheet.tsx` | Connected all 4 A4 multi-page print modes (`profile`, `attendance`, `results`, `fees`) strictly to live props |
| `tests/studentPortalSecurity.test.mjs` | Added unit test suite for `isValidAttendanceMonth()` (valid months, out-of-range months, single-digit month, traversal, empty/null) |

---

## 3. Verification Results

- **Unit & Security Tests (`node --test tests/websiteSecurity.test.mjs tests/studentPortalSecurity.test.mjs`):** **10 / 10 passed (0 failed)**.
- **TypeScript (`npx tsc --noEmit`):** **0 errors**.
- **ESLint (`npm run lint`):** **0 errors, 0 warnings**.
- **Production Build (`npm run build` — Next.js 16.5.1 Turbopack):** **Compiled & built cleanly (`1.83s`)**:
  - `○ /` (`Revalidate: 5m`, `Expire: 1y`) — ISR preserved
  - `○ /notices` (`Revalidate: 5m`, `Expire: 1y`) — ISR preserved
  - `○ /contact` — Static preserved
  - `ƒ /login`, `ƒ /portal` — Dynamic
  - All **7** `/api/student/*` routes (`auth/login`, `auth/logout`, `me`, `photo`, `attendance`, `results`, `fees`) — `ƒ Dynamic`
  - `ƒ Proxy (Middleware)` — `src/proxy.ts` active with zero warnings
- **Zero-Leakage Bundle Scan:**
  - `.next/static/` (`76` files): **0 matches** for `MACS_ERP_API_TOKEN`, `MACS_ERP_HMAC_SECRET`, `MACS_REVALIDATE_SECRET`, `NEXT_PUBLIC_API_BASE_URL`, `/api/v1/website`, `macs_student_session`, `pos_print_url`, or purged sample PII.
  - `"use client"` files in `src/` (`39` files): **0 matches** for `lib/server/`, secrets, ERP routes, `pos_print_url`, or sample PII.
  - Guarded files (`index.html`, `src/app/globals.css`, `src/app/layout.tsx`, `package-lock.json`, `src/app/api/media/*`): **0 diffs**.

---

## 4. Full Local End-to-End Test Steps (All 4 Portal Modules)

1. Start Laravel (`macs-school`) on `http://127.0.0.1:8000` (`php artisan serve`).
2. Start Next.js (`macs-school-website`) on `http://127.0.0.1:3000` (`npm run dev` or `npm run start`).
3. Log in at `http://127.0.0.1:3000/login` using an Active student's `student_identity` and registered `guardian_mobile` → redirects to `/portal`.
4. Verify **Top KPI Badges & Section 1 (Profile):**
   - Live Attendance %, Avg GPA, and Due Fee (BDT) appear alongside masked profile details, authenticated photo (or SVG fallback), Academic History, and **Print Profile** A4 sheet.
5. Verify **Section 2 (Daily Attendance):**
   - Check the active Normal/Exam schedule bar, monthly KPI strip, switch months via the Month dropdown (confirm `GET /api/student/attendance?month=YYYY-MM` with `Cache-Control: private, no-store`), filter by status, and test **Print Table**.
6. Verify **Section 3 (Exam Results & Marksheet):**
   - Check Exam summary cards, click **View & Print Marksheet** to inspect live CT/Written/MCQ/Total/Grade/GP breakdown and test A4 modal print, plus filter/search the subject marks table and test **Print Table**.
7. Verify **Section 4 (Fees & Official Receipts):**
   - Check Total Billed / Paid / Due KPIs, expand any Admission Invoice's **Admission Breakdown** (`heads[]`), inspect the **Official Payment Receipts** table, click **View** on a receipt to verify multi-item receipt breakdown and A4 receipt print, and test **Print Table**.
8. Verify **Zero Leakage & Logout:**
   - Confirm DevTools Network shows zero calls to `127.0.0.1:8000` or `/api/v1/website/*`; click **Logout** and confirm `/portal` redirects back to `/login`.
