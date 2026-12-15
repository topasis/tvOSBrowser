# 03 — Timeout for synchronous JS; throttled hover

> **Depends on:** 01 · **Capability:** `web-engine` · **ADR:** [0002](/docs/adr/0002-runtime-loaded-webkit.md)

## Why
The synchronous JS bridge spins the main run loop until WebKit answers, with no timeout. A
hung WebContent process freezes the whole UI. Hover detection runs this bridge on every
touch move.

## What changes
- Add `SYNC_JS_TIMEOUT` (default **1.0 s**). On timeout, return `""` and log it once per
  page.
- Add `HOVER_PROBE_MIN_INTERVAL` (default **0.1 s**). Hover probes run at most once per
  interval, and the last cursor position is always probed.
- Also covers `remote-input` hover behavior (a note only; no requirement text changes there).
