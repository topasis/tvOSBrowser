# tvOS Browser

A web browser for Apple TV (tvOS). It uses **WKWebView**, which tvOS does not expose
publicly, so it loads it at runtime through private API. You build it with Xcode and
install it on your own Apple TV. **Do not distribute builds on the App Store.**

![tvOS Browser on Apple TV](screen01.png "tvOS Browser on Apple TV")
![Tab switcher](screen02.png "tvOS Browser Tab Switcher")
![Menu](screen03.png "tvOS Browser Menu")

The code is provided as is, with no warranty or liability. Use it at your own risk.

## Features

- WKWebView rendering, loaded at runtime
- Up to 5 tabs, with a tab overview showing live thumbnails, and session restore
- A Liquid Glass top bar on tvOS 26, with a blur fallback on older versions
- A pointer driven by the Siri Remote touch surface, plus a scroll mode with inertia
- Form input through the native tvOS keyboard, including password fields
- Favorites, history (last 100 entries) and a configurable home page
- A desktop/mobile user-agent switch, page scaling, and text size from 50 to 200 %
- An experimental native full-screen video player (off by default, enable it in the menu)
- Clear cache and clear cookies, and a media diagnostics screen

## Install

There is no prebuilt binary.

1. Install Xcode with the tvOS SDK.
2. Open `_Project/Browser.xcodeproj`.
3. In **Signing & Capabilities**, choose your own team. You may need to change the
   bundle id `com.jva.tvbrowser`.
4. Pair your Apple TV with Xcode over Wi-Fi: on the Apple TV, open Settings → Remotes and
   Devices → Remote App and Devices; then in Xcode, open Window → Devices and Simulators.
5. Select the Apple TV as the run destination and run.

The default target is tvOS 15.6. Without a paid developer account, free provisioning
expires after 7 days, so re-run the app from Xcode when it does.

## Using it

| Remote input | Action |
|---|---|
| Swipe on the touch surface | Move the cursor, or scroll in scroll mode |
| Click the touch surface | Click at the cursor |
| Double-click the touch surface | Switch between cursor mode and scroll mode |
| Click with the cursor over the top bar, or press Up | Focus the top bar buttons |
| Menu / Back | Go back. On the first page, asks whether to exit the app |
| Play/Pause | Quick Menu: enter a URL or search Google, reload, go forward |
| Double-press Play/Pause | Side menu |

The side menu offers:
- Home page and set home page
- Favorites and history
- Show tabs and new tab
- Hide or show the top bar
- Scale pages to fit
- Increase, decrease or reset the font size
- Turn the full-screen player on or off
- Switch between the desktop and mobile user agent
- Media diagnostics
- Clear cache and clear cookies
- The usage guide

In the tab overview, Select opens a tab, Play/Pause closes the focused tab, and Menu
returns to the page.

When you select a text field on a web page, the tvOS keyboard opens. **Done** fills in
the field. **Submit** also submits the form, but only appears when the form defines an
`onsubmit` handler.

## Development

This project is developed spec-first, with AI agents.

- [AGENTS.md](AGENTS.md) is the agent playbook: principles, stack, build commands and the
  private API inventory.
- [docs/openspecs/](docs/openspecs/README.md) holds the living specs, tunable parameters,
  the change status board and open decisions.
- [docs/adr/](docs/adr) holds the architecture decision records.

Check the status board and find the next change:

```sh
node scripts/openspec-status.mjs          # status and next change
node scripts/openspec-status.mjs --check  # CI-style consistency check
```

Compile without a device:

```sh
xcodebuild -project _Project/Browser.xcodeproj -target Browser -configuration Debug \
  -sdk appletvsimulator build CODE_SIGNING_ALLOWED=NO
```

## Credits

This is based on the original tvOS Browser project, which first used UIWebView and later
moved to WKWebView with tabs and the Liquid Glass UI. See `README.mdown` for the upstream
readme.
