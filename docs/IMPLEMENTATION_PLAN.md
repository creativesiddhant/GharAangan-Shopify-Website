# Implementation Plan — Ghar Aangan Dawn v16.2.0 Redesign (Part 9)

**Branch:** `dawn-redesign-2027` (`C:\GharAangan-Dawn-2027`)  
**Live Branch (Untouched):** `main` (`C:\My Shopify Website`)  
**Rule:** Never publish to `main` without explicit owner approval.

## Phase Checklist
- [x] **Pre-Setup:** Clone official Dawn v16.2.0, create `dawn-redesign-2027` branch on GitHub, add read-only custom subagents (`.agents/agents/theme-researcher.md`, `code-reviewer.md`, `speed-a11y-auditor.md`).
- [x] **Phase 0 (Kickoff Docs):** Create `AGENTS.md`, split `docs/01-design.md` through `docs/07-wireframes-and-code.md`, write `docs/QUESTIONS.md` and `docs/IMPLEMENTATION_PLAN.md`.
- [x] **Phase 1 — Foundation:** `assets/ga-base.css` tokens, fonts (`Anek Devanagari` + `Mukta`), buttons, `snippets/ga-heading.liquid`, `snippets/ga-ridge.liquid`, Aipan/Vasudhara CSS, style-guide page (`commit c46b3da`).
- [x] **Phase 2 — Global Shell:** `ga-announcement`, `ga-header`, menu drawer, `ga-bottom-nav`, `snippets/ga-whatsapp.liquid`, `ga-footer`, wired into `header-group.json` & `footer-group.json` (`commit 0655f70`).
- [x] **Phase 3 — Cards & Cart:** `snippets/ga-card-product.liquid`, `ga-price`, `ga-badge`, `ga-unit-price`, `assets/ga-card.css`, `assets/ga-cart.js` AJAX handler (`commit 16c5cbe`).
- [x] **Phase 4 — Home Page:** `ga-hero`, `ga-category-row`, `ga-product-tabs`, `ga-story`, `ga-bestsellers`, `ga-process`, `ga-proof`, `ga-video-reviews`, `ga-community`, `ga-faq` (+ JSON-LD), wired into `templates/index.json` (`commit bc4865f`).
- [x] **Phase 5 — Product Page:** `ga-main-product`, `assets/ga-product.css`, `assets/ga-sticky-atc.js`, `snippets/ga-trust-row.liquid`, `ga.size_siblings` tiles, strict ₹300 offer check, offer box, accordions, wired into `templates/product.json` (`commit a079a64`).
- [x] **Phase 6 — Other Templates:** `ga-collection` (`collection.json`), `ga-lab-reports` (`page.lab-reports.json`), `ga-contact` (`page.contact.json`), `ga-404` (`404.json`) (`commit 77ad8f1`).
- [x] **Phase 7 — Quality Gate:** `shopify theme check` passed (228 files, **0 errors**), GA CSS `5.15 KB` gzip (`< 40 KB`), GA JS `1.65 KB` gzip (`< 60 KB`), 9/9 JSON valid, 28/28 GA Liquid files clean, 0 fake ratings / copied assets / prohibited libraries.
- [x] **Phase 8 — Launch Prep (Publish Held for Owner):** Created `docs/LAUNCH_AND_ROLLBACK.md` and `docs/ASSET_LICENSES.md`. **Live site remains on `main` until owner clicks Publish.**
