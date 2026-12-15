# Tasks — 03-js-bridge-timeout

## 1. Parameters
- [ ] 1.1 Add `SYNC_JS_TIMEOUT = 1.0 s` and `HOVER_PROBE_MIN_INTERVAL = 0.1 s` to `parameters.md` and `BrowserParameters.h`

## 2. Implementation
- [ ] 2.1 `BrowserPumpRunLoopUntil` takes a deadline. JS evaluation and cookie reads return empty or nil on timeout
- [ ] 2.2 Throttle the hover probe in `BrowserRemoteInputController`, with a trailing probe after movement stops
- [ ] 2.3 Unit test the run-loop pump with a block that never completes: it returns within the timeout + 0.05 s

## 3. Verification
- [ ] 3.1 `scripts/test.sh` passes
- [ ] 3.2 `node scripts/openspec-status.mjs --check` passes
- [ ] 3.3 Device: the cursor stays smooth on a heavy page, and a page stuck in `while(true){}` doesn't freeze the menus (needs an Apple TV)
