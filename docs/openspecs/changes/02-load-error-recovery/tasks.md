# Tasks — 02-load-error-recovery

## 1. Load errors
- [ ] 1.1 Change `shouldIgnoreLoadError:` to match on domain and code (`NSURLErrorDomain`/-999, `WebKitErrorDomain`/102 and 204)
- [ ] 1.2 Update `IGNORED_LOAD_ERROR_CODES` in `parameters.md` and `BrowserParameters.h`
- [ ] 1.3 Unit tests for each scenario in the `navigation` delta

## 2. Process termination
- [ ] 2.1 Forward `webViewWebContentProcessDidTerminate` to the delegate as `browserWebViewContentProcessDidTerminate:`
- [ ] 2.2 `BrowserTabCoordinator`: reload the active tab once, or set `needsReloadOnActivate` on a staged tab
- [ ] 2.3 Merge the `web-engine` delta at archive time

## 3. Verification
- [ ] 3.1 `scripts/test.sh` passes
- [ ] 3.2 `node scripts/openspec-status.mjs --check` passes
- [ ] 3.3 Device: open 5 heavy tabs and check that a killed WebContent process reloads instead of showing a blank page (needs an Apple TV)
