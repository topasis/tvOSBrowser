# remote-input

How the Siri Remote drives the browser: cursor mode, scroll mode, clicks and presses.
See [ADR 0004](/docs/adr/0004-cursor-and-js-dom-input.md).

## Requirements

### Requirement: Cursor mode is the default
The app SHALL start in cursor mode. It SHALL show a cursor of `CURSOR_SIZE` at the screen
centre, and the active web view SHALL ignore direct interaction.

#### Scenario: Launch
- **WHEN** the app launches with no tab overview and no top bar focus
- **THEN** cursor mode is on, the cursor is visible, and `webview.userInteractionEnabled` is NO

### Requirement: Cursor movement
In cursor mode, the cursor origin SHALL move by touch delta × `CURSOR_SPEED_MULTIPLIER`.
Each axis SHALL be clamped to `CURSOR_BOUNDS` (0…1920, 0…1080). When the element under
the cursor is interactive, the cursor image SHALL change from "Cursor" to "Pointer".

#### Scenario: Swipe right
- **WHEN** the cursor origin is (900, 500) and the touch moves +120 pt on x
- **THEN** the cursor origin becomes (1020, 500)

#### Scenario: Clamp at right edge
- **WHEN** the cursor origin x is 1900 and the touch moves +50 pt on x
- **THEN** the cursor origin x stays 1900

### Requirement: Click and double-click on Select
A single Select press SHALL act as a click after `SELECT_SINGLE_CLICK_DELAY`. A second
Select within that delay (and within `SELECT_DOUBLE_CLICK_WINDOW`) SHALL cancel the
click. It SHALL switch between cursor and scroll mode, unless the tab overview is visible.
The click point SHALL be the cursor frame's **origin** (top-left).

#### Scenario: Single click
- **WHEN** Select is pressed once in cursor mode with nothing presented
- **THEN** after 0.30 s the page action runs at the cursor origin's DOM point

#### Scenario: Double click toggles scroll mode
- **WHEN** Select is pressed twice 0.2 s apart in cursor mode
- **THEN** no click runs, cursor mode turns off, and the cursor is hidden

### Requirement: Global Select fallback
The `sendEvent:` swizzle SHALL post `BrowserGlobalSelectPressEndedNotification` when a
Select press ends. The input controller SHALL treat it as a Select unless:
- a view controller is presented,
- top bar focus is active, or
- a direct Select arrived within `GLOBAL_SELECT_DEDUP_WINDOW`.

#### Scenario: Duplicate suppressed
- **WHEN** a direct Select ends, and the global notification follows 0.05 s later
- **THEN** only one click is scheduled

### Requirement: Scroll mode
In scroll mode, a pan on the touch surface SHALL set `contentOffset` by the negated
translation, clamped to the content bounds. On release, inertia SHALL start when the
velocity is at least `SCROLL_INERTIA_MIN_START_VELOCITY` and the last movement is at most
`SCROLL_INERTIA_MAX_IDLE` old. Velocity SHALL decay by `SCROLL_INERTIA_DECAY_PER_FRAME`
and stop below `SCROLL_INERTIA_STOP_VELOCITY`. The session SHALL be persisted when
scrolling stops.

#### Scenario: Flick (device)
- **WHEN** the user flicks up at 800 pt/s in scroll mode
- **THEN** the page keeps scrolling and decelerates to rest, and the scroll offset is saved

### Requirement: Button mapping
With nothing presented and top bar focus off:
- **Menu** SHALL go back. When it can't go back, it SHALL show an "Exit App?" alert whose
  Exit action calls `exit(EXIT_SUCCESS)`.
- **Play/Pause** (single) SHALL show the Quick Menu.
- **Play/Pause** (double tap) SHALL open the side menu.
- **Up** SHALL activate top bar focus, when the top bar is visible.

With top bar focus active, **Menu** or **Down** SHALL leave focus mode and **Play/Pause**
SHALL be ignored.

#### Scenario: Menu on the first page
- **WHEN** Menu is pressed and the active tab cannot go back
- **THEN** the "Exit App?" alert is shown

#### Scenario: Up enters the top bar
- **WHEN** Up is pressed with the top bar visible and nothing presented
- **THEN** top bar focus is active and the URL button is focused

### Requirement: Cursor over the top bar
A click whose DOM point has y < 0 SHALL activate top bar focus and send nothing to the page.

#### Scenario: Click on the bar
- **WHEN** the cursor origin is above the web view and Select is pressed
- **THEN** top bar focus is active

_Last changed by: baseline (2026-12-15)_
