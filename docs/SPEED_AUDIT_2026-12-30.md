# Ghar Aangan — Speed Audit & Optimization Log (2026-12-30)

Store: `https://www.gharaangan.com/`  
Branch: `dawn-redesign-2027` (`1af44aa` → `ed18f09`)  
Constraint: **Zero changes to fonts, colours, styling, layout, or visual appearance.**

---

## 1. Baseline Metrics (Before Fix)

### PageSpeed Insights (Dec 30, 2026)

| Metric | Mobile | Desktop |
|---|---|---|
| **Performance** | **99** | **78** |
| First Contentful Paint (FCP) | 1.2 s | 0.3 s |
| Largest Contentful Paint (LCP) | 1.2 s | 0.8 s |
| Total Blocking Time (TBT) | 50 ms | 30 ms |
| Cumulative Layout Shift (CLS) | **0** | **0.482** |
| Speed Index | 3.1 s | 1.0 s |

### GTmetrix (Seattle, WA · Dec 30, 2026 · Lighthouse 12.6.1)

| Metric | Value |
|---|---|
| Grade | **C** |
| Performance / Structure | **70%** / **88%** |
| LCP | 590 ms |
| TBT | **1.4 s** |
| CLS | 0.01 |
| Speed Index | 948 ms |
| Time to Interactive | 3.5 s |
| Fully Loaded Time | 8.4 s (Onload 4.0 s) |
| Total Page Size | **4.59 MB** (14.7 MB uncompressed) |
| Total Requests | **329** |

**Top GTmetrix Issues:**
- **High:** Reduce JavaScript execution time (`1.9 s` spent executing JS)
- **High:** Avoid enormous network payloads (`4.66 MB`)
- **Med-Low:** Avoid long main-thread tasks (`20` long tasks)
- **Med-Low:** Eliminate render-blocking resources (potential savings `216 ms`)
- **Med-Low:** Avoid an excessive DOM size (`1,140` elements)
- **Med-Low:** Serve static assets with an efficient cache policy (`194 KB`)
- **Low:** Reduce unused JavaScript (`481 KB`), Properly size images (`88.7 KB`)

---

## 2. Theme Fixes Applied (`1af44aa`)

| Issue | Change Made | File |
|---|---|---|
| **Desktop CLS `0.482`** | Replaced `aspect-ratio: auto` on the desktop hero `<picture>` with the image's exact intrinsic aspect ratio (`--ga-hero-ar-d` / `--ga-hero-ar-m`) so the hero reserves its full height from first paint before the image finishes loading. Added `decoding="sync"` alongside `fetchpriority="high" loading="eager"` on slide 1. | `sections/ga-hero.liquid` |
| **~1.15 MB JS/CSS & high TBT on initial load** | Converted the below-the-fold YouTube story video iframe (`jLSVeNXRaRs`) from eager load on `DOMContentLoaded` to lazy-mount via `IntersectionObserver` (`rootMargin: '300px 0px'`). Preserves the clean `--ga-deodar` frame (no cover image flash), autoplay, and Mute/Unmute toggle. Fallback mounts immediately if `IntersectionObserver` is unavailable. | `sections/ga-story-video.liquid` |
| **Render-blocking CSS & unused font preload** | Deferred the 6 closed cart-drawer stylesheets (`component-cart-drawer.css`, `component-cart.css`, `component-totals.css`, `component-price.css`, `component-discounts.css`, `ga-cart-drawer.css`) and `component-localization-form.css` via `media="print" onload="this.media='all'"` with `<noscript>` fallbacks. Removed the unused Dawn `assistant_n4` font preload (theme renders with **`Anek Devanagari`** and **`Mukta`**, both untouched). | `layout/theme.liquid` |

**Assets eliminated from initial above-the-fold load (from GTmetrix waterfall):**
- YouTube `base.js` (`581 KB`), `m=r78Drb` (`221 KB`), `m=root,base` (`164 KB`), `jLSVeNXRaRs` embed HTML (`66.8 KB`), `www-player.css` (`59.4 KB`), YouTube Roboto font (`39.2 KB`), `iframe_api` + `www-widgetapi.js` (`16.6 KB`), plus ~15 YouTube API/telemetry calls.
- Unused Dawn `assistant_n4.woff2` preload (`11.9 KB`).
- 6 render-blocking cart-drawer CSS requests.

### Verification
- `shopify theme check`: **0 errors**, 32 pre-existing warnings (`251` files inspected).
- Confirmed zero references to `--font-body-family`, `--font-heading-family`, or `scroll-trigger` in any `assets/ga-*.css` or `sections/ga-*.liquid` file.

### Follow-Up Fix (`ed18f09`) — First-Load Header Flash
- **Symptom:** On mobile and desktop, a first-time visitor briefly saw the running announcement bar pushed down for a few milliseconds on initial paint after deferring `component-cart-drawer.css`.
- **Root Cause:** `<cart-drawer class="drawer">` renders above `header-group` in `layout/theme.liquid`. While `component-cart-drawer.css` was deferred with `media="print" onload="this.media='all'"`, the inline rule in `snippets/cart-drawer.liquid` only set `visibility: hidden` (still occupying layout height in normal document flow until `component-cart-drawer.css` loaded).
- **Fix:** Added critical inline CSS in `<head>` of `layout/theme.liquid`:
  ```css
  .drawer:not(.active){position:fixed;inset:0;visibility:hidden;pointer-events:none}
  ```
  Keeps the closed drawer completely out of document flow from frame 0, preserves all 6 deferred cart-drawer stylesheets off the critical path, and keeps Dawn's slide-out close transition intact.
- **Verification:** `shopify theme check` passed (`0` errors, `32` pre-existing warnings).

---

## 3. Remaining External / Shopify Admin Items (Not in Theme Repo)

These appeared in the GTmetrix waterfall and require changes in Shopify Admin, Google Tag Manager, or third-party app settings:

1. **Header Logo `logo_shopify.svg` is `310 KB`** (waterfall page 2)
   - Likely contains an embedded large base64 PNG/JPG inside an SVG wrapper.
   - **Action:** Re-upload in Shopify Files / Theme Editor as a compressed PNG/WebP (~400 px wide) or clean vector SVG. Estimated savings: **~285 KB** on every page load.
2. **Two Google Tag Manager containers loading** (waterfall pages 3–4)
   - `GTM-5RFNHL9R` (`182 KB`)
   - `GTM-WSJ8L5N9` (`182 KB`)
   - Plus `MC-0...` (`182 KB`) and Meta Pixel (`fbevents.js` `100 KB` + config `113 KB`).
   - **Action:** Audit which GTM container is active; removing a duplicate saves **~182 KB** and main-thread JS execution time.
3. **Shopify platform / checkout chunks & Instafeed**
   - `6ec9a0fa.DgBdjVSs.js` (`391 KB`), `worker.modern.js` (`>7.5 s` incomplete), `deferred-boot`, `OnePage`, and Instafeed (`cdn.nfcube.com`, ~`60 KB`) are injected outside theme Liquid files.
   - **Action:** Keep only essential Shopify apps and pixels enabled.

---

## 4. Re-Test Checklist

- [ ] Re-run **PageSpeed Insights** (Mobile & Desktop) on the updated preview/live theme and confirm Desktop CLS drops near `0`.
- [ ] Re-run **GTmetrix** and confirm initial JS payload, TBT, and request count drop sharply.
- [ ] Visually verify at `360px` and `1440px`:
  - Hero banner loads with zero jump/crop.
  - Fonts (`Anek Devanagari` & `Mukta`) render identically.
  - "From our courtyard to yours" video autoplays muted when scrolled into view and Unmute works.
  - Cart drawer opens and renders cleanly.
- [ ] Replace `logo_shopify.svg` (`310 KB`) with an optimized file when ready.
- [ ] Audit duplicate GTM container (`GTM-5RFNHL9R` vs `GTM-WSJ8L5N9`).
