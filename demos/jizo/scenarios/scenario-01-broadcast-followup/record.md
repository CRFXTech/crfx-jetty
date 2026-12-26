# Scenario #1 Storyboard — Broadcast 群發 + 互動追擊 v1（2026-12-26）

- 依據：brief-scenario1-storyboard-20261226（Design 出件；Zion 04-Gen-Packs，ID 16qstw5Bh3Hc6m61Czp5iEiWB1fTkMmxx）
- 製作方法：現行 Console 真前端（whatsapp-webhook/console-v2，Port 014 線）喺佢自帶既本地測試環境（devserver.py + fake Meta graph）行一次成條 flow，逐格真截圖；資料全 dummy（Demo Store HK、+8529999000x 示範聯絡人、Test 號 +1 555-148-5530）。冇用 Gemini 生成 UI；未起既格用線框
- Live：v2 https://crfxtech.github.io/crfx-jetty/demos/jizo/scenarios/scenario-01-broadcast-followup/v2/（v1 已被 v2 取代）
- 狀態：v2 已上架，交 Design 逐格 review 中

## 版本紀錄
- v1（2026-12-26 23:0x）：初版；狀態標籤按 Product 總部 2026-12-25 差距拆解 + 本地實測落筆
- v2（2026-12-26 23:16）：生產線事實底經總部交到（brief 同步更新），逐格狀態以事實底為準更正 — 改動：第 2 格 有→部分、第 3 格 部分→有、第 7 格 部分→有、第 8 格 部分→未啟用、第 9 格差距理由換成事實底版本、第 4／5 格註腳換成事實底版本。畫面冇變（全部真截圖照用）

## 逐格狀態 + 證據來源（v2，作準 = 生產線事實底 2026-12-26）
| 格 | 內容 | 狀態 | 證據／理由 |
|---|---|---|---|
| 1 | 登入 → workspace | 有 | 真截圖：登入頁（console-v2 #/login 實跑）|
| 2 | 連 WhatsApp 號 | 部分 | 真截圖：Dashboard 狀態卡（Connected／Webhook Active／Quality GREEN）；理由：Test 號行得，真客號未發得，Meta 個案 Open 中 |
| 3 | Broadcast 建 campaign + 揀範本 | 有 | 真截圖：建立表單 + 範本清單（實跑建成）|
| 4 | 揀 segment | 部分 | 真截圖：Segment tags + preview 實數 3 人；理由：得 tag／全部，冇 segment 庫同條件 builder |
| 5 | 試發 → 真發 | 有 | 真截圖：report 面「Send test」掣 + campaign sent（target 3／sent 3／逐人 wamid）；事實底附註：真行過一次全達；排程靠 sweep、冇 Draft |
| 6 | 客視角收訊 | 有（示意呈現） | 客視角按 brief 要求以真 WhatsApp 樣式重現，內容 = 今次實際發出既已批範本；版面已標明示意 |
| 7 | 客回覆／㩒掣 | 有 | 真截圖：Inbox 收到回覆（種子 inbound「Hi, I would like to book a facial treatment this weekend.」+ Assign／Resolve 列）|
| 8 | 自動追擊 | **未啟用** | 線框；事實底：引擎同種子規則起好，但總開關 automation_v0_enabled = OFF，真對話唔會觸發 — 定版寫法「機器起好、開關未開」。真截圖旁證：Automation 頁現只有 Welcome／非辦公時間回覆（見到規則畫面唔等於啟用咗）|
| 9 | Reports 睇成效 | 部分 | 真截圖：campaign 報告（逐人 sent 狀態表）；理由：計數有紀錄，專門報告頁未 port |

## 待 Design 核實位
- 第 5 格次序：live 介面係「建立即發送」，試發掣位於 campaign report 面；storyboard 文案照事實底寫「真行過一次全達」，次序呈現請 Design 睇版嗰陣一併判
- 第 6 格：客視角係重現示意（brief 指定做法），範本內容跟今次 fixture 既 hello_world；如果 Design 想換成商戶範本樣式文案，要俾過審範本原文先換，唔作假文案
