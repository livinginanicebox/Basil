# Basil for Spotify

A small, local-first customization layer inspired by [Spicetify](https://spicetify.co/docs/customization/). Choose a palette, soften corners, or make tracklists denser in the Spotify **web player**. Changes apply to open web-player tabs as you choose them and can be switched off or reset from the extension popup.

## Install (Chromium browsers)

1. Download or clone this repository. Open `chrome://extensions` (or your Chromium browser's extensions page).
2. Turn on **Developer mode**, choose **Load unpacked**, and select the `extension` directory.
3. Open or reload [open.spotify.com](https://open.spotify.com/), sign in normally, and open **Basil for Spotify** from the browser's extensions menu. Pin it for easy access.

No Spotify password, API credentials, or separate server are needed. Preferences are stored locally using browser extension storage; Basil does not collect or transmit listening data. Disabling the toggle removes its injected styles. Uninstall the extension to remove Basil completely.

## Compatibility and scope

Spicetify modifies Spotify's desktop client and offers themes, JavaScript extensions, and custom apps. Basil is **not** Spicetify-compatible and does not install its themes or extensions. It is a browser extension for the web player, not a universal Spotify client mod: it cannot modify the native desktop or mobile apps, TVs, consoles, or other devices. Browser extensions cannot inject into those clients. Spotify may change its UI or design tokens at any time, so some colors or layout tweaks may not affect every part of the player. It does not change playback, ads, account permissions, or subscription features. Spotify is a trademark of Spotify AB; this project is not affiliated with or endorsed by Spotify.

## Development

The extension has no build step or dependencies. Edit files in `extension/`, reload it on the extensions page, then reload Spotify. Run the schema and manifest checks with `node --test tests/*.test.js`.
