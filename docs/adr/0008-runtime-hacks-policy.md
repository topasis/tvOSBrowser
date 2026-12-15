# ADR 0008 — Runtime hacks: inventoried, minimal, gated by constants

- **Status:** Accepted
- **Date:** 2026-12-15 (records a decision already in place in the codebase)

## Context

The app needs some runtime patches to work on tvOS:
- a `sendEvent:` swizzle for remote presses
- a `class_addMethod` shim for `privacyStance` on `WebCoreNSURLSessionTaskTransactionMetrics`
- fullscreen patches that read raw ivar offsets

These are the most fragile parts of the codebase.

## Decision

- Every hack is listed in the private API inventory in `AGENTS.md`, with its file,
  purpose and status.
- Experimental hacks stay compiled but are switched off by a `static const BOOL` flag
  (`kBrowserFullscreenHackEnabled`, `kBrowserAVKitFullscreenBlockEnabled`,
  `kBrowserYouTubeNativeExtractionEnabled`). A flag is turned on only through a change
  folder that includes a device verification task.
- Hacks only add methods when they are missing, and they check `respondsToSelector:`
  before every call.
- Raw memory offsets (`0x20`, `0x58`) are allowed only behind a disabled flag.

## Consequences

- Disabled hacks are dead weight, about 1,150 lines in the fullscreen hack file.
  Open Decision D4 tracks whether to delete them.
- A new hack without an inventory row fails review.
