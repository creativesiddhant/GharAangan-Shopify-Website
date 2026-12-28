# Ghar Aangan theme: standing rules
Store: www.gharaangan.com. Pahadi food brand, Uttarakhand. Mostly mobile buyers.
Base: Shopify Dawn v16.2.0, Online Store 2.0. Full brief: docs/BUILD_BRIEF.md.
Redesign branch: `dawn-redesign-2027` (`C:\GharAangan-Dawn-2027`). Live branch: `main` (`C:\My Shopify Website` — untouched).

## Always
- Mobile first: design and test at 360 px before desktop.
- Bold, big, clear: 17px body, 56px primary buttons, 48px tap targets.
- Use CSS tokens `--ga-*`; no raw hex in section files.
- Brand colours come from `brand/logo` SVG (extract & verify contrast in Phase 0).
- Signature devices: Aipan threshold and mountain ridge only.
- All content editable through section settings or metafields (`ga.*`).
- Vanilla JS, custom elements, CSS scroll-snap. Lazy load below the fold.
- New files prefixed `ga-`. Mark edits to Dawn files with `{% comment %} GA {% endcomment %}`. Keep Dawn commerce logic working.
- Run `shopify theme check` before saying a task is done.
- Commit after each working section.

## Never
- Never push to or publish the live theme (`main`) without written approval.
- Never delete products, pages, redirects, apps or store data.
- Never copy images, code, text or artwork from `shop.barosi.in`.
- No jQuery, React, Tailwind, slider libraries (Swiper, etc.), or page builders.
- Never invent ratings, reviews, counts, lab values, claims, altitude, breed, delivery times, or urgency.
- Never write medical or disease claims.
- Never put tokens or passwords in the repository.

## When unsure
Ask. Put open questions in `docs/QUESTIONS.md`.
