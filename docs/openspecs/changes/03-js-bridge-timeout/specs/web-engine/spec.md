# web-engine — delta for 03-js-bridge-timeout

## MODIFIED Requirements

### Requirement: Synchronous JavaScript bridge
`stringByEvaluatingJavaScriptFromString:` SHALL return the result as a string. It SHALL wait
by spinning the main run loop in `SYNC_JS_RUNLOOP_SLICE` slices for at most
`SYNC_JS_TIMEOUT`. It SHALL return an empty string on timeout, or when the result is not a
string or number.

#### Scenario: Reading the page title (device)
- **WHEN** the host evaluates `document.title` on a loaded page titled "Example Domain"
- **THEN** the call returns `"Example Domain"`

#### Scenario: Hung page
- **WHEN** WebKit does not answer an evaluation
- **THEN** the call returns `""` after 1.0 s (±0.05 s)

## ADDED Requirements

### Requirement: Hover probe throttling
The hover probe that switches the cursor image SHALL run at most once per
`HOVER_PROBE_MIN_INTERVAL`, plus once after the last movement.

#### Scenario: Fast swipe
- **WHEN** 30 touch-move events arrive within 0.3 s
- **THEN** at most 4 hover probes run
