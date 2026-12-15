# web-engine — delta for 02-load-error-recovery

## MODIFIED Requirements

### Requirement: Content process termination
When the WebContent process terminates, the facade SHALL set `loading = NO` and notify its
delegate. If the tab is active, it SHALL reload once. If the tab is staged, it SHALL
reload the next time it becomes active.

#### Scenario: Active tab crash (device)
- **WHEN** the WebContent process of the active tab on `https://example.com` is terminated
- **THEN** `https://example.com` reloads automatically

#### Scenario: Staged tab crash
- **WHEN** a staged tab's process terminates and the user later switches to it
- **THEN** the tab reloads its stored URL when it is activated
