# 08 — Debug-only logging; no secrets in logs

> **Depends on:** 01, 03 · **Capability:** `web-engine` · **ADR:** [0008](/docs/adr/0008-runtime-hacks-policy.md)

## Why
`[InputTrace]` `NSLog`s run on every press in release builds. The YouTube extractor and
the native player log full request bodies and headers, including PO tokens, visitor data
and cookies.

## What changes
- Add a `BrowserLog(category, fmt, ...)` macro that compiles to nothing unless `DEBUG`.
  Categories: `Input`, `Video`, `WebKit`, `Hack`.
- Redact the header values `Cookie`, `Authorization`, `X-Goog-Visitor-Id`, and `poToken`
  in bodies.
- It depends on 03 because both modify `web-engine`.
