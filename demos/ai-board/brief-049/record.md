# Brief 049 — AI Board Room（AI 董事會評審團）

- 來源：Brief 049 gen pack（2026-12-24 總部備）+ BA 定稿 `docs/ai-board-room-ba-draft-20261224.md` + 逆向規格 `docs/spec-ai-boardroom-reverse-20261224.md`
- 主 specimen：light-enhanced 版（Zion 01-Inbox `20261224_AIBoard_main-specimen_light-enhanced.html`，Drive `1xvw7IF5nylZgqmYJcTGR8SgVX2QUJDI7`）— 質感/機制/密度跟佢；角色/內容跟 BA 定稿（核心 5 + 魔鬼代言人 + 客人本人 + 對手本人 = 8 位）
- 生成：Gemini（Samuel Lai Plus）「CRFX 049 Setup」session；code 傳送用「普通 code block 重出 → 匯出至文件 → share johnlai1230 → Docs connector 攞全文抽 code」已驗證流程

## 版本

- pre-Round 3 回收 code（26,490 bytes；Landing + Control Room，未有 Ask/Agents/Result）：Zion 01-Inbox `20261227_AIBoard_049-recovered-code-pre-round3.html`（ID `19Tq6uf9N4nUdmlN_JYosH2X8XiDMfNpE`）；回收來源 Doc `1xxDKkOL1E1Tj9cZ3xidFUIRoU02h5VVASBRyY4NQUIc`
- **v1 = Round 3（83,762 bytes）**：Ask 正式版（4 步）+ Agents 正式版（8 卡 + profile modal）+ Result 頁（總分 + 7 分項原名 + 證據層 + 最強反對獨立標出 + 驗證第一步 + Assumption Register）+ 副題映射修正（全版面統一）；來源 Doc `13ScDas1IIguASHLKzH9VSbeZQikS5THIvXQYWvaMmGU`
  - Live：https://crfxtech.github.io/crfx-jetty/demos/ai-board/brief-049/v1/
  - Zion 正本：01-Inbox `20261227_AIBoard_049-round3-v1.html`（ID `1AwgotOmCjl4H64m9KIaIepDb2DHlqiRJ`）

## H1–H13 自報（對逆向規格 H 表；角色數以 BA 定稿 8 位為準，唔係 specimen 10 位）

- H1 環線型 ✅：實線外圈 + 紫/金 segmented + 綠密 dash + 細圈，≥3 種並存（Landing 截圖實證）
- H2 Segmented 環 ✅：紫+金交替、段數 ~18、gap 清楚、SVG dasharray
- H3 Nodes ✅（BA 版）：8 粒角色色 glow nodes + 8 條 dashed spokes + 每粒兩行 label（角色名+副題）
- H4 Core ✅：halo/disc/rim/菱形 icon/AI BOARD + READY 兩行字 + pulse（corePulse 2.8s）
- H5 環旋轉 ✅：segmented 60s CW、綠 dash 45s CCW、細圈 120s CW（code 實測值 = 規格 B4 目標值）
- H6 Hero 卡擺位 ✅：absolute 圍 core、逐張唔同傾斜、overlap、頂/右有卡畀邊裁（Overview 截圖實證）
- H7 卡漂移 ✅：orbit 120s + 逐卡 drift（code 有逐卡 duration/delay 派法）
- H8 Role colour ✅：8 角色各一色，badge/glow/chip/grid 全版一致
- H9 密度 ✅：diagram 直徑約 hero 高 72%，冇大片死空位
- H10 Ask ✅：4 步齊、chips 有角色色 + ON pill、Select All/Clear All、0/2000 計數、2 粒示例 chips、gradient Activate
- H11 Analyzing ✅：step-driven — 進度 % = 已完成步驟/總步驟，只喺一步完成嗰陣先更新；feed 完成先 append；同一時間一個 active（code 實查，含註解 "progress & feed only update on real step completion"）；冇假 packets
- H12 內容 ✅：角色/7 分項名照 BA 定稿原名；Result 分數係示例排版，頁面有黃 banner 明標「示例排版資料（非真分析結果）」
- H13 交貨形式 ✅：可播放單檔 HTML（animation 本人行到）

## 已知細位（照實記）

- Ask 頁對手本人 chip 副題較長，窄欄位會截尾做「免費替代威脅・競爭…」（ellipsis）；Agents 卡同 Result 頁顯示全文
- 環速照規格 V3 目標值（刻意快過原站，等肉眼驗到）— gen pack 紅線要求交付註明呢格偏離
- Result 頁分數為示例數據（已標明），真評分要接後端/LLM 先有

## 交貨紀錄

- 2026-12-27 00:22–00:45：回收 code 入 Zion + Round 3 生成 + H1–H13 渲染 QA（1440 闊截圖 6 張：Landing/Overview/Ask/Agents/Result/modal）+ 上 demo site v1 + Zion 正本

## v2（2026-12-27）— Logo 更換
- SML comment 原話：「改番我地公司logo」（睇 v1 demo 後俾）
- 改既位（3 處）：① Landing topbar 品牌位 ② 內頁 sidebar 品牌位 ③ favicon（v1 冇，v2 新增）
- v1 嗰個係自創標誌（藍紫漸變方磚 + 旋轉方框線），已成個撤走，冇改兩改當數
- 用既 master：正本庫 `crfx-mark-black.svg`（~/workspace/crfx-branding/brand-materials/logo/svg/）— 049 係 light theme（canvas #F6F8FC），跟「跟底色轉版本」規矩用淺底 mark 版，唔用黑色方磚、唔加底框/漸變/陰影；demo 自包含需要，正本 SVG 原文 inline（幾何一字不改，第二處 mask id 改 m2 防撞名）
- 狀態：等 SML 睇 v2

## v3（2026-12-27 23:4x）— SML 親測 layout 4 格修正
SML 原話（desktop 親測 v2）：「layout 問題, 我返到去, 試 desktop 就遇到問題喇」／總評：「依家有啲簡單, 沒有諗細節. ui/ux 可以再好啲.」
1. 「left menu, 要 keep 位, 唔應該跌落去」→ sidebar 由 sticky 改 position:fixed（left/top/100dvh)，主區 margin-left 230px 讓位；≤820px 照舊隱藏 + margin 歸零。截圖驗證：碌落去 sidebar 紋風不動
2. 「overview page, 的下面, 要攞走. 重覆左.」→ Overview 底部 Board Roster 成員格成截刪除（同上面浮動卡重覆）；JS render 改只 render Agents 頁格
3. 「Step4, start boardroom 後, 要開新頁, 唔係跌落底」→ 評審進度搬去獨立 Live view（ws-live)：Activate 即跳新頁（breadcrumb LIVE／標題「評審進行中」／Ask nav 保持高亮），加「← 返回 Ask」掣（進行中㩒會提示等完成）；Ask 頁 Step 04 之後冇嘢
4. 「result page, 相同問題.」→ 同源問題：轉 view 冇 reset scroll。goWorkspace 一律 window.scrollTo(0,0)，Result 開頁即喺頁頂
- QA 清單對應編號：待 QA 總部全面 audit 清單到再對（本 4 格係 SML 點名格，先行修正）
- 自驗：CDP 全流程實測（Landing→Overview 碌頁→Ask→Activate→Live 25% 進行中→Result 頁頂）5 張截圖；中途捉到自己移位時食咗一個 </div> 令 panels 嵌套，已修 + div 深度逐格驗返（全 panel depth=1)
- intake/報告 funnel 兩格（free 反對句、gate 渠道）SML 未拍，冇撈入呢版
- 狀態：交 QA 總部 retest，過晒先俾 SML 再睇

## v4（2026-12-27 23:5x）— QA audit A01–A10 全對應
QA 清單正本：Zion QA-049-v2-layout-audit-20261227/defect-list-049-v2-20261227.md（對象 v2，1440+390 實測）
- A01【高】sidebar sticky 失效 → v3 已改 fixed（見 v3 節）
- A02【中】Overview Roster 重覆 → v3 已成截刪除
- A03【高】Activate 進度 append 版底 → v3 已改獨立 Live view
- A04【中】Result 保留舊 scroll → v3 已改 goWorkspace 一律 scrollTo(0,0)
- A05【中】view 切換冇 scroll 政策 → 同 A04 同一改法（v3)：每次切換明確返頁頂，冇例外
- A06【中】mobile 冇導航 → v4 新加 mobile tab bar（≤820px，header 下 sticky，Overview/Ask/Agents/Result 四掣，active 同步；Live 嗰陣 Ask 高亮）
- A07【中】hero 浮動卡被裁 → v4：座標全收返入界（desktop 安全邊距版）+ 取消成組旋轉（旋轉本身會定時推卡出界；保留每卡 bobbing)+ mobile 用緊湊交錯排位 + 卡縮細 148×86 + core 縮細置中
- A08【中/低】Ask chips 截字 → v4：名/副字取消 ellipsis 改換行；chips ≤820 兩欄、≤600 單欄
- A09【低】成員卡下半空白 → v4：tile 取消 min-height、改跟內容（實測高 140px）;hover CTA 改 absolute 唔留位
- A10【低】Result 橫額疊結論卡 → v4：橫額補 margin-bottom 20px（同全站卡間距一致）
- 自驗：CDP 1440 + 390 兩闊實行（Overview 全頁／Agents／Result 頁頂／mobile Overview／mobile Ask)，截圖 v4-*.png；mobile tab 實㩒切到 Ask + active 同步
- funnel 兩格照舊冇撈入
- 狀態：交 QA 生產線照 A01–A10 逐格 Retest（兩闊），過晒先交 SML

## v5（2026-12-27 23:5x）— Retest 剩餘 2 格 Partial 修正
QA v4 Retest：8 Pass（A01/A02/A03/A04/A05/A08/A09/A10）／2 Partial（A06/A07），判語正本 Zion retest-verdict-049-v4-20261227.md
- A06 Partial → 修：tab bar sticky 唔咬 — 病根查明 = body `overflow-x: hidden` 令 body 變 scroll container 食咗 sticky（同 A01 sidebar 舊病同科）。改 `overflow-x: clip`（唔出橫向 scrollbar、唔起 container，sticky 復活）。實測：mobile 碌到 scrollY=600，tab bar rect top = 0 咬實；desktop 橫向 overflow 覆檢 1440=1440 冇回歸
- A07 Partial → 修：頂兩卡（PM/PRD）落位（top 3%→6.5%／2%→6%）+ bob 峰值收窄（bobA −8→−5px、bobB −11→−6px）；最壞情況（峰值+旋轉角位）計返仲有 ~+8px 入界；實測一幀 8 卡相對 hero 頂距離全正數（14,13,54,218,319,311,204,31)
- 其餘 8 格 Pass 原封不動
- 狀態：交 QA 淨 Retest A06+A07 兩格，全 Pass 先交 SML

## v6（2026-12-28 00:1x）— SML 深夜親測 3 格 + designer polish 10 格
SML 原話（00:03，連兩張 desktop 截圖）：「mouse on 有問題.」「另外, 個 result page 係咪可以多啲 animation? 啲答案唔係就咁 show 響度?」「你同兔哥講, 我問過 designer, 佢話至少有10個位置可以做得更好. 叫佢即刻搞好.」
- H1 Agents hover 疊字：病根 = v4 A09 將 CTA 改 absolute 時冇預留位，CTA 壓住副題行。修法：tile 底部預留 36px CTA 區。逐卡實測（8 張全量）：副題底 ↔ CTA 頂 gap 全部 = +15px，冇一張疊。順手查 grid 出界：1440/1280/1152/1024 四闊 scrollW=clientW，冇出界（SML 截圖右列被裁估計係佢窗口/縮放，實測重現唔到，照實講）
- H2 Result 動畫：總分 count-up（0→74，950ms ease-out，每次入版重播）＋ 7 分項逐行 stagger 入場（90ms/行）＋ 每行新加分數條 grow 到分數闊 ＋ 底部三卡（最強反對／驗證第一步／Assumption Register）780ms 起逐張 reveal。紅線守住：純呈現動畫，冇扮進度/packets；prefers-reduced-motion 全停兼直接出最終分數
- Designer polish 10 格（自己以 designer 把尺全版掃，逐格已執）：
  P1 Sidebar nav 純文字 → 加 outline icon（grid/chat/users/chart，同 sidebar icon 語言）
  P2 Mobile tab bar 同步加 icon（同 P1 一套，細屏更需要圖像掃讀）
  P3 Overview 統計卡冇 hover 回饋（全站其他卡都有）→ 補 lift + 陰影
  P4 Ask chip off 狀態成卡 opacity .55 文字難讀 → 淨 badge 變灰，文字保持可讀
  P5 Result 證據 badge 三種 grade 同色 → 已查證綠／推斷藍／假設琥珀分色
  P6 Role modal 硬切出現 → 入場 fade/scale 動畫 + ESC 關閉
  P7 總分數字冇 tabular-nums，count-up 會跳位 → tabular-nums + 定闊
  P8 Live 進行中行淨文字標示 → 加 pulse 狀態點，一眼見邊行行緊
  P9 鍵盤 focus 冇可見狀態 → 全站 :focus-visible 外框
  P10 細節完成度 → ::selection 品牌藍 tint
- 自驗：CDP 真 hover 實㩒（PM 卡 hover 截圖 CTA 企正副題下）／Result 動畫中段截圖（總分跳緊 66、行 stagger 到第 4 行、條各自生長中）／落點截圖（74 定版、全條滿）
- 狀態：交 QA Retest（hover 逐卡、動畫實跑、P1–P10 逐格對）先交 SML

## v7（2026-12-28 13:4x）— 開會進行式 intake 試版（gen pack v2，取代 v1 填表式 brief）
- 形狀（照 SML 13:24 定）：唔再填表 — 入一句 idea + 揀種類 → 主席開場覆述合成句 → 成員 comments 逐段出（照人設 v2 把口）→ 傾到指定位彈問題卡（Yes/No、1–5、光譜、區間 chips、多選 chips，全部一㩒即答）→ 答完即刻有 reaction comment 用返個答案
- Round 制照 gen pack v2 編配表：R1 識下盤嘢（做到邊步/目標客/種類快題 059 原題/賣過未/客人插話）→ 小結論 1（快判）→ R2 錢同出面個世界（價錢/1–5 信心/成本/收入/資金/客源/前 10 單/對手問 workaround/取捨光譜/魔鬼兩問）→ 小結論 2 → R3 人同點驗證（時間/操作光譜/團隊/後備/個人情況/資產/驗證錢+時間/確認題可改掣重答）→ 小結論 3 → 報告；逐類加問按話題入返對應 round（E/S/P/R/C 各 1–2 條）
- BR-XXXX：開會即派編號，會中途離開（存檔離開）→ 返嚟喺 Ask 頁輸入編號續返嗰 round 嗰位（localStorage 存檔，答案+位置齊）
- 「唔想講」：個人情況嗰題專屬掣，㩒完即跳、零追問 comment（實測驗證）；其他題可跳，跳咗嗰格報告標「未提供」
- 報告：照舊版出，頂部加「會議答案摘要」— 做到邊步/目標客/定價/資金/客源/最驚/驗證界線，全部係會入面真答案
- 紅線：冇假進度（冇思考中 %，comments 節奏純版面，㩒 stream 可快轉）；示例內容喺主席開場白標明；版面冇內部編號（實測掃 G-/B 編號 = NONE）
- 自驗（CDP 全自動行晒）：成條 flow desktop 行通（30 互動全答 + 跳題 + 確認 + 入報告）；續會實測（reload → 輸編號 → 答案泡泡同下一題位置準確還原）；mobile 390 冇 overflow、問題卡㩒得到
- 狀態：交 QA 照 gen pack 6 點驗（會議流/接住答案/唔想講/BR 續會/報告對答案/冇假進度內部名）先交 SML 試感覺

## v8（2026-12-28 15:5x）— SML 親試 v7 後 6 格改法版（gen pack v8，基底 v7）
SML 試完 v7 判「better now」逐格俾改法，照改：
1. 自動跟落：新格自動 scroll 跟最新；user 主動碌上去（wheel/touch 判斷）即暫停 + 右下出「↓ 最新」掣，新問題卡到嗰陣粒掣變色提醒；㩒掣/碌返落底自動恢復（實測：暫停時 scrollY 紋風不動、新卡到 alert 著、㩒掣返落底）
2. 多選標明：照 v8 編配表逐題標單/多 — 清單題（目標客/成本/客源/頂住方法/資金來源/最驚/個人情況/資產）多選 +「揀完」掣先過；量度題（光譜/區間/Yes-No/取捨）單選
3. 提問人輪換 + 答後小評論：編配表重排（R1 中段 Marketing 已插問、客人本人問目標客、Finance 四條拆開夾住問、資金2 主席問、驗證1 Finance 收尾）；種類快題提問人按分項主理逐題分（收費→Finance、免費替代→對手、客單價→Finance 等），全程冇連續三條同一個人問、單一提問人佔比 ≤19%；每題答後小評論逐題配死（用返答案原文 + 判斷，零「記低咗」式空評論）
4. 數據位：R1（Marketing）/R2（Finance）各 1 個數據位 — 統計包未到，出冇數字嘅定性 comment 頂住，逐隻字冇作數；R3 數據位照 brief「冇啱數就唔出」今版唔出；SML 例子嗰個數全版掃描 = 零出現（連「$5–20 萬」呢類會誤觸掃描嘅寫法都改走）
5. Loading 感：成員發言前有輸入中狀態（頭像+名+跳動點 ~0.56s）、問題卡出場前有 lead-in（「Product 想問你…」）；冇 % 假進度；全程計時 79s vs v7 74s（+7%，喺兩成內）
6. 對話置中：會議欄 760px 置中，手機全闊
- 自驗（CDP）：全 flow 行通 + 報告答案對位、輪換逐題實錄、自動跟落三段實測（跟落/暫停/alert/恢復）、BR 續會還原、mobile 冇 overflow
- 狀態：交 QA 照 12 點驗先交 SML

## v8 追加（2026-12-28 16:0x）— 數據位入定版句 + 尾段評審進行中頁（gen pack v8 追加格）
- 數據位照定版句原文出（一字冇改、連年份+來源）：R1 Marketing = Carta 2025 solo founder 36%（SaaS/科技類加 InvestHK 5,221 間嗰句，淨嗰類先出）；R2 Finance = WordStream 2025 lead 成本 US$27.66（eStore/實體零售改 Triple Whale CPM 備選句）；R3 主席 = BLS 5 年存活率 51.4%（近驗證段）。公司註冊處嗰句只作備選、今版冇用，冇講成一人老闆人數；churn/CAC 位冇數字（照統計包：未有硬源唔出數）
- 尾段新 flow：小結論 3 → 確認題 → 評審進行中頁（照 v4 本頁：segmented orbit + 8 步清單逐位真完成先推進 + 具體 log 逐行出 +「N / 8 位完成」計數，冇假 % 計數器；次序 = 主席 Gate → Product → Finance → Design → Marketing → 對手 → 魔鬼交鋒 → 主席合成；全程約 11 秒）→ 行晒先出「查看 Result」掣 → 報告
- 自驗：全 flow 實跑到報告；評審頁中段截圖（3/8 完成、Design 進行中、log 3 行具體字眼）；R1 數據句實測喺 stream 出現（Carta + InvestHK）；定版句逐字對返 brief 追加格
- 自查捉到一格：analyzePanel 要加 .active 先顯示，第一版評審頁空白 — 靠截圖 QA 捉返，已修再驗

## v8 改名（2026-12-28 16:0x）— 全站「Idea」→「創業構想」（SML 2026-12-28 15:39 拍板）
- 已改 7 處（凡指 user 交上嚟評審嗰份嘢）：Landing hero「一個創業構想」／副題「輸入你嘅創業構想」／flow step「輸入創業構想」／Overview 說明「交出你嘅創業構想」／Ask 標籤「一句講晒你個創業構想」／Ask 頁標題「提出創業構想開會」／報告頁掣「重新輸入創業構想」
- 留低冇改（交 QA 逐格睇）：「得個諗法」（做到邊步題嘅選項，泛指階段狀態嘅慣用講法，唔係指嗰份嘢本身）；程式內部識別字 ideaInput / MT.idea（唔出街，改咗會整爛存檔相容）
- 全站掃描：可見文字「Idea／idea」= 0

## v8 QA 判語對照（2026-12-28 15:5x）— 三格 Fail 係版本落差，現行 live 已齊
- QA 判語（verdict-049-v8-20261228.md）查到嘅 live 檔 = 157,191 B／md5 2f6af5bb — 係追加格入版前嗰個 build；判語自己都記低「live 同本地 md5 唔同」
- 兔哥即時對 live 實讀（加 cache-buster 攞）：live 162,407 B／md5 46baf50e = 本地檔逐字節相同；Carta 2025／WordStream 2025／BLS／27.66 各命中、三句定版句在版；創業構想 7 處、「重新輸入 Idea」0；runReview（評審進行中頁）喺 live 檔入面
- 結論：三格 Fail 屬檢查嗰陣 live 未傳播到追加+改名兩次 push；已將 live 讀回證據交返 Boardroom 嗌 QA 對現行 live Retest

## v9（2026-12-28 16:2x）— 報告頁改版：一頁三層（gen pack report-page v1 定版，同 v8 會議線分開計）
基底 v8（會議流冇郁，尾段駁口照舊：會議 → 評審進行中 → 確認 → 呢頁）；Result 頁成個換做定版報告形：
- 7 節一頁：§1 總覽（公開全開：可行性指數 74 大字 + 五級評語「值得試」+ 總判句 + 7 分項 + 全份目錄）／§2–7 = B1 判決書／B2 假設拆解／B3 交鋒實錄／B4 死穴／B5 破局點／B6 驗證方案（照 full cycle v3 結構寫 demo 內容）
- 三層：公開層（§1）／免費報告（gate：Email 或 WhatsApp 解鎖 §2–7 節摘要 = 結論 + 最狠 comments + 紅黃綠燈）／完整版（示例購買 → 出解鎖碼 CRFX-K7M2 → 入碼開全文 + PDF 示例掣）；鎖層睇到標題 + 模糊內容 + 解鎖位，唔消失
- 解鎖狀態跟 BR-K7M2 存（localStorage，demo 級）：reload 用 BR 重入，完整版狀態保留；入錯碼唔開；命名全程「免費報告／完整版」，冇 full 講法；文案全用「創業構想」
- 自驗（CDP）：初始 6+6 層全鎖、gate 開免費層、示例購買出碼、錯碼唔開、啱碼開齊、reload 狀態保留、mobile 390 冇 overflow、7 節齊
- 狀態：交 QA 照 report brief §QA 6 點驗（同 v8 嗰 14 點分開計）

## v10（2026-12-30）— 基底掉轉：mockup 本體做底 + 定版功能 port 入（Product 總部 brief 20261230）
- 基底 = mockup HTML 本體（Zion Drive ID 1fjzcBS9znyT-cLILZzxMeKTNjBOEsVtJ／MD5 e5356084…／84,426 B），開工前已回 Boardroom ACK「基底在手」（本地副本逐字節核實一致）；唔喺 v9 補丁、唔白紙重寫，v9 只做 port 內容參考
- SML 混合案落地：Agent 池 = mockup 10 位；預設 panel = 定版 8 位（CSO 主席／CPO／CFO／CTO／CMO／COO／CRO／RISK）；Manual 可喺池換人；RISK（魔鬼代言人）鎖死（picker 加 🔒 LOCKED，㩒佢出 toast；Auto 唔會跌走）
- 定版 8 席身份對應：主席→CSO／Product→CPO／Finance→CFO／Design→COO／Marketing→CMO／魔鬼→RISK／客人本人→CRO／對手本人→CSO（對手視角）；R1–R3 問題／反應／小結論／數據位定版句全數照 v9 編配 port，提問人換高管身份
- Ask：mockup 4 段全收 + 加類別 chips（6 類，揀類別出題）+ BR 續會／攞報告入口；Depth 對層：SHORT INSIGHT = 公開層（gate 鎖）／EXECUTIVE SUMMARY = 免費報告（驗證後開）／DETAILED ANALYSIS = 完整付費報告（入 code 開）
- Control Room：mockup arena／辯論串／Inject／Pause／速度／Re-run／Consensus 全保留；會議以問答卡入辯論串行（逐題專屬反應、每 round 小結論、數據位卡、確認題連改答）；評審進行中 = 逐位評核卡 + Logs + 真進度（會議步數驅動，唔係計時假行）；Consensus 換定版總判三格 + 「查看完整報告 →」
- §5A 成包 port：試玩段（R1 + 小結論 1）唔使驗證；之後 gate 卡 = WhatsApp OTP（主路）／Email（副路）客自己揀、示例 OTP 行得通；驗證身份 = 額度 + 攞報告身份（唔設密碼）；每月 3 次完整開會（第 4 次擋，實測訊息出齊）、付費 code 唔受額度影響；OTP 同付費 code 文案分清
- 報告：新 view「Report」（第 4 view，會議完成後 nav 出現）= v9 定版 7 節三層原內容 port；BR 編號跟今次會議（頁面標籤 + 解鎖存檔 + 續入）；§1 會議答案摘要用返真答案填；指數 count-up 74；解鎖跟 BR 存 localStorage
- Agents：mockup 本體 — 目錄 + 彈窗 4 格（Mission／Lens／Best Used When／Key Questions）10 位本體自帶齊全，冇改
- 交版對照表：v10/gap-table-v10.md — 差距全表 95 行判定逐格狀態（收咗／轉化 83、有意跌 12（全屬 v9 自加 keyframes／元素）、未掂 0；未核到 2 格照 brief 企住：modal backdrop/ESC、flying bot 點擊手感）；註：brief 計 109 格同全表實際行數（95）差 14，已喺對照表標明請 BA desk 對返計法
- 自驗（CDP 全 flow 實跑）：26 題全答 + gate OTP 過 + 確認題 + 評審 8 步 + Consensus + 報告三層（初始 gate 開（已驗證）／full 鎖 6 → 示例購買出碼 → 入 CRFX-K7M2 開齊）；深度對層三格實測（SHORT 鎖 gate／SUMMARY 開 gate）；額度第 4 次擋；BR 續入直開報告；390px 冇 overflow；全程零 JS error
- 狀態：交 QA 對 mockup 本體 + brief 判（LL-040 mockup diff 閘）；證據圖 shots/v10-*.png

## v10 補完（2026-12-30 16:5x）— ESC 標準 + 對照表補格（Product 裁示，同包唔另開）
- **ESC 可關 modal**：Product 總部裁示做標準 — v10 內唯一 modal（agentModal）已加 ESC 關閉，記法 = **對 mockup 原稿嘅有意改良**（原稿冇呢格；唔係修缺陷、唔係跟唔足）；CDP 實測：開 modal → 㩒 ESC → 關閉 ✓；backdrop 㩒自己關閉係 mockup 本體原有（code 在場），原樣保留
- 對照表補格：①「Role 色系統」行加返（之前漏入）+ 兔哥嗰半申報（色值逐位照 mockup AGENTS 原文，判定嗰半等 BA desk）②`modalIn` 有意跌補出處（mockup 本體入場 = 自家 keyframe msgPop .28s，v10 照用）③未核到格更新：backdrop 已核、ESC 已補，淨返 flying bot 點擊手感 1 格企住
- 對照表總數修訂：全表判定行 96 行（收咗／轉化 84、有意跌 12）；同 brief 109 之差 = 13，已標明請 BA desk 對計法
