# tabs

Tabs, the tab overview and session restore.
See [ADR 0006](/docs/adr/0006-tabs-live-webviews.md).

## Requirements

### Requirement: Tab limit
The app SHALL allow at most `BROWSER_MAX_TABS` tabs. Opening one more SHALL show the
"Maximum Tabs Reached" alert ("This build keeps up to five tabs open at once."), and no
tab SHALL be created.

#### Scenario: Sixth tab
- **WHEN** 5 tabs are open and the user selects "Open New Tab"
- **THEN** the alert is shown, and the tab count stays 5

### Requirement: Tab model and active index
`addTab` SHALL append the new tab and make it active. Removing a tab SHALL adjust the
active index:
- If the removed tab was before the active one, the active index decrements.
- If the removed tab was the active one, the active index becomes
  `MIN(removedIndex, count-1)`.

#### Scenario: Close active last tab
- **WHEN** tabs [A, B, C] are open with C active, and C is closed
- **THEN** B is active (index 1)

#### Scenario: Close tab before active
- **WHEN** tabs [A, B, C] are open with C active, and A is closed
- **THEN** C is active (index 1)

### Requirement: Closing the last tab
Closing the only tab from a menu action SHALL create a new tab that loads the home page.
The tab overview SHALL NOT close the last remaining tab.

#### Scenario: Overview refuses last close
- **WHEN** 1 tab is open and Play/Pause is pressed in the overview
- **THEN** the tab stays open

### Requirement: Live web views and staging
Each tab SHALL own one lazily created web view. Inactive web views SHALL be parked at
x = `TAB_STAGING_OFFSET` in a staging view and kept alive. Switching tabs SHALL:
1. take a snapshot of the current tab,
2. attach the target tab's web view,
3. load its stored URL, or the home page if it never loaded.

#### Scenario: Switch keeps page state (device)
- **WHEN** the user scrolls tab A, switches to B, and switches back to A
- **THEN** A shows the same page at the same scroll position, without reloading

### Requirement: Tab overview
The overview SHALL show:
- one horizontally scrolling card per tab, with a snapshot, title (fallback "New Tab") and
  URL (fallback "Home page"),
- a final "New Tab" card.

Initial focus SHALL be on the active tab. The controls are:
- **Select** on a tab switches to it and dismisses the overview.
- **Select** on "New Tab" dismisses the overview and opens a home-page tab.
- **Play/Pause** closes the focused tab.
- **Menu** dismisses the overview.

Showing the overview SHALL force cursor mode off, and dismissing it SHALL restore cursor mode.

#### Scenario: Open overview (device)
- **WHEN** 3 tabs are open with tab 2 active, and the user selects Tabs
- **THEN** 4 cards are shown and tab 2's card is focused

### Requirement: Session persistence and restore
The session SHALL be saved to `BrowserSession` as
`{version: BROWSER_SESSION_SCHEMA_VERSION, activeTabIndex, tabs: [...]}`. Each tab entry
SHALL contain `requestURL`, `previousURL`, `title`, `URLString`, `scrollOffsetX` and
`scrollOffsetY`.

The session SHALL be saved:
- after every tab operation,
- after each finished load,
- when scrolling stops,
- when the app resigns active, enters the background or terminates.

At launch, the app SHALL restore the tabs. It SHALL clamp an out-of-range active index to
0 and restore the scroll offset after the load. With 0 tabs, the key SHALL be removed.

#### Scenario: Restore
- **WHEN** the app was killed with tabs [A, B] and B active at scroll offset (0, 1200)
- **THEN** after relaunch, 2 tabs exist, B is active, and B is scrolled to y = 1200, or to the maximum offset if the content is shorter

_Last changed by: baseline (2026-12-15)_
