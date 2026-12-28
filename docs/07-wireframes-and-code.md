# 07. Mobile Wireframes, Editor Settings, States & Starter Code (Parts 10–13)

## 10. Mobile Wireframes (360 px)
- **Home Top:** Offer bar (40) → Header (60: menu, logo, search, cart) → Hero 4:5 (real 44 px headline + 56 px CTA + ridge) → Category row (scroll) → "From our Pahadi kitchen" + ridge + chips (44) + 2-col product cards → Bottom nav (64: Home, Shop, Search, Chat, Cart).
- **Product Page:** Header (60) → 1:1/4:5 Gallery (`1/8`) + scrollable thumbs → 34 px H1 + subtitle + stars → Price + struck MRP + chip + unit price + "Incl. taxes" → Pack-size tiles (3/row) → Dashed offer box + Copy code → `[- 1 +]` + Add to cart (56) → Buy now (56) → 4-icon trust row → Sticky bar after scroll (`img`, size, price, `ADD`).
- **Cart Drawer:** Header ("Your basket (n)" + X) → Line items (`img`, title, `[- 1 +]`, price) → 1-row add-ons → Subtotal → Fixed Checkout button + "COD available. UPI and cards."

## 11. Editor Settings Matrix
Every section also includes: background colour (token list), top/bottom spacing, `show_on_mobile`, `show_on_desktop`, and ≥1 preset.

| Section | Key Settings | Blocks |
|---|---|---|
| `ga-announcement` | speed, pause button | message: text, link, code, start, end |
| `ga-header` | logo, logo width, main menu, sticky | promo tile, category tile |
| `ga-hero` | autoplay, interval | slide: mobile/desktop image, heading, text, button, link, position, colour |
| `ga-category-row` | heading | category: image, label, link |
| `ga-product-tabs` | heading, mobile limit, desktop limit | tab: label, collection |
| `ga-story` | video, poster, heading, text, button | none |
| `ga-bestsellers` | heading, collection, limit | none |
| `ga-process` | heading, button | step: photo, name, sentence |
| `ga-proof` | heading, batch, date, report file | figure: value, label; table row |
| `ga-aangan-stories` | heading | review: photo, quote, name, city, product |
| `ga-video-reviews` | heading | video: id or file, thumbnail, title |
| `ga-marketplaces` | heading (off by default) | logo: image, link |
| `ga-community` | handle, profile link | tile: image, link |
| `ga-faq` | heading, output JSON-LD | question, answer |
| `ga-footer` | logo, licence text, contact fields | column: menu or text |

## 12. Component States to Design & Test
- **Add to cart:** default, pressed, spinner, added, error (with reason), sold out
- **Size tile:** default, selected, focus, sold out
- **Quantity:** min reached, max stock reached (e.g., "Only 3 jars are left. Your quantity was changed to 3.")
- **Coupon copy:** default, copied, clipboard blocked (selectable text fallback)
- **Product card:** no image, no compare-at, no reviews, long title, 5-figure price
- **Carousel:** 1 item (no arrows), start, end
- **Cart drawer:** loading, empty, filled, network error + retry
- **Search:** typing, results, none found + popular products
- **Video:** thumbnail, loading, playing, failed
- **Images:** reserved space before load, descriptive alt text

## 13. Starter Code Reference Notes
- **Tokens & buttons (`assets/ga-base.css`):** Use CSS custom properties (`--ga-deodar`, `--ga-geru`, `--ga-ghee`, `--ga-biswar`, `--ga-chuna`, `--ga-neela`, `--ga-ink`, `--ga-leaf`, `--ga-h1`, `--ga-h2`, `--ga-radius`, `--ga-gutter`). Note Dawn uses `62.5%` root font size (`1rem = 10px`).
- **Carousel (`ga-track`):** Pure CSS Grid + `scroll-snap-type: x mandatory`, `grid-auto-columns: 62%` mobile / `calc(25% - 9px)` desktop (`≥990px`), `scrollbar-width: none`.
- **Sticky Buy Bar (`ga-sticky-atc`):** Custom element using `IntersectionObserver` toggling `data-visible` & `inert`, submitting the same product form as the main button.
- **Hero Art Direction:** `<picture>` with `<source media="(min-width: 750px)">`, `widths` 420–1080 mobile / 1200–2400 desktop, `fetchpriority="high" loading="eager"` on slide 1 only.
- **Price & Unit Price:** Compute `% off` dynamically from `compare_at_price` and `price` (and exact `₹300 off` only when `compare_at_price - price == 30000`), unit price from `product.metafields.ga.net_quantity` & `unit`.
- **Add Bundle (`cart/add.js`):** Single `POST` with `{ items: [{id, quantity}] }`, then refresh cart drawer via Dawn's Section Rendering API.
