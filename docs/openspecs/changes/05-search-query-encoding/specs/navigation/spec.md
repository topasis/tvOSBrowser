# navigation — delta for 05-search-query-encoding

## MODIFIED Requirements

### Requirement: Search
A search SHALL load `SEARCH_URL_TEMPLATE` with the trimmed query as the `q` query item.
Spaces SHALL be encoded as `+` or `%20`. `+`, `&`, `#` and `=` SHALL be percent-encoded,
and dots SHALL be kept.

#### Scenario: Multi-word query
- **WHEN** the user searches `apple tv`
- **THEN** Google receives the query `apple tv`

#### Scenario: Dots kept
- **WHEN** the user searches `node.js`
- **THEN** the request URL's `q` value decodes to `node.js`

#### Scenario: Reserved characters
- **WHEN** the user searches `c++ & rust #1`
- **THEN** the request URL's `q` value decodes to `c++ & rust #1`
