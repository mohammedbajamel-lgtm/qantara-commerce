# Qantara Commerce — E-Commerce Services & Product Studio Website

> **Configurable Placeholder Brand Notice:** `Qantara Commerce` (`قنطرة للتجارة`) is a temporary placeholder brand name configured centrally in [`src/config/brand.ts`](src/config/brand.ts). Update that single file before public launch.

A bilingual (**English LTR** & **Arabic RTL**) production website built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Playwright**.

## Architecture & Highlights

- **Design System (`src/app/globals.css`)**: Warm Alabaster (`#F8F7F4`), Deep Obsidian (`#0B0D0C`), and Refined Emerald (`#0B6E63` / `#10B981`) token system with self-hosted **Plus Jakarta Sans**, **IBM Plex Sans Arabic**, and **JetBrains Mono** via `@fontsource`.
- **True Bilingual EN / AR (RTL)**:
  - Clean root English URLs (`/`, `/services`, `/product-studio`, etc.) and `/ar/...` Arabic URLs via `src/middleware.ts`.
  - Server-rendered `<html lang="en" dir="ltr">` and `<html lang="ar" dir="rtl">` with canonical URLs, `hreflang` alternates, and natural EN/AR copywriting.
- **Complete Multi-Page Coverage (26 Static/SSG Routes)**:
  - `/` & `/ar` — Flagship homepage with interactive hero audit preview, asymmetric 6-service bento, interactive multi-SKU Product Studio showcase, 6-step workflow, Shopify & Salla compatibility, philosophy, FAQ, and CTA.
  - `/services` & all 6 dedicated service pages (`/services/store-setup`, `/services/store-management`, `/services/product-optimization`, `/services/content-creation`, `/services/integrations`, `/services/operations`).
  - `/product-studio` — Dedicated SaaS product landing page transparently marked **In Development** with illustrative sample catalog data and early-access waitlist.
  - `/about`, `/contact`, `/privacy`, `/terms`.
- **Technical SEO & Security**:
  - Dynamic `sitemap.xml`, `robots.txt`, `opengraph-image`, Organization JSON-LD, and per-page localized metadata.
  - Strict security headers in `next.config.ts` (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
  - Server-validated `/api/contact` and `/api/waitlist` endpoints with honeypot spam protection that honestly report unconfigured delivery rather than simulating success.

## Local Development

Use Node.js 22 and npm.

```bash
npm ci
npm run dev
```

### Quality & Build Commands

Run `npx playwright install chromium` once before running the browser tests. The tests use the production build, so run `npm run build` first.

```bash
npm run typecheck   # TypeScript strict check
npm run lint        # ESLint (next/core-web-vitals + typescript)
npm run build       # Production build (34 static/SSG routes)
npm run start       # Production server
npm run test:e2e    # Playwright E2E, 9-viewport overflow, RTL & screenshot QA
```

## Remaining Configuration Before Public Launch

1. **Brand Identity (`src/config/brand.ts`)**: Replace the temporary `Qantara Commerce` / `قنطرة للتجارة` brand name and set `isPlaceholderBrand: false`.
2. **Environment Variables (`.env.local`)**: Copy `.env.example` to `.env.local` and configure:
   - `NEXT_PUBLIC_SITE_URL` — your production domain (used for canonical URLs, `sitemap.xml`, and `robots.txt`).
   - `CONTACT_FORM_WEBHOOK_URL` — server-side webhook or email-relay endpoint for `/api/contact`.
   - `WAITLIST_WEBHOOK_URL` — server-side webhook or email-relay endpoint for `/api/waitlist`.
3. **Legal Review (`/privacy` & `/terms`)**: Both legal pages contain explicit business-owner review banners and bracketed placeholders for your legal entity name, registration details, governing jurisdiction, and official legal/privacy contact email. Review with qualified counsel before publishing.
4. **Optional Analytics**: No third-party tracking scripts are bundled by default. If you add analytics later, update the `Content-Security-Policy` in `next.config.ts` and document the processor in `/privacy`.
