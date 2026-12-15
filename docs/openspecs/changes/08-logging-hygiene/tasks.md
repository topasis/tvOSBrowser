# Tasks — 08-logging-hygiene

## 1. Implementation
- [ ] 1.1 Add `BrowserLog.h` with the `BrowserLog` macro and `BrowserRedactHeaders()`
- [ ] 1.2 Replace every `NSLog` in `_Project/Browser/` with `BrowserLog` (`grep -c NSLog` is 0 afterwards, except in `BrowserLog.h`)
- [ ] 1.3 Redact the logs in the asset loader, native player and extractor
- [ ] 1.4 Unit tests for `BrowserRedactHeaders`

## 2. Verification
- [ ] 2.1 `scripts/test.sh` passes
- [ ] 2.2 A Release build contains no `[InputTrace]` strings (`strings` on the binary)
- [ ] 2.3 `node scripts/openspec-status.mjs --check` passes
