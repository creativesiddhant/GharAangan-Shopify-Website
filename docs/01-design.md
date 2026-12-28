# 01. Design System (Part 2)

## 2.1 Creative Direction
**From the Pahad to your Aangan** (`पहाड़ से आपके आँगन तक`).  
A morning in a Kumaoni courtyard: limewashed walls, a red geru threshold painted with white Aipan, deodar-dark hills behind, a copper vessel and warm golden ghee. Aipan is a GI-tagged ritual folk art of Kumaon, traditionally drawn with white rice paste (biswar) on red ochre (geru).

Principles:
- **Bold and big:** Heavy condensed headings, large prices, tall buttons.
- **The product is the brightest thing on screen:** Decoration frames it and never covers it.
- **Two signature devices only:** The Aipan threshold and the ridge line. No third motif competing with them.
- **Honest:** No fake countdowns, fake stock, fake ratings, or invented "bought today" counts.
- **Fast:** A beautiful section that slows the page is redesigned.

## 2.2 Colour Tokens
**The logo is the source of truth.** In Phase 0, open `brand/logo_shopify.svg`, extract its fill colours, map the dominant one to `--ga-primary` or `--ga-accent`, show the owner a swatch sheet, and check contrast before building.

Proposed Pahadi palette:
| Token | Hex | Meaning | Use |
|---|---|---|---|
| `--ga-deodar` | `#1F3D2B` | Deodar forest | Header text, story bands, footer |
| `--ga-geru` | `#9E3B26` | Red ochre | Primary buttons, offer bar, Aipan band |
| `--ga-ghee` | `#E9A81C` | Golden ghee | Offer chips, stars, highlights (dark text only) |
| `--ga-biswar` | `#FFF6E3` | Rice-paste cream | Page background |
| `--ga-chuna` | `#FFFDF8` | Limewash white | Cards, drawers |
| `--ga-neela` | `#2F5D7C` | Himalayan sky | Distant ridge, info notes |
| `--ga-ink` | `#241A10` | Dark wood | Body text |
| `--ga-leaf` | `#3F7A3A` | Terrace green | Savings and success |

Rules:
- Body text is ink on cream or white.
- White text only on deodar, geru, neela.
- **Never white text on ghee gold.**
- All text meets WCAG AA (4.5:1 normal; 3:1 large text).

## 2.3 Typography
- **Headings:** Anek Devanagari, weight 800, semi-condensed width (Latin + Devanagari).
- **Body and UI:** Mukta, weights 400 and 700 (Latin + Devanagari).
- SIL Open Font License. Self-host subsetted WOFF2 in `assets/`, `font-display: swap`, preload **only** the heading file, max 3 font files (~120 KB total).

| Role | Mobile (360–430 px) | Desktop | Line height |
|---|---|---|---|
| Display / hero | 44 px | 72 px | 1.02 |
| Page title H1 | 34 px | 48 px | 1.08 |
| Section heading H2 | 32 px | 46 px | 1.1 |
| Card title | 17 px bold | 19 px | 1.25 |
| Price on card | 24 px heading face | 28 px | 1 |
| Price on product page | 36 px | 44 px | 1 |
| Body | 17 px | 18 px | 1.55 |
| Small print | 14 px minimum | 14 px | 1.4 |

Sentence case for headings and buttons. Fluid sizing via `clamp()`. Nothing below 14 px (single exception: mobile bottom nav 12 px). Inputs at least 16 px to prevent iOS zoom.

## 2.4 Space, Shape, Buttons
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96 px.
- Page gutter: 16 px mobile, 32 px tablet, max content width 1280 px.
- Section spacing: 48 px mobile, 88 px desktop.
- Corners: cards 14 px, buttons 12 px, chips 999 px.
- Primary button: geru fill, white bold 18 px text, 56 px tall, full width on mobile, 3 px darker bottom edge pressing down on tap.
- Secondary button: 2 px geru outline, 52 px tall.
- Buy now: deodar fill, white text.
- Tap targets: minimum 48 × 48 px with 8 px gap.
- Focus: 3 px neela outline with 2 px offset.
- Shadows: floating elements only (sticky bar, drawer). Cards use 1 px warm border (`#EADBBB`).

## 2.5 Signature Graphics
- **Layered ridge divider** (`snippets/ga-ridge.liquid`): inline SVG, `--ga-next` CSS variable for the next section's background, height 40 px mobile / 72 px desktop, max 3 times per page.
- **Aipan dot threshold** (CSS `.ga-aipan`): 20 px tall geru band with white biswar dot/line pattern.
- **Vasudhara lines** (CSS `.ga-vasudhara`): 28 px tall geru band with thin white vertical lines (footer top edge, story band).
- **Cultural guideline:** Do not place deity motifs or Lakshmi footprints where they can be stepped over, cropped, used as a bullet, or shown beside "sale" graphics.
