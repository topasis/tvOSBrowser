# navigation — delta for 02-load-error-recovery

## MODIFIED Requirements

### Requirement: Load errors
A failed load SHALL be ignored when its (domain, code) pair is one of
`IGNORED_LOAD_ERROR_CODES`: (`NSURLErrorDomain`, -999), (`WebKitErrorDomain`, 102) or
(`WebKitErrorDomain`, 204). For any other failure, the app SHALL show an error alert. It
offers to search for the failed address after stripping a trailing `/`, `http://`,
`https://` and `www.`.

#### Scenario: Cancelled navigation
- **WHEN** a navigation fails with `NSURLErrorDomain` code -999
- **THEN** no alert is shown and no search is started

#### Scenario: Unknown host
- **WHEN** loading `http://www.nosuchhost.invalid/` fails with `NSURLErrorCannotFindHost`
- **THEN** the alert offers a search for `nosuchhost.invalid`

#### Scenario: Positive 999 is not ignored
- **WHEN** a load fails with `NSURLErrorDomain` code 999
- **THEN** the error alert is shown
