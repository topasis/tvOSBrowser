# AGENTS.md — tvOS Browser

Agent playbook for **tvOS Browser**, a web browser for Apple TV. It is written in
Objective-C and UIKit. tvOS ships no public web view, so the app loads WebKit at runtime
through private API. It is sideloaded with Xcode and is **never** distributed through the
App Store ([ADR 0001](docs/adr/0001-sideload-only-private-api.md)).

Docs are the spec, and code follows them. Read
[docs/openspecs/README.md](docs/openspecs/README.md) before you change anything.

## Operating principles

1. **No code without a change folder.** Every behavior change starts as
   `docs/openspecs/changes/NN-<id>/` (proposal, tasks and spec deltas). Pick work with
   `node scripts/openspec-status.mjs`: take the lowest-numbered change whose dependencies
   are all archived.
2. **Specs describe implemented behavior only.** `docs/openspecs/specs/<capability>/spec.md`
   is the truth for what ships today. To change it, write a new change with
   ADDED/MODIFIED/REMOVED deltas. Never edit archived change folders.
3. **Numbers live in [parameters.md](docs/openspecs/parameters.md).** Specs refer to
   numbers by `CONSTANT_CASE` name. If code and `parameters.md` disagree, `parameters.md`
   wins. Changing a value is a spec change.
4. **Decisions live in ADRs.** Never rewrite an ADR. Supersede it with a new one. The stack
   table below is the ADR index.
5. **Tick tasks in the same commit as the code.** Never tick `[x]` for a check this
   environment cannot run (a real Apple TV, the Siri Remote, on-device playback). Leave it
   `- [ ]` with a note saying why. This repo's `openspec-status.mjs` does not support `[~]`.
6. **Product questions are not yours to answer.** Add an Open Decision (D-number) with a
   default to `docs/openspecs/README.md`, implement the default, and flag it.
7. **Private API is load-bearing.** Before you touch anything in the
   [private API inventory](#private-api-inventory), read
   [ADR 0002](docs/adr/0002-runtime-loaded-webkit.md) and
   [ADR 0008](docs/adr/0008-runtime-hacks-policy.md). Every new private symbol gets a row in
   that inventory.

## Stack table (subsystem → tech → ADR)

| Subsystem | Tech | Key files | ADR |
|---|---|---|---|
| Distribution | Xcode sideload, no App Store, private API allowed | `_Project/Browser.xcodeproj` | [0001](docs/adr/0001-sideload-only-private-api.md) |
| Web engine | WKWebView loaded with `dlopen`, every call via `objc_msgSend`, wrapped in a UIWebView-shaped facade | `BrowserWebView.{h,m}` | [0002](docs/adr/0002-runtime-loaded-webkit.md) |
| App architecture | One composition root (`ViewController`), coordinators and services behind host protocols, light view models | `ViewController.m`, `Browser*Coordinator.m` | [0003](docs/adr/0003-coordinator-architecture.md) |
| Remote input | Cursor and scroll modes, touch-surface cursor, DOM events synthesized by JS at the cursor point | `BrowserRemoteInputController.m`, `BrowserDOMInteractionService.m`, `BrowserPageActionCoordinator.m` | [0004](docs/adr/0004-cursor-and-js-dom-input.md) |
| Persistence | `NSUserDefaults` for session, prefs, history, favorites and cookies | `BrowserSessionStore.m`, `BrowserPreferencesStore.m`, `BrowserNavigationService.m`, `AppDelegate.m` | [0005](docs/adr/0005-userdefaults-persistence.md) |
| Tabs | One live web view per tab, `BROWSER_MAX_TABS` cap, off-screen staging for thumbnails | `BrowserTabCoordinator.m`, `BrowserViewModel.m`, `BrowserTabOverviewController.m` | [0006](docs/adr/0006-tabs-live-webviews.md) |
| Native video (experimental) | `AVPlayerViewController` and an `AVAssetResourceLoader` proxy; YouTube extraction compiled but disabled | `BrowserVideoPlaybackCoordinator.m`, `BrowserNativeVideo*.m`, `BrowserYouTubeExtractor.m` | [0007](docs/adr/0007-native-video-player.md) |
| Runtime hacks | `sendEvent:` swizzle, PrivacyStance shim, AVKit fullscreen hacks gated off by constants | `UIApplication+BrowserSelectPressForwarding.m`, `WebCore…PrivacyStance.m`, `WebAVPlayerViewController+FullscreenSubviewHack.m`, `AVPlayerViewController+BrowserFullscreenBlock.m` | [0008](docs/adr/0008-runtime-hacks-policy.md) |
| UI chrome | Liquid Glass (`UIGlassEffect`, tvOS 26) with a blur fallback; programmatic UIKit | `BrowserTopBarView.m`, `BrowserMenuCoordinator.m`, `BrowserTabOverviewController.m` | [0009](docs/adr/0009-liquid-glass-ui.md) |
| Docs and testing | OpenSpec docs-as-spec, XCTest for pure logic, device checklist for WebKit | `docs/`, `scripts/` | [0010](docs/adr/0010-docs-as-spec-and-testing.md) |

## Repository map

```
AGENTS.md, CLAUDE.md, README.md (README.mdown is the original upstream readme)
_Project/Browser.xcodeproj       single target "Browser", no test target yet (change 01 adds one)
_Project/Browser/                all sources (flat), Main.storyboard, Assets.xcassets, Info.plist
Icons/MenuIcons/                 PNG icons referenced by the project via ../../Icons/MenuIcons
docs/adr/                        architecture decisions
docs/openspecs/                  parameters, living specs, change folders
scripts/openspec-status.mjs      status board check
```

## Build and run

- **Requirements:** Xcode with the tvOS SDK (the project was last upgraded with Xcode 26.2,
  `LastUpgradeCheck = 2620`). Deployment target tvOS 15.6 (target level). Bundle id
  `com.jva.tvbrowser`. Set your own signing team.
- **Build (compile check, no device):**
  ```sh
  xcodebuild -project _Project/Browser.xcodeproj -target Browser -configuration Debug \
    -sdk appletvsimulator build CODE_SIGNING_ALLOWED=NO
  ```
  There is no shared scheme yet. Only per-user schemes exist in `xcuserdata/`, which is
  gitignored. Change 01 adds `xcshareddata/xcschemes/Browser.xcscheme` and a test target.
- **Run:** open the project in Xcode, pair an Apple TV (Devices and Simulators), and run.
  WebKit does not load in every simulator runtime, so treat a real device as the reference.
- **Docs check:** `node scripts/openspec-status.mjs --check` must pass before every commit
  that touches `docs/openspecs/`.

## Cross-cutting contracts

These are internal contracts. Do not break them without a change folder.

- **Host protocols.** Coordinators never import `ViewController`. They talk to it through
  `Browser*Host` protocols and hold it `weak`. `ViewController` owns every coordinator
  strongly. New features add a coordinator and a host protocol, not more `ViewController`
  code.
- **`BrowserWebView` facade.** Nothing outside `BrowserWebView.m` (and the PoC controller)
  touches `WKWebView`, `WKWebViewConfiguration` or WebKit selectors directly. Its
  `stringByEvaluatingJavaScriptFromString:` is **synchronous** and spins the main run loop.
  Treat it as expensive and re-entrant.
- **DOM point.** A remote click targets the cursor's DOM point:
  `BrowserDOMInteractionService` converts view coordinates into CSS pixels using
  `webView.width / window.innerWidth`. A y value below 0 means "over the top bar".
- **`NSUserDefaults` keys** are a persistence contract. The full list is in
  [specs/preferences](docs/openspecs/specs/preferences/spec.md). Renaming a key needs a
  migration task.
- **`BrowserGlobalSelectPressEndedNotification`** is posted by the `sendEvent:` swizzle and
  consumed by `BrowserRemoteInputController`. The string is duplicated in `ViewController.m`
  and the swizzle file. Keep the two in sync.
- **Session schema** `BrowserSession.version = BROWSER_SESSION_SCHEMA_VERSION`. Bump the
  version and add a migration when tab fields change.

## Private API inventory

| Symbol or technique | Where | Purpose | Status |
|---|---|---|---|
| `dlopen` of WebKit (`/System/Library/{Frameworks,PrivateFrameworks,StagedFrameworks/Safari}/WebKit.framework`) | `BrowserWebView.m:13-32` | Get `WKWebView` on tvOS | Active |
| `_setMediaSourceEnabled:`, `_setManagedMediaSourceEnabled:`, `_setMediaCapabilityGrantsEnabled:`, `_setVideoQualityIncludesDisplayCompositingEnabled:` | `BrowserWebView.m:292-295` | MSE playback | Active |
| `_pauseAllMediaPlayback`, `_page`, `_preferences`, `_experimentalFeatures` reflection | `BrowserWebView.m:697, 735-841` | Pause background tabs; diagnostics | Active |
| `class_addMethod` of `_privacyStance`/`privacyStance` on `WebCoreNSURLSessionTaskTransactionMetrics` | `WebCoreNSURLSessionTaskTransactionMetrics+AddPrivacyStance.m` | Avoid an unrecognized-selector crash in media loading | Active. May be a no-op if WebKit is not loaded at `+load` time |
| `UIApplication sendEvent:` swizzle | `UIApplication+BrowserSelectPressForwarding.m` | Native-player remote control; global Select notification | Active |
| `method_setImplementation` on `WebAVPlayerViewController`, raw ivar offsets `0x20`/`0x58` | `WebAVPlayerViewController+FullscreenSubviewHack.m` | WebKit fullscreen video | **Off** (`kBrowserFullscreenHackEnabled = NO`) |
| Swap `enterFullScreenAnimated:`/`exitFullScreenAnimated:` | `AVPlayerViewController+BrowserFullscreenBlock.m` | Block AVKit fullscreen | **Off** (`kBrowserAVKitFullscreenBlockEnabled = NO`) |
| `AVURLAssetHTTPHeaderFieldsKey`; `resourceLoader` via `objc_msgSend` | `BrowserNativeVideo*.m` | Forward headers and cookies to the native player | Active when the native player is on |
| InnerTube `youtubei/v1/player` and a fetch/XHR hook user script | `BrowserYouTubeExtractor.m`, `BrowserWebView.m:298-484` | YouTube HLS extraction | Hook **injected on every page**; extraction **off** (`kBrowserYouTubeNativeExtractionEnabled = NO`) |
| `exit(EXIT_SUCCESS)` | `ViewController.m:672` | "Exit App?" confirmation | Active |

## Known gaps

Each gap is covered by a change folder; see the Status Board.

- There is no test target or shared scheme (change 01).
- Cancelled loads are not ignored (`+999` vs `NSURLErrorCancelled = -999`), and the web
  content process crashing leaves a blank page (change 02).
- Synchronous JS has no timeout, and hover runs JS on every touch move (change 03).
- The cursor hotspot is the image's top-left corner, and the bounds are hard-coded to
  1920×1080 (change 04).
- The search query turns dots into `+` and does not escape `&` (change 05).
- The native video asset loader applies the range offset twice on `206` responses
  (change 06).
- A custom user agent is overwritten at every launch (change 07).
- `NSLog` input tracing runs in release builds, and the extractor logs tokens (change 08).

## Conventions

- Objective-C with ARC. Class prefix `Browser`. One class per `.h`/`.m` pair, flat in
  `_Project/Browser/`. New files must be added to `project.pbxproj`. Prefer Xcode, or edit
  the pbxproj carefully and run the build command to verify.
- Tunable numbers belong in `BrowserParameters.h` (created by change 01), named exactly as
  in `parameters.md` with a `k` prefix in CamelCase, e.g. `BROWSER_MAX_TABS` →
  `kBrowserMaxTabs`.
- Guard new UIKit API with `@available(tvOS N, *)`, and guard SDK-only types with
  `__has_include`.
- Commits: `feat(<capability>): …`, `fix(<capability>): …`, `chore(openspec): …`.
