# ADR 0010 — OpenSpec docs-as-spec, XCTest for logic, device checklist for WebKit

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

The project will be continued by AI agents. Before this decision it had no docs beyond a
user README, no tests and no shared scheme. Behavior that involves WebKit or the remote can
only be checked on a real Apple TV.

## Decision

- Use the OpenSpec layout: `docs/openspecs/` (parameters, living specs, numbered change
  folders, archive) and `docs/adr/`. `AGENTS.md` is the playbook, and
  `scripts/openspec-status.mjs --check` keeps the Status Board honest.
- The baseline specs (`_Last changed by: baseline (2026-12-15)_`) describe current
  behavior, including known defects, which open changes fix.
- Tests:
  - Logic in stores, view models, services, the URL and search builder, and the
    asset-loader range math is tested with **XCTest** in a `BrowserTests` target on the
    tvOS Simulator.
  - Scenarios that need WebKit, the remote or AVKit are tested by a **device checklist**
    task in each change, and are never ticked by an agent that has no device.
- Tunable numbers move into `BrowserParameters.h`, mirroring `parameters.md`.

## Consequences

- Change 01 (test harness) blocks every other change.
- Some scenarios will only ever have device verification. They are marked
  `(device)` in the spec.
