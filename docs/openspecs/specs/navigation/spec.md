# navigation

Address entry, search, home page, back and forward, history, favorites and load errors.

## Requirements

### Requirement: Address entry
`BrowserNavigationService` SHALL trim the input. Empty input SHALL produce no request.
Input with no `http://` or `https://` prefix SHALL be prefixed with `DEFAULT_URL_SCHEME`.
Every request SHALL carry the current user agent as its `User-Agent` header.

#### Scenario: Bare host
- **WHEN** the user enters `  example.com `
- **THEN** the request URL is `http://example.com`

#### Scenario: Explicit https
- **WHEN** the user enters `https://example.com/a`
- **THEN** the request URL is `https://example.com/a`

### Requirement: Search
A search SHALL load `SEARCH_URL_TEMPLATE` with the query built like this:
1. Trim the query.
2. Replace spaces **and dots** with `+`.
3. Collapse repeated `+` into one.
4. Percent-encode with `URLQueryAllowedCharacterSet`.

#### Scenario: Multi-word query
- **WHEN** the user searches `apple tv`
- **THEN** the request URL is `https://www.google.com/search?q=apple+tv`

#### Scenario: Dots are replaced (current defect, fixed by change 05)
- **WHEN** the user searches `node.js`
- **THEN** the request URL is `https://www.google.com/search?q=node+js`

### Requirement: Home page
The home page SHALL be the `homepage` default. When that default is empty, it SHALL be
`DEFAULT_HOMEPAGE_URL`. "Set Current Page As Home Page" SHALL store the active tab's URL.

#### Scenario: No home page set
- **WHEN** `homepage` is `""` and the user selects Home
- **THEN** `http://www.google.com` loads

### Requirement: Back and forward
Back and Forward SHALL call the web view's `goBack`/`goForward` only when `canGoBack`/`canGoForward` is YES.

#### Scenario: Forward unavailable
- **WHEN** the active tab cannot go forward
- **THEN** the Quick Menu shows no "Go Forward" action

### Requirement: History
Every finished main-frame load SHALL put `[url, title]` at the front of `HISTORY`, except
when the URL equals the newest entry's URL. The list SHALL be capped at
`HISTORY_MAX_ENTRIES`. "Clear History" SHALL remove the key. Loads in staged background
tabs are recorded too.

#### Scenario: Consecutive duplicate
- **WHEN** `https://a.com` finishes loading twice in a row
- **THEN** `HISTORY` contains it once, at index 0

#### Scenario: Cap
- **WHEN** `HISTORY` has 100 entries and a new page finishes loading
- **THEN** `HISTORY` still has 100 entries, the new page first, and the oldest entry removed

### Requirement: Favorites
"Add Current Page to Favorites" SHALL ask for a name, then append `[url, name]` to
`FAVORITES`. There is no limit and no deduplication. Selecting a favorite SHALL load it
in the active tab. "Delete a Favorite" SHALL remove the chosen entry.

#### Scenario: Add
- **WHEN** the user adds `https://a.com` with the name "A"
- **THEN** the last element of `FAVORITES` is `["https://a.com", "A"]`

### Requirement: Load errors
A failed load whose error code is in `IGNORED_LOAD_ERROR_CODES` SHALL be ignored. For any
other failure, the app SHALL show an error alert. It offers to search for the failed
address after stripping a trailing `/`, `http://`, `https://` and `www.`.

#### Scenario: Unknown host
- **WHEN** loading `http://www.nosuchhost.invalid/` fails with `NSURLErrorCannotFindHost`
- **THEN** the alert offers a search for `nosuchhost.invalid`

#### Scenario: Cancelled navigation (current defect, fixed by change 02)
- **WHEN** a navigation fails with `NSURLErrorCancelled` (-999)
- **THEN** the error is **not** ignored, because the check compares against +999

_Last changed by: baseline (2026-12-15)_
