# 05 — Correct search query encoding

> **Depends on:** 01, 02 · **Capability:** `navigation` · **ADR:** [0002](/docs/adr/0002-runtime-loaded-webkit.md)

## Why
Searches for `node.js` become `node js`. `&`, `#` and `+` in a query are not escaped, so
the query is cut short or changed.

## What changes
Build the search URL with `NSURLComponents` and `NSURLQueryItem(name: "q")`. Keep dots,
and encode `+`, `&`, `#` and `=`. It depends on 02 because both modify the `navigation` spec.
