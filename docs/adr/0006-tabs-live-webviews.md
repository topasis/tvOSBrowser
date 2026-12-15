# ADR 0006 — Tabs keep live web views, capped and staged off-screen

- **Status:** Accepted
- **Date:** 2026-12-15 (records a decision already in place in the codebase)

## Context

Users expect switching tabs to keep the page state. tvOS has limited memory and can
terminate the WebContent process.

## Decision

- Each tab has its own `BrowserWebView`, created lazily and kept in
  `webViewsByTabIdentifier`.
- At most `BROWSER_MAX_TABS` tabs can be open. Opening one more shows a "Maximum Tabs
  Reached" alert.
- Inactive web views are parked in a staging view at x = `TAB_STAGING_OFFSET`. They stay
  alive so thumbnails can be drawn with `drawViewHierarchyInRect:`. Media in staged views
  is paused.
- Closing the last tab opens a new tab with the home page.

## Consequences

- Memory grows with the number of tabs. `prepareTabOverviewThumbnails` loads every tab
  that has never been loaded.
- Raising `BROWSER_MAX_TABS` needs device memory testing.
