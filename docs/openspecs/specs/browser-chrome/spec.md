# browser-chrome

The top bar, Quick Menu and side menu.
See [ADR 0009](/docs/adr/0009-liquid-glass-ui.md).

## Requirements

### Requirement: Top bar layout and material
The top bar SHALL be a centred pill of height `TOP_BAR_HEIGHT`. Its width SHALL be at most
`TOP_BAR_MAX_WIDTH` and at least `TOP_BAR_MIN_WIDTH`. Contents, from left to right:
- Back, Reload, Forward, Home and Tabs icons
- the URL label (initially "tvOS Browser")
- a spinner while loading
- Fullscreen and Menu icons

On tvOS 26 or later, when the SDK provides it, the bar SHALL use `UIGlassEffect`
(regular, interactive, white tint at `TOP_BAR_GLASS_TINT_ALPHA`). Otherwise it SHALL use a
dark blur at `TOP_BAR_FALLBACK_BLUR_ALPHA`.

#### Scenario: Glass on tvOS 26 (device)
- **WHEN** the app runs on tvOS 26
- **THEN** the top bar renders with Liquid Glass

### Requirement: Top bar focus mode
In top bar focus mode, the 8 focus buttons SHALL be focusable and the cursor SHALL be
hidden. The buttons are Back, Reload, Forward, Home, Tabs, "Enter URL or Search", "Top
Navigation Visibility" and Menu. Initial focus SHALL be the last focused button, or the
URL button. Their actions:
- **Back and Forward** act only when possible.
- **Reload** reloads the page.
- **Home** loads the home page.
- **Tabs** opens the overview.
- **URL** opens the "Enter URL or Search Terms" alert, with "Search Google", "Go To
  Website" and Cancel.
- **Fullscreen** asks "Hide Top Navigation bar?" when the bar is visible, or shows the bar
  when it is hidden.
- **Menu** opens the side menu.

#### Scenario: URL entry
- **WHEN** the user focuses the URL button, enters `example.com` and selects "Go To Website"
- **THEN** `http://example.com` loads in the active tab

### Requirement: Hiding the top bar
When the top bar is hidden, the web view SHALL fill the screen from y = 0, and the state
SHALL be persisted in `ShowTopNavigationBar`.

#### Scenario: Hide
- **WHEN** the user confirms "Hide Bar"
- **THEN** the bar is hidden, the web view top is 0, and `ShowTopNavigationBar` is NO

### Requirement: Quick Menu
Play/Pause SHALL present the "Quick Menu" alert with:
- "Go Forward", only when the tab can go forward
- "Input URL or Search with Google"
- "Reload Page", only when a request URL exists
- Cancel

#### Scenario: Fresh tab
- **WHEN** Play/Pause is pressed on a tab with no forward history
- **THEN** the alert offers "Input URL or Search with Google", "Reload Page" and Cancel

### Requirement: Side menu
Double-pressing Play/Pause SHALL slide in the "tvOS Browser" side menu from the right, in
`SIDE_MENU_SLIDE_IN`. Its width SHALL be `SIDE_MENU_WIDTH_FRACTION` of the screen width,
and its footer SHALL show "Version <CFBundleShortVersionString>". Sections and items:
- **Navigation:** Go To Home Page, Set Current Page As Home Page, Favorites, History,
  Show Tabs, Open New Tab
- **Appearance:** Hide/Show Top Navigation bar, Scale Pages to Fit / Stop Scaling Pages to
  Fit, Increase Font Size, Decrease Font Size, Reset Font Size
- **Video Playback:** Enable/Disable Full Screen player
- **Compatibility:** Switch To Desktop/Mobile User Agent
- **Diagnostics:** Media Diagnostics, Inspect WebKit Media Prefs
- **Maintenance:** Clear Cache, Clear Cookies
- **Help:** Usage Guide

Menu SHALL dismiss the side menu in `SIDE_MENU_SLIDE_OUT`. A selected item SHALL run
after the dismiss animation.

#### Scenario: Open (device)
- **WHEN** Play/Pause is double-pressed on a page
- **THEN** the side menu slides in with the Navigation section at the top

_Last changed by: baseline (2026-12-15)_
