# ADR 0001 — Sideload-only distribution; private API allowed

- **Status:** Accepted
- **Date:** 2026-12-15 (records a decision already in place in the codebase)

## Context

tvOS has no public web view: `UIWebView` and `WKWebView` are both unavailable in the tvOS
SDK. A browser for Apple TV therefore can't be built on public API alone, and App Review
rejects apps that use private API.

## Decision

- The app is built from source and installed with Xcode onto the user's own Apple TV.
  It is never submitted to the App Store or TestFlight.
- Private API, runtime lookups, swizzling and `exit()` are acceptable when they are
  needed for a browser feature. Each use is listed in the private API inventory in
  `AGENTS.md`.
- `Info.plist` allows arbitrary loads (`NSAllowsArbitraryLoads = true`) because this is a
  general-purpose browser.

## Consequences

- Any tvOS update can break the app. Device verification after each tvOS major release is
  part of the release work.
- App Store guidelines are not a constraint. Stability and user safety still are.
- Builds need the developer's own signing team. Free provisioning expires after 7 days.
