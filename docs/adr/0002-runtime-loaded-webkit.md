# ADR 0002 — Runtime-loaded WebKit behind a UIWebView-shaped facade

- **Status:** Accepted
- **Date:** 2026-12-15 (records a decision already in place in the codebase)

## Context

The original app used `UIWebView` through private headers. WKWebView renders better and
supports MSE video, but the tvOS SDK does not expose it, so WebKit can't be linked at
build time.

## Decision

- `BrowserEnsureWebKitRuntimeLoaded()` checks `NSClassFromString(@"WKWebView")` first. If
  the class is missing, it `dlopen`s WebKit from these paths in order:
  `/System/Library/Frameworks`, `/System/Library/PrivateFrameworks`,
  `/System/Library/StagedFrameworks/Safari`.
- Every WebKit call goes through `NSSelectorFromString`, then `respondsToSelector:`, then
  a cast `objc_msgSend`. The project links no WebKit framework.
- `BrowserWebView`, a `UIView`, wraps the runtime `WKWebView`. Its API copies
  `UIWebView`: `loadRequest:`, `stringByEvaluatingJavaScriptFromString:` (synchronous,
  spins the run loop), `scalesPageToFit` and a delegate protocol. The rest of the app only
  sees this facade.
- Private `WKPreferences` setters turn on MediaSource and ManagedMediaSource.
- A user script injected at document start in all frames records YouTube player requests
  for the experimental extractor ([ADR 0007](/docs/adr/0007-native-video-player.md)).

## Consequences

- The compiler checks none of these calls. A renamed selector fails silently at runtime,
  because the `respondsToSelector:` guards skip it.
- Synchronous JS keeps the call sites simple, but it can block the UI and re-enter code.
  Change 03 adds a timeout.
- Replacing the facade with async APIs would mean changing every coordinator. That needs a
  new ADR.
