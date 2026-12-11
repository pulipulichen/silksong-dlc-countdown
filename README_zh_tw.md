# 悲愴之海 — 絲綢之歌 DLC 倒數

[English](./README.md) · [繁體中文](./README_zh_tw.md)

[![Deploy to GitHub Pages](https://github.com/pulipulichen/silksong-dlc-countdown/actions/workflows/deploy.yml/badge.svg)](https://github.com/pulipulichen/silksong-dlc-countdown/actions/workflows/deploy.yml)

**[開啟網站](https://pulipulichen.github.io/silksong-dlc-countdown/)**

![《悲愴之海》2026 年 12 月 11 日倒數介紹圖](./demo/demo_wait_1211.png)

這是一個結合深海動畫與多語系的**非官方粉絲倒數網站**，記錄等待《空洞騎士：絲綢之歌》免費 DLC《悲愴之海》的過程。Team Cherry 已公布正式發售時間。

## 目前倒數設定

- **官方發售時間：** 2026/12/11 15:00 UTC（美西 07:00／美東 10:00）。
- **臺灣時間：** 2026/12/11 23:00。
- **日本時間：** 2026/12/12 00:00。
- **阿德雷德時間：** 2026/12/12 01:30。
- **自動切換：** 倒數截止與發售後計時均使用同一正式發售時間。

> [Demo 畫面歷史紀錄](./docs/zh_tw/demo-history.md) 保留過往倒數版面及逾期／發售狀態預覽。上方介紹圖是先前僅公布日期時的畫面，不代表目前設定。

## 網站的三種狀態

1. **《悲愴之海》倒數。** 倒數至正式發售時間。
2. **逾期等待。** 保留供停用自動切換時模擬逾期狀態。
3. **發售慶祝。** 臺灣時間 12/11 23:00 自動切換並從該時間開始累計，不需重新整理。

## 官方預告

- [首支預告](https://www.youtube.com/watch?v=qDFEeeLy6ws)
- [發售預告](https://www.youtube.com/watch?v=7hj4g173FhM)

## 可安裝的 PWA（僅限線上使用）

安裝後的 App 名稱為 **Sea of Sorrow Countdown**（`name`）／**Sea of Sorrow**（`short_name`）。網站提供 Web App Manifest，並可在相容瀏覽器中以獨立 App 方式安裝。在 Android 上，使用瀏覽器的**安裝應用程式**或**新增至主畫面**；在 iOS 上，使用 Safari 的**加入主畫面**。各瀏覽器的安裝支援狀況不同。Chromium 觸發可安裝事件時，桌面版會在右下角、手機版會在畫面中央顯示小型邀請卡，提供**立即安裝**與**稍後再說**。關閉邀請後 24 小時內不會再次顯示。iOS Safari 則會顯示簡短的**分享 → 加入主畫面**提示；已安裝的獨立 App 不會顯示邀請卡。邀請卡會配合網站所選語言。

**使用本網站需要網際網路連線。** 本專案刻意不註冊 Service Worker，也不使用 Workbox、離線預快取或離線備援頁面。瀏覽器仍可能使用一般 HTTP 快取，但本網站並非離線優先應用程式。App Manifest 的範圍限定在 GitHub Pages 專案子路徑。

GitHub Actions 會從 `public/favicon.svg` 產生不透明背景的 PNG 安裝圖示：192×192 與 512×512 標準圖示、具有安全留白的 512×512 Android 遮罩圖示，以及 180×180 Apple 觸控圖示。修改 SVG 即可一起更新所有圖示；每次正式建置時，`scripts/render-icons.mjs` 都會將圖示產生到 `dist/`。

## 功能

- 桌面與手機版的自適應單畫面版面。
- 即時倒數與經過時間計時器。
- 自動偵測瀏覽器語言並記住選擇：英文、繁體中文、簡體中文、日文。
- 原創的青綠與金色 Canvas 粒子、發光弧線、指標視差、觸控火花與數字動畫。
- 支援減少動態效果設定，並降低手機版粒子數量。
- 來源連結、粉絲網站免責聲明、GitHub 連結與社群分享預覽圖。

## 維護者文件

- [倒數日期與 DLC 設定](./docs/zh_tw/configuration.md)
- [部署與本機測試](./docs/zh_tw/deploy.md)
- [Google Play AAB 設定](./docs/zh_tw/google_play.md)
- [Demo 畫面歷史紀錄](./docs/zh_tw/demo-history.md)

**免責聲明：** 這是非官方粉絲專案，與 Team Cherry 無關。
