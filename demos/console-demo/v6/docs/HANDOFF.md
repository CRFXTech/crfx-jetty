# HANDOFF — crfx-console-demo 補缺口交接文件

存檔位置：`crfx-console-demo/docs/HANDOFF.md`
對象：VS Code（Copilot Agent）
日期：2026-12-29｜出處：SML 親令 + BA desk「mockup 差啲乜」輸入包（Product 總部覆審版）

## 0. 起手工作方式（落手改 code 之前必須行晒）

1. 先讀完本文件，輸出兩樣嘢交人確認：**檔案對應表**（逐個缺口 → 實際要改邊啲檔案）+ **缺漏 `[MISSING_SPEC]` 清單**（本文件冇寫齊、要估先做到既格，逐格列明）。
2. 人確認「冇撞 Antigravity 改動、對應表啱」之後，先好落手改 code。
3. 逐項改完，逐項對返該項既「驗收點」交 diff；唔好成批改完先一次過交。
4. 基底：以 MondayStudy v2 mockup **現行世代**嗰棵樹做基底，唔好攞舊版 mockup／舊截圖做基底。功能正本 = STAGE2 總冊現行版（177 項）。

## 1. Scope & 禁區

**只做以下缺口清單，冇多冇少：**
- A1–A4：Commerce 四格（Step 20–23）
- B1：Voice/Calls 呈法 + 通話狀態收口
- B4：WF-1 Default Rules 餘下行

**禁區：**
- **B3（窄闊度 rail 自動收細）已實作，唔准改**（已喺 branch 實作，NW-1（甲）形：≤1024 自動收合、標籤跟住收起）。
- **B2（Login-as 殼層）只留對照**：mockup 入面保留返 Login-as 入口 + impersonation 狀態形做改版對照基準，唔准跟 live 跌左嗰形改走佢，唔准喺呢格落功能改動。
- 清單以外既版面**唔准順手重排、唔准順手「改善」**。
- 未起既功能：喺 mockup 入面照出**結構 + 標「未接／待接資料」**，唔准出假數據扮真。PSTN／Instagram Call 兩個渠道 badge 係「設計已定、未接」— 出 badge 形得，唔准扮有真通話數據。
- 改完**唔准自己 deploy** 上 live demo site，交返嚟照常規判。

## 2. 各缺口明細

> 目標檔案欄係按現行 demo 結構既預期對應；開工前以 §0 檔案對應表對 repo 實況核實為準，對唔上就入 `[MISSING_SPEC]` 清單，唔好估住改。

### A1 — Step 20：e-store／已下單客人（總冊新缺口 #181，狀態「冇」）
- **目標檔案**：`screens-core.js`（Contacts 面）、`data-functions.js`（客人／訂單 fixture 資料形）、`styles.css`（視圖位樣式，如需）
- **UI/資料結構**：Daily flow 行到 Step 20；Contacts 面加「已下單客人」視圖位 — 可以用 segment／篩選形呈現：邊啲客買過、買過乜，俾商戶篩出嚟跟進。e-store 本體對位現有項 #126 Shopify／#127 Woo／#137 Integrations，唔好另起第二套 store 模型。
- **未接標示**：冇真訂單後端 — 視圖出結構，數據位標「未接／待接資料」；唔准塞假訂單紀錄扮真。
- **驗收點**：① flow 行到 Step 20 ② Contacts 面見到「已下單客人」視圖位 ③ 視圖入面冇任何扮真既假訂單數據，未接標示齊。

### A2 — Step 21：睇客人單（連 CRM）（總冊新缺口 #182，狀態「冇」）
- **目標檔案**：`screens-core.js`（Contact 詳情面板）、`data-functions.js`（訂單史資料形）
- **UI/資料結構**：喺 Contacts／CRM 開一位客人，喺 Contact 詳情入面有「訂單紀錄」段位，列返嗰位客人既訂單。訂單列表本體對位現有項 #124；本格只做**逐客訂單史**嗰半，唔好重做訂單列表頁。
- **未接標示**：段位出結構（欄位：訂單編號／日期／狀態／金額位），數據標「未接／待接資料」，唔出假訂單行。
- **驗收點**：① flow 行到 Step 21 ② 任一 Contact 詳情入面有訂單紀錄段位 ③ 段位排序跟 §3 Timeline 規則（按時間排序）④ 未接標示齊、冇假數據。

### A3 — Step 22：check order status（總冊新缺口 #183，狀態「冇」）
- **目標檔案**：`screens-core.js`（查詢入口／結果位）、`screens-support.js`（如查詢結果落 support 類畫面）、`data-functions.js`（訂單狀態枚舉）
- **UI/資料結構**：Daily flow 加一格查詢動作：入訂單編號（或喺客人訂單紀錄點入）→ 出返張單既狀態／ETA 跟進位。訂單狀態用枚舉出結構（例如 待處理／處理中／已出貨／已完成／已取消 — 以 STAGE2 #124 既狀態定義為準，冇定義既狀態唔好發明）。本格同時係 KB Phase 2「查單」格既編號落點，人手查詢嗰面經 #124，唔好另開第二套狀態模型。
- **未接標示**：查詢入口同結果位出結構，結果數據標「未接／待接資料」。
- **驗收點**：① flow 行到 Step 22 ② 查詢入口位齊（Contacts 客人訂單段 + 獨立查詢位至少一處）③ 狀態枚舉同 #124 定義一致、冇自創狀態 ④ 未接標示齊。

### A4 — Step 23：看 product catalog（總冊現有項 #123，唔好另開新格）
- **目標檔案**：`screens-core.js`（Catalog 面 + 入口）、`screens-support.js`（對話內點開位，如屬 support 畫面）
- **UI/資料結構**：Catalog 面要入到；入口兩處：① 主選單／Catalog 本面 ② 對話（Chats）或 Contacts 面點開 catalog 既入口位。
- **未接標示**：產品數據未接嗰陣照標「未接／待接資料」，唔出假產品價錢扮真。
- **驗收點**：① flow 行到 Step 23 ② Catalog 面入到 ③ 對話／Contacts 點開 catalog 既入口位齊 ④ 對位 #123 一格，冇另開重複 catalog 頁。

### B1 — Voice/Calls（總冊 #155 家族；正本 = SML Voice/Calls Spec + §3 基準圖）
- **目標檔案**：`screens-core.js`（Inbox／Calls 畫面）、`app-core.js`（通話狀態機 + 跨 tab 同步）、`data-functions.js`（call record 資料形）、`styles.css`（popup／bar 樣式）、`index.html`（如 popup／bar 容器要落殼）
- **UI/資料結構**：
  - **Incoming popup**：嚟電 = 右下角**單一**浮動 Softphone popup（綠 Answer／紅 Reject）；同 Active Call bar **互斥**（唔准同時出）；多支同響出最新一支 + queue counter；Reject／timeout → 收 popup、Calls 記 `Missed · 0:00`。
  - **Active Call bar**：通話中 = 右下 docked `Active Call` bar（Mute／Record／Open Chat／紅 Hang Up）；同步中欄 header（Connected）、timeline 錄音提示、右欄 Contact details。
  - **§1 呈法**：左欄唔好再有大 INCOMING CALLS 卡 — 淨返最左 rail 電話 icon 一粒綠點（idle 時 subtle）。
  - **Calls 清單**：跟 Chats 卡密度；All/Mine/Unassigned 篩選同 Chats 同步；**按 `contact_id` 分組**；有 `Raw logs` toggle（開 = 睇返底層 call records 原始行；關 = 分組呈法，預設關）。
  - **Open Chat 綁定**：bar 撳 Open Chat 時**強制 `selectContact(call.contactId)` 並切去 Chats tab**，確保左右 pane 永遠同一位客人。
  - **Hang Up 狀態機**：Hang Up 唔准只關 popup — 必須觸發 hangup 動作並**等終態（ended/failed）**先收；加 timeout fallback（等唔到終態就標記 disconnected）；同時清計時器 + 更新 Calls 列表狀態。
  - **跨 tab／多實例同步**：用 BroadcastChannel / storage event 同步 `activeCallId`，唔准出現「media in another tab」掛住唔散既 Active bar。
  - **狀態唯一性**：同一個 `contact_id` 預設只顯示**單一** Active 通話；`Active` 優先置頂；唔准同時出現 `Answered` 同 `Active` 兩行（除非 fixture 明確標註係多線／重撥測試）。call lifecycle events（start/answer/hang up/missed）要入 call log + conversation timeline。
- **未接標示**：渠道 badge 統一（WhatsApp Voice／Phone／PSTN／Instagram Call）；PSTN／Instagram Call 未接 — 出 badge 形、唔出假通話行。
- **驗收點**：① popup 同 bar 互斥、零重疊 ② Open Chat 後左右 pane 同一位客人（contactId 一致）③ 掛斷後 **3 秒內** bar／Calls list／timeline 三邊狀態一致（交埋呢格既對照截圖）④ 同一 contact 冇 Answered + Active 並存（多線測試標註除外）⑤ Calls 分組 + Raw logs toggle 行得通 ⑥ 跨 tab 開多個窗，Active bar 狀態同步、唔掛死。

### B4 — WF-1 Default Rules 餘下行（總冊 #84；逐行照 WF-1 逐格清單）
- **目標檔案**：`screens-core.js` 或 `screens-support.js`（Workflows 畫面，以對應表核實為準）、`data-functions.js`（規則資料形）
- **UI/資料結構**：mockup 共 11 行（6 行訊息規則 + 5 行行為開關）；live 第一片得 3 行有 backing 入左版。餘下逐行照清單處置：有 backing 既行照實形出；部分／冇出處既行**出結構 + 標未接**。
- **未接標示**：冇 backing 既行唔准出假行扮已接 — 行位在、標「未接」。
- **驗收點**：① 11 行逐行對清單交代（有 backing／未接，逐行寫明）② 有 backing 嗰 3+1 行照實形 ③ 其餘行結構 + 未接標示齊，冇假行。

## 3. Mockup／Fixture 基準（附圖／對照）

基準圖：`docs/assets/calls-baseline-20261229.png`（SML 2026-12-29 批准既 Calls 畫面方向 — Timeline 正序、底部留白順返嗰版；圖入面有兩處**錯誤示範**唔准照抄，見下面第 1、2 點）。

1. **統一測試 email**：所有 fixture／Contact details 入面，Samuel 既 email 一律用 **`samuel.lai@crufex.com`**。唔准用錯串字（例如 `samuel.ai@cgreftx.com` 嗰類），見到即改。
2. **通話狀態唯一性**：Timeline 嚴格按時間排序（正序）；同一 `contact_id` 預設只顯示單一 Active 通話 — 基準圖入面同一位客人同時有 `20:47 Answered · 0:31` 同 `20:46 Active · 10:04` 嗰形係**錯既**，除非明確標註多線／重撥測試，否則唔准出現。`Active` 行優先置頂。
3. **左邊 sidebar 底部留白唔准裁切**：版面貼滿既前提下，sidebar 底部要留返呼吸位（照基準圖），唔准為左塞內容裁走底部留白。
4. 渠道／身分 fixture 唔好混寫（crufex／crfx 嗰類串字錯誤一律照正本改）。

## 4. Antigravity 交接邊界

- **現況（2026-12-29 核實）**：本文件清單入面既格，**冇一格已經俾 Antigravity 改過** — Antigravity 嗰邊未開工。唯一重疊位：**B1 Voice/Calls 呈法**同時係 Antigravity 儲備冊第 1 格，原定 2027-01-05 先一程過搵 Antigravity 改。如果 VS Code 喺本輪做埋 B1，要即刻通知 PMO／Product 總部喺儲備冊剔走嗰格，**唔准兩邊同時改同一格、唔准做兩次**。
- **可以改既檔案（只限呢六個）**：`index.html`、`app-core.js`、`data-functions.js`、`screens-core.js`、`screens-support.js`、`styles.css`。六個以外既檔案一律唯讀；要改先停低出聲，唔好自己擴大範圍。
- **Spec 唔齊既處理**：有唔齊、唔肯定、或者同正本對唔上既 spec，**直接喺交件入面標 `[MISSING_SPEC: <欠邊格>]` 並停嗰格**，唔好靠估、唔好發明。正本參考（關鍵條文已寫入本文件內文，連結只作對照）：
  - 總冊 STAGE2 現行版（177 項）：https://drive.google.com/file/d/1xYoXuRIvjF768IasFNxrAY4YbQxmJOvI/view
  - 情景本體（Onboarding Materials steps）：https://drive.google.com/file/d/1oyjdwsKJtB-_zBMhsoyDkaIeAYB_AATu/view
  - Voice/Calls Spec 正本：https://drive.google.com/file/d/1KA0plbD9K4LhPhew6wfG9lC88Xc_tKIJ/view
  - WF-1 逐格清單：https://drive.google.com/file/d/1Am9Y8vysDlY0stZ37wZPlm102lBF-KE_/view

## 5. 交件標準

- 逐項交：改動檔案清單 + 該項 diff + 對返該項「驗收點」既自對結果。
- B1 額外要：call 狀態轉換表（狀態點嚟點去、邊個動作觸發）+ 掛斷後 3 秒內三邊一致既截圖。
- 邊格停左喺 `[MISSING_SPEC]`，喺交件清單逐格列明，唔好靜靜跳過。
