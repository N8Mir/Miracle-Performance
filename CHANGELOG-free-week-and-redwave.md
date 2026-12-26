# Changelog: Free week page and Redwave cleanup

## v1.12.0 · 2026-12-26 · New free week page, self-led Redwave

**Site version:** 1.12.0 (was 1.11.1)

| File | Status | Change |
|---|---|---|
| `src/pages/FreeWeekPage.jsx` | Rewritten | Form at the top, three steps, short FAQ. Now matches the rest of the site. |
| `src/components/LeadForm.jsx` | New | Loads the WellnessLiving "Website Free Week" form. |
| `src/pages/RedwavePage.jsx` | Rewritten | Self-led recovery only: 10 to 30 minutes, members only, free with membership. All classes removed. |
| `src/pages/HomePage.jsx` | Edited | Redwave class section removed. 40 weekly classes, 4 class types. Hours now say classes and by appointment. Suites 4 & 5. |
| `src/pages/PricingPage.jsx` | Edited | Redwave comes with memberships, not packs. Memberships renew monthly until cancelled. |
| `src/components/MobileStickyCTA.jsx` | Edited | Hidden on the free week page, where it covered the form. |
| `src/index.css` | Edited | On the free week page, the chat bubble stays but its greeting no longer opens over the form. |
| `src/components/SiteFooter.jsx` | Edited | Suites 4 & 5. |
| `src/data/pricing.js` | Edited | Code comment only. |
| `index.html`, `public/llms.txt`, `public/ai-catalog.json` | Edited | Same Redwave, suite and hours corrections for Google and AI search tools. |
| `public/redwave-studio.webp` | Edited | Same photo, about 1 MB down to 88 KB. |
| `package.json` | Edited | Version 1.11.1 → 1.12.0. |

**Removed:** `src/data/redwave.js`, `src/data/classCards.js`, `src/components/ClassCardGallery.jsx`, four Redwave class card images, and `public/redwave-hero.webp` (a duplicate photo).
