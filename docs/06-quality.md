# 06. Speed, Accessibility, SEO, Integrity & Build Plan (Parts 8 & 9)

## 8.1 Performance Budget (Mid-Range Android, 4G)
| Measure | Target |
|---|---|
| Largest Contentful Paint (LCP) | `< 2.5 s` |
| Interaction to Next Paint (INP) | `< 200 ms` |
| Cumulative Layout Shift (CLS) | `< 0.1` |
| Theme JS (compressed, excl. apps) | `< 60 KB` |
| Theme CSS on first view (compressed) | `< 40 KB` |
| Home page weight on first load | `< 900 KB` |
| Lighthouse mobile performance | `85+` (without apps; record with apps) |

## 8.2 Performance Rules
- `image_url` + `image_tag` with `widths`, `sizes`, explicit `width`/`height`.
- Only LCP image is eager + `fetchpriority="high"`; everything else lazy.
- Per-section CSS, `defer`/module JS, load section scripts only where used.
- Click-to-load videos & maps.
- Reserve space for review stars, app blocks, and sticky bar.
- Single analytics path via Shopify Customer Events (no duplicate tags).
- Test on a real low-cost Android phone + Instagram/WhatsApp in-app browsers.

## 8.3 Accessibility (WCAG 2.1 AA)
Skip link, landmarks, one `<h1>` per page, descriptive product+size `alt` text, labelled icon buttons, visible 3 px focus outline, drawer focus trap + Escape close, `aria-live` cart announcements, `prefers-reduced-motion`, 200% zoom, `lang="hi"` on Hindi/Devanagari strings.

## 8.4 SEO
- Preserve existing handles (`/products/a2-desi-pahadi-ghee-1l`, `/pages/our-story`, `/pages/the-bilona-method`, etc.) — 301 redirect anything that changes.
- JSON-LD: `Organization`, `Product` + `Offer`, `AggregateRating` **only** from real reviews, `BreadcrumbList`, `FAQPage` (avoid duplicating review-app schema).
- Unique titles/descriptions, canonicals, OG image, recipe → product internal links.

## 8.5 Content Integrity Rules
- Never invent ratings, review counts, sales counts, stock urgency, media mentions, lab values, certificates, altitude, breed, delivery times, or discounts.
- No medical/disease claims (FSSAI advertising rules).
- MRP, net quantity, and price must match the label and checkout.
- Unknown facts go in `docs/QUESTIONS.md` and remain empty settings (never live placeholder text).

## 9. Phased Build Plan & Pre-Launch Test List
| Phase | Work | Done When |
|---|---|---|
| 0 Discovery | Clone Dawn, `AGENTS.md`, split docs, audit live store, extract logo colours, swatch sheet | Owner approves plan & palette |
| 1 Foundation | Tokens, fonts, buttons, headings, ridge & Aipan snippets, style-guide page | Contrast passes, fonts under budget |
| 2 Shell | Offer bar, header, drawer, search, bottom nav, footer | Usable by thumb & keyboard |
| 3 Cards & cart | Product card, AJAX add, cart drawer | Add/change/remove/checkout work |
| 4 Home | Sections 4.1–4.13 | Editable; zero overflow at 360 px |
| 5 Product | Sections 5.1–5.13, sticky bar, bundle | All sizes & sold-out states work |
| 6 Other pages | Part 6 templates | No unstyled template remains |
| 7 Quality | Performance, a11y, SEO, `shopify theme check` | Budgets met, 0 Theme Check errors |
| 8 Launch | Backup live theme, test orders, publish | Rollback plan written |

Preview after each phase at **360×740, 390×844, 768×1024, and 1440×900**.

### Pre-Launch Tests
- COD & prepaid test orders placed then cancelled.
- Every coupon tested at checkout; cart survives refresh; qty limits work.
- All menu/footer links open; Instagram & WhatsApp in-app browsers tested.
- iPhone Safari bottom bar doesn't hide CTAs; slow 3G price + Add usable before images finish.
- Analytics fires `view_item`, `add_to_cart`, `begin_checkout`, `purchase` once each.
- Theme Editor: add, remove, reorder every section without errors.
