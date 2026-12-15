# page-interaction

What happens at the cursor: clicks, links, form fields, text size and page scaling.
See [ADR 0004](/docs/adr/0004-cursor-and-js-dom-input.md).

## Requirements

### Requirement: Cursor to DOM point
The cursor point SHALL be converted to the web view's coordinates. It SHALL then be
divided by `webView.width / window.innerWidth` to give CSS pixels. When y < 0, the point
SHALL be returned unscaled.

#### Scenario: Scaled page
- **WHEN** the web view is 1920 pt wide, `window.innerWidth` is 960, and the cursor is at (400, 300) in web view coordinates
- **THEN** the DOM point is (200, 150)

### Requirement: Element resolution
The target SHALL be found with `elementFromPoint`, descending into open shadow roots and
same-origin iframes. Cross-origin frames SHALL fail silently.

#### Scenario: Shadow DOM button (device)
- **WHEN** the cursor is over a `<button>` inside an open shadow root
- **THEN** that button is the click target

### Requirement: Click handling order
A click SHALL be handled by the first matching step:
1. The native video player, when it is enabled and finds a playable source.
2. A link with `target="_blank"`, which opens in a new tab.
3. A text-like input, which opens the text entry alert.
4. Otherwise, JS dispatches `focus()`, `pointerdown`, `mousedown`, `pointerup` and
   `mouseup`, then calls `click()`.

#### Scenario: _blank link (device)
- **WHEN** the user clicks `<a href="https://b.com" target="_blank">`
- **THEN** a new tab opens and loads `https://b.com`

### Requirement: Text entry
The text-like input types are text, search, url, email, tel, number, password, date,
datetime, datetime-local, month, time and week. Clicking one SHALL open an alert with a
text field prefilled from the DOM value. The keyboard SHALL match the field:
- url → URL keyboard
- email → email keyboard
- tel, number and date/time types → numbers and punctuation
- password → secure entry

"Done" SHALL write the value through the native `value` setter, then dispatch `input`
(InputEvent) and `change`. "Submit" SHALL also call `requestSubmit()` (or `submit()`).
It SHALL only be offered when the form has an `onsubmit` attribute.

#### Scenario: Password field (device)
- **WHEN** the user clicks `<input type="password">`
- **THEN** the alert's text field uses secure entry

#### Scenario: React-controlled input (device)
- **WHEN** the user enters "hello" in a React-controlled text input and selects Done
- **THEN** the component state value is "hello"

### Requirement: Text size
Text size SHALL be a percentage between `TEXT_SIZE_MIN` and `TEXT_SIZE_MAX` (default
`TEXT_SIZE_DEFAULT`), persisted in `TextFontSize`. "Increase Font Size" and "Decrease Font
Size" SHALL change it by `TEXT_SIZE_STEP`, and "Reset Font Size" SHALL set it to
`TEXT_SIZE_DEFAULT`. It SHALL be applied with JS that:
- sets `-webkit-text-size-adjust` and `text-size-adjust`,
- scales each element's original computed px font size, cached in
  `data-browser-original-font-size`.

#### Scenario: Clamp
- **WHEN** the text size is 200 and the user selects "Increase Font Size"
- **THEN** the text size stays 200

### Requirement: Scale pages to fit
When `ScalePagesToFit` is on, each finished load SHALL set the page zoom to
`bounds.width / contentWidth`, clamped to `PAGE_ZOOM_MIN`…`PAGE_ZOOM_MAX`. It SHALL use
`setPageZoom:`, or a CSS `zoom` fallback. Toggling the setting SHALL reload the page.

#### Scenario: Wide page (device)
- **WHEN** scaling is on and a page is 3840 px wide in a 1920 pt web view
- **THEN** the page zoom is 0.5

_Last changed by: baseline (2026-12-15)_
