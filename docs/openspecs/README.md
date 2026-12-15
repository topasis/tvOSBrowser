# OpenSpec — tvOS Browser

Docs are the spec, and code follows them. This folder holds the tunable
[parameters](parameters.md), the living [specs](specs/README.md) of implemented behavior,
and numbered **change folders** that move the specs forward.

## Layout

```
docs/openspecs/
  README.md                 this file: Status Board, workflow, archive procedure, Open Decisions
  parameters.md             every tunable number (CONSTANT_CASE), mirrored by BrowserParameters.h
  specs/README.md           index: capability | spec | last changed by
  specs/<capability>/spec.md   implemented behavior only, one "## Requirements" section
  changes/NN-<id>/          proposal.md, design.md (optional), tasks.md, specs/<capability>/spec.md deltas
  changes/archive/YYYY-MM-DD-NN-<id>/   read-only history
docs/adr/NNNN-<slug>.md     decisions; the stack table in /AGENTS.md is the index
```

Capabilities: `web-engine`, `remote-input`, `navigation`, `tabs`, `browser-chrome`,
`page-interaction`, `native-video`, `preferences`, and `build-tooling` (added by change 01).

## Status Board

| # | Change ID | Capability | Depends On | ADR | Status |
|---|---|---|---|---|---|
| 01 | [`01-test-harness`](changes/01-test-harness/proposal.md) | build-tooling | — | [0010](/docs/adr/0010-docs-as-spec-and-testing.md) | Not started |
| 02 | [`02-load-error-recovery`](changes/02-load-error-recovery/proposal.md) | navigation | 01 | [0002](/docs/adr/0002-runtime-loaded-webkit.md) | Not started |
| 03 | [`03-js-bridge-timeout`](changes/03-js-bridge-timeout/proposal.md) | web-engine | 01 | [0002](/docs/adr/0002-runtime-loaded-webkit.md) | Not started |
| 04 | [`04-cursor-hotspot`](changes/04-cursor-hotspot/proposal.md) | remote-input | 01 | [0004](/docs/adr/0004-cursor-and-js-dom-input.md) | Not started |
| 05 | [`05-search-query-encoding`](changes/05-search-query-encoding/proposal.md) | navigation | 01, 02 | [0002](/docs/adr/0002-runtime-loaded-webkit.md) | Not started |
| 06 | [`06-native-video-range-fix`](changes/06-native-video-range-fix/proposal.md) | native-video | 01 | [0007](/docs/adr/0007-native-video-player.md) | Not started |
| 07 | [`07-user-agent-single-source`](changes/07-user-agent-single-source/proposal.md) | preferences | 01 | [0005](/docs/adr/0005-userdefaults-persistence.md) | Not started |
| 08 | [`08-logging-hygiene`](changes/08-logging-hygiene/proposal.md) | web-engine | 01, 03 | [0008](/docs/adr/0008-runtime-hacks-policy.md) | Not started |

Status values are `Not started`, `In progress`, `Implemented (unarchived)` and
`Archived YYYY-MM-DD`. The status comes from the ticked tasks.
`node scripts/openspec-status.mjs --check` must pass.

## Agent workflow

1. **Pick.** Run `node scripts/openspec-status.mjs` and take the lowest-numbered change whose
   dependencies are all archived. Read `/AGENTS.md`, the proposal, the design (if any), the
   tasks, the deltas, the target `specs/<capability>/spec.md` and the linked ADR.
2. **Implement** task by task. Tick `- [x]` in the same commit as the code. When the first
   task is ticked, set the board row to `In progress`.
   - If the spec, design or tasks are wrong, fix them in the same PR.
   - If it's a product question, add an Open Decision below, implement its default, and
     say so in the PR.
   - A check this environment can't run (a real Apple TV, the Siri Remote, on-device
     playback) is **never** ticked by an agent. Leave it `- [ ]`, and mention it in the PR
     so the owner can run it. This project's status script has no `[~]` state.
3. **Every scenario needs a test.** Non-device scenarios need XCTest tests in
   `BrowserTests`. Device scenarios are covered by the change's device verification task.
4. **New numbers** go into `parameters.md` and `BrowserParameters.h` in the same change.
5. **New decisions** get an ADR. To replace one, write a new ADR and mark the old one
   `Superseded by [ADR NNNN](...)`.

## Archive procedure

Archive a change once every task is `[x]` and verification passes:

1. Merge each delta into `specs/<capability>/spec.md`:
   - ADDED → append the requirement.
   - MODIFIED → replace the requirement with the same name.
   - REMOVED → delete it.
   End the file with `_Last changed by: <NN-id> (YYYY-MM-DD)_` and update
   `specs/README.md`. A new capability gets a new spec file and an index row.
2. Move the folder: `git mv docs/openspecs/changes/<id> docs/openspecs/changes/archive/$(date +%F)-<id>`.
3. Point the board row's link into `changes/archive/…`, and set its status to
   `Archived YYYY-MM-DD`. Run `node scripts/openspec-status.mjs --check`.
4. Commit `chore(openspec): archive <id>`.

Never edit an archived folder. To change implemented behavior again, open a new change
folder with the next free number.

> The repository is not a git repository yet. Run `git init` before the first archive.
> Until then, use `mv` instead of `git mv`.

## Open Decisions

The owner decides these. Until then, agents implement the **default**.

| # | Question | Default |
|---|---|---|
| D1 | Should an address without a scheme get `https://` (falling back to `http://` on failure) instead of `http://`? | Keep `http://` (`DEFAULT_URL_SCHEME`) |
| D2 | Should the search engine be configurable (Google, DuckDuckGo, Bing…)? | Google only (`SEARCH_URL_TEMPLATE`) |
| D3 | Should there be a UI to enter a custom user agent? | No UI. `UserAgent` stays only as a hidden override (change 07) |
| D4 | Should the disabled fullscreen hacks and the YouTube extractor be deleted (about 2,000 lines), or kept behind their flags? | Keep them, gated off ([ADR 0008](/docs/adr/0008-runtime-hacks-policy.md)) |
| D5 | Should `BROWSER_MAX_TABS` be raised above 5? | Keep 5 until it is measured on device |
| D6 | Should "Exit App?" keep calling `exit()`, or move the app to the background (`suspend`)? | Keep `exit(EXIT_SUCCESS)` |
| D7 | Should history skip loads made by background thumbnail tabs? | Keep recording them (current behavior) |
