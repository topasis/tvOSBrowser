# Tasks — 04-cursor-hotspot

## 1. Implementation
- [ ] 1.1 Measure the arrow tip in `Cursor.imageset` and `Pointer.imageset`, and set `CURSOR_HOTSPOT` in `parameters.md` and `BrowserParameters.h`
- [ ] 1.2 Add `cursorHotspotPoint` to `BrowserRemoteInputController`, and use it in `ViewController` and the hover probe
- [ ] 1.3 Clamp using `self.view.bounds`, and remove `CURSOR_BOUNDS`
- [ ] 1.4 Unit tests for the clamp and hotspot scenarios

## 2. Verification
- [ ] 2.1 `scripts/test.sh` passes
- [ ] 2.2 `node scripts/openspec-status.mjs --check` passes
- [ ] 2.3 Device: clicking a 20 px link with the arrow tip opens it (needs an Apple TV)
