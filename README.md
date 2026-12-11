# Sea of Sorrow — Silksong DLC Countdown

[English](./README.md) · [繁體中文](./README_zh_tw.md)

[![Deploy to GitHub Pages](https://github.com/pulipulichen/silksong-dlc-countdown/actions/workflows/deploy.yml/badge.svg)](https://github.com/pulipulichen/silksong-dlc-countdown/actions/workflows/deploy.yml)

**[Open the live website](https://pulipulichen.github.io/silksong-dlc-countdown/)**

![Sea of Sorrow countdown — December 11, 2026](./demo/demo_wait_1211.png)

An animated, multilingual **unofficial fan countdown** for *Hollow Knight: Silksong — Sea of Sorrow*. Team Cherry has announced the official launch time for the free expansion.

## Current countdown

- **Official launch:** December 11, 2026, 15:00 UTC (7 AM PT / 10 AM ET).
- **Taipei:** December 11, 23:00.
- **Japan:** December 12, 00:00.
- **Adelaide:** December 12, 01:30.
- **Automatic transition:** The countdown and elapsed timer share the same launch instant.

> The [demo screenshot history](./docs/en_us/demo-history.md) preserves earlier countdown layouts and overdue/release previews. The screenshot above records the earlier date-only announcement, not the current settings.

## Countdown states

1. **Sea of Sorrow countdown.** Counts down to the official launch instant.
2. **Overdue.** Retained for previews when the automatic transition is disabled.
3. **Release celebration.** Automatically switches at the launch instant and counts up without a page reload.

## Official trailers

- [Original teaser](https://www.youtube.com/watch?v=qDFEeeLy6ws)
- [Launch trailer](https://www.youtube.com/watch?v=7hj4g173FhM)

## Installable PWA (online only)

The installed app is named **Sea of Sorrow Countdown** (`name`) / **Sea of Sorrow** (`short_name`). This site provides a web app manifest and an installable standalone experience in compatible browsers. On Android, use the browser's **Install app** or **Add to Home screen** action; on iOS, use Safari's **Add to Home Screen**. Installation support varies by browser. When Chromium fires the installability event, a small bottom-right invitation on desktop or centered invitation on mobile offers **Install now** and **Maybe later**. Dismissing it suppresses the invitation for 24 hours. iOS Safari instead displays brief **Share → Add to Home Screen** instructions; installed standalone apps do not show the invitation. The card follows the selected site language.

**An internet connection is required.** This project intentionally does **not** register a service worker or use Workbox, offline precaching, or an offline fallback. The browser may still use its ordinary HTTP cache; this is not an offline-first application. The app's manifest is scoped to the GitHub Pages project subpath.

GitHub Actions generates opaque PNG installation icons from `public/favicon.svg`: 192×192 and 512×512 standard icons, a 512×512 maskable Android icon with safe padding, and a 180×180 Apple touch icon. Edit the SVG to update all icons together; `scripts/render-icons.mjs` creates the files in `dist/` during every production build.

## Features

- Single-screen responsive desktop/mobile layout.
- Live countdown and elapsed-time timers.
- Browser-language detection and remembered selection: English, Traditional Chinese, Simplified Chinese, Japanese.
- Original abstract teal-and-gold Canvas particles, glowing arcs, pointer parallax, touch sparks and digit animations.
- Reduced-motion accessibility support and lower mobile particle counts.
- Source references, fan-site disclaimer, GitHub link and social preview.

## Developer documentation

- [Countdown dates and DLC configuration](./docs/en_us/configuration.md)
- [Deployment and local testing](./docs/en_us/deploy.md)
- [Google Play AAB configuration](./docs/en_us/google_play.md)
- [Demo screenshot history](./docs/en_us/demo-history.md)

**Disclaimer:** This is an unofficial fan project, unaffiliated with Team Cherry.
