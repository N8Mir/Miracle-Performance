# Changelog: CAASI chat widget

## v1.11.1 · 2026-12-26 · Chat bubble shows up again

**Site version:** 1.11.1 (was 1.11.0)

| File | Status | Change |
|---|---|---|
| `index.html` | Edited | After the CAASI chat script loads, the page now replays the "page is ready" signal the chat waits for. |
| `src/index.css` | Edited | On phones, the chat bubble sits above the bottom button bar so it doesn't cover "Call". |
| `package.json` | Edited | Version 1.11.0 → 1.11.1. |

## Why

The site loads CAASI late, on purpose, so it doesn't slow the page down. CAASI only starts when it hears the browser's "page is ready" signal, and by then that signal had already passed. The script downloaded but the chat never appeared.

## Not changed

- The chat still loads late, so page speed is not affected.
- No CAASI settings, wording or plan were changed.

## To undo

Remove the `s.onload` block in `index.html`.
