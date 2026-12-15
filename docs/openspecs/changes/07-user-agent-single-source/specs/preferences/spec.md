# preferences — delta for 07-user-agent-single-source

## MODIFIED Requirements

### Requirement: User agent mode
The effective UA SHALL be the `UserAgent` override when it is set. Otherwise it SHALL be the
desktop string when `MobileMode` is NO and the mobile string when it is YES. Launch SHALL
NOT write `UserAgent`. "Switch To Desktop/Mobile User Agent" SHALL:
1. set `MobileMode`,
2. remove any `UserAgent` override,
3. reset all website data (including cookies),
4. recreate the active web view at its current URL.

#### Scenario: Mode survives relaunch
- **WHEN** `MobileMode` is YES, `UserAgent` is unset, and the app relaunches
- **THEN** the effective UA is the mobile string

#### Scenario: Override survives relaunch
- **WHEN** `UserAgent` is `"MyUA/1.0"` and the app relaunches
- **THEN** the effective UA is `"MyUA/1.0"`

#### Scenario: Migration of built-in value
- **WHEN** the app launches for the first time after this change with `UserAgent` equal to the built-in desktop string
- **THEN** `UserAgent` is removed, and the effective UA is still the desktop string
