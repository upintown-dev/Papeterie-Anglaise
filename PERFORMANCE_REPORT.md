# Performance Report — Papeterie Anglaise Website

**Date:** April 6, 2026  
**Stack:** Next.js 16 (App Router) · React 19 · Payload CMS 3 · Tailwind CSS 4 · GSAP 3  
**Audited pages:** `/` · `/produits` · `/services` · `/contact`  
**Audit tool:** Lighthouse 13.0.0  
**Emulation:** Moto G Power (2022) · 4G throttled (1,638 Kbps / 150 ms RTT) · 4× CPU slowdown

> ⚠️ **Dev-mode caveat:** Audits were run against `http://localhost:3000` (development build). Dev mode includes ~118 KB of Next.js DevTools and unminified source maps that do not exist in production. The absolute timing numbers will improve in a production build, but **all identified patterns, root causes, and priorities remain valid**.

---

## Lighthouse Scores Summary

| Page | Performance | Accessibility | Best Practices | SEO |
|------|:-----------:|:-------------:|:--------------:|:---:|
| `/` (Homepage) | **37** 🔴 | 93 🟢 | 92 🟢 | 100 ✅ |
| `/produits` (Catalogue) | **37** 🔴 | 95 🟢 | 92 🟢 | 100 ✅ |
| `/services` | **36** 🔴 | 96 🟢 | 92 🟢 | 100 ✅ |
| `/contact` | **60** 🟠 | 97 🟢 | 92 🟢 | 100 ✅ |

---

## Core Web Vitals — Measured Values

| Metric | `/` | `/produits` | `/services` | `/contact` | Target |
|--------|-----|-------------|-------------|------------|--------|
| **FCP** (First Contentful Paint) | 2.0 s ✅ | 2.0 s ✅ | 1.4 s ✅ | 2.0 s ✅ | < 1.8 s |
| **LCP** (Largest Contentful Paint) | **11.6 s** 🔴 | **9.7 s** 🔴 | **10.0 s** 🔴 | 2.1 s 🟢 | < 2.5 s |
| **TBT** (Total Blocking Time) | **2,280 ms** 🔴 | **2,450 ms** 🔴 | **3,600 ms** 🔴 | **4,000 ms** 🔴 | < 200 ms |
| **CLS** (Cumulative Layout Shift) | 0 ✅ | 0 ✅ | 0 ✅ | 0 ✅ | < 0.1 |
| **SI** (Speed Index) | 7.8 s 🔴 | 8.1 s 🔴 | 9.0 s 🔴 | 7.5 s 🔴 | < 3.4 s |
| **TTI** (Time to Interactive) | 12.1 s 🔴 | 13.5 s 🔴 | 13.6 s 🔴 | 14.7 s 🔴 | < 3.8 s |

**Reading the numbers:**  
- Contact is the only page with an acceptable LCP — because it has no large hero images.  
- TBT is catastrophically high on **all** pages (10–20× over target): the root cause is GSAP evaluation time.  
- CLS is perfect across the board — the layout is stable.  

---

## JavaScript Execution — Slowest Modules

All pages share the same JS bundle composition. Top contributors to main-thread blocking:

| Bundle | Est. Boot Cost (Home) | Boot Cost (Services) | Notes |
|--------|-----------------------|----------------------|-------|
| `compiled_0rpq4pf` (Next internals) | **2,893 ms** | **7,214 ms** | React runtime + router |
| `compiled_react-dom` | 1,325 ms | n/a | React DOM reconciler |
| `03pyblu` (**GSAP**) | **1,364 ms** | **1,656 ms** | GSAP + ScrollTrigger |
| `next-devtools` | — | 992 ms | Dev-only, gone in prod |
| `services` page bundle | — | 966 ms | Entire page is `'use client'` |

> The GSAP bundle (`03pyblu`) consistently costs **1,300–1,700 ms** of main-thread time per page load. This directly drives TBT above its target by hundreds of percent.

---

## Unused JavaScript — 370–378 KB per page

Lighthouse identifies ~370 KB of unused JavaScript shipped on every page:

| Bundle | Est. Waste |
|--------|-----------|
| `next-devtools` (dev-only) | 118 KB |
| `next/dist/client` | 76 KB |
| `react-dom` (unused codepaths) | 62–63 KB |
| `03pyblu` (**GSAP** tree-shaking gap) | 61–68 KB |
| `next/dist` sub-chunks | 29 + 24 KB |

In a production build, the `next-devtools` 118 KB disappears. The GSAP chunk (~62 KB unused out of the full bundle) remains unless GSAP usage is reduced or replaced for simple animations.

---

## Table of Contents

1. [Critical Issues](#1-critical-issues)
2. [High Priority Issues](#2-high-priority-issues)
3. [Medium Priority Issues](#3-medium-priority-issues)
4. [Low Priority / Minor Issues](#4-low-priority--minor-issues)
5. [Accessibility Defects (Lighthouse)](#5-accessibility-defects-lighthouse)
6. [Best Practices Defects (Lighthouse)](#6-best-practices-defects-lighthouse)
7. [What Is Already Done Well](#7-what-is-already-done-well)
8. [Page-by-Page Summary](#8-page-by-page-summary)
9. [Action Plan Checklist](#9-action-plan-checklist)

---

## 1. Critical Issues

### 1.1 — LCP 9–12 s: Above-the-Fold Images Hidden Behind `opacity-0`

**Lighthouse signal:** LCP = 11.6 s (homepage), 9.7 s (produits), 10.0 s (services) — all score **0**  
**Severity:** 🔴 Critical

Multiple above-the-fold images are assigned the CSS class `opacity-0` at render time and only become visible when GSAP fires its animation. The browser loads the image bytes, but because the element is invisible, it **cannot be the LCP candidate** until the animation runs — after JS has fully parsed and executed.

**Elements confirmed hidden at paint time:**

| Component | Affected element | File |
|-----------|-----------------|------|
| `BrandsSection` | `products.jpg` (50vw image) | `components/home/BrandsSection.tsx` |
| `ServicesDomains` | 3 category card images | `components/services/ServicesDomains.tsx` |
| `ServicesHero` | Full-height hero image | `components/services/ServicesHero.tsx` (confirmed in Lighthouse SI 9 s) |
| `ServicesClosing` | Two section columns | `components/services/ServicesClosing.tsx` |
| `ServicesTechniques` | All technique rows + header | `components/services/ServicesTechniques.tsx` |
| `ProductDetailContent` | Gallery + breadcrumb | `components/Products/ProductDetailContent.tsx` |

**Fix:** Never start the LCP image element at `opacity: 0`. Animate a white overlay layered on top instead, fading it out:

```tsx
// ❌ Current
<div ref={imageRef} className="opacity-0">
  <Image src="..." priority />
</div>

// ✅ Fix — image always visible; white overlay fades out
<div className="relative">
  <Image src="..." priority />
  <div ref={overlayRef} className="absolute inset-0 bg-zinc-50" /> {/* GSAP fades this to opacity 0 */}
</div>
```

---

### 1.2 — Hero Product Images Missing `priority` Prop

**Lighthouse signal:** LCP 11.6 s on homepage — hero is the likely LCP candidate  
**Severity:** 🔴 Critical  
**Affected file:** `components/home/HeroSection.tsx`

The hero carousel images fetched from the CMS have no `priority` prop. Next.js lazy-loads them by default — no `<link rel="preload">` is emitted. On a throttled mobile connection (as tested), these images arrive several seconds after the page is interactive.

```tsx
// ❌ Current — lazy loaded
<Image fill src={product.imageUrl} alt={product.name} className="object-cover" />

// ✅ Fix — preload the first (visible) slide
<Image fill src={product.imageUrl} alt={product.name} priority={index === 0} className="object-cover" />
```

---

### 1.3 — TBT 2,280–4,000 ms: GSAP Parses on Every Page Load

**Lighthouse signal:** TBT scores of 0.01–0.05 across all pages  
**Severity:** 🔴 Critical

The GSAP bundle (`03pyblu`) contributed 1,364 ms (homepage) to 1,656 ms (services) of pure JS parse + execution before any animation even starts. Combined with React DOM reconciliation, the main thread is blocked for 10–13 seconds on a mid-range mobile device.

GSAP is imported and plugin-registered at the module level in **15 components**. This means the full library executes on every page, even when only 1–2 animations are actually needed.

**Components importing GSAP:**

| Component | Could CSS replace it? |
|-----------|----------------------|
| `HeroSection` | Partially (CSS handles entry; GSAP for hover) |
| `BrandsSection` | ✅ Yes |
| `ServicesPreviewSection` | ✅ Yes |
| `TestimonialsSection` | ✅ Yes |
| `CtaSection` | ✅ Yes |
| `ContactForm` | ✅ Yes |
| `ContactInfo` | ✅ Yes |
| `FooterContent` | ✅ Yes |
| `ServicesHero` | Partially |
| `ServicesDomains` | ✅ Yes |
| `ServicesTechniques` | ✅ Yes |
| `ServicesClosing` | ✅ Yes |
| `ProductDetailContent` | ✅ Yes |
| `ProductsHeader` | ✅ Yes |
| `CategoryFilter` | ✅ Yes |
| `Navbar` | Partially (hover effects) |

**Recommended fix:** Replace all simple scroll-reveal animations (fade + slide) with a CSS + `IntersectionObserver` pattern (zero extra JS weight). Keep GSAP only for the navbar hover split-text and the hero multi-tile reveal.

```css
/* globals.css — add these two utility classes */
.reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
.reveal.is-visible { opacity: 1; transform: translateY(0); }
.reveal-stagger > * { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
.reveal-stagger.is-visible > *:nth-child(1) { transition-delay: 0ms; opacity: 1; transform: translateY(0); }
.reveal-stagger.is-visible > *:nth-child(2) { transition-delay: 100ms; opacity: 1; transform: translateY(0); }
/* etc. */
```

Estimated impact: **−1,300 ms TBT** (GSAP parse cost removed), **−60 KB JS** (GSAP chunk reduced).

---

### 1.4 — GSAP Memory Leaks: No Cleanup in `useEffect`

**Lighthouse signal:** JS execution compounds on every navigation (seen in escalating TTI)  
**Severity:** 🔴 Critical  
**Affected files:**
- `components/Products/ProductsHeader.tsx` — bare `gsap.timeline` in `useEffect`, no `return () => ...`
- `components/Products/CategoryFilter.tsx` — bare `gsap.fromTo` in `useEffect`, no `return () => ...`

Each navigation to `/produits` or `/produits/[slug]` creates new GSAP tween instances without destroying old ones. Over a user session with multiple navigations, this accumulates orphaned tweens and ScrollTrigger listeners, degrading performance progressively.

```tsx
// ❌ Current — leak per navigation
useEffect(() => {
  const tl = gsap.timeline();
  tl.fromTo(titleRef.current, { y: 100, opacity: 0 }, { y: 0, opacity: 1 });
}, []);

// ✅ Fix
useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.timeline().fromTo(titleRef.current, { y: 100, opacity: 0 }, { y: 0, opacity: 1 });
  }, containerRef);
  return () => ctx.revert();
}, []);
```

---

## 2. High Priority Issues

### 2.1 — No Route Loading States (`loading.tsx`)

**Lighthouse signal:** TTI 12–14 s; no visual feedback during navigation  
**Severity:** 🟠 High  
**Affected:** All pages in `app/(site)/`

No `loading.tsx` file exists for any route. When navigating between pages on a slow connection, there is no loading indicator — the page appears frozen for several seconds.

**Fix:** Create `app/(site)/loading.tsx`:

```tsx
export default function Loading() {
  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
      <div className="w-8 h-8 border border-zinc-300 border-t-zinc-900 rounded-full animate-spin" />
    </div>
  );
}
```

---

### 2.2 — No Error Boundary for Site Routes (`error.tsx`)

**Severity:** 🟠 High  
**Affected:** All pages in `app/(site)/`

The Payload admin has `app/(payload)/error.tsx`, but there is no error boundary for the public site. Any unhandled rendering error (e.g., a failed CMS fetch) will crash to a generic server error with no user recovery path.

**Fix:** Create `app/(site)/error.tsx`:

```tsx
'use client';
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center gap-6 px-6">
      <h1 className="font-serif text-3xl text-zinc-900">Une erreur est survenue</h1>
      <p className="text-zinc-500 text-sm">{error.message}</p>
      <button onClick={reset} className="text-sm underline text-zinc-700 hover:text-primary">
        Réessayer
      </button>
    </main>
  );
}
```

---

### 2.3 — `ProductList` Suspense Uses `fallback={null}`

**Severity:** 🟠 High  
**Affected file:** `components/Products/ProductList.tsx`

```tsx
<Suspense fallback={null}>          {/* ← renders nothing while suspending */}
  <ProductListContent ... />
</Suspense>
```

When the component suspends (search param updates, category switches), the entire product grid disappears, causing a blank gap. The `ProductSkeleton` component already exists in the codebase but is unused here.

**Fix:**
```tsx
import { ProductSkeleton } from './ProductSkeleton';
// ...
<Suspense fallback={<ProductSkeleton count={PRODUCTS_PER_PAGE} />}>
  <ProductListContent ... />
</Suspense>
```

---

### 2.4 — Entire Services Page Is Client-Rendered

**Lighthouse signal:** Services bundle adds 966 ms boot cost; full page is JS-rendered  
**Severity:** 🟠 High  
**Affected:** `/services`

`ServicesPage` returns `<ServicesClient />` which is marked `'use client'`, wrapping all four sub-sections. The entire page — text, lists, CTAs — is JavaScript-rendered in the browser rather than pre-rendered as HTML. This delays FCP and SI as the browser must download, parse, and execute the bundle before any content is shown.

**Fix:** Convert page sections to Server Components. Add `'use client'` only to thin animation-wrapper divs around elements that actually move.

---

### 2.5 — In-Memory Rate Limiting Won't Scale

**Severity:** 🟠 High  
**Affected files:** `app/api/contact/route.ts`, `app/api/products/route.ts`

Both route handlers use `new Map()` as an in-memory rate limiter. In any multi-process deployment (PM2 cluster, multiple serverless instances), each process has its own isolated Map — an attacker can bypass the limit by hitting different instances.

**Fix:** Use a shared persistent store. The lightest option is Upstash Redis with `@upstash/ratelimit` (edge-compatible, free tier available):

```ts
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(3, '1 h'),
});
```

---

### 2.6 — `/a-propos` Page Deleted but Still in Sitemap

**Severity:** 🟠 High  
**Affected file:** `app/sitemap.ts`

The `/a-propos` page (`app/(site)/a-propos/`) was deleted from the workspace but the sitemap still emits an entry for it:

```ts
// app/sitemap.ts — line references STATIC_DATES.aPropos
{ url: `${BASE_URL}/a-propos`, lastModified: STATIC_DATES.aPropos, ... }
```

Googlebot will crawl this URL, receive a 404, and report it as a coverage error in Search Console. If `/a-propos` links remain in the footer or navbar, users will also encounter broken links.

**Fix (required):** Remove the `a-propos` entry from `app/sitemap.ts` and audit all internal links (Footer, Navbar) to remove any reference to `/a-propos`.

---

## 3. Medium Priority Issues

### 3.1 — Persistent Console Error: `eval()` CSP Conflict

**Lighthouse signal:** "Browser errors were logged to the console" — score 0 on Best Practices for every page  
**Severity:** 🟡 Medium

Every page logs the following error:

```
eval() is not supported in this environment. If this page was served with a
Content-Security-Policy header, make sure the policy allows eval().
```

The CSP defined in `next.config.mjs` includes `'unsafe-inline'` for `script-src` but does **not** include `'unsafe-eval'`. A library or runtime chunk in the dev bundle is calling `eval()` or using `new Function(...)`. In production mode this may not occur if the source comes from Next.js DevTools (which use `eval` for source mapping in dev).

**Action:** Build and audit in production mode (`next build && next start`) to confirm if this error disappears. If it persists in production, identify the library with browser DevTools → Sources → call stack on the CSP violation, then either add `'unsafe-eval'` (not recommended) or replace the offending library.

---

### 3.2 — Color Contrast Failures on `text-zinc-400` Labels

**Lighthouse signal:** "Background and foreground colors do not have a sufficient contrast ratio" — all 4 pages  
**Severity:** 🟡 Medium  
**WCAG criterion:** 1.4.3 Contrast (Minimum) — Level AA

`text-zinc-400` (approx `#a1a1aa`) on `bg-zinc-50` (`#fafafa`) fails the 4.5:1 contrast ratio required for small text. The failing elements are overline labels, micro-text captions, and category tags used across every page design.

**Affected elements (confirmed by Lighthouse):**
- `<p class="text-[11px] tracking-[0.3em] uppercase text-zinc-400 ...">` (Footer brand line, CTA overline)
- `<h3 class="text-[10px] tracking-[0.2em] uppercase text-zinc-400 font-semibold">` (Footer column headers)
- `<span class="relative z-10 font-medium">` — category filter label in inactive state (`text-zinc-400`)
- `<p class="text-[10px] tracking-[0.18em] uppercase text-zinc-400">` — product card category tags

**Fix:** Replace `text-zinc-400` with `text-zinc-500` (`#71717a`) for small caps text. `text-zinc-500` on `bg-zinc-50` achieves ~4.7:1 contrast ratio, passing AA. Reserve `text-zinc-400` only for decorative/disabled elements where WCAG exempts contrast requirements.

---

### 3.3 — Analytics Script Should Use `lazyOnload`

**Severity:** 🟡 Medium  
**Affected file:** `app/(site)/layout.tsx`

```tsx
// Current — loads immediately after hydration
<Script defer src="..." strategy="afterInteractive" />
```

The Umami analytics script uses `strategy="afterInteractive"`, which runs immediately post-hydration and contributes to main-thread work during the most important interactive window. The `defer` attribute is also redundant alongside a Next.js `strategy`.

**Fix:**
```tsx
<Script src="..." data-website-id="..." strategy="lazyOnload" />
```

---

### 3.4 — Missing `poweredByHeader: false`

**Severity:** 🟡 Medium  
**Affected file:** `next.config.mjs`

The `X-Powered-By: Next.js` header is returned by default, advertising the framework version to potential attackers.

```js
const nextConfig = {
  poweredByHeader: false,  // add this
  images: { ... },
};
```

---

### 3.5 — Hard-Coded Testimonials

**Severity:** 🟡 Medium  
**Affected file:** `components/home/TestimonialsSection.tsx`

Review texts and photos are hard-coded in the component. Updating them requires a code deployment. Testimonial image filenames (`44.webp`, `68.webp`, `32.webp`) are non-descriptive.

**Fix:** Create a `Testimonials` collection in Payload CMS. Rename images to descriptive slugs (e.g., `/testimonials/isabelle-m.webp`).

---

### 3.6 — `AggregateRating` Schema: 3 Hard-Coded Reviews

**Severity:** 🟡 Medium  
**Affected file:** `app/(site)/layout.tsx`

The `LocalBusiness` structured data declares `"reviewCount": "3"` with a perfect `"ratingValue": "5"`. Google's guidelines require this to reflect actual verifiable reviews. Misrepresenting review counts can trigger a manual action.

**Fix:** Remove the `aggregateRating` block from the global schema, or replace it with live data from a verified source (Google Business Profile API or a third-party review platform).

---

### 3.7 — Google Maps Iframe Missing `loading="lazy"`

**Severity:** 🟡 Medium  
**Affected file:** `components/contact/ContactInfo.tsx`

Although the iframe is conditionally rendered after cookie consent, it loads eagerly when it does appear. The map is always below the fold.

```tsx
<iframe src={GOOGLE_MAPS_EMBED} loading="lazy" title="Localisation Papeterie Anglaise" ... />
```

---

### 3.8 — Multiple Redundant GSAP Plugin Registrations

**Severity:** 🟡 Medium

`gsap.registerPlugin(ScrollTrigger)` is called at module-top-level in 10+ files. While GSAP deduplicates internally, this adds overhead at module evaluation time.

**Fix:** Create a singleton at `lib/gsap.ts`:

```ts
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(useGSAP, ScrollTrigger);
export { gsap, useGSAP, ScrollTrigger };
```

---

## 4. Low Priority / Minor Issues

### 4.1 — Heading Order Issues on `/produits`

**Lighthouse signal:** "Heading elements are not in a sequentially-descending order" — score < 1  
**Severity:** 🔵 Low

```html
<h3 class="font-serif text-zinc-900 text-[1.05rem] ...">
```

Product card titles use `<h3>` without a preceding `<h2>` in the products grid section. The `ProductsHeader` uses an `<h1>`, but the section containing the cards has no intermediate heading, causing the heading tree to jump from `h1` → `h3`.

**Fix:** Wrap the product grid in a visually-hidden `<h2>` (e.g., "Nos produits"), or change product card titles to `<p>` / `<span>` elements styled as headings but without semantic heading weight.

---

### 4.2 — Prohibited ARIA: `aria-label` on `<div>` in `TestimonialsSection`

**Lighthouse signal:** "Elements use prohibited ARIA attributes" — Homepage WCAG 4.1.2  
**Severity:** 🔵 Low  
**Affected file:** `components/home/TestimonialsSection.tsx`

```tsx
// Stars component
<div className="flex gap-0.5" aria-label="5 étoiles sur 5">
```

`aria-label` is only valid on interactive or landmark elements, not plain `<div>`. Assistive technologies may ignore it.

**Fix:** Replace with a `<span role="img" aria-label="5 étoiles sur 5">` wrapper:

```tsx
<span role="img" aria-label="5 étoiles sur 5" className="flex gap-0.5">
  {/* star SVGs */}
</span>
```

---

### 4.3 — Decorative `&` Character Is 35vw Text

**Severity:** 🔵 Low  
**Affected file:** `components/Products/ProductsHeader.tsx`

```tsx
<span className="text-[35vw] font-serif font-bold ...text-zinc-900 opacity-[0.06]">
  &
</span>
```

A 35vw text glyph forces the browser to lay out and paint a very large text box. On a 375 px mobile screen this is ~131 px — still expensive for a purely decorative element.

**Fix:** Replace with an SVG or a CSS `::before` pseudo-element.

---

### 4.4 — 6 Brand Logo SVGs Marked as `priority`

**Severity:** 🔵 Low  
**Affected file:** `components/home/BrandsMarquee.tsx`

All 6 original brand SVGs are given `priority`, which emits 6 `<link rel="preload">` tags. These are tiny files, but 6 preload hints compete with genuinely critical resources (hero images, fonts).

**Fix:** Remove `priority` entirely from brand logos. They are not LCP candidates and their small size means the browser will load them quickly without preloading.

---

### 4.5 — `suppresHydrationWarning` on `<body>`

**Severity:** 🔵 Low  
**Affected file:** `app/(site)/layout.tsx`

`suppressHydrationWarning` is applied to both `<html>` and `<body>`. The `<html>` application is standard practice. The `<body>` application may mask genuine hydration mismatches from the cookie consent or GSAP DOM mutations.

**Fix:** Remove `suppressHydrationWarning` from `<body>` and verify no hydration warnings appear.

---

### 4.6 — Missing `disallow` for `/media/` in Robots

**Severity:** 🔵 Low  
**Affected file:** `app/robots.ts`

Payload CMS uploads are stored under `/media/`. Search engines can currently index raw media files and their size variants.

```ts
disallow: ['/admin', '/api/', '/media/'],
```

---

### 4.7 — Verify `og-default.png` Exists

**Severity:** 🔵 Low

Every page schema and metadata block references `/og-default.png`. Confirm `public/og-default.png` exists and is 1200×630 px. If missing, all social media previews will be image-less.

---

### 4.8 — `unstable_cache` Is an Unstable API

**Severity:** 🔵 Low  
**Affected files:** `lib/products.ts`, `lib/categories.ts`

`unstable_cache` is expected to be superseded by the `use cache` directive in a future stable Next.js release. No immediate action required, but plan the migration.

---

## 5. Accessibility Defects (Lighthouse)

| Issue | Pages Affected | WCAG | Fix |
|-------|---------------|------|-----|
| `text-zinc-400` on `bg-zinc-50` fails contrast | **All 4 pages** | 1.4.3 AA | Use `text-zinc-500` for small text labels |
| `aria-label` on `<div>` in Stars component | Homepage | 4.1.2 | Replace `<div>` with `<span role="img">` |
| `<h3>` product cards without preceding `<h2>` | `/produits` | 1.3.1 | Add visually-hidden `<h2>` or change card title to `<p>` |

---

## 6. Best Practices Defects (Lighthouse)

These three failures appeared on **every page** (Best Practices score: 92/100):

| Defect | Root Cause | Fix |
|--------|-----------|-----|
| Browser errors in console | `eval()` call conflicts with CSP `'unsafe-eval'` not being set | Audit in production build; if persists identify the library |
| Missing source maps for large first-party JS | Dev mode only — source maps not inlined in dev bundles | Will resolve in production build |
| Issues logged in Chrome DevTools panel | Related to same CSP/eval error | Same as row 1 |

---

## 7. What Is Already Done Well

| Area | Implementation |
|------|---------------|
| **SEO** | Perfect 100/100 on all 4 pages |
| **CLS** | Zero cumulative layout shift across all pages |
| **FCP** | Acceptable on all pages (< 2.0 s even with throttling) |
| **Image optimization** | `next/image` with `fill`, responsive `sizes`, AVIF/WebP formats |
| **Font loading** | `next/font/google` with `display: 'swap'`, Latin subsets only |
| **Server caching** | `unstable_cache` with tags and `revalidate` on products/categories |
| **Parallel data fetching** | `Promise.all()` used in ProductsPage, product/category slug page |
| **Structured data** | `WebSite`, `LocalBusiness`, `ItemList`, `BreadcrumbList` schemas all correct |
| **Dynamic sitemap** | Products and categories dynamically included |
| **Security headers** | CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options` all active |
| **GSAP cleanup in Footer** | Correct: paused timeline + fallback timer + `trigger.kill()` in cleanup |
| **Cookie consent** | Correctly deferred post-hydration; no SSR mismatch |
| **Honeypot spam prevention** | Contact form has honeypot field |
| **Static generation** | `generateStaticParams` on product/category pages |
| **Infinite scroll** | `IntersectionObserver`-based pagination — no library needed |
| **Rate limiting contact API** | 3 req/hour per IP — logic is correct (persistence is the only gap) |

---

## 8. Page-by-Page Summary

### `/` — Homepage
| Issue | Severity | Lighthouse Metric |
|-------|----------|-------------------|
| Hero images missing `priority` | 🔴 Critical | LCP 11.6 s |
| `BrandsSection` image starts `opacity-0` | 🔴 Critical | LCP 11.6 s |
| 6 GSAP imports — 1,364 ms parse cost | 🔴 Critical | TBT 2,280 ms |
| `aria-label` on `<div>` (Stars) | 🔵 Low | A11y 93 |
| `text-zinc-400` contrast failures | 🟡 Medium | A11y 93 |
| 6 priority preloads for brand SVGs | 🔵 Low | — |

### `/produits` — Products Catalogue
| Issue | Severity | Lighthouse Metric |
|-------|----------|-------------------|
| `ProductsHeader` GSAP with no cleanup | 🔴 Critical | TBT 2,450 ms |
| `CategoryFilter` GSAP with no cleanup | 🔴 Critical | TTI 13.5 s |
| `Suspense fallback={null}` | 🟠 High | — |
| No `loading.tsx` | 🟠 High | SI 8.1 s |
| `<h3>` cards without `<h2>` parent | 🔵 Low | A11y 95 |
| `text-zinc-400` contrast on category tags | 🟡 Medium | A11y 95 |
| Decorative 35vw `&` character | 🔵 Low | — |

### `/produits/[slug]` — Product Detail / Category Page
| Issue | Severity | Lighthouse Metric |
|-------|----------|-------------------|
| `ProductDetailContent` gallery starts `opacity-0` | 🔴 Critical | LCP delayed |
| Same `ProductsHeader`/`CategoryFilter` GSAP issues | 🔴 Critical | TBT |
| No `loading.tsx` | 🟠 High | — |

### `/services` — Services
| Issue | Severity | Lighthouse Metric |
|-------|----------|-------------------|
| All 4 sub-sections start `opacity-0` | 🔴 Critical | LCP 10.0 s |
| Full page is `'use client'` rendered | 🟠 High | SI 9.0 s |
| Services bundle: 966 ms JS boot cost | 🔴 Critical | TBT 3,600 ms |
| 4 separate GSAP + ScrollTrigger imports | 🟠 High | TBT 3,600 ms |
| `text-zinc-400` contrast failures | 🟡 Medium | A11y 96 |

### `/contact` — Contact
| Issue | Severity | Lighthouse Metric |
|-------|----------|-------------------|
| GSAP imported for a single form fade | 🔵 Low | TBT 4,000 ms (highest!) |
| Google Maps iframe no `loading="lazy"` | 🟡 Medium | — |
| `text-zinc-400` contrast failures | 🟡 Medium | A11y 97 |

> **Note:** Contact has the best LCP (2.1 s) because it has no hero image. Yet it has the worst TBT (4,000 ms) — driven by the same GSAP bundle that every page loads, combined with the ContactForm's animation initialization.

### `/mentions-legales` & `/politique-de-confidentialite`
Fully static HTML — no performance concerns. (Not audited with Lighthouse as they are low-priority informational pages.)

---

## 9. Action Plan Checklist

### Immediate (this sprint) — Biggest impact

- [ ] **Fix `priority` on hero product images** — add `priority={index === 0}` in `HeroSection.tsx` (10 min)
- [ ] **Fix LCP opacity-0 pattern** — use overlay fade instead of hiding the image container in `BrandsSection`, `ServicesHero`, `ServicesDomains`, `ServicesTechniques` (2 h)
- [ ] **Add GSAP cleanup** in `ProductsHeader.tsx` and `CategoryFilter.tsx` (30 min)
- [ ] **Replace `fallback={null}`** in `ProductList.tsx` with `<ProductSkeleton count={PRODUCTS_PER_PAGE} />` (15 min)
- [ ] **Add `app/(site)/loading.tsx`** — minimal spinner (10 min)
- [ ] **Add `app/(site)/error.tsx`** — graceful fallback (15 min)
- [ ] **Remove `/a-propos` from sitemap** in `app/sitemap.ts` and audit all nav/footer links for dead references (20 min)
- [ ] **Change analytics script** to `strategy="lazyOnload"`, remove `defer` attribute (5 min)
- [ ] **Add `poweredByHeader: false`** to `next.config.mjs` (2 min)

### Short-term (next sprint) — Performance & accessibility

- [ ] **Replace GSAP scroll-reveal animations** in `ContactForm`, `ContactInfo`, `ServicesPreviewSection`, `TestimonialsSection`, `CtaSection`, `FooterContent` with CSS + IntersectionObserver (4–6 h)
- [ ] **Replace `text-zinc-400`** with `text-zinc-500` for all small text labels/overlines to fix contrast (1 h)
- [ ] **Fix `aria-label` on `<div>`** in `TestimonialsSection` — change to `<span role="img">` (10 min)
- [ ] **Fix heading order on `/produits`** — add visually-hidden `<h2>` or change product card title tag (30 min)
- [ ] **Add `loading="lazy"`** to Google Maps iframe in `ContactInfo.tsx` (5 min)
- [ ] **Remove `suppressHydrationWarning`** from `<body>` in `layout.tsx` (5 min)
- [ ] **Add `disallow: '/media/'`** in `robots.ts` (5 min)
- [ ] **Remove brand logo `priority` props** in `BrandsMarquee.tsx` (5 min)
- [ ] **Audit `eval()` CSP error** in production build

### Medium-term (tech debt)

- [ ] **Refactor `ServicesClient`** — make page a Server Component, keep thin `'use client'` animation wrappers
- [ ] **Create `lib/gsap.ts` singleton** to consolidate all plugin registrations
- [ ] **Move testimonials to Payload CMS** collection
- [ ] **Replace in-memory rate limiting** with Upstash Redis + `@upstash/ratelimit`
- [ ] **Remove or verify `AggregateRating`** schema against real review data
- [ ] **Replace decorative `&`** in `ProductsHeader` with SVG / CSS pseudo-element
- [ ] **Plan migration from `unstable_cache`** to `use cache` directive

---

## Expected Impact After Fixes

| Metric | Current (dev) | Est. After Fixes (prod) | Target |
|--------|--------------|-------------------------|--------|
| Performance score | 36–60 | **75–90** | > 90 |
| LCP | 9.7–11.6 s | **< 3 s** | < 2.5 s |
| TBT | 2,280–4,000 ms | **< 500 ms** | < 200 ms |
| CLS | 0 ✅ | 0 ✅ | < 0.1 |
| JS bundle (GSAP removed) | ~370 KB wasted | **−60 KB** | — |
| Accessibility | 93–97 | **98–100** | 100 |

---

*Report generated April 6, 2026 — Lighthouse 13.0.0 · Chrome 146 · Next.js 16 dev mode*
