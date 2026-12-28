# 02. Theme Architecture & Global Components (Part 3)

## 3.1 Base and Approach
- Base: **Shopify Dawn v16.2.0** (Online Store 2.0, JSON templates, section groups, app block support).
- Reuse Dawn's tested commerce logic: product form, variant switching, cart drawer, predictive search, section rendering, localisation, accessibility helpers.
- Tools: Shopify CLI (`shopify theme dev`, `shopify theme push --unpublished`), Theme Check, Git (one commit per completed section).
- No React, jQuery, Tailwind, Swiper, or animation libraries. Vanilla custom elements + CSS scroll-snap.
- Prefix all new files with `ga-`. Mark any edits to Dawn files with `{% comment %} GA {% endcomment %}`.
- All text, images, links, and numbers must be editable in Theme Editor or product metafields (`ga.*`). Nothing hardcoded.

```
assets/    ga-base.css, ga-card.css, ga-product.css, ga-carousel.js,
           ga-sticky-atc.js, ga-bundle.js, fonts (woff2), icons (svg)
sections/  ga-announcement, ga-header, ga-hero, ga-category-row,
           ga-product-tabs, ga-story, ga-bestsellers, ga-process,
           ga-proof, ga-aangan-stories, ga-video-reviews,
           ga-marketplaces, ga-community, ga-faq, ga-footer, ga-bottom-nav
snippets/  ga-card-product, ga-price, ga-badge, ga-ridge, ga-heading,
           ga-trust-row, ga-unit-price, ga-whatsapp
```

## 3.2 Running Offer Bar (`ga-announcement`)
- Height 40 px, geru background, white 14 px bold text, ghee-gold diamond separator.
- Messages are blocks (text, link, optional coupon code). Only show true offers.
- Pure CSS marquee: duplicate track once, animate `transform: translateX(-50%)` (~40 px/s). Duplicate copy `aria-hidden="true"`.
- Pauses on touch, hover, keyboard focus; includes small pause button. With `prefers-reduced-motion`, show one static message.
- Settings: speed, colours, start/end dates for seasonal offers (expired offers hide automatically).

## 3.3 Header (`ga-header`)
- **Mobile (60 px):** menu left; centred logo (40 px tall, SVG, explicit width/height); search + cart right (ghee-gold bubble with ink count). Sticky; hides on scroll down, returns on scroll up.
- **Desktop (76 px):** logo left, divider, wide pill search, Shop all, Our story, Bilona method, Contact, account, geru Cart button with count.
- **Menu drawer:** slides from left (88% width). Top: घर आँगन wordmark + close. 2-col category tiles (Ghee, Honey, Pahadi dals, Pisyu loon, Millets and atta, Combos). 52 px row links (Shop all, Our story and roots, The bilona method, Lab reports, Recipes, Track order, Contact). Two promo tiles (Bestsellers, Current offer). Drawer footer: WhatsApp, call, Instagram, YouTube. Focus trap, Escape to close, body scroll lock.
- **Search:** full-screen on mobile, Dawn predictive search, popular chips (ghee 1L, honey, rajma, bhaang loon). Hindi/Hinglish synonyms configured in Shopify Search & Discovery.

## 3.4 Mobile Bottom Bar (`ga-bottom-nav`)
- 5 items, 64 px + safe-area inset: Home, Shop, Search, WhatsApp, Cart.
- Icons 26 px, labels 12 px (sole exception to 14 px minimum). Active item in geru with small ridge mark above.
- **Hidden on product pages** (sticky buy bar replaces it), inside cart drawer, and when virtual keyboard is open.
- Bottom padding on `body` prevents covering content.

## 3.5 WhatsApp Button (`ga-whatsapp`)
- Plain link to `https://wa.me/919027248335` with prefilled message (include product name on PDPs). Zero third-party chat scripts.
- Lives in bottom bar on mobile; floats bottom-right on desktop.

## 3.6 Section Heading (`ga-heading`)
- Centred H2 in deodar (32 px mobile), 96 × 14 px ridge line beneath in geru, optional one-line subtext. No tiny all-caps eyebrow label.

## 3.7 Footer (`ga-footer`)
1. Full-width ridge transition into deodar, then Aipan threshold.
2. Trust strip: Lab tested, FSSAI licensed, COD, Pan-India delivery.
3. Mobile accordions / Desktop 4 open columns: **Shop, About, Help, Policies**.
4. Contact block: WhatsApp, phone, email, address, hours (owner to confirm).
5. FSSAI licence `22626041000048` as real text.
6. Email signup: single 52 px field + "Subscribe" button.
7. Instagram (`@officialgharaangan`), YouTube (`@OfficialGharAangan`).
8. Payment icons via `payment_type_svg_tag` for enabled methods only.
9. Large logo on cream, then geru bottom bar: copyright year (Liquid), policy links, "Made in Uttarakhand".
