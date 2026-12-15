# Tasks — 07-user-agent-single-source

## 1. Implementation
- [ ] 1.1 Remove the UA writes from `AppDelegate application:didFinishLaunchingWithOptions:`
- [ ] 1.2 `BrowserPreferencesStore.userAgent` returns the `UserAgent` override if set, else the string for `MobileMode`
- [ ] 1.3 One-time migration that deletes `UserAgent` when it equals a built-in string
- [ ] 1.4 Call `ensureUserAgentConsistency` from a single place
- [ ] 1.5 Unit tests (suite-named defaults) for each scenario in the delta

## 2. Verification
- [ ] 2.1 `scripts/test.sh` passes
- [ ] 2.2 `node scripts/openspec-status.mjs --check` passes
- [ ] 2.3 Device: switch to mobile, relaunch, and check that `https://www.whatismybrowser.com` still reports an iPhone UA (needs an Apple TV)
