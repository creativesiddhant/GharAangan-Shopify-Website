# Open Questions, Missing Assets & Unverified Claims (`docs/QUESTIONS.md`)

Created during **Phase 0 Kickoff** (December 29, 2026). Confirm or provide these before we write theme code or launch.

## A. Part 0.3 Owner Checklist (Unverified / Conflicting Claims)
1. **Ghee Pack Pricing & Per-Litre Cost:**
   - Current prices show: `1 L = ₹1,599`, `2 L = ₹3,399 (₹1,700/L)`, `5 L = ₹8,799 (₹1,760/L)`. Bigger packs cost *more* per litre than single 1 L jars, while the 5 L card claims "lowest cost per litre."
   - *Action needed:* Confirm final `price` and `compare_at_price` for `550 ml`, `1 L`, `2 L`, and `5 L`, and confirm whether the flat `₹300 off` New Year offer is still active or ended.
2. **Product Ratings ("4.9 (Pure)"):**
   - Static "4.9 (Pure)" labels are prohibited under Part 8.5.
   - *Action needed:* Confirm Judge.me is the live review app and has real verified reviews; cards with 0 reviews will hide stars.
3. **Altitude Claim ("Sourced at 5000+ ft"):**
   - Business address is Bindukhatta, Lalkuan (foothills).
   - *Action needed:* Confirm exact milk collection areas & altitudes, or remove the number.
4. **Breed Naming ("Badri Cow Ghee" vs. Jersey/other breeds):**
   - *Action needed:* Confirm which batches/products are strictly from Badri cattle vs. mixed/other indigenous breeds so titles & sourcing notes match honestly.
5. **Health Claims (Immunity, Cholesterol, Heart Health):**
   - *Action needed:* Confirm FSSAI-compliant wording only; no medical or disease claims will be coded into the theme.
6. **Currency Selector Flag (US flag beside INR):**
   - *Action needed:* Check **Shopify Admin → Settings → Markets** so India shows the Indian flag / INR cleanly.

## B. Missing `brand/` Assets (Required for Phase 0 & 1)
Please place these in `C:\GharAangan-Dawn-2027\brand\` (or confirm if we should reuse files from Shopify Files):
- [ ] **Original Logo SVG** (dark & light versions, `<15 KB`) — needed in **Phase 0** to extract exact brand hex colours and build the swatch sheet!
- [ ] **Self-hosted WOFF2 Font Files** (`Anek Devanagari` 800 semi-condensed + `Mukta` 400 & 700, subsetted ~120 KB total) — or confirm we may fetch/subset from Google Fonts (SIL OFL).
- [ ] **Hero Images (×3)** — mobile `1080×1350` JPG and desktop `2400×1000` JPG with clean top space for real HTML text.
- [ ] **Category Cut-outs (×7)** — transparent PNG `400×400` (Shop all, Ghee, Honey, Dals, Loon, Atta, Combos).
- [ ] **Bilona Step Photos (×5)** (`900×900` JPG) + **Founder & Village Photos** (`1200×1500` JPG).
- [ ] **Original Pahad Illustration Banner** (`1080×1200` mobile & `2400×900` desktop) or confirm if we should leave an empty slot / draft SVG ridge until an illustrator delivers it.
- [ ] **Lab Report PDF** + exact batch number, test date, moisture %, and FFA % values to show in `ga-proof`.
- [ ] **FSSAI Certificate** & exact **customer support hours** for the footer.

## C. Store Configuration Questions
1. **Free Delivery Threshold:** Is there a real minimum order amount for free shipping (e.g., `₹999` or prepaid-only)? Needed for the cart drawer progress bar (hide if none).
2. **Active Coupon Codes:** Any active checkout-verified coupon codes for `ga-announcement` and the PDP offer box?
3. **Delivery Time Estimates:** Confirm exact Prepaid vs. COD delivery days for `ga-main-product` & `ga-faq`.
4. **Product URL Strategy (`ga.size_siblings`):** Confirm we will keep separate URLs (`550ml`, `1l`, `2l`, `5l`) and link them with the `ga.size_siblings` metafield (no merging into variants).
5. **Consent for Videos:** Confirm consent exists for customer review videos (especially any featuring children, e.g., `EA36pnBhptA`).
6. **Marketplaces / In the Media:** Confirm both sections stay disabled (`off`) until real live listings/articles exist.
7. **Shopify CLI:** Is `shopify` CLI installed/authenticated on this machine, or will we continue deploying to the unpublished `dawn-redesign-2027` theme via GitHub push?
