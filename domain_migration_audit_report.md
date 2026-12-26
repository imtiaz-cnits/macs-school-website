# Read-Only Audit Report: School Website API Domain Migration

- **Old Domain:** `macs.injaazh.com`
- **New Domain:** `app.macsschoolandcollege.edu.bd`
- **Audit Mode:** Strictly READ-ONLY (zero edits to tracked files, zero installs, zero git/DB/network mutations)
- **Date:** `2026-12-24`

---

## 1. Repo Summary

- **Repository:** `macs-school-website` (`d:/Running Works/04. Clients Back-end Projects - 2025/PHP - Laravel/MACS School/macs-school-website`)
- **Framework:** Next.js `^16.5.1` (App Router) · React `^19.3.1` · TypeScript `^6.0.3` · Tailwind CSS `^4.3.5` (`start`: `next start -p 4002`)
- **Branch / Commit:** `main` · `04bc4fd`
- **`git status --short` (before audit):** Clean (zero modified, staged, or untracked files)
- **Gitignored env files detected** (`.gitignore` matches `.env*`):
  - `.env.local` (gitignored, `299` bytes) — keys: `MACS_ERP_API_URL=http://127.0.0.1:8000`, `MACS_ERP_API_TOKEN=[REDACTED]`, `MACS_ERP_HMAC_SECRET=[REDACTED]`, `MACS_REVALIDATE_SECRET=[REDACTED]`
  - `.env.example` (gitignored due to `.env*`, `332` bytes) — keys: `MACS_ERP_API_URL=http://127.0.0.1:8000`, `MACS_ERP_API_TOKEN=[REDACTED]`, `MACS_ERP_HMAC_SECRET=[REDACTED]`, `MACS_REVALIDATE_SECRET=[REDACTED]`, `MACS_PUBLIC_ORIGIN=`
- **Deployment configs (`vercel.json`, `netlify.toml`, `wrangler.*`, `Dockerfile*`, `.github/workflows/*`, `nginx*`):** None present in repo.
- **`next.config.ts`:** No `images.remotePatterns`, no `images.domains`, no `Content-Security-Policy`, no `rewrites`, no `redirects`.

---

## 2. Findings Table

| File:Line | Matched Snippet (secrets redacted) | Category | Classification | Proposed Replacement |
|---|---|---|---|---|
| `.env.local:1` (local) / VPS `.env.local` or `.env.production` | `MACS_ERP_API_URL=http://127.0.0.1:8000` *(and on live VPS hosting: `https://macs.injaazh.com`)* | Server-only ERP API base URL | `ENV_MANUAL_UPDATE` | On live VPS: `MACS_ERP_API_URL=https://app.macsschoolandcollege.edu.bd` (leave local `.env.local` as `http://127.0.0.1:8000` for dev) |
| `src/lib/server/erpClient.ts:19` | `const baseUrl = (process.env.MACS_ERP_API_URL ?? "").trim().replace(/\/+$/, "");` | Server-to-server API client (no hardcoded fallback) | `DO_NOT_TOUCH` | Already dynamic and strips trailing slashes cleanly |
| `src/app/api/visitors/route.ts:73, 97` | `const laravelBase = process.env.LARAVEL_API_URL;` → ``fetch(`${laravelBase}/api/v1/visitors`, ...)`` | Separate legacy env var (no trailing-slash strip, falls back to local `data/visitors.json` if unset) | `NEEDS_DECISION` | If used on live VPS, update `LARAVEL_API_URL=https://app.macsschoolandcollege.edu.bd` (no trailing slash) OR confirm if deprecated/unused and normalize trailing slash |
| `annual_combined_website_report.md:44` | `(.next/static/ leak scan mentioning macs.injaazh.com)` | Historical audit report | `OPTIONAL_DOC_OR_TEST` | Leave as historical record (no runtime impact) |
| `public_result_search_step2_report.md:45` | `(Zero-leakage scan note mentioning macs.injaazh.com)` | Historical audit report | `OPTIONAL_DOC_OR_TEST` | Leave as historical record (no runtime impact) |
| `.env.example:2` | `MACS_ERP_API_URL=http://127.0.0.1:8000` | Local example template (gitignored) | `OPTIONAL_DOC_OR_TEST` | Keep `http://127.0.0.1:8000` for local dev |
| `src/data/siteData.ts:52, 61` | `email: "macsschoolandcollege@gmail.com"`, `developerUrl: "https://codenextit.com.bd/"` | Institutional email / agency credit (checked — no `injaazh` matches anywhere in `src/`) | `DO_NOT_TOUCH` | No change |
| `tests/websiteSecurity.test.mjs:120` | `buildSafeMediaProxyUrl("http://127.0.0.1:8000/storage/website/a.pdf")` | Unit test asserting ERP URLs are rejected | `OPTIONAL_DOC_OR_TEST` | Keep as-is |
| `tests/studentPortalSecurity.test.mjs:167–334` | `localhost:3000`, `127.0.0.1:3000`, `macsschoolandcollege.edu.bd`, `macsschool.edu.bd`, `evil.example` | Public website origin CSRF tests (not ERP domain) | `DO_NOT_TOUCH` | Keep as-is |

> **Summary:** Active `MUST_CHANGE` code references to `macs.injaazh.com` or `injaazh`: **`0` hits**. Other non-domain `injaazh` strings across the entire repo: **`0` hits**.

---

## 3. URL & Edge-Case Audit

### All Server-to-Server Laravel Endpoints Found
All calls run strictly server-to-server via `${cfg.baseUrl}${normalizedPath}` using `MACS_ERP_API_URL` (zero browser-side calls, zero `NEXT_PUBLIC_*` ERP variables):

- `GET /api/v1/website/notices` — `src/lib/server/websiteContent.ts:211`
- `GET /api/v1/website/events` — `src/lib/server/websiteContent.ts:241`
- `GET /api/v1/website/teachers` — `src/lib/server/teachersDirectory.ts:488`
- `GET /api/v1/website/results/filters` — `src/lib/server/publicResults.ts:210`
- `POST /api/v1/website/results/report-pdf` — `src/app/api/results/report/route.ts:146`
- `POST /api/v1/website/admissions/submit` — `src/app/api/admissions/route.ts:298`
- `POST /api/v1/website/contact/submit` — `src/app/api/contact/route.ts:105`
- `POST /api/v1/website/student/auth/login` — `src/app/api/student/auth/login/route.ts:71`
- `POST /api/v1/website/student/auth/logout` — `src/app/api/student/auth/logout/route.ts:32`
- `GET /api/v1/website/student/me` — `src/lib/server/studentPortal.ts:176`
- `GET /api/v1/website/student/attendance` — `src/lib/server/studentPortal.ts:233`
- `GET /api/v1/website/student/results` — `src/lib/server/studentPortal.ts:291`
- `GET /api/v1/website/student/fees` — `src/lib/server/studentPortal.ts:327`
- `GET /api/v1/website/student/photo` — `src/lib/server/erpClient.ts:284`
- `GET /api/v1/website/media/{bucket}/{relativePath}` — `src/lib/server/erpClient.ts:99`
- *(Legacy optional)* `GET/POST ${LARAVEL_API_URL}/api/v1/visitors` — `src/app/api/visitors/route.ts:76, 100`

### Media / Storage URLs
- Zero direct `/storage/...` browser URLs.
- All media assets and student photos are proxied same-origin via `/api/media/...` and `/api/student/photo`.
- `buildSafeMediaProxyUrl()` (`src/lib/server/websiteSecurity.ts:187–206`) explicitly rejects `http://`, `https://`, and leading-`/` values.

### Trailing Slash & `/api` Prefix Consistency
- `MACS_ERP_API_URL` is safe: `erpClient.ts:19` strips all trailing slashes and lines `49, 99, 163, 284` prepend a single `/`. Setting `MACS_ERP_API_URL=https://app.macsschoolandcollege.edu.bd` (no `/api`, no trailing slash) yields clean `https://app.macsschoolandcollege.edu.bd/api/v1/website/...` with **zero** `//api` or `/api/api` risk.
- `LARAVEL_API_URL` in `src/app/api/visitors/route.ts` does **not** strip trailing slashes — if configured on the VPS, do **not** include a trailing slash or `/api`.

### Protocol / `www.`
- Use strictly `https://app.macsschoolandcollege.edu.bd` (no `http://`, no `www.`).
- Ensure a valid TLS certificate is active on `app.macsschoolandcollege.edu.bd` before switching (otherwise Node `fetch` fails TLS verification).

### External Backend & Hosting Checks (`macs-school` Laravel ERP — read-only check)
- `macs-school/config/cors.php`: `allowed_origins` is driven solely by `WEBSITE_PUBLIC_ORIGIN` (currently empty in local `.env` — server-to-server Next.js calls do not require browser CORS).
- `macs-school/config/app.php:55`, `config/filesystems.php:44`, `config/mail.php:49`, and `config/sanctum.php:18` derive their URLs/hosts from `APP_URL`. On the **live Laravel VPS `.env`**, update:
  - `APP_URL=https://app.macsschoolandcollege.edu.bd`
  - `SANCTUM_STATEFUL_DOMAINS` (only if explicitly set on live)
  - Keep `WEBSITE_REVALIDATE_URL=https://macsschoolandcollege.edu.bd/api/revalidate` (pointing at the public website domain)
- Keep `MACS_ERP_API_TOKEN`, `MACS_ERP_HMAC_SECRET`, and `MACS_REVALIDATE_SECRET` identical across both apps.
- In `macs-school` codebase (`config/`, `app/`, `routes/`): **`0`** hardcoded `macs.injaazh.com` or `injaazh` matches.
- **Process restart required:** Next.js does not hot-reload `.env.local` / `.env.production` — restart the live Next.js Node process (PM2 / aaPanel Node Manager) after updating the VPS env file, and run `php artisan config:clear && php artisan config:cache` on Laravel.

---

## 4. Exact Proposed Phase 2 Edit Plan (NOT applied yet)

- **Active code edits required in `macs-school-website`:** **None** — `macs.injaazh.com` is not hardcoded anywhere in `src/`, `next.config.ts`, `public/`, or `tests/`.
- **Manual VPS / hosting updates required (`ENV_MANUAL_UPDATE`):**
  1. **Next.js VPS env** (`/www/wwwroot/macsschoolandcollege.edu.bd/.env.local` or `.env.production` / Node Manager env): set `MACS_ERP_API_URL=https://app.macsschoolandcollege.edu.bd` (no trailing slash, no `/api`), then restart the Next.js server process.
  2. **Laravel VPS env** (ERP project root `.env`): set `APP_URL=https://app.macsschoolandcollege.edu.bd` (plus `SANCTUM_STATEFUL_DOMAINS` if set), ensure Nginx vhost & SSL certificate serve `app.macsschoolandcollege.edu.bd`, then run `php artisan config:clear && php artisan config:cache`.
- **Optional minor hardening (only if explicitly approved):**
  - `src/app/api/visitors/route.ts:73, 97`: strip trailing slashes on `process.env.LARAVEL_API_URL` (or confirm whether `LARAVEL_API_URL` is unused on VPS and leave untouched).

---

*READ-ONLY AUDIT COMPLETE — waiting for your approval before editing any files.*
