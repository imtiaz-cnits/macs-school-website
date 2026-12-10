# MACS School & College — Project Rules & Agent Guidelines

> **IMPORTANT FOR ALL AI AGENTS & CONTRIBUTORS**
> Read this document completely before creating, modifying, or refactoring any file in this project. Every page, section, and component in this repository MUST follow these rules strictly.

---

## 1. CRITICAL RULE: Never Revert Manual User Changes

- **NEVER revert, overwrite, discard, or undo any code manually edited or added by the user.**
- Before editing any file, always read the latest file contents from disk and inspect recent changes carefully.
- Preserve the user's custom code, wording, styles, props, comments, and structure. Integrate new work cleanly around existing manual edits rather than rewriting whole files from scratch.
- Never run destructive Git commands (`git checkout --`, `git reset --hard`, `git restore`) unless the user explicitly asks for them.
- Keep original preview reference files (`index.html`, etc.) untouched unless the user explicitly asks to remove or modify them.

---

## 2. Tech Stack & Performance Standards

| Layer | Technology |
| --- | --- |
| Framework | **Next.js 16+** (App Router, Turbopack) |
| UI Runtime | **React 19+** (Server Components by default) |
| Language | **TypeScript 6+** (`strict: true`) |
| Styling | **Tailwind CSS v4+** (`@tailwindcss/postcss`, CSS-first `@theme`) |
| Images | **`next/image` + `sharp`** (AVIF/WebP auto-optimization, blur placeholders) |
| Icons | **Lucide React** (`lucide-react`) |
| Fonts | `next/font/google` (`Hind Siliguri`, `Noto Sans Bengali`, `Geologica`, `Google Sans`) |

### Performance Rules (Super Fast by Default)
1. **Server Components First**: Keep pages (`src/app/**/page.tsx`) and static presentational sections as React Server Components. Add `"use client"` ONLY to small interactive leaf components or context providers.
2. **Self-Hosted Optimized Fonts**: Always use `next/font/google` configured in `src/app/layout.tsx` with `display: "swap"`. Never load Google Fonts via `<link>` tags.
3. **Zero External CDN Scripts**: Never include Tailwind CDN, Lucide CDN, jQuery, or third-party runtime `<script>` tags.
4. **Optimized Media (`sharp`)**: Store institutional assets inside `src/assets/` and `public/assets/`, and render images with `<OptimizedImage />` (`next/image` + `sharp`, AVIF/WebP, `priority` above the fold, `placeholder="blur"` for static imports).

---

## 3. Strict Prohibition: NO Custom JS & NO Custom CSS

1. **Zero Custom JavaScript**:
   - Do **NOT** add inline `<script>` tags or standalone vanilla JS files.
   - Do **NOT** use imperative DOM manipulation (`document.getElementById`, `document.querySelectorAll`, `innerHTML`, `window.onload`, manual classList toggling).
   - Use pure declarative React state, props, hooks, and Context (`SiteUIContext`).
2. **Zero Custom CSS**:
   - Do **NOT** create custom `.css` stylesheets, custom `.my-class` selectors, `<style>` tags, or raw `@media print` CSS blocks.
   - `src/app/globals.css` must ONLY contain `@import "tailwindcss";`, `@theme inline { ... }`, and `@theme { ... }` design tokens & keyframes.
   - Style everything using standard Tailwind CSS v4 utility classes (including `print:hidden`, `print:block`, `hover:[animation-play-state:paused]`, etc.).

---

## 4. Unified Project Theme & Design System (All Pages & Sections)

Every current and future page or section **must** maintain identical visual identity, background, colors, typography, spacing, and card language:

### Color Tokens (`src/app/globals.css`)
- **Primary Brand (`emerald-brand`)**:
  - `50` `#ecfdf5` | `100` `#d1fae5` | `200` `#a7f3d0` | `500` `#10b981` | `600` `#059669` | `700` `#047857` | `800` `#065f46` | `900` `#064e3b` | `950` `#033629`
- **Accent Brand (`amber-brand`)**:
  - `50` `#fffbeb` | `100` `#fef3c7` | `300` `#fcd34d` | `400` `#fbbf24` | `500` `#f59e0b` | `600` `#d97706` | `700` `#b45309` | `800` `#92400e` | `900` `#78350f`
- **Base Canvas & Surfaces**:
  - Page background: `bg-slate-50`
  - Primary card surface: `bg-white` with `border border-slate-200/80 shadow-card`
  - Subtle nested surface: `bg-slate-50`
  - Text hierarchy: `text-slate-900` (headings), `text-slate-700` / `text-slate-600` (body), `text-slate-500` (metadata)

### Typography Classes (Automatic Language-Aware Dual Fonts)
- Switching language automatically swaps BOTH Primary (`font-heading`) and Secondary (`font-sans`) fonts globally via root CSS custom properties (`--macs-font-primary`, `--macs-font-secondary`) synced in `SiteUIContext`:
  - **Bangla (`bn`)**: Primary (`font-heading`) = `Hind Siliguri` | Secondary (`font-sans`) = `Noto Sans Bengali`
  - **English (`en`)**: Primary (`font-heading`) = `Geologica` | Secondary (`font-sans`) = `Google Sans`
- `font-english` — Explicit English Primary (`Geologica` + `Google Sans` fallback) for fixed Latin codes/numbers.
- `font-english-secondary` — Explicit English Secondary (`Google Sans` + `Geologica` fallback) for fixed Latin emails/copyright labels.

### Surface & Shape Consistency
- Section containers: `max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8` via `<Container />`
- Major cards & modals: `rounded-3xl`
- Nested cards & panels: `rounded-2xl`
- Buttons, inputs, tabs, dropdown triggers: `rounded-xl`
- Pills & status tags: `rounded-full`

---

## 5. Mandatory Reusable UI Component Rules

Always reuse components from `src/components/ui/` instead of re-implementing raw HTML controls:

### 5.1 Custom Filter/Search Dropdown (`<SearchableSelect />`)
- **Path**: `src/components/ui/SearchableSelect.tsx`
- **Rule**: NEVER use native HTML `<select>`.
- **Auto-Search Threshold (`> 5` options)**:
  - When `options.length > 5`, `<SearchableSelect />` **automatically displays a search filter input** inside the dropdown menu.
  - When `options.length <= 5`, it renders as a clean custom styled dropdown without the search box.
  - Supports **dynamic auto-flip positioning** (flips upward automatically when space below is insufficient), keyboard navigation, Bengali/English substring matching, Escape close, and outside-click close.

### 5.2 Custom Modern Calendar / Date Picker (`<ModernDatePicker />`)
- **Path**: `src/components/ui/ModernDatePicker.tsx`
- **Rule**: NEVER use native HTML `<input type="date">`.
- Whenever a date or calendar selection is needed (admission DOB, notice filter, exam schedule, event calendar, etc.), always use `<ModernDatePicker />` (with **dynamic auto-flip & viewport-clamped positioning**, quick Month/Year switcher, clean day grid, Today shortcut, and emerald/amber theme styling).

### 5.3 Responsive Box-Type Table (`<ResponsiveTable />`)
- **Path**: `src/components/ui/ResponsiveTable.tsx`
- **Rule**: NEVER render tables that force cramped horizontal scrolling on mobile screens.
- Desktop/Tablet view renders a clean semantic `<table>`.
- Mobile view automatically renders stacked **Box/Card** items (`rounded-2xl border bg-white p-4 shadow-card`) with clear label-value pairs (or a tailored `renderMobileCard` layout for wide statistical tables like SSC results).

### 5.4 Mobile Off-Canvas Navbar (`<MobileNavDrawer />`)
- **Path**: `src/components/layout/MobileNavDrawer.tsx`
- **Rule**: On mobile & tablet viewports (`< lg`), navigation must open as a **Left-to-Right Off-Canvas Drawer** (`fixed inset-y-0 left-0`, sliding smoothly from `-translate-x-full` to `translate-x-0`) with backdrop blur, smooth transition, language switcher, and animated expandable accordion submenus.

### 5.5 Language Selector & Phonetic Bangla Rule (`<LanguageSwitcher />`)
- **Path**: `src/components/layout/LanguageSwitcher.tsx`
- Default language on first load is **Bangla (`bn`)**, switchable smoothly to **English (`en`)**.
- **Phonetic Transliteration Rule**: When displaying English terms/titles/names in Bangla mode (`bn`), use **phonetic Bengali pronunciation** (e.g., `News & Events` -> `নিউজ এন্ড ইভেন্টস`, `Important Notice Board` -> `ইম্পর্ট্যান্ট নোটিশ বোর্ড`, `Live Visitor Counter` -> `লাইভ ভিজিটর কাউন্টার`) rather than changing English proper nouns into different literal meanings.

### 5.6 Shared UI & Layout Primitives
- `<Container />` — Consistent responsive page width container.
- `<SectionHeader />` — Standardized pill badge + heading + right action slot.
- `<TabList />` — Reusable pill tab selector.
- `<Modal />` — Accessible animated modal dialog with Escape/backdrop dismissal, **zero ugly vertical scrollbar**, and `printable` support.
- `<ScrollReveal />` — Smooth, dignified academic scroll-reveal animation (`IntersectionObserver` + GPU transitions).
- `<OptimizedImage />` — `next/image` wrapper backed by `sharp` (AVIF/WebP).
- `<SitePreloader />` — 3-second logo preloader shown on initial load and full page reload.
- `<FloatingActionButtons />` — Animated WhatsApp school group button stacked above the scroll-progress Back-to-Top button.
- `<LiveVisitorCounter />` — Dynamic cross-device visitor counter powered by `/api/visitors`.
- **Anchor Scroll Offset Rule**: Every anchored section (`id="..."`) MUST include `scroll-mt-[114px] sm:scroll-mt-[110px]` so anchor jumps always land cleanly ~20px below the sticky top utility bar + sticky navbar.
- **No Debug Clutter**: Do NOT render Developer Mode toggles, raw API badges, or toast overlays in the user-facing production UI.

---

## 6. Subtle Animation Guidelines

- Keep animations light, crisp, and GPU-accelerated (`transform`, `opacity`, `grid-template-rows`).
- Standard durations: `duration-200` for hover/dropdowns/tabs, `duration-300 ease-out` for off-canvas drawer and accordions.
- Available built-in Tailwind v4 theme animations (defined in `@theme` inside `src/app/globals.css`):
  - `animate-marquee` (notice ticker, paused on hover)
  - `animate-fade-in` (panel/tab/slide transitions)
  - `animate-scale-in` (modals, dropdowns, calendar popovers)
  - `animate-slide-up` (toast notifications)
- Avoid heavy third-party animation libraries or distracting bounce/shake effects.

---

## 7. Full Multi-Device Responsiveness

Every page and component must be verified and clean across all device tiers with zero horizontal overflow (`overflow-x-clip`):
- **Mobile**: `< 640px` (`default`) — Off-canvas left-to-right navbar, stacked single-column grids, box-type table cards, full-width touch-friendly buttons.
- **Tablet**: `640px – 1023px` (`sm`, `md`) — 2-column grids, balanced header actions, off-canvas drawer.
- **Laptop**: `1024px – 1279px` (`lg`) — Full desktop horizontal mega-menu navbar, 12-column split Bento layouts, desktop tables.
- **PC / Wide Desktop**: `1280px+` (`xl`, `2xl`) — Comfortable breathing room inside `max-w-[1400px]` container.

---

## 8. Folder Structure & Naming Conventions

```text
public/assets/logo.png              # Public logo asset & favicon
src/
├── assets/logo.png                 # Static import logo for next/image blur & sharp optimization
├── app/
│   ├── api/visitors/route.ts       # Dynamic cross-device visitor counter API
│   ├── globals.css                 # Tailwind v4 @import + @theme tokens ONLY
│   ├── icon.png                    # App Router favicon (MACS logo)
│   ├── layout.tsx                  # Root layout, next/font/google, SitePreloader, SiteHeader, SiteFooter, FloatingActionButtons
│   └── page.tsx                    # Homepage (Server Component composing sections)
├── components/
│   ├── ui/                         # 100% reusable primitives (SearchableSelect, ModernDatePicker, ResponsiveTable, Modal, ScrollReveal, OptimizedImage)
│   ├── layout/                     # Persistent shell (SiteHeader, BrandHeader, MainNavbar, MobileNavDrawer, LanguageSwitcher, SitePreloader, FloatingActionButtons, LiveVisitorCounter, SiteFooter)
│   ├── modals/                     # Global modals (AdmissionModal, LoginModal, ResultMarksheetModal, GalleryLightboxModal, DownloadCategoryModal, InfoModal)
│   └── sections/                   # Page sections (HeroSection, AboutSection, NewsAndNoticeSection, ResultSearchSection, SscSuccessSection, InstitutionalRecordsSection, GallerySection, DownloadsLinksSection)
├── context/
│   └── SiteUIContext.tsx           # Shared UI state (language, modals, gallery lightbox, download category, synced tabs)
├── data/
│   └── siteData.ts                 # Bilingual institutional content & fallback/demo datasets
├── lib/
│   ├── api.ts                      # Laravel REST API + ISR fetch helper & resource download helper
│   └── dateUtils.ts                # Dynamic academic session, copyright year & Bengali digit helpers
└── types/
    └── index.ts                    # Centralized TypeScript interfaces
```

- **Component files**: `PascalCase.tsx` (named exports matching filename).
- **Data / Utility files**: `camelCase.ts`.
- **Route pages**: Next.js App Router conventions (`src/app/<route>/page.tsx`).

---

## 9. Laravel REST API & Next.js ISR Webhook Map

The frontend is structured to connect cleanly to a PHP Laravel backend with Next.js on-demand ISR revalidation:
- `GET /api/v1/home-hero` (ISR Tag: `['sliders', 'stats']`)
- `GET /api/v1/about`
- `GET /api/v1/events`
- `GET /api/v1/notices`
- `GET /api/v1/results?category=...&roll=...`
- `GET /api/v1/ssc-statistics`
- `GET /api/v1/messages`
- `GET /api/v1/gallery`
- `GET /api/v1/downloads`
- `POST /api/v1/admissions`
- `POST /api/revalidate` (Next.js webhook triggered by Laravel on content update)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
