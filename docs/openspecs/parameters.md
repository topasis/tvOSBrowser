# Parameters

These are all the tunable numbers in the app. Specs refer to them by name. **If a spec and
this file disagree, this file wins.** To change a value, use a change folder.

**Mirror.** Today the values are scattered as literals and file-local `static const`s, at
the locations listed below. Change 01 creates `_Project/Browser/BrowserParameters.h`,
which holds every value under its CamelCase `k` name (for example `BROWSER_MAX_TABS` →
`kBrowserMaxTabs`). After that change, the "Source" column points at that header.

## Tabs and session

| Name | Value | Unit | Meaning | Source today |
|---|---|---|---|---|
| `BROWSER_MAX_TABS` | 5 | tabs | Maximum number of open tabs | `BrowserViewModel.m:8` |
| `TAB_STAGING_OFFSET` | 4096 | pt | x position of the off-screen staging view for inactive web views | `BrowserTabCoordinator.m:11` |
| `BROWSER_SESSION_SCHEMA_VERSION` | 1 | — | `BrowserSession.version` | `BrowserSessionStore.m:13` |

## Navigation and history

| Name | Value | Unit | Meaning | Source today |
|---|---|---|---|---|
| `HISTORY_MAX_ENTRIES` | 100 | entries | Size cap of `HISTORY`, newest first | `BrowserNavigationService.m:7` |
| `DEFAULT_HOMEPAGE_URL` | `http://www.google.com` | URL | Home page when the `homepage` key is empty | `BrowserNavigationService.m:31-35` |
| `SEARCH_URL_TEMPLATE` | `https://www.google.com/search?q=%@` | URL | Search request template | `BrowserNavigationService.m:56` |
| `DEFAULT_URL_SCHEME` | `http://` | — | Prefix added to an address that has no scheme | `BrowserNavigationService.m:44-46` |
| `IGNORED_LOAD_ERROR_CODES` | 999, 204 | NSError codes | Load errors that show no alert. The intent is `NSURLErrorCancelled`, which is **-999**; change 02 fixes this | `BrowserNavigationService.m:93` |

## Remote input

| Name | Value | Unit | Meaning | Source today |
|---|---|---|---|---|
| `CURSOR_SIZE` | 64 × 64 | pt | Cursor image size. The cursor starts at the screen centre | `BrowserRemoteInputController.m:75` |
| `CURSOR_BOUNDS` | 1920 × 1080 | pt | Range the cursor origin is clamped to (hard-coded) | `BrowserRemoteInputController.m:421,424` |
| `SELECT_SINGLE_CLICK_DELAY` | 0.30 | s | Delay before a single Select acts as a click | `BrowserRemoteInputController.m:234` |
| `SELECT_DOUBLE_CLICK_WINDOW` | 0.35 | s | Second Select within this window switches between cursor and scroll mode. The window is effectively capped by `SELECT_SINGLE_CLICK_DELAY` | `BrowserRemoteInputController.m:221` |
| `GLOBAL_SELECT_DEDUP_WINDOW` | 0.15 | s | A global Select notification is ignored within this time after a direct Select | `BrowserRemoteInputController.m:192` |
| `SCROLL_INERTIA_MIN_START_VELOCITY` | 25 | pt/s | Minimum release velocity that starts inertia | `BrowserRemoteInputController.m:144` |
| `SCROLL_INERTIA_DECAY_PER_FRAME` | 0.92 | factor per 1/60 s | Velocity multiplier, applied as `pow(0.92, dt*60)` | `BrowserRemoteInputController.m:173` |
| `SCROLL_INERTIA_STOP_VELOCITY` | 10 | pt/s | Inertia stops below this velocity | `BrowserRemoteInputController.m:177` |
| `SCROLL_INERTIA_MAX_IDLE` | 0.08 | s | No inertia if the last pan movement is older than this | `BrowserRemoteInputController.m:272` |
| `CURSOR_SPEED_MULTIPLIER` | 1.0 | × | Cursor delta per touch delta (implicit; there is no acceleration) | `BrowserRemoteInputController.m:415-426` |

## Native video player input

| Name | Value | Unit | Meaning | Source today |
|---|---|---|---|---|
| `NATIVE_SCRUB_PIXEL_STEP` | 18 | pt | Touch travel per scrub step | `UIApplication+BrowserSelectPressForwarding.m:12` |
| `NATIVE_SCRUB_SECONDS_PER_POINT` | 0.25 | s/pt | Scrub seconds per point of touch delta (`delta / 4`) | `BrowserNativeVideoPlayerViewController.m:179` |
| `NATIVE_SCRUB_MIN_SECONDS` | 0.01 | s | Scrubs smaller than this are ignored | `BrowserNativeVideoPlayerViewController.m:180` |
| `NATIVE_ARROW_DOUBLE_TAP_WINDOW` | 0.35 | s | Window for a double Left or Right press | `UIApplication+BrowserSelectPressForwarding.m:13` |
| `NATIVE_SKIP_INTERVAL` | 5.0 | s | Skip on a double Left or Right press | `UIApplication+BrowserSelectPressForwarding.m:234` |
| `NATIVE_SEEK_END_MARGIN` | 0.05 | s | Seeks are clamped to `duration - margin` | `BrowserNativeVideoPlayerViewController.m:167` |

## Page appearance

| Name | Value | Unit | Meaning | Source today |
|---|---|---|---|---|
| `TEXT_SIZE_DEFAULT` | 100 | % | Default text size, also the value after a reset | `BrowserViewModel.m:5`, `BrowserPreferencesStore.m:12`, `BrowserMenuCoordinator.m:1025` |
| `TEXT_SIZE_MIN` | 50 | % | Minimum text size | `BrowserViewModel.m:6`, `BrowserPreferencesStore.m:13` |
| `TEXT_SIZE_MAX` | 200 | % | Maximum text size | `BrowserViewModel.m:7`, `BrowserPreferencesStore.m:14` |
| `TEXT_SIZE_STEP` | 5 | % | Increase or decrease per menu press | `BrowserMenuCoordinator.m:1013,1019` |
| `PAGE_ZOOM_MIN` | 0.25 | × | Lower clamp of the scale-to-fit zoom | `BrowserWebView.m:870-875` |
| `PAGE_ZOOM_MAX` | 1.0 | × | Upper clamp of the scale-to-fit zoom | `BrowserWebView.m:870-875` |

## Web engine and DOM bridge

| Name | Value | Unit | Meaning | Source today |
|---|---|---|---|---|
| `SYNC_JS_RUNLOOP_SLICE` | 0.01 | s | Run-loop slice used while waiting for synchronous JS or cookie results | `BrowserWebView.m:37` |
| `SYNC_JS_TIMEOUT` | none | s | No timeout today. Change 03 introduces it | — |
| `DOM_ANCESTOR_WALK_LIMIT` | 10 | levels | Depth limit for the ancestor walk in video heuristics | `BrowserDOMInteractionService.m:384,411,638,665` |
| `VIDEO_PRIMED_POLL_DEADLINE` | 0.75 | s | How long to wait for primed video info | `BrowserDOMInteractionService.m:566` |
| `VIDEO_PRIMED_POLL_INTERVAL` | 0.02 | s | Poll interval while waiting for primed video info | `BrowserDOMInteractionService.m:573` |
| `VIDEO_ACTIVATION_TIMEOUT` | 1.5 | s | Wait for a video source after the play target is activated | `BrowserDOMInteractionService.m:586`, `BrowserVideoPlaybackCoordinator.m:67,117` |
| `VIDEO_ACTIVATION_POLL_INTERVAL` | 0.05 | s | Poll interval during video activation | `BrowserDOMInteractionService.m:719` |
| `VIDEO_READY_STATE_PLAYING` | 2 | HTMLMediaElement readyState | `readyState` at or above this value counts as playing | `BrowserDOMInteractionService.m:192` |
| `CLOSE_LABEL_MAX_LENGTH` | 3 | chars | Short labels such as "×" count as close buttons | `BrowserDOMInteractionService.m:345` |
| `MEDIA_REPORT_MAX_CHARS` | 24000 | chars | Truncation of the media diagnostics report | `BrowserWebView.m:840` |
| `WEBKIT_PREFS_REPORT_MAX_CHARS` | 1800 | chars | Truncation of the WebKit prefs report in the alert | `BrowserMenuCoordinator.m:859` |

## Native video networking

| Name | Value | Unit | Meaning | Source today |
|---|---|---|---|---|
| `ASSET_LOADER_REQUEST_TIMEOUT` | 30 | s | Timeout of each `NSURLSession` request made by the resource loader | `BrowserNativeVideoAssetLoader.m:145` |
| `HLS_SNIFF_BYTES` | 128 | bytes | How many bytes are checked for `#EXTM3U` | `BrowserNativeVideoAssetLoader.m:194` |
| `YT_EXTRACTOR_REQUEST_TIMEOUT` | 20 | s | Timeout of InnerTube and validation requests | `BrowserYouTubeExtractor.m:382,461,504` |
| `YT_SEGMENT_PROBE_RANGE` | 0–2047 | bytes | Range used to probe the first segment | `BrowserYouTubeExtractor.m:505` |

## UI layout (chrome)

| Name | Value | Unit | Source today |
|---|---|---|---|
| `TOP_BAR_HEIGHT` | 86 | pt | `BrowserTopBarView.m:9` |
| `TOP_BAR_MAX_WIDTH` | 1760 | pt | `BrowserTopBarView.m:10` |
| `TOP_BAR_MIN_WIDTH` | 860 | pt | `BrowserTopBarView.m:248` |
| `TOP_BAR_HORIZONTAL_INSET` / `TOP_BAR_VERTICAL_INSET` | 40 / 8 | pt | `BrowserTopBarView.m:7-8` |
| `TOP_BAR_ICON_SIZE` / `TOP_BAR_ICON_SPACING` | 52 / 24 | pt | `BrowserTopBarView.m:11,14` |
| `TOP_BAR_GLASS_TINT_ALPHA` | 0.10 | alpha | `BrowserTopBarView.m:214-228` |
| `TOP_BAR_FALLBACK_BLUR_ALPHA` | 0.98 | alpha | `BrowserTopBarView.m:231-239` |
| `SIDE_MENU_WIDTH_FRACTION` | 0.38, clamped to 480–700 pt | × screen width | `BrowserMenuCoordinator.m:119` |
| `SIDE_MENU_ROW_HEIGHT` | 68 | pt | `BrowserMenuCoordinator.m:184` |
| `SIDE_MENU_SLIDE_IN` / `SIDE_MENU_SLIDE_OUT` | 0.28 / 0.22 | s | `BrowserMenuCoordinator.m:253,279` |
| `TAB_CARD_SIZE` | 584 × 535 | pt | `BrowserTabOverviewController.m:18-19` |
| `TAB_CARD_THUMBNAIL_HEIGHT` | 347 | pt | `BrowserTabOverviewController.m:20` |
| `TAB_CARD_SPACING` | 50.4 | pt | `BrowserTabOverviewController.m:21` |
| `TAB_CARD_FOCUS_SCALE` | 1.06 | × | `BrowserTabOverviewController.m:190` |
