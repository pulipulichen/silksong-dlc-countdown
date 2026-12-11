# Countdown dates and DLC configuration

[English](./configuration.md) · [繁體中文](../zh_tw/configuration.md)

This guide is for maintainers. These settings are edited in source code; they are not controls available to website visitors.

## Preview a date or the DLC release screen

Edit the `simulationSettings` object near the top of `src/main.ts`:

- `mode: "auto"` uses the current real time. Set it to `"custom"` to simulate `date` instead.
- `date` uses `YYYY-MM-DD`. The simulated clock starts at **00:00 Australia/Adelaide time** on that date and advances in real time from when the page loads. If the date is invalid, the app falls back to the real current time.
- `dlcReleased: true` is a manual override for previewing the localized release celebration or marking an earlier confirmed launch. Leave it `false` for the scheduled automatic transition.
- `dlcAutoReleaseAt` is the automatic transition timestamp. The default is `2026-12-11T15:00:00Z` (December 11, 23:00 in Taipei). Include an explicit time zone; clear the value to disable the automatic transition.
- `dlcReleasedAt` is the timestamp used as the origin of the elapsed-time counter. It defaults to the same instant as `dlcAutoReleaseAt`; replace it with the actual launch timestamp if an earlier launch is confirmed. If it is empty or invalid, the elapsed timer displays `--`.
- `dlcAnnouncementUrl` accepts an absolute `http://` or `https://` URL for the announcement button. Leave it empty to hide the button.

For example, this configuration previews the release celebration on December 1, 2026. The elapsed timer remains unset until a valid release timestamp is provided:

```ts
const simulationSettings: SimulationSettings = {
  mode: "custom",
  date: "2026-12-01",
  dlcReleased: true,
  dlcAutoReleaseAt: "",
  dlcReleasedAt: "",
  dlcAnnouncementUrl: "",
};
```

To return to live time, change `mode` back to `"auto"`. Save the code and rebuild/deploy for the public website to use the change.

## Change the built-in countdown dates

The official launch instant is defined by `officialLaunchAt` in `src/main.ts`: **2026-12-11T15:00:00Z** (December 11, 23:00 Taipei; December 12, 00:00 JST; December 12, 01:30 Adelaide).

The countdown target, overdue boundary, automatic release transition and elapsed-time origin default to this same instant. The browser switches without a reload. Clear `dlcAutoReleaseAt` to preview the overdue state; use `dlcReleased: true` to preview the celebration. If Team Cherry revises the schedule, update `officialLaunchAt` and the localized copy together.

## Apply changes

Commit the source changes to `main`; the GitHub Actions deployment workflow builds and publishes the site. See [Deployment and local testing](./deploy.md).
