# Spec MD — Platform Admin 28 頁內容正本（P01–P28）

- 內容來源：CRFX BA desk 需求正本（2026-12-30 定稿、SML 已批標法）；視覺 tone 唔喺呢份 — 睇 Reference MD
- 每頁標分期：**P0** = 第一個真客上線前必需；**P1** = 之後補齊（mockup 兩期都要畫齊，分期係俾起真版排次序用）
- ⚠️ = 危險操作：二次確認 Modal（重大項目輸入 Workspace ID 或 Action 名稱）+ 必填 Reason + 寫入 Global Audit Log（Before → After Diff）既形 — 全站統一
- Tenant Detail 係一個租戶詳情殼，內含 7 個 tab：P04／P05／P06／P10／P15／P17／P18；七 tab 之間既數字要互相對得返

## PA-A 總覽

### P01 Platform Overview（營運總覽）【P1】
- KPI 總覽：總／活躍／Trial／Suspended 租戶數、總消耗 Credit、活躍席位
- 異常警示清單：低於 Warning line、無 Owner、欠費、Rate limit 觸頂
- 待辦隊列：合規請求、雙人覆核待批（連去 P21／P23）
- 平台公告入口（P19 Announcements 喺呢區：公告列表 草稿／排程／進行中／已結束；建立公告 ⚠️ — 類型：維護／更新／緊急；形式：Banner／Modal；對象：全體／Plan／指定租戶；生效・結束時間）

## PA-B 租戶生命週期

### P02 Tenants List（租戶列表）【P0】
- 多維篩選（狀態／Plan／Tags／Credit 狀態／MFA 狀態）、排序、匯出 CSV、批次加 Tag／選公告對象
- 欄位：Tenant／Workspace、Owner、Channels & WABA、Monthly Usage／Quota（連百分比 bar）、AI Tokens & Agents、Status & Health、Last active、Seat 用量、Credit 池餘額、Warning 狀態、營運標籤（Trial／Paid／Internal-Test）、Credit 政策標記、出事標示（低於 Warning line／Seat 爆額／Suspend 中／無 Owner）
- 行動作：Impersonate（Login-as）、Manage（入 Tenant Detail）、Pause（Suspend）、「…」選單
- 「健康分」篩選／欄位：**標「定義待定」佔位顯示，唔准自己作計法**

### P03 New Tenant Wizard（開戶精靈）【P0】
- 步進式表單，欄位照已定案正本：Business name、Workspace ID、Owner email、Owner display name（optional 預填合併流）、Plan、Starting credit、Warning line、**TENANT_POOL_ONLY 唯讀鎖定顯示**、Trial 到期日（如適用）、內部備註
- 完成頁：Invite 狀態（pending／link copied）+ 複製邀請連結

### P04 Tenant Detail — Overview（租戶總覽）【P0】
- 基本資料 + 狀態徽章、Plan／Seat／Credit 摘要卡、快捷動作列（Login-as／調帳／Suspend・Resume／重發邀請）
- Internal Notes／Tags（純文字 memo；完整版喺 P18）
- 租戶時間線；健康分明細（**定義待定**、佔位顯示）

### P05 Tenant Detail — Plan & Lifecycle（方案與生命週期）【P0；Purge 嗰半 P1】
- Plan 升降（Starter／Growth／Custom）⚠️、Seat 上限覆寫 ⚠️、Trial 延長／轉正／提前結束
- Suspend／Resume ⚠️：原因類型（逾期未付款／異常使用／租戶要求）+ 對客鎖定頁顯示字句設定（租戶登入見乾淨鎖定頁、唔係 403 爆版）
- Offboarding／Purge ⚠️：冷靜期 → 封存 → 永久刪除（輸入 Workspace ID 確認）

## PA-C 帳務與費率

### P06 Tenant Detail — Billing & Credit Ledger【P0】
- Credit 池餘額、Warning line 調整、Ledger 唯讀流水（消耗／儲值／調帳／退款、連費率版本）
- 手動調帳 Adjust Credit ⚠️（正／負數 + 必填原因 + audit）
- 退款／沖帳 Refund・Reversal ⚠️ — 功能照列、頁照畫；沖帳 SOP 標「**未定・泊住專題**」（列功能唔等於 SOP 已定）
- Dunning 寬限期調整 ⚠️（規則位留空、標「待收費 model 定」）

### P07 Platform Billing & Dunning Queue（全平台帳務）【P1】
- 逾期／寬限／已停權租戶清單、Trial 即將到期轉付清單、全平台發票・收據檢索
- 人工核銷付款 Mark Invoice Paid ⚠️（線下轉帳入帳）
- 頁照畫殼、規則位留空標「**待收費 model 定**」

### P08 Rate Card Management（Model Alias 費率維護）【P0；排程嗰半 P1】
- 現行費率表：Model Alias → HK$ 單價、狀態 Active、生效時間戳；上一次變更記錄（操作者 + 原因）同頁可見
- 新增費率版本 ⚠️：即時生效（P0）／未來時間戳排程（P1、列表要 Active／Scheduled badge 分清）；**唔回溯改舊帳**
- 取消已排程版本 ⚠️；歷史費率唯讀列表（操作者／原因／前後對比）+ 受影響模型預覽

## PA-D 成員與 Owner 營運

### P09 Global User Lookup（跨租戶成員查閱）【P1】
- 按 email／姓名／ID 搜尋；顯示所屬全部 Workspace + 角色、帳號狀態（啟用／鎖定／MFA）、最後登入

### P10 Tenant Detail — Members & Owners（成員與 Owner 治理）【P0】
- 成員列表（角色／狀態／MFA／Invite 狀態）
- 重發／複製／撤銷邀請；強制發送密碼重置連結 ⚠️；強制重置 MFA ⚠️
- 強制登出單一成員／全部 session ⚠️
- 孤兒 Owner 交接 ⚠️（系統強制驗證至少保留 1 位 Owner）

## PA-E 安全與存取控制

### P11 Security Policies（安全政策）【P0；進階嗰半 P1】
- 全域 MFA enforcement ⚠️ + 分租戶 MFA 例外 ⚠️
- 密碼複雜度／過期政策、Session Idle／Absolute timeout、租戶 IP 白／黑名單 ⚠️（進階）

### P12 Active Sessions Monitor（Session 管控）【P1】
- 篩選（平台／租戶、User、IP・地區、裝置、最後活動）；單一 session 強制撤銷 ⚠️；按租戶／按使用者批次強制登出 ⚠️

### P13 Login-as Console（代登管理）【P0】
- 啟動 Modal ⚠️：原因分類（強制選）+ 必填說明 + 時限 + Read-only／Full 模式
- 活躍代登列表（剩餘時限、立即中斷）；歷史紀錄（操作者／目標租戶／原因／起止／期間操作數）

## PA-F 功能開關與配額

### P14 Feature Flags Master（功能開關總表）【P1】
- Flag 清單（Key／名稱／說明／全域預設／影響模組）、建立／歸檔 ⚠️、每個 Flag 已覆寫租戶數

### P15 Tenant Detail — Entitlements & Quotas（租戶功能與限額）【P1】
- 逐項 flag 覆寫（繼承全域／強制開／強制關、**到期自動還原**）
- Rate limit & Quota 覆寫 ⚠️（API req/min、每日訊息上限、併發、儲存空間）

## PA-G 用量與成本

### P16 Platform Usage & Cost Analytics（全平台用量與成本）【P1】
- 趨勢 + 排行（Top 消耗租戶、按 Model Alias 成本分佈、總訊息量）
- 異常消耗警示（單日暴增 %、虧損預警：上游成本 vs 客戶扣費）

### P17 Tenant Detail — Usage & Quota（租戶用量明細）【P0】
- 訊息量、Token／Model 呼叫量、HK$ 消耗趨勢（日／週／月）、按 Model Alias 細分
- Rate limit 觸頂／429 次數、匯出用量報表

## PA-H 支援與通訊

### P18 Tenant Detail — Support & Notes（支援備註與溝通記錄）【P1】
- Internal Notes（純文字／Pin 置頂、作者 + 時間戳）
- Tags 管理；溝通記錄 Log（電話／WhatsApp／Email 摘要、外部單號連結）

### P19 Announcements & Maintenance Notices（平台公告）【P1】
- 見 P01 嗰節既公告格（列表 + 建立公告 ⚠️、類型／形式／對象／時間齊）

## PA-I Audit 與合規

### P20 Global Audit Log（全域稽核日誌）【P0】
- 篩選（時間／操作者／目標租戶／Action 類型／危險操作）；欄位含 Before → After Diff、必填 Reason、IP、Request ID
- 匯出 CSV／JSON；審計本身唔准改、唔准刪

### P21 Compliance & Data Requests（合規與資料請求）【P1】
- 請求隊列（匯出／刪除、目標租戶・成員、狀態、SLA 到期日）
- 資料打包匯出 ⚠️（加密 + 限時下載連結）；合規刪除 ⚠️（冷靜期驗證 + 刪除證明 Audit ID）
- **人手 SOP 先行**；自動化工作流照列入清單、標**後置**（待 SOP 定先起）
- 數據衛生：is_test 旗標管理（測試數據標記・排除）

## PA-J 平台自身管理

### P22 Platform Admin Users & Roles（平台管理員與 RBAC）【P1】
- 營運帳號列表（Super Admin／Ops／Billing／Support Read-only）、新增／停用 ⚠️、角色權限矩陣、強制平台帳號開 MFA

### P23 Approval Queue（雙人覆核待批隊列）【P1】
- 待批清單（提交人／動作類型：大額調帳・永久清戶・全域換率／Diff 預覽／原因）；批准／退回 ⚠️（附備註、**嚴禁自我審批**）

### P24 Platform Settings & Maintenance Mode（全域設定與維護模式）【P1】
- 全域預設（預設 Trial 天數／預設 Warning line／Login-as 最長時限）
- 維護模式 ⚠️（全站唯讀／全面暫停 + 對客維護頁文案 + 白名單 IP 繉過）；Webhook／通知設定

## PA-K 系統狀態與可觀測性

### P25 System Health & Service Status（系統狀態）【P1】
- **淨燈號 + 飽和摘要、唔好喺呢度重造監控圖表**（唔係 Grafana）
- 關鍵服務燈號（API／Auth／DB／Queue／LLM 供應商）、近 1 小時 5xx／429 摘要
- 飽和度：Lambda concurrency 使用率 vs 上限、Queue backlog、DB connection pool
- Click-through 跳去外部監控睇詳細既連結位；Raw log／基建修改唔喺呢度做

### P26 Failed Jobs & Webhook Delivery（異常任務與投遞）【P1】
- 失敗任務隊列（Invite Email／發票生成／匯出任務失敗）；Webhook 投遞日誌（狀態碼／重試次數）；手動 Retry 單一任務

## PA-L 渠道總覽

### P27 Channels 總覽（跨租戶渠道健康）【唯讀嗰半 P0；個案管理 P1】
- 跨租戶號碼列表：連線狀態、品質評級（Green／Yellow／Red）、Messaging Tier、Template 同步狀態、Webhook 健康
- Coexistence 未完個案名單（連 Meta case 編號顯示既位）
- 號碼停用／品質跌級告警

## PA-M AI Providers 與 BYOK 總覽

### P28 AI Providers & BYOK 總覽【P1】
- 各租戶 BYOK 狀態（有冇綁、邊個 provider — **唔顯示 key 本身**）
- 平台 provider 健康（Vertex／DeepSeek 等通唔通、錯誤率）
- 異常燒點告警（邊個租戶 AI 消耗突增 — 詳細成本分析喺 P16，呢頁係設定・健康面）
