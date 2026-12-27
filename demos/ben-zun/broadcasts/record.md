# Record — Broadcasts（第 3 區）組裝

判讀正本：docs/zone-comparison-broadcasts-thread056-20261227.md（B1–B14）。報數：格局 3 格 + 非共用 3 格。
組裝基準（總部 2026-12-27 定）：右圖係 live 重做版（bcast-seg）— 逐格標已收口／部分／仲差，唔當舊版對。

## 組裝 v1（2026-12-27）
- 右圖 = 生產線代影 live-broadcasts-list_1512.png（Zion 01-Inbox `1ZjJqmKyH1yCJxoCBh8wVfdiZ8KB-f9RN`)；圖說 ?v=20261227-bcast-seg
- 逐格結果：格1 部分／格2 仲差／格3 仲差；Y1 部分／Y2 仲差／Y3 已收口；B11/B12【宣稱・未驗】、B14【未驗・等 N2】
- Flow：主路徑實線；原地迴路 + View in Analytics 分流虛線標待補
- 狀態：交 Design 驗收

## 定案 Mockup v1（2026-12-27 19:50，Design 裁決 broadcast-templates-container-mapping）
- 清單頁 mockup：貼滿滿版、深灰黑標題、1 粒藍主掣、filter bar、主表 Counts 五欄數字入欄（冇 pill 堆）、未派顯示「—」
- 建 broadcast 流程頁 mockup：獨立 route 4 步（1 揀 Template + 手機預覽恆常可見 → 2 Segment builder → 3 變數+排程 → 4 Review)，唔再 inline
- 留白 1 格：Failed 明細入法（決者 Design）／流程頁草稿自動儲存（決者 SML）
- 交圖前已同 live 現況並排自對（v1.2 §6)：差異即裁決檔診斷嗰 5 格，逐格已改
- 狀態：等 SML 拍板，先起版
- 驗收小修（2026-12-27 19:56 總部 PASS 後）：Scheduled 狀態點藍→灰（Token Lock 藍只准 CTA/label/選中）；主表補 Actions 表頭；Failed 明細裁定註入（㩒數字/行入 campaign 詳情逐收件人列原因）

## ⚠️ SUPERSEDED（2026-12-27 19:57）
- 本 folder 既清單頁 mockup-v1 + 流程頁 flow-v1 已俾 SML × Gemini 新定案取代（正本：broadcast-gemini-agreed-20261227.md，Zion 1OeVk4T_pohvpNcTek52D7IMybzylP2La；四圖 Table／Calendar／Record Drawer／Edit-New 喺 Zion 02-Product-Mockups）
- 主要分別：清單頁改狀態左欄 + Table/Calendar 切換；建立改單頁 Configuration + Message Content，唔係 stepper
- 唔好再攞 v1 兩張對版起版；留檔只作歷史對照
