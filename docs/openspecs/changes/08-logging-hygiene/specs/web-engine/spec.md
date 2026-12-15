# web-engine — delta for 08-logging-hygiene

## ADDED Requirements

### Requirement: Logging
Diagnostic logging SHALL compile out of Release builds. Logs SHALL NOT contain the values of
the `Cookie`, `Authorization` or `X-Goog-Visitor-Id` headers, or `poToken` values. Those
values SHALL be replaced with `<redacted>`.

#### Scenario: Redacted cookie header
- **WHEN** `BrowserRedactHeaders(@{@"Cookie": @"SID=abc", @"Accept": @"*/*"})` is called
- **THEN** it returns `@{@"Cookie": @"<redacted>", @"Accept": @"*/*"}`

#### Scenario: Release build
- **WHEN** the app is built in the Release configuration
- **THEN** the binary contains no `[InputTrace]` format strings
