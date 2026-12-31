# CRFX Platform Admin — Antigravity Mockup Site 交接文件（Doc）

- 日期：2026-12-30
- 委託人：SML（CRFX）｜準備：小八貓（Product 總部）
- 任務一句講晒：用 **SML 提供的參考 mockup 的 tone**（深 slate 營運後台風格），生成 **CRFX Platform Admin（Platform Control Area）全站 mockup**，共 **28 頁**；**內容跟本包的 Spec MD、視覺跟 Reference MD**。

## 餵俾 Antigravity 既材料（4 件一齊俾）

1. 本文件（Doc）— 全局規則、導航對位、交付要求
2. `01-reference-tone.md` — 視覺 tone 正本（由 SML 參考 HTML 抽出）
3. `02-spec-content-28-pages.md` — 28 頁內容正本（每頁欄位／動作／標示）
4. **SML 自己的參考 HTML**（`CRFX_Platform_Admin_Mockup_v1.0.html`）— tone 的最終實物對照；MD 同 HTML 打架嗰陣，**以 HTML 實物為準**

## 產品背景（一頁睇晒）

- CRFX Console 係一個 WhatsApp Cloud API 商用平台；**Platform Admin 係平台營運方（即 CRFX 自己）既後台**，用嚟開戶、收費、支援、睇全平台狀態 — 唔係租戶用嗰個 Console，兩套系統分開。
- 租戶 = Workspace（Tenant = Workspace 係已定案模型）；收費模型 = Tenant 共用 Credit 池（TENANT_POOL_ONLY）、HK$ 計價；AI 用量按 Model Alias 費率扣 Credit；租戶可自備 API key（BYOK）。
- 用家得一個：平台營運者本人（Super Admin）+ 將來少量營運帳號（Ops／Billing／Support Read-only）。
- 呢個站係 **mockup**：靜態頁面 + dummy data，唔使接後端、唔使真邏輯；但版面、欄位、狀態、危險操作確認形要齊，之後會照呢套 mockup 起真產品。

## 全局規則（必守）

1. **Tone 跟參考 HTML，內容跟 Spec** — 唔好將參考頁的示例數字（173 個租戶嗰啲）當真內容規格；內容數字用 Spec 既形狀自己作合理 dummy data 就得，跨頁要對得返（同一租戶在不同頁出現，名／Plan／狀態要一致）。
2. **危險操作（Spec 標 ⚠️ 者）**：要有二次確認 Modal — 重大項目要輸入 Workspace ID 或 Action 名稱先㩒得落；Modal 內有**必填 Reason 欄**；畫面要顯示「此操作會寫入 Global Audit Log」既形。
3. **標左「待定／泊住」既格淨畫殼佔位、唔准自己作規則**：健康分（標「定義待定」）、P07 Dunning 規則位（留空標「待收費 model 定」）、P06 沖帳 SOP（標「未定・泊住專題」）、P21 合規刪除自動化（標後置、人手 SOP 先行既形）。
4. **已定案邏輯唔准改**：開戶欄位同 Display Name 合併流、TENANT_POOL_ONLY 唯讀鎖定顯示、費率唔回溯改舊帳、Login-as 原因必填 + 限時 + Read-only／Full 兩 mode。
5. **未接既功能照「結構 + 未接」畫**（例如燈號、待接資料位），唔好作假到扮已通晒。
6. 入口隱晦原則：呢套係 Control Area，**唔好用 admin／console 字眼做頁面大標題或路徑名**（側欄品牌區寫 Platform Admin 嗰種跟參考 HTML 即可；Spec 既頁名照用）。
7. Desktop-first；唔使做 mobile 版。

## 導航對位（參考 HTML 側欄 10 項 → Spec 28 頁）

側欄結構跟參考 HTML；28 頁咁樣入位（Tenant Detail 既 7 頁係租戶詳情內的 tab、唔入側欄）：

- **Overview** → P01
- **Tenants** → P02 列表、P03 開戶精靈（由列表頁進入）、P09 跨租戶成員查閱；**Tenant Detail（P04 總覽／P05 Plan & Lifecycle／P06 Billing & Credit／P10 Members & Owners／P15 Entitlements & Quotas／P17 Usage & Quota／P18 Support & Notes — 七個 tab）**
- **Numbers & WABA Pool** → P27 Channels 總覽
- **Quotas & Usage Cap** → P16 全平台用量與成本
- **AI Model & Token Governance** → P28 AI Providers & BYOK、P08 Rate Card（Model Alias 費率）
- **Feature Flags & Rollouts** → P14
- **Webhooks & Queue Health** → P26 Failed Jobs & Webhook、P25 System Health
- **Billing & Subscriptions** → P07 Platform Billing & Dunning
- **System Logs & Audit** → P20 Global Audit Log、P21 Compliance & Data Requests
- **Team & Permissions** → P22 平台管理員與 RBAC、P23 Approval Queue、P24 Platform Settings、P11 Security Policies、P12 Active Sessions、P13 Login-as Console

（P11–P13／P19 公告既入位係總部對位建議：P19 Announcements 放喺 Overview 區入面既一個頁。Antigravity 照呢個對位起就得；SML 之後可以一句搬位。）

## 交付要求

- 一個可直接開嚟行既靜態 mockup site：28 頁齊、側欄／Tenant Detail tab 全部行得通、頁面之間跳得返。
- 每頁跟 Spec 既欄位同動作；Modal（危險操作確認、Login-as 啟動、開戶精靈完成頁等）要畫得出嚟㩒得到。
- Dummy data 跨頁一致：租戶名單以 P02 為主名單，其他頁引用同一批租戶；數字勾稽（例如 P01 KPI 同 P02 列表總數、P04 摘要同 P06 池餘額）要對得返。
- 用返參考 HTML 入面出現過既租戶做主名單都得（Koegao Workspace、CruFex Limited、SML Retail HK 等），但數字以勾稽一致為準、唔使跟足參考頁既示例數。
