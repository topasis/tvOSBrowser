# Tasks — 06-native-video-range-fix

## 1. Implementation
- [ ] 1.1 Extract `BrowserByteRangeResponse` (pure C or Objective-C helpers): `totalLengthFromContentRange`, `sliceForRequestedOffset:length:status:`
- [ ] 1.2 Use them in `BrowserNativeVideoAssetLoader`
- [ ] 1.3 Unit tests for every scenario in the delta

## 2. Verification
- [ ] 2.1 `scripts/test.sh` passes
- [ ] 2.2 `node scripts/openspec-status.mjs --check` passes
- [ ] 2.3 Device: play and seek a progressive MP4 served with cookies, with the native player on (needs an Apple TV)
