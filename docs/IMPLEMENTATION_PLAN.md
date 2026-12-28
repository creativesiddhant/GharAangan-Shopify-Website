# Implementation Plan — Ghar Aangan Dawn v16.2.0 Redesign (Part 9)

**Branch:** `dawn-redesign-2027` (`C:\GharAangan-Dawn-2027`)  
**Live Branch (Untouched):** `main` (`C:\My Shopify Website`)  
**Rule:** Approve one phase at a time. Run `shopify theme check`, verify at `360×740`, `390×844`, `768×1024`, and `1440×900`, fix defects, commit, push to `dawn-redesign-2027`, and pause for approval.

## Phase Checklist
- [x] **Pre-Setup:** Clone official Dawn v16.2.0, create `dawn-redesign-2027` branch on GitHub, add read-only custom subagents (`.agents/agents/theme-researcher.md`, `code-reviewer.md`, `speed-a11y-auditor.md`).
- [x] **Phase 0 (Kickoff Docs):** Create `AGENTS.md`, split `docs/01-design.md` through `docs/07-wireframes-and-code.md`, write `docs/QUESTIONS.md` and `docs/IMPLEMENTATION_PLAN.md`.
- [ ] **Phase 0 (Owner Gate):** Review `brand/logo` SVG colours → produce swatch sheet + WCAG contrast check → confirm `docs/QUESTIONS.md` answers & approve palette.
- [ ] **Phase 1 — Foundation:** `assets/ga-base.css` tokens, self-hosted WOFF2 fonts (`Anek Devanagari` + `Mukta`), buttons, `snippets/ga-heading.liquid`, `snippets/ga-ridge.liquid`, Aipan/Vasudhara CSS, style-guide page.
- [ ] **Phase 2 — Global Shell:** `ga-announcement`, `ga-header` (desktop + mobile + menu drawer + predictive search), `ga-bottom-nav` (hidden on PDPs/cart/keyboard), `snippets/ga-whatsapp.liquid`, `ga-footer` (trust strip, accordions/4-col, FSSAI, payment SVGs, bottom bar).
- [ ] **Phase 3 — Cards & Cart:** `snippets/ga-card-product.liquid`, `snippets/ga-price.liquid`, `snippets/ga-badge.liquid`, `snippets/ga-unit-price.liquid`, AJAX add-to-cart, restyled Dawn cart drawer & `cart.json`.
- [ ] **Phase 4 — Home Page:** `ga-hero`, `ga-category-row`, `ga-product-tabs` (Section Rendering API + cache), `ga-story` (click-to-load video), `ga-bestsellers`, `ga-process`, `ga-proof`, `ga-aangan-stories`, `ga-video-reviews`, `ga-marketplaces` (disabled), `ga-community`, `ga-faq` (+ FAQ JSON-LD).
- [ ] **Phase 5 — Product Page:** `product.json` / `ga-main-product` (gallery, title, price, `ga.size_siblings` tiles, offer box, actions, `ga-sticky-atc`, delivery/trust, `ga-bundle`, accordions, proof, bilona steps, Pahad banner, Judge.me app block styling, recipes, related).
- [ ] **Phase 6 — Other Templates:** Collection (facets bottom sheet), `page.lab-reports`, Our Story, Bilona Method, Contact, FAQ, Policies, Blog/Article, Search, 404, Password, Gift Card, Customer Accounts / Checkout styling notes.
- [ ] **Phase 7 — Quality Gate:** Full audit by `code-reviewer` and `speed-a11y-auditor`; hit Part 8 budgets (`LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`, JS `< 60 KB`, CSS `< 40 KB`, Home `< 900 KB`), WCAG 2.1 AA, SEO JSON-LD, zero Theme Check errors.
- [ ] **Phase 8 — Launch:** Backup live theme, run COD/prepaid test orders + in-app browser checks (Instagram/WhatsApp), document rollback plan, publish **only** upon written owner approval.
