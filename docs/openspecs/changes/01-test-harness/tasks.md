# Tasks — 01-test-harness

## 1. Build
- [ ] 1.1 Create the shared scheme `_Project/Browser.xcodeproj/xcshareddata/xcschemes/Browser.xcscheme`
- [ ] 1.2 Remove the project-level `TVOS_DEPLOYMENT_TARGET = 12.0` and `DEVELOPMENT_TEAM = H7W77QXGX2` (the target values win)
- [ ] 1.3 Add `scripts/build.sh` (`xcodebuild … -sdk appletvsimulator build CODE_SIGNING_ALLOWED=NO`)

## 2. Parameters module
- [ ] 2.1 Add `_Project/Browser/BrowserParameters.h` with every `parameters.md` name as a `k`-prefixed constant
- [ ] 2.2 Replace the literals listed in `parameters.md` "Source today" with the constants (no value changes)
- [ ] 2.3 Update the "Source today" column in `parameters.md` to point at `BrowserParameters.h`

## 3. Tests
- [ ] 3.1 Add the `BrowserTests` target (tvOS unit tests, host app `Browser`) and `scripts/test.sh` (`xcodebuild test -scheme Browser -destination 'platform=tvOS Simulator,name=Apple TV'`)
- [ ] 3.2 `BrowserNavigationServiceTests`: address entry, search, home page fallback, history dedupe and cap, ignored error codes (as they are today)
- [ ] 3.3 `BrowserViewModelTests`: tab limit, active index after removal, text size clamp
- [ ] 3.4 `BrowserSessionStoreTests`: round trip, out-of-range active index, key removed at 0 tabs
- [ ] 3.5 `BrowserPreferencesStoreTests`: defaults on empty defaults (use a suite-named `NSUserDefaults`)

## 4. Verification
- [ ] 4.1 `scripts/build.sh` succeeds
- [ ] 4.2 `scripts/test.sh` passes
- [ ] 4.3 `node scripts/openspec-status.mjs --check` passes
- [ ] 4.4 Device smoke test: launch, load the home page, open 2 tabs, relaunch, and check the session is restored (needs an Apple TV)
