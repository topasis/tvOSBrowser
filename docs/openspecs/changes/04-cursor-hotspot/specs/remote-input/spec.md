# remote-input — delta for 04-cursor-hotspot

## MODIFIED Requirements

### Requirement: Cursor movement
In cursor mode, the cursor SHALL move by touch delta × `CURSOR_SPEED_MULTIPLIER`. Its
hotspot (`origin + CURSOR_HOTSPOT`) SHALL be clamped to the root view's bounds. When the
element under the hotspot is interactive, the cursor image SHALL change from "Cursor" to
"Pointer".

#### Scenario: Swipe right
- **WHEN** the hotspot is at (900, 500) and the touch moves +120 pt on x
- **THEN** the hotspot is at (1020, 500)

#### Scenario: Clamp at right edge
- **WHEN** the root view is 1920 pt wide, the hotspot x is 1900, and the touch moves +50 pt
- **THEN** the hotspot x is 1920

### Requirement: Click and double-click on Select
A single Select press SHALL act as a click after `SELECT_SINGLE_CLICK_DELAY`. A second
Select within that delay (and within `SELECT_DOUBLE_CLICK_WINDOW`) SHALL cancel the click.
It SHALL switch between cursor and scroll mode, unless the tab overview is visible. The
click point SHALL be the cursor hotspot.

#### Scenario: Single click
- **WHEN** Select is pressed once in cursor mode with nothing presented
- **THEN** after 0.30 s the page action runs at the hotspot's DOM point

#### Scenario: Double click toggles scroll mode
- **WHEN** Select is pressed twice 0.2 s apart in cursor mode
- **THEN** no click runs, cursor mode turns off, and the cursor is hidden
