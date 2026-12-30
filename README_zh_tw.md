# Steelslayer — 絲綢之歌 DLC 倒數

[English](./README.md) · [繁體中文](./README_zh_tw.md)

[![Deploy to GitHub Pages](https://github.com/pulipulichen/silksong-dlc-countdown/actions/workflows/deploy.yml/badge.svg)](https://github.com/pulipulichen/silksong-dlc-countdown/actions/workflows/deploy.yml)

**[開啟網站](https://pulipulichen.github.io/silksong-dlc-countdown/)**

![舊版悲愴之海倒數畫面](./demo/demo_wait_1211.png)

這是一個結合鋼鐵主題動畫與多語系的**非官方粉絲倒數網站**，目前倒數等待《空洞騎士：絲綢之歌》免費擴充篇章《Steelslayer》。Team Cherry 已公布這款以鋼鐵殺手 Sharpe 及其刺客小隊為主題的擴充內容將於 **2027 年推出**，但尚未公布確切發售日期。本網站以**日本時間 2028/01/01 00:00**作為年底倒數目標（臺灣時間為 2027/12/31 23:00），這不是官方發售日期。

## 目前倒數設定

- **官方公布的發售年份：** 2027 年，尚無確切日期。
- **本站倒數期限：** 2028/01/01 00:00（日本時間；臺灣時間為 2027/12/31 23:00）。
- **倒數結束後：** 網站會顯示年底目標已到、發售狀態尚未確認，不會自動宣稱擴充內容已經發售。

> 上方圖片與[Demo 畫面歷史紀錄](./docs/zh_tw/demo-history.md)保留舊版《悲愴之海》倒數畫面；圖片是歷史預覽，不代表目前倒數內容。

## Steelslayer 官方連結

- [Team Cherry 官方 Steelslayer 預告](https://www.youtube.com/watch?v=CEJm5_Rj8VY)
- [Team Cherry 官方公告](https://www.teamcherry.com.au/blog/holiday2026)

## 舊版《悲愴之海》預告紀錄

- [首支預告](https://www.youtube.com/watch?v=qDFEeeLy6ws)
- [發售預告](https://www.youtube.com/watch?v=7hj4g173FhM)

## 可安裝的 PWA（僅限線上使用）

安裝後的 App 名稱為 **Steelslayer Countdown**（`name`）／**Steelslayer**（`short_name`）。網站提供 Web App Manifest，並可在相容瀏覽器中以獨立 App 方式安裝。在 Android 上，使用瀏覽器的**安裝應用程式**或**新增至主畫面**；在 iOS 上，使用 Safari 的**加入主畫面**。各瀏覽器的安裝支援狀況不同。Chromium 觸發可安裝事件時，桌面版會在右下角、手機版會在畫面中央顯示小型邀請卡，提供**立即安裝**與**稍後再說**。關閉邀請後 24 小時內不會再次顯示。iOS Safari 則會顯示簡短的**分享 → 加入主畫面**提示；已安裝的獨立 App 不會顯示邀請卡。邀請卡會配合網站所選語言。

**使用本網站需要網際網路連線。** 本專案刻意不註冊 Service Worker，也不使用 Workbox、離線預快取或離線備援頁面。瀏覽器仍可能使用一般 HTTP 快取，但本網站並非離線優先應用程式。App Manifest 的範圍限定在 GitHub Pages 專案子路徑。

[`src/assets/icon-2027-steelslayer.svg`](./src/assets/icon-2027-steelslayer.svg) 是網站與安裝圖示的核定來源。GitHub Actions 以它產生 favicon、192×192 與 512×512 標準圖示、具有不透明底色及安全留白的 512×512 Android 遮罩圖示，以及 180×180 Apple 觸控圖示。修改此 SVG 即可一起更新所有圖示；每次正式建置時，`scripts/render-icons.mjs` 都會將圖示產生到 `dist/`。

## 功能

- 桌面與手機版的自適應單畫面版面。
- 即時倒數與經過時間計時器。
- 自動偵測瀏覽器語言並記住選擇：英文、繁體中文、簡體中文、日文。
- 石墨黑與鋼板背景、細緻銀色粒子、三刀點擊特效與數字動畫。
- 支援減少動態效果設定，並降低手機版粒子數量。
- 來源連結、粉絲網站免責聲明、GitHub 連結與社群分享預覽圖。

## 維護者文件

- [倒數日期與 DLC 設定](./docs/zh_tw/configuration.md)
- [部署與本機測試](./docs/zh_tw/deploy.md)
- [Google Play AAB 設定](./docs/zh_tw/google_play.md)
- [Demo 畫面歷史紀錄](./docs/zh_tw/demo-history.md)

**免責聲明：** 這是非官方粉絲專案，與 Team Cherry 無關。
