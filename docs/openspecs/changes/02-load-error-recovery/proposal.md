# 02 — Ignore cancelled loads; recover from WebContent crashes

> **Depends on:** 01 · **Capability:** `navigation` · **ADR:** [0002](/docs/adr/0002-runtime-loaded-webkit.md)

## Why
- `shouldIgnoreLoadError` compares against `+999`, but `NSURLErrorCancelled` is `-999`. A
  cancelled navigation can therefore show an error and a search fallback.
- When the WebContent process is killed, which happens often on Apple TV under memory
  pressure, the page stays blank.

## What changes
- Ignore `NSURLErrorCancelled` (-999) in `NSURLErrorDomain`, and WebKit's "frame load
  interrupted" (102) and "plug-in handled load" (204) in `WebKitErrorDomain`.
- On WebContent termination of the **active** tab, reload once. For a staged tab, mark it
  to reload when activated.
- Update `IGNORED_LOAD_ERROR_CODES` in `parameters.md`.

The deltas also touch `web-engine`, by modifying its "Content process termination"
requirement.
