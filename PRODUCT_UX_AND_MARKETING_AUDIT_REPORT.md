# Product Page UX, Pricing Consistency & Performance Marketing Audit Report — Ghar Aangan

**Storefront:** [https://www.gharaangan.com](https://www.gharaangan.com)  
**Primary Landing Page Audited:** [https://www.gharaangan.com/products/a2-desi-pahadi-ghee-1l](https://www.gharaangan.com/products/a2-desi-pahadi-ghee-1l)  
**Repository Branch:** `main`  
**Date:** December 27, 2026  

---

## 1. Strict Pricing & Offer Consistency (Completed & Live)

**Problem Identified:**  
The 1-litre product page previously showed `₹2,600` regular price, `₹1,599` sale price, and `39% OFF`, while the campaign message said `Flat ₹300 OFF`. Those numbers contradicted each other.

**Solution Implemented Across All Templates:**
* **[snippets/price.liquid](file:///c:/My%20Shopify%20Website/snippets/price.liquid) & [snippets/badges.liquid](file:///c:/My%20Shopify%20Website/snippets/badges.liquid):**
  * Added exact paise-level validation: `price_diff = compare_at_price - price`.
  * The **`New Year Offer — ₹300 OFF (Previous Price: ₹X,XXX)`** message is **only** rendered when `compare_at_price > price` **and** `price_diff == 30000` (exact ₹300 difference, e.g. `₹1,899 → ₹1,599`, `₹3,699 → ₹3,399`, `₹9,099 → ₹8,799`).
  * When `price_diff == 30000`, conflicting percentage badges (`39% OFF` / `SAVE 16%`) are automatically suppressed so only **one clear offer message** is shown, explicitly stating the previous price.
  * When `price_diff != 30000` (e.g. if Shopify Admin still has `₹2,600` or on `550ml` / other items), the theme **never** displays `₹300 OFF` and instead displays the true percentage/rupee discount matching the crossed-out price.
* **[sections/ghar-aangan-specialties-shop.liquid](file:///c:/My%20Shopify%20Website/sections/ghar-aangan-specialties-shop.liquid) & [sections/ghar-aangan-pack-sizes.liquid](file:///c:/My%20Shopify%20Website/sections/ghar-aangan-pack-sizes.liquid):**
  * Applied the identical `diff == 30000` guard across homepage cards, variant selector buttons, and pack-size cards.

> **Important Shopify Admin Verification Needed:**  
> Ensure your Shopify Admin product `Compare-at price` values match your intended MRP (`1L: Price ₹1,599 / Compare-at ₹1,899`, `2L: Price ₹3,399 / Compare-at ₹3,699`, `5L: Price ₹8,799 / Compare-at ₹9,099`). As soon as Shopify Admin's `Compare-at price` is `₹1,899` (instead of `₹2,600`), the product page, collection cards, cart, checkout, and New Year Offer pill will all align 100%.

---

## 2. Competitor-Benchmarked Above-the-Fold Product Page UI/UX (Completed & Live)

Benchmarked against high-converting D2C ghee product pages and tailored cleanly to Ghar Aangan’s Forest Green (`#1a332c`), Warm Cream (`#fbf7f0`), and Luxury Gold (`#cda250`) identity:

* **4-Card Visual "Choose Pack" Selector ([templates/product.json](file:///c:/My%20Shopify%20Website/templates/product.json), [blocks/_product-linked.liquid](file:///c:/My%20Shopify%20Website/blocks/_product-linked.liquid)):**
  * Previously, `product_linked_sizes.product_list` in `templates/product.json` was empty (`[]`), hiding the pack switcher.
  * Populated all 4 packs (`550ml Glass Jar`, `1 Litre`, `2 Litres`, `5 Litres`) in a responsive 4-column desktop / 2×2 mobile card grid showing pack size, final price, crossed-out regular price, calculated per-litre rate (`/L`), badges (`POPULAR`, `TWIN PACK`, `BEST VALUE`), and active Forest Green + Gold highlighting for 1-tap switching.
* **Prominent Side-by-Side CTAs ([blocks/_product-buy-button.liquid](file:///c:/My%20Shopify%20Website/blocks/_product-buy-button.liquid), [assets/ghar-aangan-premium.css](file:///c:/My%20Shopify%20Website/assets/ghar-aangan-premium.css)):**
  * Positioned **Add to Cart** and **⚡ Buy Now** side-by-side (`52px` height) right below the pack selector for effortless mobile & desktop tapping.
* **Distraction Removal ([snippets/ga-pincode-checker.liquid](file:///c:/My%20Shopify%20Website/snippets/ga-pincode-checker.liquid), [templates/product.json](file:///c:/My%20Shopify%20Website/templates/product.json)):**
  * Removed the confidence-killing *"Product packaging and appearance in real life may slightly vary"* disclaimer from directly underneath the Buy buttons.
  * Removed `paypal` from the domestic Indian trust badge strip (`visa, master, american_express`).

---

## 3. Performance Marketing & Meta Pixel Audit (5,120 Visits → 0 Carts / 0 Orders)

### A. Why the Boosted Instagram Reel Had 0 Carts & 0 Orders
| Metric | Value Observed | Diagnostic Meaning |
| :--- | :--- | :--- |
| **Spend / Views / Reach** | ₹1,306.91 / 90,917 / 72,722 | Strong top-of-funnel reach |
| **Link Clicks → Website Visits** | 8,056 → 5,120 (`₹0.26`/visit) | 36.4% drop-off before page load; abnormal ₹0.26 CPC = accidental/curiosity Reel taps |
| **Engagement (Likes)** | 163 (`0.18%`) | Low purchase-intent engagement |
| **Carts / Orders** | **0 / 0** | Caused by **Website Visits** optimization goal + cold traffic hitting ₹1,599 without trial framing |

### B. Technical Pixel & Checkout Fixes Applied (Live)
* **[assets/ga-cro-analytics.js](file:///c:/My%20Shopify%20Website/assets/ga-cro-analytics.js):** Fixed `ViewContent` (`cro_product_view`) so it sends real `product_id` / `variant_id` and a numeric INR float (`1599`) instead of `undefined` and `"₹1,599.00"`.
* **[blocks/_product-buy-button.liquid](file:///c:/My%20Shopify%20Website/blocks/_product-buy-button.liquid):** Fixed `InitiateCheckout` (`cro_buy_now_click`) to pass numeric INR (`price / 100.0`) instead of raw paise (`159900`), and fixed `BUY NOW` error handling so failed `/cart/add.js` calls fall back to standard form submission instead of redirecting to an empty `/checkout`.

### C. Major Marketing & Merchandising Recommendations (Action Items for You)
1. **Stop Using "Boost Post (Website Visits)" in the Instagram App:**
   * Switch to **Meta Ads Manager** with Campaign Objective = **Sales (Conversions)** optimizing for **Purchase** (or **Add to Cart** for the first 3–5 days).
   * Target **India (Top Tier-1/Tier-2 cities)**, **Ages 25–55**, and exclude Audience Network.
2. **Align Ad Creative + Landing Offer:**
   * State the price/offer clearly inside the Reel text/caption (e.g., *"Try 550ml Pure Pahadi A2 Ghee at ₹799"* or *"1L A2 Pahadi Ghee — New Year Offer ₹1,599 (Was ₹1,899)"*) to filter out non-buyers before they click.
   * Consider sending cold traffic to **550ml (`₹799`)** as a lower-barrier trial entry point; now that the **Choose Pack** grid is live on every ghee product page, buyers can easily upgrade to 1L/2L/5L too.
3. **Enable Official Meta & Instagram Sales Channel (Conversions API):**
   * Connect **Conversions API (CAPI)** in Shopify Admin so server-side `ViewContent`, `AddToCart`, `InitiateCheckout`, and `Purchase` events are tracked accurately even on iOS/mobile in-app browsers.
4. **Move Social Proof Higher (Optional Theme Editor Move):**
   * In **Customize → Product Page**, consider dragging the **Video Testimonials** or **Reviews** section right below the main product buy-box so cold Reel visitors see customer proof immediately.
