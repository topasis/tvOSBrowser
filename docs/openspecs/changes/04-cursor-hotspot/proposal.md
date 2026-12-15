# 04 — Cursor hotspot at the arrow tip; bounds from the screen

> **Depends on:** 01 · **Capability:** `remote-input` · **ADR:** [0004](/docs/adr/0004-cursor-and-js-dom-input.md)

## Why
Clicks land at the cursor image's top-left corner, not at the arrow tip. The bounds are
hard-coded to 1920×1080, so the cursor can leave the screen and breaks on other screen sizes.

## What changes
- Add `CURSOR_HOTSPOT` (default **(0, 0)** inside the image; set it to match the arrow
  tip of the `Cursor` asset). Clicks and hover use `origin + hotspot`.
- Clamp the hotspot to the root view's bounds, and remove `CURSOR_BOUNDS`.
