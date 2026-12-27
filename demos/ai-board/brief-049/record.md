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
