# CRFX Console — 成套 Mockup × 完整流程（對齊 165 項正本）

直接用瀏覽器打開 [`index.html`](./index.html) 即可瀏覽（無需 build / server，支援 `file://` 直接開）。

## 檔案結構
- `index.html` — 全貼邊滿版外殼（48px 收合窄條、頂部 Flow 導覽列、Global Drawer / Modal、Support Widget）
- `styles.css` — 設計 Token Lock + 版面契約 v1.2（冷灰 `#F4F6F9`、純白卡、品牌藍 `#2f72f6`、1px 淺灰分欄線、小圓點狀態）
- `data-functions.js` — 全功能清單 **165 項（#1–#165）** 核實版註冊表 + Onboarding 10 格 + 日常 9 格 + 香港中小企示例數據
- `app-core.js` — 路由、Flow Stepper、165 項即時對照 Drawer、Login as audit banner、在線狀態切換
- `screens-core.js` — Dashboard + 六大核心區（Inbox / Contacts / Broadcasts & Templates / Flow Builder / AI Chatbot / Analytics・Report）
- `screens-support.js` — 支撐區（Auth / Onboarding / Channels / Settings・Org・Admin・Dev / Catalog / Calls & Ads / Academy / Public Site）

## 如何檢閱
1. 頂部 **Flow 導覽**：一鍵逐格行完「註冊設定 10 格」→「商戶日常 9 格」，或撳「全部步驟表」任意跳轉。
2. 頂部 **功能對照 165 項**：按分區 (§1–§13) 或狀態（`已 live` / `部分` / `未有`）篩選，每項可直接打開對應頁面；頁面內任何 `#XX` 標籤撳落去會彈出核實卡。
3. 狀態嚴格跟隨 `01-full-function-list.md`（2026-12-28 ★ 核實口徑），FB/IG 為未連接／Coming soon，所有數字均為示例數據。
