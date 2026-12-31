# Platform Admin demo v1 — 逐頁對 spec 缺漏清單（Product 總部匯總）

- 基準：2026-12-30 23:10 HKT｜判據：spec `02-spec-content-28-pages.md`（內容正本）；tone 唔喺呢份判（PMO 已對過 Pass）
- Demo 正本：`~/workspace/platform-admin-demo-review/v1/crfx-platformadmin-demo/index.html`
- 判法：逐頁對欄位／動作掣／狀態標示（含 spec 定既「待定／泊住」標法）三樣；冇漏既頁照名寫齊

## 總結數

- 28 頁：齊 14 頁／齊但有形式或示例差異 3 頁／有漏 11 頁（共 12 個漏項）
- 漏項分量：中 1 項（P11 密碼／Session 政策冇編輯入口）；其餘全部細／輕微
- 「待定／泊住」標法：P06「未定・泊住專題」「待收費 model 定」、P07 Dunning 殼、P02／P04 健康分「定義待定」全部照 spec 出齊，冇亂填
- P08 scrollbar（PMO 提出）：spec 對表闊／捲動冇寫要求 — 純現況記錄，唔當缺漏（詳見 P08 節）

## 有漏既頁（一行一項）

- P02：Credit 政策標記冇逐行欄位（得頁底註腳）；Tags 篩選得自由文字框、形式唔同
- P04：Internal Notes 冇 memo 內容顯示（得 Tags + 指去 P18）
- P05：Trial 延長／轉正／提前結束冇分開列（得一個 Manage trial 掣）
- P10：強制密碼重置／MFA 重置掣只覆蓋 Owner 行
- P11：密碼／Session 政策得唯讀顯示、冇編輯入口（中）；分租戶 MFA 例外冇實際清單（細）
- P15：Flag 覆寫「到期自動還原」冇標示（得 Expires 日期）
- P16：趨勢圖表得 placeholder 殼（數值行齊、demo 已標明未接）
- P17：趨勢圖表得 placeholder 殼（同 P16 同科）
- P19：公告列表冇 Draft／進行中實例行（得 Scheduled + Ended）
- P20：時間篩選得單一日期輸入、冇時段範圍
- P22：Super Admin 行冇 Deactivate 掣、又冇標示講明係咪防自停設計

## 齊既頁（照名）

- 全齊：P01、P07、P09、P12、P13、P14、P18、P21、P23、P24、P25、P26、P27、P28
- 齊但有形式／示例差異：P03（欄位齊、步進得個殼）、P06（示例 Ledger 冇退款類型行）、P08（內容齊；scrollbar 見上）

---

# Platform Admin demo v1 逐頁對 spec 搵漏 — P01–P10

- 對照正本：spec `~/workspace/platform-admin-antigravity-pack/02-spec-content-28-pages.md` vs demo `~/workspace/platform-admin-demo-review/v1/crfx-platformadmin-demo/index.html`
- 範圍：淨內容深度（欄位／動作掣／狀態標示）；tone／版面唔喺呢份
- 全站共通先講一次：⚠️ 危險操作既二次確認 Modal 形齊 — 重大項目要輸入 Workspace ID 或 Action 名稱 + 必填 Reason + 寫明會入 Global Audit Log（Before → After Diff），各頁共用同一套，唔逐頁重覆記

## P01 Platform Overview（營運總覽）— 齊

- KPI：總租戶／活躍／Trial／Suspended 四個數齊（Trial 同 Suspended 合併喺同一張卡「01 / 01」顯示）、總消耗 Credit 有、活躍席位數喺 Credit Consumed 卡既 sub 行（active seats: 60）
- 異常警示清單四類齊：低於 Warning line／無 Owner／欠費（Invoice overdue）／Rate limit 觸頂
- 待辦隊列齊：合規請求（連 P21）、雙人覆核待批（連 P23）
- 平台公告入口齊：「View announcements」（去 P19）+「+ Create Announcement」；建立公告 Modal 欄位齊 — 類型（維護／更新／緊急）、形式（Banner／Modal）、對象（全體／Plan／指定租戶）、生效・結束時間、必填 Reason

## P02 Tenants List（租戶列表）— 漏 1 項（另 1 項形式唔同）

- 漏：**Credit 政策標記冇做欄位** — spec 要求欄位清單有「Credit 政策標記」逐行顯示；demo 冇呢欄，得表底一行細字「TENANT_POOL_ONLY applies to all workspace credit balances.」交代。差：逐行標記缺失，靠頁底註腳頂住
- 形式唔同（輕微）：**Tags 篩選** — spec 列 Tags 做多維篩選之一；demo 冇 Tag 揀選器，得一個自由文字輸入框「Filter by tag or owner」兼埋 owner 搜尋。功能上搵到，形式唔係 spec 講既篩選維度
- 其餘齊：篩選（狀態／Plan／Credit 狀態／MFA 狀態）+ 排序（Name／Monthly usage／Credit balance）+ 匯出 CSV + 批次加 Tag + 選公告對象掣齊
- 欄位齊：Tenant／Workspace、Owner、Channels & WABA、Monthly Usage／Quota（連百分比 bar）、AI Tokens & Agents、Status & Health、Last active、Seat 用量、Credit 池餘額、Warning 狀態、營運標籤（tags 形式出）、出事標示（低於 Warning line／Suspend 中／無 Owner 有 pill；Seat 爆額邏輯喺 code 入面有、示例行冇一列展示到）
- 「健康分」照 spec 標法：篩選器得「Health: 定義待定」一項、各行 Status 欄寫「Health: 定義待定」佔位，冇自作計法 ✓
- 行動作齊：Impersonate（Login-as）／Manage／Pause（Suspend）／「...」選單

## P03 New Tenant Wizard（開戶精靈）— 齊（1 項形式唔同）

- 欄位全齊：Business name、Workspace ID、Owner email、Owner display name（optional、寫明 prefilled from merged invite flow）、Plan、Starting credit、Warning line、**TENANT_POOL_ONLY 唯讀鎖定顯示**（locked 樣 + LOCKED 字）、Trial 到期日、內部備註
- 完成頁齊：Invite 狀態（Workspace Created · Invite Pending + Pending pill）+ Invite link 欄 + Copy invite link 掣
- 形式唔同（輕微）：**步進式** — spec 話步進式表單；demo 頂部有 3 步 tab（1 · Workspace／2 · Plan & Credit／3 · Review & Invite），但全部欄位一頁過晒出、唔係逐步分頁填。欄位零缺失，淨係步進得個殼

## P04 Tenant Detail — Overview（租戶總覽）— 漏 1 項（輕微）

- 漏（輕微）：**Internal Notes 冇 memo 內容** — spec 要求「Internal Notes／Tags（純文字 memo；完整版喺 P18）」；demo 嗰卡淨出 Tags + 一句「Owner contact and onboarding details are maintained in Support & Notes.」+ Open notes 掣指去 P18，冇任何純文字 memo 顯示位。差：本頁睇唔到 memo 摘要，要跳 P18 先有
- 其餘齊：基本資料 + 狀態徽章（Profile 卡連 status pill）、Plan／Seat／Credit 摘要卡（殼頂 KPI 列：Plan · Status 連 Seats、Credit pool 連 Warning line）、快捷動作列（Login-as／調帳／Suspend・Resume／重發邀請，殼頂同 Quick Actions 卡各一組）
- 租戶時間線有（3 行：Credit pool reviewed／Owner activity／Workspace status）
- 健康分：pill 標「定義待定」+「Calculation definition pending」佔位，照 spec 標法 ✓（明細本身因定義待定、佔位顯示，符合 spec）

## P05 Tenant Detail — Plan & Lifecycle（方案與生命週期）— 漏 1 項

- 漏：**Trial 三個動作冇分開列** — spec 要求「Trial 延長／轉正／提前結束」；demo 得一行「Trial status」+ 一個「Manage trial」掣，入去係通用 ⚠️ 確認 Modal，畫面上面分唔到延長／轉正／提前結束三個動作。差：三個動作冇各自既入口／標示
- 其餘齊：Plan 升降（Starter／Growth／Custom）⚠️、Seat 上限覆寫 ⚠️
- Suspend／Resume ⚠️ 齊：原因類型三項（Overdue payment／Unusual usage／Tenant request = 逾期未付款／異常使用／租戶要求）+ 對客鎖定頁顯示字句設定欄（textarea、寫明 shown on the clean workspace lock page）
- Offboarding／Purge ⚠️ 齊：冷靜期（Not started）→ 封存（Archive、Pending）→ 永久刪除三段有列；Purge 掣行 critical 確認、要輸入 Workspace ID 先過

## P06 Tenant Detail — Billing & Credit Ledger — 齊（1 項示例輕微）

- 齊：Credit 池餘額、Warning line 調整（獨立卡 + Update 掣、行 ⚠️ Modal）、Ledger 唯讀流水（Timestamp／Type／Description／Amount／Balance after／Rate version／Reference 欄齊；類型有 Consumption／Top-up／Adjustment，消耗行連費率版本 RC-2026-12）
- 手動調帳 Adjust Credit ⚠️ 齊（金額必填校驗 + Reason + audit 形）
- 退款／沖帳 Refund・Reversal ⚠️：掣有、SOP 照 spec 標法出 placeholder「**未定・泊住專題**」✓
- Dunning：Adjust Dunning Grace Period ⚠️ 掣有；規則位照 spec 留空、標「**待收費 model 定**」✓
- 示例輕微：Ledger 示例 4 行入面冇「退款」類型既行（欄位同 Type 結構容許、Refund 掣亦喺度；淨係示例數據冇一行示範退款流水）

## P07 Platform Billing & Dunning Queue（全平台帳務）— 齊

- 清單齊：逾期／寬限／已停權（KPI 卡 Past due 2／Grace period 1／Suspended for billing 1 + 表格 Billing status 欄）、Trial 即將到期轉付（KPI「Trials nearing expiry」+ 表格 Trial expiry 欄）
- 全平台發票・收據檢索齊：搜尋輸入 + Invoice／Receipt 類型篩選 + 表格
- 人工核銷付款 Mark Invoice Paid ⚠️ 齊（Past due 行有掣、行 ⚠️ Modal）
- 殼同標法照 spec：Dunning Rules 卡係 placeholder、標「**待收費 model 定**」、規則位留空 ✓

## P08 Rate Card Management（Model Alias 費率維護）— 齊（另附 scrollbar 現況記錄）

- 現行費率表齊：Model Alias → HK$ 單價、狀態 Active pill、生效時間戳；上一次變更記錄同頁可見（Last Change 卡：操作者 Samuel Lai + 原因 + 前後價 0.010 → 0.012）
- 新增費率版本 ⚠️ 齊；即時生效／未來排程分清 — 歷史表有 RC-2027-01（2027-01-15 生效）標 **Scheduled** badge、現行版本標 **Active**，兩者分得開 ✓；頁頂 notice 明寫唔回溯改舊帳（never recalculated retroactively）✓
- 取消已排程版本 ⚠️ 齊（Scheduled 行有 Cancel schedule 掣）
- 歷史費率唯讀列表齊：Version／Alias／Before → After／Effective／Operator／Reason／Status 欄齊
- 受影響模型預覽有：Last Change 卡「Affected model preview · GPT Standard alias · 3 tenant integrations」
- **Scrollbar 嗰項（PMO 提出）**：spec 對 Current Rate Card 表既闊度／捲動**冇寫任何要求** — 純現況記錄：demo 既 table 全站統一 min-width 780px + `.table-wrap{overflow:auto}`，P08 嗰張表放喺半闊（two-col）卡入面，卡身窄過 780px，所以卡內出橫向 scrollbar。spec 冇寫、唔當缺漏，照實記低俾 PMO 對

## P09 Global User Lookup（跨租戶成員查閱）— 齊

- 搜尋齊：email／姓名／ID 同一個輸入框（placeholder 寫明 Search email, name or user ID）+ 帳號狀態／MFA 狀態篩選
- 結果欄齊：User（連 email）、User ID、所屬全部 Workspace + 角色（Workspace memberships 欄、逐個列連角色）、帳號狀態（Enabled／Locked pill）、MFA、最後登入

## P10 Tenant Detail — Members & Owners（成員與 Owner 治理）— 漏 1 項（輕微）

- 漏（輕微）：**強制密碼重置／強制 MFA 重置掣只喺 Owner 行出現** — spec 將「強制發送密碼重置連結 ⚠️／強制重置 MFA ⚠️」列做成員級動作；demo 入面 Admin 行得「Force logout」一掣、Pending 成員行得邀請三掣，兩個重置掣淨係 Owner 行有。差：非 Owner 成員行冇呢兩個動作入口（功能本身喺 demo 有、覆蓋行唔齊）
- 其餘齊：成員列表（角色／狀態／MFA／Invite 狀態欄齊）、重發／複製／撤銷邀請（Pending 行三掣齊）
- 強制登出齊：單一成員（各行 Force logout ⚠️）+ 全部 session（Session Control 卡「Force logout all sessions」⚠️）
- 孤兒 Owner 交接 ⚠️ 齊：New Owner 揀選（verified member）+ Transfer Owner 掣 + 明文標示「At least one Owner must remain; system validation is required.」

---

## 總結（P01–P10）

- 齊（冇漏）：P01、P07、P09
- 齊但有輕微形式／示例差異：P03（步進得殼）、P06（Ledger 示例冇退款行）、P08（內容齊；scrollbar 屬 spec 冇寫既現況記錄）
- 有漏：P02（Credit 政策標記冇欄位；Tags 篩選形式唔同）、P04（Internal Notes 冇 memo 顯示）、P05（Trial 三動作冇分開列）、P10（密碼／MFA 重置掣只覆蓋 Owner 行）

---

# Platform Admin demo v1 — 逐頁對 Spec 搵漏（P11–P19）

- Demo 正本：`~/workspace/platform-admin-demo-review/v1/crfx-platformadmin-demo/index.html`
- Spec 正本：`~/workspace/platform-admin-antigravity-pack/02-spec-content-28-pages.md`
- 範圍：P11–P19，淨判內容深度（欄位／動作掣／狀態標示）；tone／版面唔喺呢份
- ⚠️ 形 = 二次確認 Modal + 必填 Reason + 寫入 Global Audit Log（Before → After Diff），demo 以通用 danger modal 統一處理

---

## P11 Security Policies（安全政策）【P0；進階 P1】— 漏 2 項

- ✅ 全域 MFA enforcement：有「Require MFA for all tenant members」+ Enforced 標示 + Update 掣（⚠️）
- ✅ 租戶 IP 白／黑名單：有卡，標明「Advanced · P1 · configuration not connected」placeholder + Open advanced policy 掣 — spec 本身列進階（P1），殼 + 分期標示合規
- ❌ **密碼／Session 政策得唯讀顯示、冇編輯入口**（差：中）
  - Spec 要求：密碼複雜度／過期政策、Session Idle／Absolute timeout 係可設定既政策項
  - Demo 現況：Password & Session Policy 卡淨列現值（複雜度「Minimum length: 12 · mixed character classes」+ Configured 標示、過期「Not enabled」+ Disabled 標示、Idle 30 分鐘、Absolute 12 小時），成卡冇任何編輯掣／輸入位
  - 差幾多：四個政策值全部改唔到，唯獨 MFA 嗰半有掣
- ❌ **分租戶 MFA 例外冇實際清單**（差：細）
  - Spec 要求：分租戶 MFA 例外 ⚠️（邊個租戶有例外要管理得到）
  - Demo 現況：得一行「One exception request pending review」+ Manage exceptions 掣；冇列出邊啲租戶現有例外／狀態
  - 差幾多：例外管理得入口掣，冇內容清單

## P12 Active Sessions Monitor（Session 管控）【P1】— 齊

- 篩選五項齊：平台／租戶、User（email 輸入）、IP・地區、裝置、最後活動
- 表欄齊：Session／User／Workspace・Scope／IP・Region／Device／Last activity
- 動作齊：逐行 Revoke ⚠️；批次「Force logout by tenant」「Force logout by user」⚠️

## P13 Login-as Console（代登管理）【P0】— 齊

- 啟動 Modal 齊：原因分類（強制選、4 個分類）、必填說明、時限（15／30／60 分鐘）、Read-only／Full 模式
- 活躍代登列表齊：目標租戶、操作者、模式、原因、剩餘時限（18 min remaining）、立即中斷 End 掣
- 歷史紀錄表欄齊：操作者／目標租戶／原因／起止／時長／期間操作數

## P14 Feature Flags Master（功能開關總表）【P1】— 齊

- 表欄齊：Key／名稱・說明／全域預設／影響模組／已覆寫租戶數
- 動作齊：Create Flag ⚠️、逐行 Archive ⚠️

## P15 Tenant Detail — Entitlements & Quotas（租戶功能與限額）【P1】— 漏 1 項（細）

- ✅ Flag 覆寫三態齊：Inherit global／Force on／Force off，逐行有 Expires 日期 + Edit 掣
- ✅ Rate limit & Quota 覆寫 ⚠️ 四項齊：API requests/min、Daily message limit、Concurrency、Storage (GB)，連 Save quota override 掣
- ❌ **「到期自動還原」冇標示**（差：細）
  - Spec 要求：逐項 flag 覆寫要有「到期自動還原」
  - Demo 現況：得 Expires 日期欄，冇任何「到期自動還原」字眼／標示講明到期後會還原去繼承全域
  - 差幾多：得日期、冇還原語意標示

## P16 Platform Usage & Cost Analytics（全平台用量與成本）【P1】— 漏 1 項（細）

- ✅ 排行齊：Top Consuming Tenants 表（消耗 + Share %）；按 Model Alias 成本分佈表（客戶扣費／上游成本／Margin status）；總訊息量 KPI（2.84M）
- ✅ 異常消耗警示齊：單日暴增 +145% 告警；虧損預警（crfx-claude-fast 上游成本 > 客戶扣費、Loss warning 標示）
- ❌ **趨勢圖表得 placeholder 殼**（差：細）
  - Spec 要求：趨勢
  - Demo 現況：Usage Trend 卡有日／週／月數值行，但圖表位係 placeholder，明寫「Trend visualization structure · data source not connected」
  - 差幾多：數值齊、圖形未有（demo 已老實標明未接）

## P17 Tenant Detail — Usage & Quota（租戶用量明細）【P0】— 漏 1 項（細）

- ✅ 數值位齊：訊息量、Tokens／Model 呼叫量、HK$ 消耗；按 Model Alias 細分表（Calls／Tokens／HK$）
- ✅ HK$ 消耗趨勢有日／週／月三行數值
- ✅ Rate limit 觸頂／429：KPI「429 responses 18 · threshold reached 3 times」+ Rate Limit Events 表（時間／Endpoint／429 標示／次數／上限）
- ✅ 匯出用量報表掣有
- ❌ **趨勢圖表得 placeholder 殼**（差：細）
  - Spec 要求：HK$ 消耗趨勢（日／週／月）
  - Demo 現況：三個週期數值行齊，但圖表未繪，卡內明寫「Static sample values · trend chart data is not connected」
  - 差幾多：數值齊、圖形未有（同 P16 同一科）

## P18 Tenant Detail — Support & Notes（支援備註與溝通記錄）【P1】— 齊

- Internal Notes 齊：純文字輸入、Pin to top 勾選、筆記列有作者 + 時間戳 + Pinned 標示
- Tags 管理齊：現有 tags 顯示 + 增刪輸入 + Update tags 掣
- 溝通記錄 Log 齊：日期／Channel（Email／WhatsApp／Phone 三種齊）／摘要／外部單號（SUP-2401、WA-1833 以文字顯示；demo 層面未做真連結，唔計漏）

## P19 Announcements & Maintenance Notices（平台公告）【P1】— 漏 1 項（細）

- ✅ 建立公告 ⚠️ 表單齊：類型（維護／更新／緊急）、形式（Banner／Modal）、對象（全體／Plan／指定租戶 + 目標輸入）、生效・結束時間、內容、必填 Reason + Audit 提示
- ✅ 列表欄齊：公告／類型／形式／對象／生效時間／狀態；Scheduled 行有 Edit／Cancel、Ended 行有 View
- ❌ **列表冇 Draft／進行中實例行**（差：細）
  - Spec 要求：公告列表要涵蓋 草稿／排程／進行中／已結束 四態
  - Demo 現況：實例行得 Scheduled ×1 + Ended ×2；Draft 同 In progress 淨喺篩選下拉出現、冇行
  - 差幾多：四態欠兩態既實例（篩選同狀態標示本身齊）

---

## 總結（P11–P19）

- 齊：P12、P13、P14、P18（4 頁）
- 有漏：P11（2 項：密碼／Session 政策冇編輯入口 — 中；MFA 例外冇清單 — 細）、P15（1 細）、P16（1 細）、P17（1 細）、P19（1 細）
- 「待定／泊住」類標法：本段各頁 spec 冇定專屬標法（嗰類標法主要喺 P02／P04／P06／P07），無從漏起；P11 IP 卡既「P1 · not connected」分期標示有照出

---

# Platform Admin Demo v1 — 逐頁對 Spec 缺漏清單（P20–P28）

- 對照正本：`02-spec-content-28-pages.md`
- Demo 正本：`crfx-platformadmin-demo/index.html`
- 範圍：淨內容深度（欄位／動作掣／狀態標示）；tone／版面不在此判

## P20 Global Audit Log（全域稽核日誌）【P0】— 漏 1 項（輕微）

- 欄位：齊 — 表欄 Timestamp／Operator／Action／Target／Before → After Diff／Reason／IP / Request ID 全部有，數值有內容
- 動作掣：齊 — Export CSV、Export JSON 兩掣齊
- 狀態標示：齊 — 頂部 notice 明文「append-only、唔准改、唔准刪」+ 危險操作必含 Reason 與 Diff
- 漏項：
  - spec 要求：篩選含「時間」一維
  - demo 現況：得殼 — 只有單一 `<input type="date">`，冇起訖時段範圍（冇 date range／datetime 範圍）
  - 差幾多：輕微 — 日期篩選有形冇深度；另「All action types／Dangerous actions」同「All operations／Dangerous only」兩個下拉近乎重複，危險操作篩選有兩個入口（唔缺，但冗餘）

## P21 Compliance & Data Requests（合規與資料請求）【P1】— 齊

- 欄位：齊 — 請求隊列表欄 Request／Type（匯出・刪除）／Target（租戶・成員）／Status／SLA due 齊，含 Actions 欄
- 動作掣：齊 — 資料打包匯出掣（Prepare encrypted export）+ 合規刪除掣（Review deletion request）齊；匯出卡明文「加密 + 限時下載連結」、刪除卡明文「冷靜期驗證 + 刪除證明 Audit ID」
- 狀態標示：齊 — 頂部 notice 明文「人手 SOP 先行」；Workflow Automation 卡照 spec 標「後置」（待 SOP 定先起）；Data Hygiene · is_test 卡 + Manage test-data flags 掣齊

## P22 Platform Admin Users & Roles（平台管理員與 RBAC）【P1】— 漏 1 項（輕微）

- 欄位：齊 — 營運帳號表含 Operator／Email／Role／MFA／Status／Actions，四種角色（Super Admin／Ops／Billing／Support Read-only）齊
- 動作掣：齊 — Add platform user、Deactivate、Enforce MFA for platform users 三掣齊；角色權限矩陣（Capability × 四角色）有內容
- 狀態標示：齊 — MFA 欄全列 Enforced pill、Status 全列 Active pill
- 漏項：
  - spec 要求：新增／停用 ⚠️（營運帳號一律可停用）
  - demo 現況：有但唔同 — Super Admin（Samuel Lai）嗰行 Actions 係「—」，冇 Deactivate 掣，其餘三行有
  - 差幾多：輕微 — 可能係防自停設計，但 demo 冇任何標示講明，照 spec 字面係嗰行停用動作缺失

## P23 Approval Queue（雙人覆核待批隊列）【P1】— 齊

- 欄位：齊 — 待批表欄 Request／Submitted by／Action／Target／Before → After preview／Reason 齊；三類動作（大額調帳・永久清戶・全域換率）各有一行實例
- 動作掣：齊 — Approve／Return 兩掣每行齊（⚠️ 危險操作形）
- 狀態標示：齊 — 頂部 notice 明文「嚴禁自我審批」+「批准／退回附備註、寫入 Global Audit Log」

## P24 Platform Settings & Maintenance Mode（全域設定與維護模式）【P1】— 齊

- 欄位：齊 — 全域預設三欄（Default trial days／Default warning line／Maximum Login-as duration）有預設值；Webhook endpoint／Delivery alerts 兩行有狀態
- 動作掣：齊 — Save defaults、Configure settings、Apply maintenance mode 三掣齊
- 狀態標示：齊 — 維護模式 Mode 下拉含「全站唯讀／全面暫停」兩級 + 對客維護頁文案欄 + 白名單 IP 繞過欄，照 spec 三件齊；Webhook 兩行標「Not connected」pill，冇扮已接

## P25 System Health & Service Status（系統狀態）【P1】— 齊

- 欄位：齊 — 關鍵服務燈號表（API／Auth／Database／Queue／LLM providers）五行齊；近 1 小時 5xx／429 摘要有 KPI 數值；飽和度三項（Lambda concurrency 使用率 vs 上限、Queue backlog、DB connection pool）齊
- 動作掣：齊 — Open external monitoring ↗ 掣 + 飽和卡內 click-through 連結位齊
- 狀態標示：齊 — 頂部 notice 明文「淨燈號 + 摘要、唔係監控圖表、Raw log／基建修改唔喺呢度做」，照 spec 邊界標明；KPI 註明「not live connected」冇扮即時

## P26 Failed Jobs & Webhook Delivery（異常任務與投遞）【P1】— 齊

- 欄位：齊 — 失敗任務表欄 Job ID／Type／Workspace／Failed at／Attempts／Error 齊，三類失敗（Invite email／Invoice generation／Data export）各有一行；Webhook 投遞日誌欄 Event／Workspace／Destination／HTTP status／Retries／Last attempt 齊
- 動作掣：齊 — 每個失敗任務有 Retry 掣，㩒落有 Retry modal（明文 mockup 未接真 queue）
- 狀態標示：齊 — Webhook 狀態碼以 pill 顯示（200／202 green、503 red），重試次數有數值

## P27 Channels 總覽（跨租戶渠道健康）【唯讀 P0／個案管理 P1】— 齊

- 欄位：齊 — 號碼表欄 Phone number／Workspace／Channel／Connection／Quality（Green・Yellow・Red）／Messaging tier／Templates 同步狀態／Webhook 健康／Alert 齊，五行有內容
- 動作掣：齊（照分期）— 唯讀半有 Export channels CSV；個案管理半照 spec P1 分期，Coexistence 表 Action 欄以文字標「Case management P1」佔位，冇扮有功能
- 狀態標示：齊 — Coexistence 未完個案名單獨立成表，含 Meta case number 欄（META-COEX-2026-…）顯示位；號碼停用／品質跌級告警入 Alert 欄（Suspended／Quality watch）；頂部 notice 標明唯讀、停用操作唔喺呢頁

## P28 AI Providers & BYOK 總覽【P1】— 齊

- 欄位：齊 — Tenant BYOK 表欄 Workspace／BYOK configured（有冇綁）／Provider／Key material 齊；Platform Provider Health 表欄 Provider／Connection／Error rate／Last check 齊
- 動作掣：齊 — 異常燒點表每行有 Open tenant usage 掣，連去租戶用量面（照 spec「詳細成本分析喺 P16、呢頁係設定・健康面」既分工）
- 狀態標示：齊 — Key material 一律標「Never displayed」，冇顯示 key 本身；異常消耗以 Review／Normal pill 標示（+145% 一行標 Review）；頂部 notice 標明 provider 數值係靜態樣本、未接 live API
