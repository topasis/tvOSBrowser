# Tasks — 05-search-query-encoding

## 1. Implementation
- [ ] 1.1 Rewrite `googleSearchRequestForQuery:` with `NSURLComponents` built from `SEARCH_URL_TEMPLATE`
- [ ] 1.2 Delete `sanitizedSearchQuery:`'s dot and plus rewriting
- [ ] 1.3 Unit tests for every scenario in the delta

## 2. Verification
- [ ] 2.1 `scripts/test.sh` passes
- [ ] 2.2 `node scripts/openspec-status.mjs --check` passes
