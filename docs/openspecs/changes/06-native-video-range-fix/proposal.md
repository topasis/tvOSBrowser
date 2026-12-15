# 06 — Correct byte-range handling in the native video asset loader

> **Depends on:** 01 · **Capability:** `native-video` · **ADR:** [0007](/docs/adr/0007-native-video-player.md)

## Why
- `responseDataForLoadingRequest:` slices the body again from the request offset, even
  when the server already returned only that range (`206`). Seeks and later chunks of an
  MP4 therefore get empty or wrong bytes.
- `contentLength` uses `expectedContentLength`, which is the partial length, instead of
  the total from `Content-Range`.

## What changes
- Slice only when the response is `200` (the full body).
- For `206`, take the total length from `Content-Range: bytes a-b/TOTAL`.
- Move the range math into pure functions so it can be unit tested.
