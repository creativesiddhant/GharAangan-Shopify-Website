# Ghar Aangan Shopify theme: build brief for Antigravity

> Saved verbatim from the owner's December 29, 2026 brief for the **Dawn v16.2.0 (`dawn-redesign-2027`)** redesign.

- **Store:** `www.gharaangan.com` (Uttarakhand, India)
- **Live Branch (Untouched):** `main` (`C:\My Shopify Website`)
- **Redesign Branch:** `dawn-redesign-2027` (`C:\GharAangan-Dawn-2027`)
- **Base Theme:** Shopify Dawn v16.2.0

## Key Sections Quick Index
- **Part 0:** Owner checklist & kickoff prompt
- **Part 1:** Brand identity & Barosi structural reference (what to take vs. never copy)
- **Part 2:** Design system (`--ga-deodar #1F3D2B`, `--ga-geru #9E3B26`, `--ga-ghee #E9A81C`, `--ga-biswar #FFF6E3`, `--ga-chuna #FFFDF8`, `--ga-neela #2F5D7C`, `--ga-ink #241A10`, `--ga-leaf #3F7A3A`; Anek Devanagari + Mukta; ridge divider & Aipan threshold)
- **Part 3:** Architecture & global components (`ga-` prefix, no React/jQuery/Tailwind/Swiper)
- **Part 4:** Home page sections (4.1–4.13)
- **Part 5:** Product page sections (5.1–5.13)
- **Part 6:** Other templates & `ga.*` product metafields
- **Part 7:** Artwork & assets (`docs/ASSET_LICENSES.md`)
- **Part 8:** Speed budgets (`LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`, JS `< 60 KB`, CSS `< 40 KB`, Home `< 900 KB`), WCAG 2.1 AA, SEO, Content Integrity rules
- **Part 9:** Phased build plan (Phases 0–8) with acceptance checks
- **Parts 10–13:** Mobile wireframes, editor settings, component states, starter code
- **Appendix A:** `AGENTS.md` standing rules

## Part 8.5 Content Integrity Rules (Summary)
- Never invent ratings, review counts, sales counts, stock urgency, media mentions, lab values, certificates, altitude, breed, delivery times, or discounts.
- Do not write medical or disease claims.
- MRP, net quantity, and price must match the label and checkout.
- Unknown facts go in `docs/QUESTIONS.md` and as empty settings, never as live placeholder text.
