# ADR 0005 — NSUserDefaults for all persistence

- **Status:** Accepted
- **Date:** 2026-12-15 (records a decision already in place in the codebase)

## Context

The data to persist is small: preferences, up to `BROWSER_MAX_TABS` tabs, history capped at
`HISTORY_MAX_ENTRIES`, favorites, and archived cookies. tvOS also limits local storage
and may purge caches.

## Decision

- Store everything in `NSUserDefaults.standardUserDefaults`. The key list in
  `specs/preferences` is a persistence contract.
- The session is a versioned dictionary under `BrowserSession`
  (`version = BROWSER_SESSION_SCHEMA_VERSION`).
- Cookies are archived with `NSKeyedArchiver` under `ApplicationCookie` when the app goes
  to the background, and restored at launch and on foreground.

## Consequences

- There is no schema migration framework. A change to the session or keys must bump the
  version and include a migration task.
- History and favorites are arrays of `[url, title]` pairs and are not indexed. Keep them
  small.
- Calls to `synchronize` are legacy and can be dropped.
