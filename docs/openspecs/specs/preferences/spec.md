# preferences

Persisted preferences, the user agent, cookies, and clearing data.
See [ADR 0005](/docs/adr/0005-userdefaults-persistence.md).

## Requirements

### Requirement: Persistence keys
The app SHALL persist these `NSUserDefaults` keys with the defaults shown:

| Key | Type | Default |
|---|---|---|
| `BrowserSession` | dictionary | — |
| `savedURLtoReopen` | string, read once and deleted | — |
| `UserAgent` | string | desktop UA |
| `MobileMode` | BOOL | NO |
| `ShowTopNavigationBar` | BOOL | YES |
| `TextFontSize` | integer % | `TEXT_SIZE_DEFAULT` |
| `EnableFullscreenVideoPlayback` | BOOL | NO |
| `ScalePagesToFit` | BOOL | NO |
| `DontShowHintsOnLaunch` | BOOL | NO |
| `homepage` | string | `""` |
| `HISTORY` | array of [url, title] | — |
| `FAVORITES` | array of [url, title] | — |
| `ApplicationCookie` | archived cookie data | — |

#### Scenario: Fresh install
- **WHEN** the app launches with empty defaults
- **THEN** the top bar is shown, the text size is 100, the native player is off, and the UA is desktop

### Requirement: User agent mode
The UA SHALL be the desktop string when `MobileMode` is NO, and the mobile string when it
is YES. At every launch, `AppDelegate` SHALL overwrite `UserAgent` from `MobileMode`.
"Switch To Desktop/Mobile User Agent" SHALL:
1. update both keys,
2. reset all website data (including cookies),
3. recreate the active web view at its current URL.

#### Scenario: Switch to mobile (device)
- **WHEN** the user selects "Switch To Mobile User Agent" on `https://example.com`
- **THEN** `MobileMode` is YES, cookies are cleared, and the page reloads with the mobile UA

#### Scenario: Custom UA lost at launch (current defect, fixed by change 07)
- **WHEN** `UserAgent` holds a custom string and the app is relaunched
- **THEN** `UserAgent` is overwritten with the desktop or mobile string

### Requirement: Cookie persistence
Cookies SHALL be archived to `ApplicationCookie` when the app resigns active, enters the
background or terminates. They SHALL be restored at launch, on foreground and on becoming
active.

#### Scenario: Stay logged in (device)
- **WHEN** the user logs in to a site and relaunches the app
- **THEN** the site still shows them as logged in

### Requirement: Clear cache and cookies
- "Clear Cache" SHALL clear `NSURLCache` and every website data type except cookies, then
  reload.
- "Clear Cookies" SHALL delete every cookie from the WebKit cookie store (falling back to
  `NSHTTPCookieStorage`), then reload.

#### Scenario: Clear cookies (device)
- **WHEN** the user selects "Clear Cookies" while logged in to a site
- **THEN** after the reload, the site shows them as logged out

_Last changed by: baseline (2026-12-15)_
