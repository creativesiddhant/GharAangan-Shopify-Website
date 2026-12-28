# 04. Product Page (`product.json` / `ga-main-product`) (Part 5)

## 5.1 Order
- **Mobile:** 1. Gallery → 2. Title/subtitle/stars → 3. Price/MRP/off/unit/tax → 4. Pack-size tiles → 5. Offer box → 6. Qty + Add to cart + Buy now → 7. Delivery check + trust row → 8. Frequently bought together → 9. Info accordions → 10. Proof/lab report → 11. Bilona steps (ghee only) → 12. Pahad banner → 13. Reviews → 14. FAQ → 15. Recipes videos → 16. Related & bestsellers.
- **Desktop:** 2 columns — gallery 55% sticky left, info right.
- Every block reorderable in Theme Editor.

## 5.2 Gallery
Full-width swipe on mobile (consistent 1:1 or 4:5), counter `1 / 8`, scrollable 64 px thumbnail strip. Tap opens full-screen pinch-zoom viewer. First image eager + `fetchpriority="high"`; others lazy. Variant change jumps to variant image. Infographic text readable at 360 px (max 25 words/image).

## 5.3 Title Block
H1 34 px (`A2 Pahadi bilona ghee`), subtitle (`1 litre glass jar, made in Uttarakhand`), stars + count linking to reviews. Show "bought recently" **only** from real order data (otherwise omit).

## 5.4 Price Block
Price 36 px heading face, struck MRP 18 px, green chip (`% off` — or exact `₹300 off` rule when `compare_at - price == 30000`), unit price (`₹1,599 per litre`), net weight in g from metafield, "Inclusive of all taxes". Updates instantly on variant change with screen-reader live announcement.

## 5.5 Pack-Size Tiles
Radio group of large tiles (3/row mobile, 2 if labels long, min 76 px tall). Each shows size, price, per-litre price, optional true ribbon. Selected: 2.5 px dashed geru border, pale gold fill, small tick. Sold out: struck through, selectable for "Notify me".
- **Current store sells each size as a separate product (`550ml`, `1l`, `2l`, `5l`).** Keep existing URLs! Link sibling products via metafield `ga.size_siblings` (or Shopify Combined Listings if plan allows). Never merge into variants without owner approval & 301 redirects.

## 5.6 Offer Box
Dashed gold border, short headline, code, 48 px "Copy code" button → "Code copied" (with selectable fallback if clipboard blocked). Editable with dates. Show **only** discounts checkout actually applies.

## 5.7 Actions & Sticky Buy Bar
- 48 px qty stepper beside full-width 56 px geru "Add to cart".
- 56 px deodar "Buy now" below (Shopify checkout route, COD visible at checkout).
- **Sticky buy bar (`ga-sticky-atc`):** appears via `IntersectionObserver` once main button scrolls out of view. Shows thumbnail, selected size, price, Add to cart (submits same form!). Includes safe-area padding, never covers footer links.

## 5.8 Delivery & Trust
- PIN check only if real serviceability source exists; otherwise "Delivery usually takes X–Y days" (owner-confirmed).
- 4-icon trust row: Lab tested, Cash on delivery, Secure payment, Replacement for damaged jars (matching refund policy).

## 5.9 Frequently Bought Together (`ga-bundle`)
Products from `ga.bundle`. Mobile = **vertical rows** (tick box, 72 px photo, name, size selector, price). Total + "Add 3 items" (single `/cart/add.js` call with `items` array). Show savings only if real Shopify discount exists. Untick & explain sold-out items.

## 5.10 Accordions
Description (open default on desktop only), Inside & nutrition (real label), How to use, Storage, Shipping & returns. Metafields: `ga.description_long`, `ga.nutrition`, `ga.usage`, `ga.storage`. 56 px rows.

## 5.11 Pahad Banner
Full-width original Kumaoni illustration (snow peaks, deodar slopes, terraces, stone/slate house, Aipan courtyard, woman churning). Cream text card over (desktop) / below (mobile). Separate mobile crop. SVG <60 KB or AVIF/WebP <100 KB.

## 5.12 Reviews
Existing review app (Judge.me) as an app block, restyled via CSS vars (large average, star bars, photo reviews first, "Write a review"). Load below the fold. Show real reviews only (including negative ones with polite replies).

## 5.13 Recipes & Related
9:16 recipe video tiles (click to load), then "Goes well with" and "Bestsellers" carousels.
