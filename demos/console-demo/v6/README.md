# CRFX WP Console — 靜態互動 Mockup（7 檔完整版）

免 server，直接用瀏覽器雙擊開啟 [`index.html`](index.html)（`file://`）即可操作全套 15 頁、165 項功能落點與 19 格 Onboarding／日常 Flow。

> **示例數據聲明**：畫面上所有 KPI 數字、報表列、對話內容、聯絡人資料與廣播送達統計均為 **mockup 示例數據**，非真實客戶數據；價錢欄位未定案（D-23），一律標示「待定」。

---

## 交貨檔案清單（嚴格 7 檔）

| 檔案 | 職責 |
|---|---|
| `index.html` | 主殼入口（Left Rail + Top Bar + 19 格 Flow 導覽條 + 165 項註冊表 Drawer + Modal / Toast Host），classic `<script>` 順序載入確保 `file://` 直接運作 |
| `styles.css` | 統一視覺 Token（對齊 live 截圖：冷灰背景 `#F4F6F9 / #F6F8FC`、純白卡、1px hairline、圓角 `8–12px`、品牌藍 `#2f72f6`、無粉色／黃色 tint、Space Grotesk + Inter + Noto Sans TC） |
| `data-functions.js` | 單一正本註冊表：**165 項功能**（ID 1–165，名稱與狀態逐字對齊 `01-full-function-list.md`）+ **19 格 Flow**（Onboarding 10 + Daily 9）+ 種子與 11 份報表資料 |
| `app-core.js` | 狀態管理、Hash Router（15 頁）、Left Rail（含從 live 截圖無損裁切之 CRFX Logo Base64）、Top Bar、19 格 Flow 控制器、預設關閉的「對照標籤」開關、共用 Create Contact 表單／Dirty Discard Modal／Confirm Modal |
| `screens-core.js` | 7 個核心頁面：`dashboard`、`inbox`、`contacts`、`broadcasts`（含 Templates 區）、`ai`、`workflows`、`analytics` |
| `screens-support.js` | 8 個支撐／公開頁面：`auth`、`onboarding`、`channels`、`catalog`、`calls-ads`、`settings`（含 Security / Admin）、`academy`（含 Cases）、`public` |
| `README.md` | 本文件與自驗清單 |

---

## 自驗清單

### 1. 165 項功能註冊表（對齊 `01-full-function-list.md`）
經自動化腳本逐字核對：
- **總數**：`165` 項（ID `1` 至 `165` 連續無缺漏）
- **狀態分佈**（與正本完全一致，零標高、零改字）：
  - `live`（已 live）：**19**
  - `partial`（部分）：**37**
  - `missing`（未有）：**109**
- **字符級核對差異（MISMATCHES）**：**0**
- **畫面呈現**：`#編號` 功能標籤預設**關閉**（可於頂部 Flow 條點擊「對照標籤」切換顯示，或點擊「165 項註冊表」開啟側邊檢視抽屜跳轉至任何落點）。

### 2. 19 格 Flow 導覽（對齊 `02-onboarding-steps.md`）
- **Onboarding 篇**：`10` 格（步驟 1–10，含 ①/②/③ 分類與核實狀態）
- **商戶日常篇**：`9` 格（步驟 11–19，對應日常 1–9，含補格 CSAT 未有）
- **總計**：`19` 格，可於頂部瘦身 **Flow 導覽條** 以 `Prev` / 下拉選單 / `Next` 逐格跳轉；亦可收起導覽條檢視純淨產品介面。

### 3. 15 個頁面齊備清單

1. **`dashboard`** — 預設為**完成態（ALL SET）**：Hero `You're all set` + `Open Inbox`、3 格 KPI（`Unreplied 4`／`Open conversations 10`／`Latest broadcast QA DB11 retest 20261228`）、`Your progress 4/4・100%`、`See what Koegao can do` 卡、2×3 捷徑卡、`WhatsApp Cloud API Status` 卡（連 `Test Connection`）、`© 2026 CruFex Limited. All rights reserved.`。附右上切換掣檢視「未完成態對照（Step 3 of 4・1/4）」。**無 AI Credits 卡、無多餘 KPI 組**。
2. **`inbox`** — 鎖版 v2.1 四欄（左欄／清單／對話／右詳情）：`drawerMode` 預設 `auto-collapse-left`（可切 `overlay`／`push`），開 drawer 自動收左欄、關時還原；右欄純 icon 分頁（`Contact details`／`Calls`／`History`）；Create Contact 完整表單（`First Name*` 驗證、dirty-state discard modal、儲存插入清單頂部 + 選中 + 更新計數 + Toast）；Custom Inbox 新增；Sort（含 `Longest Open`／`Shortest Open`）；Auto／Round-Robin 指派；Lifecycle 7 階段分段篩選；Unreplied 開關與進階篩選抽屜。
3. **`contacts`** — 與 `Customers` 共用同一份資料 model 與計數（**無獨立 Customers 頁**）；共用 Inbox 嘅 Create Contact 表單；Merge 並排介面；CSV 匯入（20MB／200k 行說明 + Discard modal + `Download errors` CSV）；Segments 條件自建 builder；21 個預設屬性；CSAT 欄標示「`—`」（無假值）。
4. **`broadcasts`** — 齊備 4 視圖 + **併入之 Templates 區（D-07）**：
   - 清單頁（左狀態欄 `All`／`Draft`／`Scheduled`／`In Progress`／`Completed`／`Failed` + 細圓點 + 計數、Search、Table/Calendar 切換、`+ Add Broadcast`）
   - 表格欄**僅限 9 欄**：`Status`／`Time`／`Name`／`Labels`／`Channel`／`Segment`／`Recipients`／`Total Messages`／`Actions`（送達／已讀數只喺 Record Drawer 顯示）
   - Calendar 月曆視圖（2026 年 12 月 + 細 chip + 今日 28 藍圈）
   - 360px Record Drawer（高亮選中行、`Delivery Time`／`Segment`／`Channel`／`Recipients`／`Total Messages`／`Broadcast Pace`／`Sent By`、逐人送達行 + Failed 原因、頁尾紅字 `Delete`／`Continue Editing`）
   - Edit／New 全頁（Configuration + Message Content + 淺藍 notice bar + Save／Next + 手機預覽）
   - Templates 區（15 款種子範本、Standard／Catalog／Carousel 0/5／Limited Offer 形態 + 預覽）
5. **`ai`** — 主流程齊：Main（Default Agent 橫幅 `Assign to: All Contacts` + 撞 workflow 警告、KB 入口、4 張 Agent 卡 toggle／操作、右側能力摘要）→ Create → Select Template（`Receptionist`／`Sales`／`Support`／`Start from scratch`）→ Build Details（`Instructions`／`Knowledge sources`／`AI skills` + 右側 `Test`／`Review`）→ Add KB Source（Upload file 已 live／Add website 標明**未有**）→ Publish／Unpublish／Delete 共用 Confirm Modal 真改 state + Toast。
6. **`workflows`** — Automation 規則、Visual Workflow Builder（200 步容量指標 + **19 步目錄** + 37 範本庫）、Chatbot Builder（節點樹 + 版本歷史）、逐日多時段辦公時間編輯器、Execution Log。
7. **`analytics`** — **11 份獨立報表**，各有獨立欄目與表身（無共用示例表）：KPI Summary／Agent Performance／Message Insights／Sales & Lifecycle／Calls／Automation Execution Log／Bot & Agent Flow／CX Insights（內部向）／Leaderboard／Broadcast／CAPI & ROAS；每張卡附 `Download CSV` 掣及 `#165 Weekly Recap Email` 說明彈窗。
8. **`auth`** — 對齊 `cap-live-login.png` 置中純白卡、CRFX logo 正本、淺藍灰輸入框、深色 `Sign In` 掣、`Terms • Privacy` + `© 2026 CruFex Limited. All rights reserved.`；支援 Password／6-digit code／Google／Tenant ID／Sign Up 切換。
9. **`onboarding`** — 10 步精靈、Free Trial Banner（未有）、Industry Survey + Demo Bot、連接前好處鋪墊版（兩條路二選一 + Coexistence Meta 個案 30106467712370246 說明）。
10. **`channels`** — 每個渠道獨立一張卡；**LINE 獨立成卡（`Coming soon`／未有，不與其他渠道合併）**。
11. **`catalog`** — 產品目錄、訂單、付款閘道、Shopify／WooCommerce、對話內產品卡預覽（價錢標「待定」）。
12. **`calls-ads`** — WhatsApp 通話、通話價錢計算機（單價／總價標「待定」）、未接來電追擊、CTWA、TikTok 廣告、CAPI、Voice AI。
13. **`settings`** — 涵蓋 Organization、Billing（價錢「待定」）、Users & Invites、**角色體系矩陣表**、Teams、Notifications、Profile、Developer API Keys／Reference、**Webhooks 事件目錄 + 傳送 Log**、Integrations（8 項）、Growth Widgets、Data Export、Files Library、Security（2FA 已 live／SSO 未有）、Admin Login As（已 live）。
14. **`academy`** — Cases 隊列（由左欄 `Cases` 直達）及 Academy（空狀態教學、Coachmarks、Demo 課程、Support Widget、遊戲化解鎖）。
15. **`public`** — 公開站首頁，Hero Slogan 嚴格採用 **`Start small. Build with craft. Scale with AI.`**；收費方案一律標「待定」。

---

## 殼與截圖／鎖版核對說明

- **Overlay Minimal Scrollbar**：主內容、側欄、drawer／modal、列表及橫向溢出容器使用透明 track、無箭嘴、圓角內縮 thumb；pointer hover／keyboard focus 時淡入，touch 裝置保留低對比提示。捲動寬度不因 hover 改變，邊緣裁切／部分露出的內容保留為 overflow cue。
- **Scrollbar 自驗**：Chrome／Edge／Firefox 確認無箭嘴、懸停淡入、thumb hover 對比加深；比較懸停前後相鄰內容對齊，並測試鍵盤捲動、drawer／modal、窄視窗及 touch 模擬。

- **Logo**：從附件 `cap-live-login.png` 無損裁切為 22×22 PNG Base64 內嵌於 `app-core.js`，**無手畫 SVG 替代標誌**。
- **左欄寬度**：預設展開 `224px`，收合為 `56px` icon rail；**無頂部橫向頁籤列**（導航僅靠左欄）。
- **Footer © 行**：按鎖版 Dashboard HTML 與 Login 截圖，採用 `© 2026 CruFex Limited. All rights reserved.`。
- **粉色／黃色 tint**：經腳本檢查，`styles.css` 內**零**粉色／黃色背景 tint；對話視窗關閉提示、內部備註及失敗提示皆採冷灰／淺藍 hairline 搭配細狀態圓點。
- **左欄 `CHANNELS` 視覺圓點 vs 核實狀態差異備註**：依權威次序 #1（live 截圖），左欄底部 `CHANNELS` 區保留 `WhatsApp`／`Facebook`／`Instagram` 細綠圓點與 `LINE Coming soon`；惟依據 `01-full-function-list.md` 核實記錄，`#15 Instagram` 及 `#16 Messenger` 實際狀態為 **未有**，已於 `data-functions.js` 註冊表、左欄 tooltip 及 `Channels` 專頁卡片中如實標明。
