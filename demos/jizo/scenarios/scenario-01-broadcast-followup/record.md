# Scenario #1 Storyboard — Broadcast 群發 + 互動追擊 v1（2026-12-26）

- 依據：brief-scenario1-storyboard-20261226（Design 出件；Zion 04-Gen-Packs，ID 16qstw5Bh3Hc6m61Czp5iEiWB1fTkMmxx）
- 製作方法：現行 Console 真前端（whatsapp-webhook/console-v2，Port 014 線）喺佢自帶既本地測試環境（devserver.py + fake Meta graph）行一次成條 flow，逐格真截圖；資料全 dummy（Demo Store HK、+8529999000x 示範聯絡人、Test 號 +1 555-148-5530）。冇用 Gemini 生成 UI；未起既格用線框
- Live：https://crfxtech.github.io/crfx-jetty/demos/jizo/scenarios/scenario-01-broadcast-followup/v1/
- 狀態：已上架，交 Design 逐格對 live 事實 review 中

## 逐格狀態 + 證據來源
| 格 | 內容 | 狀態 | 證據 |
|---|---|---|---|
| 1 | 登入 → workspace | Live 有 | 真截圖：登入頁（console-v2 #/login 實跑）|
| 2 | 連 WhatsApp 號（Test 號） | Live 有 | 真截圖：Dashboard 狀態卡（Connected／Webhook Active／Quality GREEN／WABA APPROVED）；MEMORY 既定事實：Test WABA 已驗證 |
| 3 | Broadcast 建 campaign + 揀範本 | 部分 | 真截圖：建立表單 + 範本清單；差距口徑出自 Product 總部 2026-12-25 差距拆解（範本純文字+變數，header／掣未支援）|
| 4 | 揀 segment | 部分 | 真截圖：Segment tags + preview 實數 3 人；差距：tag 單條件 + consent 閘有，其他條件未有（同上拆解）|
| 5 | 試發 → 真發 | Live 有 | 真截圖：report 面「Send test to test recipient」掣 + campaign sent（target 3／sent 3／逐人 wamid）；拆解 STEP 3 發送／排程 ✓ LIVE |
| 6 | 客視角收訊 | Live 有（示意呈現） | 客視角按 brief 要求以真 WhatsApp 樣式重現，內容 = 今次實際發出既已批範本；版面已標明示意 |
| 7 | 客回覆／㩒掣 | 部分 | 真截圖：Inbox 收到文字回覆（種子 inbound「Hi, I would like to book a facial treatment this weekend.」+ Assign 列）；㩒掣嗰半：拆解記 P7 按鈕範本 fixture 要起 + 等 Meta 過審 |
| 8 | 自動追擊 | 部分（brief 定版） | 線框（規則畫面未起）；證據：真截圖 Automation 頁現只有 Welcome／非辦公時間回覆；拆解 STEP 6 ✕ 斷（031 引擎已部署 + QA Go，broadcast 事件未接入、規則未起）|
| 9 | Reports 睇成效 | 部分 | 真截圖：campaign 報告（逐人 sent 狀態表）；未有嗰半：追擊成效未歸入同一報告（拆解 STEP 7 ✕ 斷）|

## 待 Design 核實位
- 第 5 格次序：live 介面係「建立即發送」，試發掣位於 campaign report 面；storyboard 文案照實寫「先試發、確認再正式發送」既用法，次序呈現是否合 SML 預期請 Design 睇版嗰陣一併判
- 第 6 格：客視角係重現示意（brief 指定做法），範本內容跟今次 fixture 既 hello_world；如果 Design 想換成商戶範本樣式文案，要俾過審範本原文先換，唔作假文案
