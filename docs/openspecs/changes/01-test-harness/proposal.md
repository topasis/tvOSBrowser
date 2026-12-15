# 01 — Test harness, shared scheme and parameters module

> **Depends on:** — · **Capability:** `build-tooling` · **ADR:** [0010](/docs/adr/0010-docs-as-spec-and-testing.md)

## Why
The project has no test target and no shared scheme, so an agent can't build it
reproducibly. Its numbers are literals scattered across files. Every later change needs
tests and the named parameters.

## What changes
- Add a shared `Browser` scheme and a `BrowserTests` XCTest unit test target that runs on
  the tvOS Simulator.
- Add `scripts/build.sh` and `scripts/test.sh`.
- Add `BrowserParameters.h`, which mirrors `parameters.md`, and replace the literals with
  its names, with no change in behavior.
- Remove the conflicting project-level settings: `TVOS_DEPLOYMENT_TARGET = 12.0` and team
  `H7W77QXGX2`. The target values stay.
- Backfill unit tests for the non-device scenarios in `navigation`, `tabs`,
  `preferences` and `page-interaction` (text size clamp).

## Out of scope
Any change in behavior. Known defects stay as the baseline specs describe them.
