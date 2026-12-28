# Phase 8: Launch Readiness & 1-Click Rollback Plan

**Store:** [https://www.gharaangan.com](https://www.gharaangan.com)  
**New Theme Branch (Unpublished):** `dawn-redesign-2027` (`C:\GharAangan-Dawn-2027`)  
**Current Live Theme Branch (Backup / Untouched):** `main` (`C:\My Shopify Website`)  
**Status:** Ready for owner review & preview — **NOT published yet**  
**Prepared:** December 29, 2026  

---

## 1. Safety & Backup Status
- **Live theme (`main`) is 100% untouched** and serving `gharaangan.com`.
- **All Phase 1–7 Dawn v16.2.0 code** lives exclusively on branch **`dawn-redesign-2027`** (0 Theme Check errors, GA CSS `5.15 KB` gzip, GA JS `1.65 KB` gzip).
- Before clicking **Publish**, Shopify automatically keeps the previous live theme in **Online Store → Themes → Theme library** for instant rollback. Keep it there for at least **30 days**.

---

## 2. Final Owner Checks Before Clicking "Publish"

### A. Theme Editor Assets & Settings (`dawn-redesign-2027` Preview)
- [ ] **Header Logo:** Upload clean SVG logo (`<15 KB`) in **GA Header → Logo image**.
- [ ] **Hero Slides:** Upload mobile (`1080×1350`) and desktop (`2400×1000`) slide images with clean space for HTML text.
- [ ] **Category Cut-outs:** Upload 6–7 transparent PNGs in **GA Category Row**.
- [ ] **Collections / Tabs:** Assign real collections to each tab in **GA Product Tabs** and **GA Bestsellers**.
- [ ] **Bilona & Video Assets:** Upload 5 bilona step photos, founder/story poster, and Shorts thumbnails.
- [ ] **Lab Report:** Enter real batch number, test date, lab figures, and PDF URL in **GA Proof** & **Lab Reports** page (`page.lab-reports`).
- [ ] **Offer Bar & Delivery Note:** Add only currently active offers and owner-confirmed delivery times.
- [ ] **App Embeds:** Toggle ON **Judge.me** (as an app block below fold on product pages), **Microsoft Clarity**, and **Google & YouTube** if used.

### B. Product Metafields (`ga.*` Namespace)
Fill real values in **Shopify Admin → Settings → Custom data → Products**:
- `ga.card_title` (short name for cards)
- `ga.subtitle` (short line under PDP H1)
- `ga.badge` (`New`, `Bestseller`, etc.)
- `ga.net_quantity` & `ga.unit` (`litre` or `kg`)
- `ga.net_weight_g` (integer grams)
- `ga.size_siblings` (list of product references: `550ml`, `1l`, `2l`, `5l`)
- `ga.nutrition`, `ga.usage`, `ga.storage`, `ga.lab_report`

### C. Store & Legal Checks
- [ ] Confirm `price` and `compare_at_price` match checkout for `550 ml`, `1 L`, `2 L`, and `5 L` ghee (per `docs/QUESTIONS.md`).
- [ ] Confirm **Shopify Admin → Settings → Markets** shows India / INR cleanly.
- [ ] Verify policies (`/policies/refund-policy`, `/policies/terms-of-service`, `/policies/shipping-policy`, `/policies/privacy-policy`) and `/pages/contact`.

---

## 3. Preview QA & Test Orders (Do Before Publishing)
- [ ] Open the **Preview link** on a real phone (`360–430 px`) inside **Instagram** and **WhatsApp** in-app browsers.
- [ ] Verify iPhone Safari bottom bar does not overlap `ga-bottom-nav` or `ga-sticky-atc`.
- [ ] Verify cart survives refresh, quantity limits work, and every menu/footer link opens.
- [ ] Place **1 COD test order** and **1 prepaid test order** (using test mode or refund immediately), then cancel both.
- [ ] Confirm **view_item**, **add_to_cart**, **begin_checkout**, and **purchase** fire **once each** in analytics.

---

## 4. How to Publish (When You Are Ready)
1. Open **Shopify Admin → Online Store → Themes**.
2. Locate the unpublished **`dawn-redesign-2027`** theme in **Theme library**.
3. Click **Publish** → Confirm.
4. Open [https://www.gharaangan.com](https://www.gharaangan.com) in an incognito window to verify live.
5. In **Google Search Console**, inspect `/` and `/products/a2-desi-pahadi-ghee-1l` and click **Request Indexing**.

---

## 5. Instant 1-Click Rollback Procedure
If any issue appears after publishing:
1. Open **Shopify Admin → Online Store → Themes**.
2. Scroll to **Theme library** and find the previous theme (backed up from **`main`**).
3. Click **Publish** → Confirm. Your previous storefront is restored in seconds with zero data loss.
