# Changelog: Black Friday page

## v1.11.0 · 2026-11-27 · Black Friday 2026 deals page

**Site version:** 1.11.0 (was 1.10.0)

| File | Status | Change |
|---|---|---|
| `src/pages/BlackFridayPage.jsx` | New | The page at `/black-friday`: the four Black Friday deals from the Nov 23 member email, each with its own WellnessLiving purchase link. 20% off session packages (code BF2026), three one-year paid-in-full memberships, 20% off Pilates 5-packs (code PILATESBF), single-session Pilates gift cards, plus the $50 Pilates intro. All prices, codes and links are at the top of this file. |
| `src/App.jsx` | Edited | Added the `/black-friday` route. |
| `package.json` | Edited | Version 1.10.0 → 1.11.0. |

## Behavior

- The page says the deals are live through Monday, November 30.
- From 12:00am Eastern on December 1 it switches itself to a short "These deals have ended" message with a link to Pricing. No edit needed.

## Not changed

- The page is **not** in the header nav, footer or `sitemap.xml`. It is reachable only by its link, `mpcle.com/black-friday`.
- The phone bottom bar still shows the standard "Start Free Week / Call" buttons on this page.

## To remove later

Delete `src/pages/BlackFridayPage.jsx` and its two lines in `src/App.jsx` (the import and the route).
