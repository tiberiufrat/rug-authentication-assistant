# <img src="public/icons/rug-96.png" width="45" align="left"> RUG Authentication Assistant

This browser extension allows you to generate 2FA authentication codes directly in your browser.

It can also automatically insert the generated 2FA code while logging in to the University of Groningen's online portal, Brightspace, so that you don't have to enter them yourself.

This extension is exclusively for the use of RUG staff and students!

## Features

- Generates 2FA codes in pop-up window
- Autoinserts 2FA codes during login to RUG's portal
- Available in English and Romanian
- Available for Chrome and Firefox


## Install

[**Chrome** extension]() <!-- TODO: Add chrome extension link inside parenthesis -->
[**Firefox** add-on]() <!-- TODO: Add Firefox add-on link inside parenthesis -->

## Development

```sh
npm install
npm run watch            # Chrome development build in build/
npm run watch:firefox    # Firefox development build in build-firefox/
```

Production builds:

```sh
npm run build            # Chrome -> build/
npm run build:firefox    # Firefox -> build-firefox/
```

## Testing in Firefox

1. Build the Firefox version with `npm run build:firefox`.
2. Either run `npm run start:firefox`, or open `about:debugging#/runtime/this-firefox` and load `build-firefox/manifest.json` as a temporary add-on.
3. Validate the package with `npm run lint:firefox`.

To create a ZIP for [addons.mozilla.org](https://addons.mozilla.org/developers/), run
`npm run package:firefox`. The archive is written to `web-ext-artifacts/`.

The Firefox add-on ID lives in `public/manifest.firefox.json`
(`browser_specific_settings.gecko.id`). Keep it stable after publishing so updates and
stored secrets continue to work.

## Contribution

Suggestions and pull requests are welcomed!

---

This project was bootstrapped with [Chrome Extension CLI](https://github.com/dutiyesh/chrome-extension-cli)
