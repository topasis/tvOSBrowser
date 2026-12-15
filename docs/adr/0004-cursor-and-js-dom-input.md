# ADR 0004 — Remote cursor and JS-synthesized DOM input

- **Status:** Accepted
- **Date:** 2026-12-15 (records a decision already in place in the codebase)

## Context

Web pages expect a mouse or touch. The Siri Remote has a touch surface and buttons, and the
tvOS focus engine can't move focus between DOM elements.

## Decision

- There are two modes, and a double-click on Select switches between them:
  - **Cursor mode** (the default): an on-screen pointer image follows touch-surface
    deltas, and the web view ignores direct interaction.
  - **Scroll mode**: a pan recognizer drives `scrollView.contentOffset` directly, with
    inertia driven by a `CADisplayLink`.
- A single click is deferred by `SELECT_SINGLE_CLICK_DELAY` so a double-click can be
  detected.
- A click is delivered by JavaScript at the cursor's DOM point: `elementFromPoint` (which
  enters open shadow roots and same-origin iframes), then `focus()`, then synthetic
  pointer and mouse down/up events, then `click()`.
- Text fields open a native `UIAlertController` text field. The value is written through
  the prototype's native `value` setter, then `input` and `change` events are dispatched,
  so framework-controlled inputs (React, etc.) notice the change.
- An app-wide `sendEvent:` swizzle posts a global Select notification for presses the
  root view controller never receives.

## Consequences

- Works on any site without site-specific code. Cross-origin iframes can't be clicked.
- Hover detection runs synchronous JS on every touch move (change 03 throttles it).
- Each click lags by `SELECT_SINGLE_CLICK_DELAY`.
