# 倒數日期與 DLC 設定

[English](../en_us/configuration.md) · [繁體中文](./configuration.md)

本指南供維護者使用。以下設定需修改程式碼，不會成為網站訪客可操作的控制項。

## 預覽日期或 DLC 發售畫面

修改 `src/main.ts` 前段的 `simulationSettings` 設定物件：

- `mode: "auto"` 使用目前真實時間；改成 `"custom"` 後，會改用 `date` 模擬時間。
- `date` 使用 `YYYY-MM-DD` 格式。模擬時鐘從該日期的**澳洲／阿德雷德時間午夜 00:00**開始，並從頁面載入時起依真實時間前進。日期無效時，程式會退回使用目前真實時間。
- `dlcReleased: true` 是手動覆寫，可用來預覽發售慶祝畫面，或在官方提早開放時手動標記；維持 `false` 即可使用預定的自動切換。
- `dlcAutoReleaseAt` 是自動切換時間，預設為 `2026-12-11T15:00:00Z`（臺灣時間 12/11 23:00，UTC+8）。必須包含明確時區；清空此值即可停用自動切換。
- `dlcReleasedAt` 是發售後經過時間的起算時間，預設與 `dlcAutoReleaseAt` 相同；若官方確認更早的實際開放時間，請改填該時間。留空或格式無效時，經過時間會顯示 `--`。
- `dlcAnnouncementUrl` 可設定絕對 `http://` 或 `https://` 公告網址，以顯示公告按鈕；留空則隱藏按鈕。

以下設定會預覽 **2026 年 12 月 1 日**的發售慶祝畫面。提供有效的實際發售時間前，經過時間會保持未設定：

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

要恢復即時時間，將 `mode` 改回 `"auto"`。儲存程式碼後，需重新建置／部署，公開網站才會套用變更。

## 修改內建倒數日期

正式發售時間由 `src/main.ts` 的 `officialLaunchAt` 定義為 **2026-12-11T15:00:00Z**（臺灣 12/11 23:00、日本 12/12 00:00、阿德雷德 12/12 01:30）。

倒數截止、逾期界線、自動發售切換及發售後計時預設使用同一時間。瀏覽器即時判斷，不需重新整理。清空 `dlcAutoReleaseAt` 可停用自動切換以預覽逾期狀態；`dlcReleased: true` 則可手動預覽發售畫面。若官方調整時程，請同步更新 `officialLaunchAt` 與四語系文字。

## 套用變更

將程式碼變更提交至 `main` 後，GitHub Actions 會負責建置與部署網站。請參閱[部署與本機測試](./deploy.md)。
