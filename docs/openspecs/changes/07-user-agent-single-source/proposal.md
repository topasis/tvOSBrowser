# 07 — One source of truth for the user agent

> **Depends on:** 01 · **Capability:** `preferences` · **ADR:** [0005](/docs/adr/0005-userdefaults-persistence.md)

## Why
Today `AppDelegate`, `BrowserPreferencesStore.ensureUserAgentConsistency` (called twice)
and the menu all write `UserAgent`. Because the launch overwrites it, a stored UA never
survives a restart, and two keys describe one setting.

## What changes
- `MobileMode` is the only stored mode. `UserAgent` is stored only when the user sets a
  custom UA (Open Decision D3, default: no UI for a custom UA, so the key is only kept as
  an override).
- Remove the UA writes from `AppDelegate`, and call `ensureUserAgentConsistency` once.
- Migration: on first launch after the change, delete `UserAgent` if it equals the built-in
  desktop or mobile string.
