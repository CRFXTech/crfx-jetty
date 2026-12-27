# Record — Dashboard（第 0 區）修版 mockup

準則：template／格局跟足 SleekFlow 本尊（respond.io 補位），style／icon 用返 CRFX Console 自己嗰套。分析正本：兔哥獨立分析比較 v1.2（Zion 01-Inbox `20261227_ben-zun-analysis-inbox-dashboard-v1.1.md`，含 v1.2 更正段）。

## v1（2026-12-27）
- 跟 SF00-onboarding-checklist 格局：Getting Started 標題 → 關鍵狀態一列（連號狀態／Open／Unreplied／今日訊息／Automation）→ 下一步主卡（Step 3 of 4: Send your first broadcast）→ Waiting for you + Preview 兩卡 → Your progress 清單（1/4、25%）→ 直入各區四格
- 狀態照實寫：連號 = Test number connected、公司號 coexistence 進行中（冇寫成 Done）；Lifecycle/範本種子 = Done（live 種子 QA）；Automation = 未開（鎖）
- 舊版對照：狀態卡 + 5 格 stat 陣 + Release Scope 文字段 + 下半版空白（staging 圖 Zion `ben-zun-00-dashboard-live-staging.png`，內部參考）
- QA：1440 闊渲染無 overflow（sw=cw=1425）
- 狀態：等 Design 驗收 → SML 睇版
- 全頁長截圖（1440×1420）：直入各區四格（Inbox／Contacts／Broadcasts／Reports）喺 Your progress 之下、fold 之下，已證實存在；Zion `ben-zun-00-dashboard-revised-v1-full.png`
- Design review PASS（2026-12-27）：骨跟 SF00、工作台格局啱、狀態照實、皮係我哋嗰套；list 狀態改「Design review 過・等 SML 睇版」

## v2（2026-12-27，海獺師傅判讀骨架 5 格 + Design 修訂清單 R1–R5）
- 骨架：①可關頂橫額（產品 element，真狀態：coexistence 進行中 + View connection status + ✕）→ ②下一步主卡（Step 3 of 4）→ ③營運脈搏列 3 真數（Unreplied 1／Open 1／Latest broadcast「— none sent yet」）→ ④Setup Checklist + Preview 卡並排 → ⑤六模組捷徑（Inbox／Contacts／Broadcasts／Flow Builder／Analytics／AI Chatbot）
- R1 橫額取代 v1 條 review 註解帶；R2 主卡行先、脈搏列跟後；R3 連號狀態入 checklist 第 1 步文字、Automation Off 入第 4 步文字；R4 Waiting for you 卡摺入脈搏列（未覆格直入 Inbox）、Preview 卡保留並排 checklist；R5 捷徑改六模組 + 全頁長截圖入 record（Zion ben-zun-00-dashboard-revised-v2-full.png）
- QA：1440 闊全頁渲染無 overflow（sw=cw=1440）
- 狀態：交 Design 再驗

## v3（2026-12-27，SML review 4 點視覺修正，以 v2 格局為底）
1. 主色返品牌藍 #2f72f6（CTA/STEP pill/連結）；狀態改小圓點（綠 Connected、琥珀 In progress、綠 Done），冇成粒掣染色
2. 卡片一律純白 + 1px 淺灰線，cream tint 全刪（主卡、橫額）
3. 主卡右示意圖改灰階細線 wireframe + skeleton bar，只 Replied 留微藍
4. 標題 workspace 名標明動態變數 {{workspace_name}}
- 結構同 v2 一致（R1–R5 冇郁）；QA 1440 全頁無 overflow
- 狀態：交 Design 核對 4 點 → SML 睇版
- v3 補正（跟 SML 逐點版）：狀態 badge 文字改中性色，顏色只留細圓點；標題照寫「Koegao workspace」— **呢格係動態變數（跟登入 workspace 名），正式版唔寫死**，record/交接照此標明

## 對照圖組裝 v1（2026-12-27）
- 右圖 = 生產線代影 live-dashboard-kpi-full_1512.png（Zion 01-Inbox `1nvpitGwajCOj38nfe2lkDiPgxboJrsgQ`)；圖說 ?v=20261227-bcast-seg；KPI 5 卡 + alerts 5 項全貌入鏡
- 標記跟鎖表：格局 3 格 + 非共用 1 格（Release Scope 只 cross-note）；修版 v3 對應關係寫明
- 路徑：dashboard/compare-v1/；狀態：交 Design 驗收

## SML 裁決（2026-12-27 13:09）
- Dashboard v3 先唔駛改，泊住，唔再出新版；對照圖留 record
