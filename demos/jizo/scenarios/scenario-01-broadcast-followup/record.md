# Scenario #1 Storyboard — Broadcast 群發 + 互動追擊 v1（2026-12-26）

- 依據：brief-scenario1-storyboard-20261226（Design 出件；Zion 04-Gen-Packs，ID 16qstw5Bh3Hc6m61Czp5iEiWB1fTkMmxx）
- 製作方法：現行 Console 真前端（whatsapp-webhook/console-v2，Port 014 線）喺佢自帶既本地測試環境（devserver.py + fake Meta graph）行一次成條 flow，逐格真截圖；資料全 dummy（Demo Store HK、+8529999000x 示範聯絡人、Test 號 +1 555-148-5530）。冇用 Gemini 生成 UI；未起既格用線框
- Live：v5 https://crfxtech.github.io/crfx-jetty/demos/jizo/scenarios/scenario-01-broadcast-followup/v5/（v4 保留；標籤口徑以 v4 對齊嗰套為準，v5 只換畫面）
- 狀態：v4 曾獲 Design PASS，但 **SML 2026-12-26 23:56 判語：flow 收、內容退回**（每格 section 要真・齊全；第 7 格 Inbox 截圖點名 layout 爛：24h 提示俾 Assign 掣壓扁、回覆框直排爆框、右欄 notes 切走一半 — 根因係舊截圖用 1280 闊，版面俾三欄擠壓 + 非全頁截圖切底）。v5 已按判語重出，list 轉返「退回待改（第 2 版）」，等 Design 按新覆核規矩逐格真圖視覺覆核
- v5 逐格重檢結果（真闊度 1680 重影／覆核）：第 1 格 login 齊（保留）；第 2 格 dashboard 齊（保留）；**第 3 格重出**（舊圖頂部標題切走、底部手機預覽切走 → 全頁版，連埋 Starter pack 12 款種子範本成段入鏡）；第 4 格建 broadcast 表格齊（保留）；第 5 格已發送狀態齊（保留）；第 6 格客視角示意圖（保留，披露不變）；**第 7 格按 SML 處方重出**（見下）；第 8 格頁面本身係線框（不變），旁證截圖換全版（舊圖頂／底切走 → 1680 全版，兩條規則 + 營業時間齊）；**第 9 格重出**（舊圖由表單中段起截 → 新圖成張報告卡連表單完整入鏡）
- 第 7 格處方落實：必留（客回覆原文、Window closes 23h 05m 一行過、Assign／Resolve／Snooze／More、回覆輸入區完整、Assigned to）全齊；收埋（右欄詳情摺做「▸ Details」accordion、Internal notes 摺成標題列、Channels 淨留 WhatsApp、Quick replies 內部名成行收埋、其他測試對話淡化做背景）；減走（重複大標題 + 副題）。**披露：收埋／淡化係截圖呈現安排（本地測試環境 DOM staging），唔係產品改版；版面本身既擠壓問題嚟自舊截圖闊度，1680 真闊度下原版面已完整**
- ⚠️ **第 7 格加閘（總部 2026-12-27 00:03 補充，v5 上架後到，訊息交錯）**：生產線要驗第 7 格衰位係咪 live 真缺陷 — 係真缺陷嗰格要等 live 修好先出圖，唔准執靚／假圖頂住。**已即時跟閘：v5 頁面第 7 格截圖已撤下，換成「待生產線驗證後出圖」說明格（文字 + 標籤保留），等驗證結果返先補真截圖。** 討伐現場自家證據（供生產線參考）：1680 真闊度、零 staging 既原始截圖（Zion `1-hRC1q4aZyPE0SVlo1qJiVEhueLwPt1b`）顯示原版面完整 — timer 一行過、回覆框正常、右欄 notes 全入鏡；衰位嚟自 1280 闊三欄擠壓 + 舊截圖非全頁切底。係咪算 live 缺陷（1280 闊度下擠壓）由生產線判，唔自判。細節版處方同 v5 已做既差異（測試字眼遮罩、輸入框工具列入 More）等閘開返、先確認出圖方式再一併處理
- 逐格截圖已入 Zion m1 格俾 Design 逐張視覺覆核：frame1 `1PUTAP4ij8lkhDYel66ifxez1zjmGs35Z`、frame2 `1cbSFt29Wt9ilFlYefwzpPQ93myoyKkli`、frame3 `1qgPZlLABBRA8tvX5fN7cHlOVIdpBYea4`、frame4 `1S85HNS-mTmO7A7BZgBZr3g1cpkU4n1e4`、frame5 `1T6vWYpk9VxkzpffUklvHM_EA-d1sdTtv`、frame7 `1LfGwcggtlwXXFJByA7bSOCpbsSZPPzyz`、frame8 旁證 `1gQsGHjKYlzAvF4EO5aXt3VslBoqyWr-6`、frame9 `1F1xkYf7DuAHsGp_tBNdj0KSUmQfKmD26`（frame6 係頁內繪圖，冇獨立截圖）

## 版本紀錄
- v1（2026-12-26 23:0x）：初版；狀態標籤按 Product 總部 2026-12-25 差距拆解 + 本地實測落筆
- v2（2026-12-26 23:16）：生產線事實底經總部交到（brief 同步更新），逐格狀態以事實底為準更正 — 改動：第 2 格 有→部分、第 3 格 部分→有、第 7 格 部分→有、第 8 格 部分→未啟用、第 9 格差距理由換成事實底版本、第 4／5 格註腳換成事實底版本。畫面冇變（全部真截圖照用）
- v3（2026-12-26 23:20）：Design 對 v1 既裁決到（同 v2 交錯）— 裁決 4 格改標籤（8／2／3／7）v2 已全數對齊；v3 補齊裁決既格內文細節：第 8 格理由改作準版（031 引擎 + 種子規則響度、automation_v0_enabled OFF、零觸發、N1b 未 port；刪走「狀態定版部分」舊句 — v2 已冇）、第 3 格加返「範本純文字+變數、header/按鈕未支援」做深度附註（唔影響標籤）、第 7 格加返「㩒掣 caveat」做深度附註（口徑待對質定版）、第 2 格補 coexistence 字眼、第 9 格補「（N9）」。其餘格 Design 核完冇問題（1／5 有啱、6 披露合格、4／9 部分啱）
- v4（2026-12-26 23:23）：第 7 格對質結果到 — 係事實底本身要修（Design 已同步修 brief 事實底）：第 7 格 supersede v3 既「有 + 附註」，改拆半標（文字回覆：有，已實測／㩒掣回覆：未驗），鎖版句原文入版；legend 加「未驗」定義。其餘 3 格（8／2／3）照 v3 冇變

## 逐格狀態 + 證據來源（v2，作準 = 生產線事實底 2026-12-26）
| 格 | 內容 | 狀態 | 證據／理由 |
|---|---|---|---|
| 1 | 登入 → workspace | 有 | 真截圖：登入頁（console-v2 #/login 實跑）|
| 2 | 連 WhatsApp 號 | 部分 | 真截圖：Dashboard 狀態卡（Connected／Webhook Active／Quality GREEN）；理由：Test 號行得，真客號未發得，Meta 個案 Open 中 |
| 3 | Broadcast 建 campaign + 揀範本 | 有 | 真截圖：建立表單 + 範本清單（實跑建成）|
| 4 | 揀 segment | 部分 | 真截圖：Segment tags + preview 實數 3 人；理由：得 tag／全部，冇 segment 庫同條件 builder |
| 5 | 試發 → 真發 | 有 | 真截圖：report 面「Send test」掣 + campaign sent（target 3／sent 3／逐人 wamid）；事實底附註：真行過一次全達；排程靠 sweep、冇 Draft |
| 6 | 客視角收訊 | 有（示意呈現） | 客視角按 brief 要求以真 WhatsApp 樣式重現，內容 = 今次實際發出既已批範本；版面已標明示意 |
| 7 | 客回覆／㩒掣 | **拆半標**：文字回覆 有（已實測）／㩒掣回覆 未驗 | 真截圖：Inbox 收到文字回覆（種子 inbound「Hi, I would like to book a facial treatment this weekend.」+ Assign／Resolve 列），成套驗收實測過；㩒掣嗰半（生產線對質鎖版）：從未響我哋系統發出過掣範本（唯一真發 hello_world 冇掣），接收路同文字共用 webhook 機制上通，但冇 fixture、冇過審掣範本、冇 round-trip 實測 → 未驗（唔標有、唔標部分）|
| 8 | 自動追擊 | **未啟用** | 線框；事實底：引擎同種子規則起好，但總開關 automation_v0_enabled = OFF，真對話唔會觸發 — 定版寫法「機器起好、開關未開」。真截圖旁證：Automation 頁現只有 Welcome／非辦公時間回覆（見到規則畫面唔等於啟用咗）|
| 9 | Reports 睇成效 | 部分 | 真截圖：campaign 報告（逐人 sent 狀態表）；理由：計數有紀錄，專門報告頁未 port |

## 待 Design 核實位
- 第 5 格次序：live 介面係「建立即發送」，試發掣位於 campaign report 面；storyboard 文案照事實底寫「真行過一次全達」，次序呈現請 Design 睇版嗰陣一併判
- 第 6 格：客視角係重現示意（brief 指定做法），範本內容跟今次 fixture 既 hello_world；如果 Design 想換成商戶範本樣式文案，要俾過審範本原文先換，唔作假文案

- 補記（2026-12-26 23:27）：總部／Design 嗰邊一直對緊 /v2/ 路徑覆核，版本數法同討伐現場既 v1→v4 遞增交錯。按總部明示「v2 原地改、唔使出 v3」，已將最終版內容（即 v4 本體）原地同步入 /v2/ 路徑 — 而家 /v2/ 同 /v4/ 內容一致（第 7 格拆半標 + 第 3 格深度附註齊），Design 開邊條路徑都對到同一版。版本遞增既歷史以本 record 為準。
- 版本口徑收口（2026-12-26 23:34，總部澄清）：**v2 曾原地同步同一修正，作準版本為 v4** — Design 覆核 PASS 既係 v4、SML 收到既係 v4 連結、demo list 指向 v4；/v2／/v3 只係存檔，唔係最終版。

- 補記（2026-12-26 23:31）：Design 覆核後第 7 格最後一改（照原文換）：標籤位「文字回覆：有（已實測）／㩒掣回覆：未驗」；附註位換成鎖版句原句 + 一句事實（從未發出過掣範本、共用 webhook 機制上通、冇 round-trip 實測）；「待對質」字句已刪（實查 0）。已同步全部路徑（/v2/／/v3/／/v4/ 內容一致）。
