# Steelslayer — Silksong DLC Countdown

[English](./README.md) · [繁體中文](./README_zh_tw.md)

[![Deploy to GitHub Pages](https://github.com/pulipulichen/silksong-dlc-countdown/actions/workflows/deploy.yml/badge.svg)](https://github.com/pulipulichen/silksong-dlc-countdown/actions/workflows/deploy.yml)

**[Open the live website](https://pulipulichen.github.io/silksong-dlc-countdown/)**

![Current Steelslayer countdown to the end of 2027](./demo/demo_2027_end_wait_steelslayer.png)

An animated, multilingual **unofficial fan countdown** for *Hollow Knight: Silksong — Steelslayer*. Team Cherry announced that the free expansion featuring Steel Assassin Sharpe and his squad is coming in 2027, but has not announced an exact release date. The site uses **January 1, 2028 at 00:00 Japan time** as an unofficial year-end target (December 31, 2027 at 23:00 in Taiwan).

## Current countdown

- **Official release window:** 2027; no exact release date has been announced.
- **Site countdown target:** January 1, 2028, 00:00 Japan time (December 31, 2027, 23:00 Taiwan time).
- **After the target:** The page says the year-end countdown ended and the release status is unconfirmed. It does not automatically claim the expansion has launched.

> The image above shows the current Steelslayer countdown. The [demo screenshot history](./docs/en_us/demo-history.md) preserves earlier layouts and simulated states.

## Official Steelslayer links

- [Team Cherry’s Steelslayer teaser](https://www.youtube.com/watch?v=CEJm5_Rj8VY)
- [Team Cherry’s announcement](https://www.teamcherry.com.au/blog/holiday2026)

## Archived Sea of Sorrow trailers

- [Original teaser](https://www.youtube.com/watch?v=qDFEeeLy6ws)
- [Launch trailer](https://www.youtube.com/watch?v=7hj4g173FhM)

## Installable PWA (online only)

The installed app is named **Steelslayer Countdown** (`name`) / **Steelslayer** (`short_name`). This site provides a web app manifest and an installable standalone experience in compatible browsers. On Android, use the browser's **Install app** or **Add to Home screen** action; on iOS, use Safari's **Add to Home Screen**. Installation support varies by browser. When Chromium fires the installability event, a small bottom-right invitation on desktop or centered invitation on mobile offers **Install now** and **Maybe later**. Dismissing it suppresses the invitation for 24 hours. iOS Safari instead displays brief **Share → Add to Home Screen** instructions; installed standalone apps do not show the invitation. The card follows the selected site language.

**An internet connection is required.** This project intentionally does **not** register a service worker or use Workbox, offline precaching, or an offline fallback. The browser may still use its ordinary HTTP cache; this is not an offline-first application. The app's manifest is scoped to the GitHub Pages project subpath.

## Features

- Single-screen responsive desktop/mobile layout.
- Live countdown and elapsed-time timers.
- Browser-language detection and remembered selection: English, Traditional Chinese, Simplified Chinese, Japanese.
- Layered graphite and steel backgrounds, subtle silver dust, three-blade click effects and digit animations.
- Reduced-motion accessibility support and lower mobile particle counts.
- Source references, fan-site disclaimer, GitHub link and social preview.

## Developer documentation

- [Countdown dates and DLC configuration](./docs/en_us/configuration.md)
- [Deployment and local testing](./docs/en_us/deploy.md)
- [Demo screenshot history](./docs/en_us/demo-history.md)

**Disclaimer:** This is an unofficial fan project, unaffiliated with Team Cherry.
