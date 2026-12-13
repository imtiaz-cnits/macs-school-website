# Student Portal — Phase 2A-2 (Next.js 16.5.1 Frontend & BFF) Implementation & Verification Report (`macs-school-website`)

**Date:** 2026-12-13  
**Project:** `D:\Running Works\04. Clients Back-end Projects - 2025\PHP - Laravel\MACS School\macs-school-website` (Next.js 16.5.1 App Router / React 19 / Tailwind CSS v4)  
**Scope:** Authenticated Student Portal BFF (`login`, `logout`, `me`, `photo`), Next.js 16 `src/proxy.ts` Guard, Dedicated Server-Guarded `/portal` Route, Live `/login` Flow, Privacy-Masked Section 1 Digital Profile + A4 Profile Print, Bilingual Phase 2B Coming-Soon States for Sections 2–4, Static Shell Preservation, and Sample Student PII Purge.  
**Project 1 (`macs-school`):** Strictly untouched (`0` edits in Phase 2A-2).

---

## 1. Guardrail & Security Compliance Checklist

- [x] **Project 2 Only:** Zero files edited in `macs-school` (Laravel ERP).
- [x] **Design & `AGENTS.md` Compliance:** `index.html`, `src/app/globals.css`, `src/app/layout.tsx`, `package-lock.json`, and `.env.local` remained 100% untouched. Existing emerald/amber visual theme, typography, responsive table, and A4 print aesthetics were preserved.
- [x] **Static ISR Preserved on Public Routes:** `src/app/layout.tsx` remains 100% static; `/` and `/notices` stay `○` (`5m` ISR, `1y` expire) in `next build`.
- [x] **Zero Client PII / ERP / Secret / Cache Leakage:**
  - `session.token` is stored exclusively inside the `HttpOnly`, `SameSite=Lax` cookie `macs_student_session` and is NEVER forwarded in browser JSON or HTML.
  - Non-PII UI hint cookie `macs_student_logged_in=1` is read only post-hydration inside `SiteUIContext` so the static navbar switches `Login → Portal` with zero SSR hydration mismatch.
  - All student routes (`/portal`, `/portal/:path*`, `/login`, `/api/student/:path*`) run `force-dynamic` and enforce `Cache-Control: private, no-store, no-cache, must-revalidate`, `Pragma: no-cache`, and `Vary: Cookie`.
  - Public `/api/media/[...path]` remains strictly restricted to `["notices", "events"]` only; authenticated student photos stream exclusively via `/api/student/photo` with strict `image/jpeg|png|webp` allowlist (SVG blocked).
  - Strict same-origin CSRF checks (`Origin` / `Referer` + `Sec-Fetch-Site`) protect `POST /api/student/auth/login` and `POST /api/student/auth/logout`.
  - All hardcoded sample student PII (`Atifa Tanzim`, `Md. Aslam Uddin`, `Ayesha Khatun`, `01786344362`, `20157615509104825`, `0009544276`, `DEMO_STUDENT_CREDENTIALS`, `STUDENT_PROFILE_SUMMARY`) and dead `LoginModal.tsx` were purged.
- [x] **Phase 2A Scope Respected:** Section 1 (Digital Profile + Academic History + A4 Profile Print + Own Authenticated Photo) is live; Sections 2–4 (Attendance, Exam Results, Fee & Payment) display structured bilingual *Coming Soon / শীঘ্রই যুক্ত হবে* panels driven by `meta.modulesAvailable`.
- [x] **Git Hygiene:** No `git commit`, no `git push`, no `npm install`, zero stray root scripts.

---

## 2. Phase 2A-2 File Inventory (`macs-school-website`)

### Created Files (11)
| File | Purpose |
|---|---|
| `src/types/studentPortal.ts` | Client-safe TypeScript interfaces matching Phase 2A-1 `/api/v1/website/student/me` contract |
| `src/lib/server/studentSession.ts` | Server-only `HttpOnly` cookie helpers, `private, no-store` header helper, CSRF & client-IP utilities |
| `src/lib/server/studentPortal.ts` | Server-only `getAuthenticatedStudentProfile()` loader calling Laravel `/me` with strict same-origin `photoUrl` enforcement |
| `src/app/api/student/auth/login/route.ts` | `POST` BFF login handler (CSRF check, validation, Laravel HMAC call, `HttpOnly` cookie issuance, `401`/`429`/`503` mapping) |
| `src/app/api/student/auth/logout/route.ts` | `POST` BFF logout handler (CSRF check, upstream revocation, local cookie clearing) |
| `src/app/api/student/me/route.ts` | `GET` BFF authenticated profile handler (`401` auto-clears stale cookies) |
| `src/app/api/student/photo/route.ts` | `GET` BFF authenticated own-photo stream (`image/jpeg|png|webp` only, SVG blocked, `private, no-store`) |
| `src/proxy.ts` | Next.js 16 Proxy Guard (`matcher: ["/portal", "/portal/:path*"]`) redirecting missing/malformed cookies to `/login` |
| `src/app/portal/page.tsx` | Dedicated `force-dynamic` server-guarded Student Portal page (`redirect("/login")` on unauthenticated, retry view on upstream outage) |
| `src/components/sections/PortalUnavailableView.tsx` | Bilingual themed retry screen when ERP is temporarily unreachable (preserves session) |
| `tests/studentPortalSecurity.test.mjs` | 6 unit/security test suites for POST JSON HMAC signing, opaque token validation, photo MIME allowlist, client IP extraction, CSRF checks, and `/api/media` isolation |

### Modified Files (15)
| File | Purpose |
|---|---|
| `src/lib/server/websiteSecurity.ts` | Added pure testable helpers (`isValidOpaqueStudentToken`, `normalizeAllowedStudentPhotoMime`, `extractClientIpFromHeaders`, `isSameOriginHeaders`) |
| `src/lib/server/erpClient.ts` | Added `requestErpJson()` (`cache: "no-store"`, POST JSON signing, `X-MACS-Student-Token`, `X-Forwarded-Client-IP`) and `fetchErpStudentPhoto()` while preserving Phase 1B helpers |
| `next.config.ts` | Added `Cache-Control: private, no-store, no-cache, must-revalidate`, `Pragma: no-cache`, and `Vary: Cookie` headers on `/portal`, `/portal/:path*`, `/login`, and `/api/student/:path*` |
| `src/app/login/page.tsx` | Converted to `force-dynamic`; redirects verified authenticated students to `/portal` while avoiding redirect loops on stale cookies |
| `src/components/sections/StudentLoginPageClient.tsx` | Removed demo credentials & inline dashboard; wired live `POST /api/student/auth/login`, bilingual `401`/`429`/`503` errors, loading state, and `/portal` redirect |
| `src/data/studentPortalData.ts` | Purged all hardcoded sample student PII and mock records; added null-safe `buildStudentInfoRows(profile)` builder |
| `src/components/sections/StudentPortalDashboard.tsx` | Wired live `profile` & `modulesAvailable` props, `/api/student/photo` with inline SVG fallback, A4 Profile Print trigger, Academic History card, real logout `POST`, and Coming-Soon panels for Sections 2–4 |
| `src/components/sections/StudentTablePrintSheet.tsx` | Replaced hardcoded `STUDENT_PROFILE_SUMMARY` with live `profile` prop and added `"profile"` A4 multi-page print report (including Academic History) |
| `src/context/SiteUIContext.tsx` | Added post-hydration `isStudentLoggedIn` cookie hint state, mapped `/portal` to `activeNavKey`, removed dead `isLoginOpen`/`openLoginModal`/`closeLoginModal` |
| `src/components/layout/SiteHeader.tsx` | Hide public website header on `/portal*` in addition to `/login` |
| `src/components/layout/SiteFooter.tsx` | Hide public website footer on `/portal*` in addition to `/login` |
| `src/components/layout/FloatingActionButtons.tsx` | Hide floating WhatsApp/back-to-top buttons on `/portal*` in addition to `/login` |
| `src/components/layout/MainNavbar.tsx` | Switch desktop & mobile Login button to `/portal` (`পোর্টাল` / `Portal`) when `isStudentLoggedIn` hint cookie is present |
| `src/components/layout/MobileNavDrawer.tsx` | Switch drawer Student Login link to `/portal` (`শিক্ষার্থী পোর্টাল` / `Student Portal`) when `isStudentLoggedIn` hint cookie is present |
| `src/components/modals/GlobalModals.tsx` | Removed dead `LoginModal` mount |

### Deleted Files (1)
| File | Purpose |
|---|---|
| `src/components/modals/LoginModal.tsx` | Removed unreachable legacy modal |

---

## 3. Verification Results

- **Unit & Security Tests (`node --test tests/websiteSecurity.test.mjs tests/studentPortalSecurity.test.mjs`):** **9 / 9 passed (0 failed)** across both Phase 1B and Phase 2A-2 suites.
- **TypeScript (`npx tsc --noEmit`):** **0 errors**.
- **ESLint (`npm run lint`):** **0 errors, 0 warnings**.
- **Production Build (`npm run build` — Next.js 16.5.1 Turbopack):** **Compiled & built cleanly**:
  - `○ /` (`Revalidate: 5m`, `Expire: 1y`) — ISR preserved
  - `○ /notices` (`Revalidate: 5m`, `Expire: 1y`) — ISR preserved
  - `○ /contact` — Static preserved
  - `ƒ /login`, `ƒ /portal` — Dynamic
  - `ƒ /api/student/auth/login`, `ƒ /api/student/auth/logout`, `ƒ /api/student/me`, `ƒ /api/student/photo` — Dynamic
  - `ƒ Proxy (Middleware)` — `src/proxy.ts` active with zero deprecation warnings
- **Client-Bundle & Source Zero-Leakage Scan:**
  - `.next/static/` (`77` files): **0 matches** for `MACS_ERP_API_TOKEN`, `MACS_ERP_HMAC_SECRET`, `MACS_REVALIDATE_SECRET`, `NEXT_PUBLIC_API_BASE_URL`, `/api/v1/website`, `macs_student_session`, or purged sample PII.
  - `"use client"` files in `src/` (`39` files): **0 matches** for `lib/server/`, secrets, ERP routes, or sample PII.
  - All `src/` files (`84` files): **0 matches** for purged sample PII, `DEMO_STUDENT_CREDENTIALS`, `STUDENT_PROFILE_SUMMARY`, or `LoginModal`.

---

## 4. Local End-to-End Test Steps

1. Start Laravel (`macs-school`) on `http://127.0.0.1:8000` (`php artisan serve`).
2. Start Next.js (`macs-school-website`) on `http://127.0.0.1:3000` (`npm run dev` or `npm run start`).
3. Visit `http://127.0.0.1:3000/portal` while logged out → confirm instant redirect to `/login`.
4. Visit `http://127.0.0.1:3000/login` → test an invalid password (confirm generic `401` error without account enumeration), then log in with an **Active** student's `student_identity` + `guardian_mobile` (supports Bangla digits `০–৯`, `+880`, `880`, `01...`).
5. Confirm redirect to `/portal`:
   - Inspect DevTools **Network** tab: zero calls to `127.0.0.1:8000` or `/api/v1/website/*`; `POST /api/student/auth/login` response body contains only `{ authenticated: true, redirectTo: "/portal" }` (no token); `/portal` & `/api/student/photo` carry `Cache-Control: private, no-store, no-cache, must-revalidate`.
   - Inspect DevTools **Application → Cookies**: `macs_student_session` is `HttpOnly`, `SameSite=Lax`.
   - Verify live Section 1 profile, masked phone/birth cert/RFID, photo (or clean SVG fallback), **Print Profile** A4 sheet, and bilingual Coming-Soon panels in Sections 2–4.
   - Navigate back to `/` → confirm navbar shows **পোর্টাল / Portal** linking to `/portal`.
   - Click **Logout** inside `/portal` → confirm redirect to `/login`, cookies cleared, and revisiting `/portal` redirects back to `/login`.
