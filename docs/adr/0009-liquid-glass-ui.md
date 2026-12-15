# ADR 0009 — Liquid Glass chrome with blur fallback, built in code

- **Status:** Accepted
- **Date:** 2026-12-15 (records a decision already in place in the codebase)

## Context

tvOS 26 introduced Liquid Glass (`UIGlassEffect`). The deployment target is tvOS 15.6.

## Decision

- The top bar, side menu and tab overview are built in code.
- The top bar uses `UIGlassEffect` (`UIGlassEffectStyleRegular`, interactive, white tint
  at alpha 0.10) behind `__has_include(<UIKit/UIGlassEffect.h>)` and
  `@available(tvOS 26.0, *)`. Otherwise it falls back to `UIBlurEffectStyleDark` with a
  shadow and border.
- The side menu looks up `UIGlassEffect` with `NSClassFromString`, falling back to
  `UIBlurEffectStyleLight`.
- The top bar's storyboard content is legacy. `BrowserTopBarView` removes it in
  `awakeFromNib`.

## Consequences

- New chrome must provide both the glass and the fallback look.
- Layout numbers are listed in `parameters.md` under "UI layout".
