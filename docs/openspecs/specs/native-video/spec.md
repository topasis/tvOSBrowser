# native-video

The experimental full-screen native player.
See [ADR 0007](/docs/adr/0007-native-video-player.md).

## Requirements

### Requirement: Opt-in
The native player SHALL only be used when `EnableFullscreenVideoPlayback` is YES (default
NO). The side menu item "Enable/Disable Full Screen player" toggles it.

#### Scenario: Disabled
- **WHEN** the preference is NO and the user clicks a `<video>`
- **THEN** the click goes to the page as a normal click

### Requirement: Source discovery
On a click, the coordinator SHALL try, in order:
1. the direct video URL at the cursor,
2. primed video info, polled every `VIDEO_PRIMED_POLL_INTERVAL` up to
   `VIDEO_PRIMED_POLL_DEADLINE`,
3. the video info at the cursor,
4. activating the page's play target and waiting up to `VIDEO_ACTIVATION_TIMEOUT`.

Only `http` and `https` URLs SHALL be accepted. `blob:`, `data:` and `mediastream:` URLs
SHALL be rejected. When no URL qualifies, the "Native Video Unavailable" alert SHALL list
the sources that were found.

#### Scenario: MSE-only site (device)
- **WHEN** the only source is `blob:https://site/abc`
- **THEN** "Native Video Unavailable" is shown and lists the blob source

### Requirement: Player presentation and controls
The player SHALL be presented full screen. It SHALL start playing in `viewDidAppear` and
pause in `viewWillDisappear`. While it is presented, the `sendEvent:` swizzle SHALL map:
- **Menu** → dismiss
- **Select or Play/Pause** → toggle playback
- **Double Left or Right** within `NATIVE_ARROW_DOUBLE_TAP_WINDOW` → skip ±`NATIVE_SKIP_INTERVAL`
- **Touch drag** → scrub, in steps of `NATIVE_SCRUB_PIXEL_STEP` at
  `NATIVE_SCRUB_SECONDS_PER_POINT`, ignoring scrubs below `NATIVE_SCRUB_MIN_SECONDS`

Seeks SHALL be clamped to `duration - NATIVE_SEEK_END_MARGIN`.

#### Scenario: Skip forward (device)
- **WHEN** the player is at 60 s and Right is pressed twice within 0.35 s
- **THEN** playback is at 65 s

### Requirement: Header and cookie forwarding
When there are headers or cookies to forward, the asset SHALL be created with the HTTP
header fields, user agent and cookies options. The resource loader SHALL:
- rewrite `http`/`https` to `browserhttp`/`browserhttps`,
- add the forwarded headers (dropping `Origin` for `googlevideo.com`),
- add matching cookies and a `Range` header,
- fetch each request with an `ASSET_LOADER_REQUEST_TIMEOUT`.

HLS playlists, detected by content type or `#EXTM3U` in the first `HLS_SNIFF_BYTES`,
SHALL have their URIs rewritten to the proxy schemes.

#### Scenario: Playlist rewrite
- **WHEN** a playlist line is `https://cdn.example/seg1.ts`
- **THEN** the returned line is `browserhttps://cdn.example/seg1.ts`

#### Scenario: Partial response offset (current defect, fixed by change 06)
- **WHEN** a data request at offset 1000 gets a `206` response containing bytes 1000–1999
- **THEN** the loader slices the body again from offset 1000 and returns empty data

### Requirement: YouTube extraction is disabled
`kBrowserYouTubeNativeExtractionEnabled` SHALL be NO. When it is NO, YouTube pages SHALL
use the same source discovery as other sites.

#### Scenario: YouTube watch page (device)
- **WHEN** the native player is enabled and the user clicks a video on `youtube.com/watch`
- **THEN** no InnerTube request is made

_Last changed by: baseline (2026-12-15)_
