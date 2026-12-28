# Countdown dates and DLC configuration

[English](./configuration.md) · [繁體中文](../zh_tw/configuration.md)

This guide is for maintainers. These settings are edited in source code; they are not controls available to website visitors.

## Current countdown target

Team Cherry announced that the free Steelslayer expansion is coming in 2027, without an exact date. The site uses **2028-01-01T00:00:00+09:00** (midnight Japan Standard Time, immediately after the end of 2027; 2027-12-31 23:00 in Taiwan) as an unofficial year-end countdown target. This is not an official release date.

The automatic release transition is disabled until Team Cherry announces an actual release instant. When the year-end target passes, the site switches to a waiting message and does not claim the expansion has launched.

## Preview a date or the release screen

Edit the `simulationSettings` object near the top of `src/main.ts`:

- `mode: "auto"` uses the current real time. Set it to `"custom"` to simulate `date` instead.
- `date` uses `YYYY-MM-DD`. The simulated clock starts at **00:00 Asia/Tokyo** on that date and advances in real time from when the page loads. If the date is invalid, the app falls back to the real current time.
- `dlcReleased: true` is a manual override for previewing the localized release celebration or marking an actual confirmed release. Leave it `false` until the expansion releases.
- `dlcAutoReleaseAt` is the automatic transition timestamp. It is empty by default because there is no exact release date. Include an explicit time zone when setting it.
- `dlcReleasedAt` is the timestamp used as the origin of the elapsed-time counter. It is empty until the actual release instant is known; if empty or invalid, the elapsed timer displays `--`.
- `dlcAnnouncementUrl` is the official Team Cherry announcement and is shown in the release screen. It must be an absolute `http://` or `https://` URL.

For example, this configuration previews the release celebration on December 1, 2027. The elapsed timer remains unset until an actual release timestamp is provided:

```ts
const simulationSettings: SimulationSettings = {
  mode: "custom",
  date: "2027-12-01",
  dlcReleased: true,
  dlcAutoReleaseAt: "",
  dlcReleasedAt: "",
  dlcAnnouncementUrl: "https://www.teamcherry.com.au/blog/holiday2026",
};
```

To return to live time, change `mode` back to `"auto"`. Save the code and rebuild/deploy for the public website to use the change.

## Change the built-in countdown target

The year-end target is defined by `countdownTargetAt` in `src/main.ts` as **2028-01-01T00:00:00+09:00**. This is a Japan-time boundary for the end of 2027, not a release date. If Team Cherry announces a specific release date, update the countdown target, release settings and all localized copy together.

The countdown target and the post-target waiting state share this boundary. The actual release celebration remains separate and is controlled by `dlcReleased` or a configured `dlcAutoReleaseAt`.

## Apply changes

Commit the source changes to `main`; the GitHub Actions deployment workflow builds and publishes the site. See [Deployment and local testing](./deploy.md).
