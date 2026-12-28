# 倒數日期與 DLC 設定

[English](../en_us/configuration.md) · [繁體中文](./configuration.md)

本指南供維護者使用。以下設定需修改程式碼，不會成為網站訪客可操作的控制項。

## 目前倒數期限

Team Cherry 已宣布免費擴充篇章《Steelslayer》將於 2027 年推出，但尚未公布確切日期。本網站將 **2028-01-01T00:00:00+09:00**（日本時間跨入 2028 年的第一刻；臺灣時間為 2027/12/31 23:00）設為非官方年底倒數期限。這不是官方發售日期。

在 Team Cherry 公布實際發售時間前，自動發售切換維持停用。年底倒數結束後，網站會切換成等待提示，不會宣稱擴充篇章已經推出。

## 預覽日期或 DLC 發售畫面

修改 `src/main.ts` 前段的 `simulationSettings` 設定物件：

- `mode: "auto"` 使用目前真實時間；改成 `"custom"` 後，會改用 `date` 模擬時間。
- `date` 使用 `YYYY-MM-DD` 格式。模擬時鐘從該日期的**日本時間午夜 00:00**開始，並從頁面載入時起依真實時間前進。日期無效時，程式會退回使用目前真實時間。
- `dlcReleased: true` 是手動覆寫，可用來預覽發售慶祝畫面，或在擴充內容實際發售後標記已推出。擴充內容發售前請維持 `false`。
- `dlcAutoReleaseAt` 是自動切換時間。預設為空白，因為官方尚未公布確切發售日期；設定時必須包含明確時區。
- `dlcReleasedAt` 是發售後經過時間的起算時間。實際發售時間確認前保持空白；留空或格式無效時，經過時間會顯示 `--`。
- `dlcAnnouncementUrl` 設為 Team Cherry 官方公告，並在發售畫面顯示；必須是絕對 `http://` 或 `https://` 網址。

以下設定會預覽 **2027 年 12 月 1 日**的發售慶祝畫面。提供實際發售時間前，經過時間會保持未設定：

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

要恢復即時時間，將 `mode` 改回 `"auto"`。儲存程式碼後，需重新建置／部署，公開網站才會套用變更。

## 修改內建倒數期限

`src/main.ts` 的 `countdownTargetAt` 定義年底倒數期限為 **2028-01-01T00:00:00+09:00**。這是日本時間 2027 年底的界線，不是擴充篇章的發售日期。若 Team Cherry 公布確切發售日期，請一併更新倒數期限、發售設定與所有語系文案。

倒數目標與期限後的等待狀態共用這個界線。實際發售慶祝畫面則獨立由 `dlcReleased` 或設定過的 `dlcAutoReleaseAt` 控制。

## 套用變更

將程式碼變更提交至 `main` 後，GitHub Actions 會負責建置與部署網站。請參閱[部署與本機測試](./deploy.md)。
