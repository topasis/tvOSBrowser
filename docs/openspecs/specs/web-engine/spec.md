# web-engine

Loads WebKit at runtime and exposes a UIWebView-shaped `BrowserWebView` facade.
See [ADR 0002](/docs/adr/0002-runtime-loaded-webkit.md).

## Requirements

### Requirement: Runtime WebKit loading
The app SHALL obtain `WKWebView` without linking WebKit. It SHALL use
`NSClassFromString(@"WKWebView")` if the class already resolves. Otherwise it SHALL
`dlopen` WebKit from `/System/Library/Frameworks`, `/System/Library/PrivateFrameworks`
and `/System/Library/StagedFrameworks/Safari`, in that order, and stop at the first path
where the class resolves.

#### Scenario: WebKit available in a private framework (device)
- **WHEN** the app creates its first tab on a tvOS device where `WKWebView` is not loaded yet
- **THEN** WebKit is loaded from the first path that provides `WKWebView`, and the home page renders

### Requirement: Web view configuration
Each `BrowserWebView` SHALL be created with:
- `allowsInlineMediaPlayback = YES`
- the private preferences MediaSource, ManagedMediaSource, MediaCapabilityGrants and
  VideoQualityIncludesDisplayCompositing set to enabled
- the user agent from `BrowserPreferencesStore`
- a black background
- its own scrolling and user interaction disabled until it is attached as the active tab
  in scroll mode

#### Scenario: Desktop user agent applied
- **WHEN** `MobileMode` is NO and a new tab's web view is created
- **THEN** `customUserAgent` equals the desktop UA string from `BrowserPreferencesStore.desktopUserAgent`

### Requirement: Synchronous JavaScript bridge
`stringByEvaluatingJavaScriptFromString:` SHALL return the result as a string. It SHALL wait
by spinning the main run loop in `SYNC_JS_RUNLOOP_SLICE` slices until WebKit completes.
It SHALL return an empty string when the result is not a string or number.

#### Scenario: Reading the page title (device)
- **WHEN** the host evaluates `document.title` on a loaded page titled "Example Domain"
- **THEN** the call returns `"Example Domain"`

### Requirement: New-window requests
When WebKit asks to create a new window, the facade SHALL return nil and pass the request
to its delegate as `shouldCreateNewTabWithRequest`, which opens it in a new tab.

#### Scenario: window.open (device)
- **WHEN** a page calls `window.open("https://example.com")` and fewer than `BROWSER_MAX_TABS` tabs are open
- **THEN** a new tab opens and loads `https://example.com`

### Requirement: Background media pause
When a tab finishes loading while it is staged in the background, the facade SHALL pause its media.
It SHALL try `pauseAllMediaPlaybackWithCompletionHandler:`, then `pauseAllMediaPlayback:`,
then `_pauseAllMediaPlayback`, and also run a JS fallback that pauses `<video>`/`<audio>`
and posts pause messages to YouTube and Vimeo iframes.

#### Scenario: Thumbnail load of a video page (device)
- **WHEN** the tab overview loads a never-loaded tab containing an autoplay video
- **THEN** that video is paused once the load finishes

### Requirement: Content process termination
When the WebContent process terminates, the facade SHALL set `loading = NO`. It does not
reload the page (change 02 adds recovery).

#### Scenario: WebContent crash (device)
- **WHEN** the WebContent process of the active tab is terminated
- **THEN** the spinner stops, and the page stays blank until the user reloads

_Last changed by: baseline (2026-12-15)_
