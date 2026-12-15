# ADR 0007 — Experimental native video player via AVPlayerViewController

- **Status:** Accepted
- **Date:** 2026-12-15 (records a decision already in place in the codebase)

## Context

WebKit's own fullscreen video on tvOS is unreliable. It shows an empty host view or a nil
player layer. Remote controls such as scrubbing work best in `AVPlayerViewController`.

## Decision

- An opt-in preference (`EnableFullscreenVideoPlayback`, off by default) makes a click on a
  video find its http(s) source and play it full screen in
  `BrowserNativeVideoPlayerViewController`, a subclass of `AVPlayerViewController`.
- Page headers, the user agent and cookies are forwarded. Requests go through
  `BrowserNativeVideoAssetLoader`, which rewrites the schemes to `browserhttp`/
  `browserhttps` so the resource loader receives every request, and also rewrites HLS
  playlists.
- `blob:`, `data:` and `mediastream:` sources are not supported. In those cases an alert
  lists the sources it found.
- YouTube InnerTube extraction is compiled in but off
  (`kBrowserYouTubeNativeExtractionEnabled = NO`). It depends on client versions that go
  stale and on PO tokens.
- The two WebKit and AVKit fullscreen hacks are kept compiled but off
  ([ADR 0008](/docs/adr/0008-runtime-hacks-policy.md)).

## Consequences

- Only sites that expose a plain http(s) MP4 or HLS URL work in the native player.
- Range handling in the asset loader is subtle. Change 06 fixes double offsetting.
