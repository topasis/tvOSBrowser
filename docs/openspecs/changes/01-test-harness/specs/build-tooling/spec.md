# build-tooling — delta for 01-test-harness

## ADDED Requirements

### Requirement: Reproducible build
The repository SHALL build without signing and without a device, using `scripts/build.sh`
and the shared `Browser` scheme.

#### Scenario: Clean checkout
- **WHEN** an agent runs `scripts/build.sh` on a clean checkout with Xcode installed
- **THEN** the build succeeds with exit code 0

### Requirement: Unit tests
The repository SHALL run XCTest unit tests on the tvOS Simulator using `scripts/test.sh`.

#### Scenario: Test run
- **WHEN** an agent runs `scripts/test.sh`
- **THEN** every `BrowserTests` test runs, and the script exits 0 only if all of them pass

### Requirement: Parameters module
Every value in `parameters.md` SHALL be defined once in `BrowserParameters.h`. Source
files SHALL use those constants instead of literals.

#### Scenario: Tab limit constant
- **WHEN** `kBrowserMaxTabs` is read in a test
- **THEN** it equals `BROWSER_MAX_TABS` (5)
