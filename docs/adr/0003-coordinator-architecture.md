# ADR 0003 — Composition root with coordinators behind host protocols

- **Status:** Accepted
- **Date:** 2026-12-15 (records a decision already in place in the codebase)

## Context

The original app was a single large `ViewController`. Features such as tabs, menus,
video, input and page actions needed clearer boundaries.

## Decision

- `ViewController` (a `GCEventViewController`) is the only composition root. In
  `viewDidLoad` it builds these objects and owns them strongly: `BrowserPreferencesStore`,
  `BrowserViewModel`, `BrowserDOMInteractionService`, `BrowserNavigationService`,
  `BrowserSessionStore`, `BrowserMenuCoordinator`, `BrowserRemoteInputController`,
  `BrowserVideoPlaybackCoordinator`, `BrowserTabCoordinator`,
  `BrowserTabOverviewController` and `BrowserPageActionCoordinator`.
- Each coordinator declares a `Browser<Name>Host` protocol and holds its host `weak`.
  Coordinators do not import `ViewController`.
- State lives in plain view models (`BrowserViewModel`, `BrowserTabViewModel`). Stores
  hold no UI.
- The storyboard provides only the root scene and two outlets
  (`browserContainerView`, `topMenuView`). All other UI is built in code.

## Consequences

- New features add a coordinator or service with its own host protocol.
- Stores, view models and services have no UIKit dependency apart from the
  `BrowserWebView` facade, so they can be unit tested.
- `ViewController` still implements 7 host protocols. Keep it from growing.
