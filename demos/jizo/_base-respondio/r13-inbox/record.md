# R13 Inbox — Respond.io 底版 1:1 HTML mockup

## v1（2026-12-26）
- 底圖：Respond.io 深研 R13-inbox-empty-lifecycle-views.png（Zion 02-CRFX/Product-Research/Respondio-Templates/；本地 ~/workspace/competitor-deep-research/respondio/）
- 定版依據：SML 2026-12-26 14:00 指令（經競品實試 chat 派工）：底圖即定版圖，照圖 1:1 起 HTML，唔另出圖等 confirm；文字／名／數據換中性佔位，唔留 Respond.io 品牌同真數據
- 做法：版面／欄位／組件擺位跟足底圖（頂 banner、48px rail、222px 視圖欄、300px 清單欄、主區 empty state）；主色換我哋 CI #2f72f6、產品 mark 換 Koegao 笑樣 mark；banner 文案換中文示例佔位
- QA：CDP 1280×800 真渲染截圖（shot-1280.png），scrollWidth = clientWidth = 1280，無 overflow；逐格肉眼對底圖
- Live：https://crfxtech.github.io/crfx-jetty/demos/jizo/_base-respondio/r13-inbox/v1/
- 狀態：已上架，等 Design review → SML 睇方向（第一張）

## 同底圖差異清單（v1）
1. 主色：底圖係 Respond.io 靛藍，我哋換 CI #2f72f6（跟 SML「換我哋元素」正路）— 刻意出入
2. 頂 banner：底圖係佢哋試用期真文案（Dec 30, 2026 到期）；我哋換中文示例佔位 + 掣改「開始設定清單／升級計劃」— 刻意出入（唔留對方真數據）
3. Empty state 插圖：底圖係細緻版灰色對話泡插圖；我哋用簡化版 SVG 泡泡（形狀／擺位跟足，細節密度低一級）— 未完全跟到
4. Lifecycle 圖標：底圖係細 emoji 式圖標（藍標籤／火焰／錢／紫標籤）；我哋用字母色塊（N／H／P／C）近似 — 未完全跟到
5. Rail 闊度：底圖係裁切截圖，rail 左邊被裁，未能由呢張圖實證佢哋 rail 全闊；我哋用 48px slim rail（respond.io 常見形態）— 待其他 R 圖核實
6. 介面語言：視圖名／按鈕跟底圖用英文（All／Mine／Connect Channel 等產品用語），banner 用中文 — 混合處理，待 SML 判要唔要全中文化

## Design review（2026-12-26，圖嗰關：底圖忠實度 + 品牌換入）— PASS（連 fix-list，不阻塞）

- 覆核方法：本地 CDP 1280×800 真渲染（scrollWidth = clientWidth = 1280，無 overflow），同底圖 R13 並排逐格對；證據圖 Zion Design 庫 base 格 `r13-inbox-design-review-1280.png`（ID 1xpn28RdRScR7-UkfFxZdpgkSOdUc9KDY）
- 忠實度：頂 banner／48px rail／視圖欄（All／Mine／Collaborations／Unassigned／Incoming Calls／Lifecycle／Team／Custom Inbox）／清單欄（Chats・Calls／Open, Newest／Unreplied／No conversations）／主區 empty state — 結構、次序、擺位全部對得返底圖
- 品牌換入：Koegao 笑樣 mark 已入 rail 頂、主色 CI #2f72f6、banner 換中文示例佔位並標明（示例）、全頁冇 Respond.io 品牌同真數據 — 合格
- Fix-list（跟進項，唔阻塞功能線）：
  1. Lifecycle 圖標而家係字母色塊（N／H／P／C），底圖係圖案式小圖標 — 之後一版換返圖案式（用我哋自己畫法，唔好抄佢 emoji）
  2. Empty state 插圖細節密度低底圖一級（record 已自報）—  polish 項，唔急
  3. Rail 全闊未能由 R13 底圖實證（record 已自報）— 待其他 R 圖核實嗰陣一併對
  4. Lifecycle 摺合箭頭方向同底圖相反（底圖 ^ 收合向、我哋 ▾）— 細節 nit，下一版順手改
  5. 介面語言混合（banner 中文／UI 英文）— record 已標待 SML 判，照留俾 SML
- 備註：本關按總部指示判底圖忠實度；「版面同現行 live Console 並排夾唔夾」嗰格等總部定案通知確認把尺後，Design 會補判（已向 PM 總匯提出）。

## Design 補判（2026-12-26，14:04–14:05 補充裁決把尺：樣／tone 對現行 live）
- 對照證據：live 現行前端碼 app-014.css 設計 tokens（--blue #2f72f6／--bg #f6f7f9／--ink #101828／--mut #667085／--line #e4e7ec／--radius 16px／字階以 13px 為主、12–14px 帶；字體 Space Grotesk + Inter）
- 錨點對得返：R13 主色 #2f72f6、底 #f6f7f9、字體同字階（12.5/13px）同 live 一致 — 唔存在「成套另一隻樣」既唔夾，**唔退回**
- 慢慢調清單（之後版本跟，非阻塞）：(1) R13 文字灰偏海軍藍（#33415c／#3c4656），live 係中性灰階（#101828／#667085）— 之後換返 live tokens；(2) R13 圓角 7–8px，live 卡面 --radius 16px — 殼整合嗰陣對齊
- 未核實格：同 live 真截圖並排既全視覺對照 — Design 手上未有 SML 貼嗰兩張 live 截圖，已請 PM 總匯將兩張入 Zion Design 庫做恆常對照（之後 R11／R14／R09／R20 嗰關都要用同一對照），到圖即補全視覺格

## Design 全視覺對照（2026-12-26 補完結案，Design）
- 對照正本：Zion Design 庫 01-Brand-CI `SML-Visual-Reference-20261226-Live-Console-Inbox.png`（ID 1YL6v_bbZlPwdZGnWjbV29zLJLGcZSFlD）+ `SML-Visual-Reference-20261226-Live-Console-Dashboard.png`（ID 1m9EMnBi_kMyYf9DXbozrvIFsV0e6-1zr），同 R13 渲染圖並排
- 色調／字階／品牌錨點：同 live 一致（CI 藍、淺灰底、Space Grotesk+Inter、13px 級距）— 補判結論維持，**唔翻案、唔退回**
- ⚠️ 要俾 SML 睇版嗰陣留意既方向格（唔係缺陷，係兩個殼形態既根本分別，留俾 SML 判方向）：**殼形態唔同** — live 係闊身有字標籤 sidebar（約 185px，連 CHANNELS 段 + 用戶卡）+ 頂 breadcrumb bar + 內容用「灰底浮白卡」；R13 跟 Respond.io 底圖係 48px 細 icon rail + 全幅白版面、冇頂 bar。R13 既職責係將 Respond.io 既 views/功能擺位 1:1 入口（SML 14:00 定版），所以殼跟底圖冇錯；但如果之後要同 live 並排做同一產品，殼形態二揀一（保留 Respond.io rail 殼／將 Respond.io 既 views 擺入 live 闊 sidebar 殼）係 SML 睇呢第一張嗰陣既主要決定，唔係 Design 可以代判既格
- 其餘慢慢調格（文字灰偏海軍藍、radius）維持補判清單不變
- 本件 Design 嗰關正式結案：忠實度 PASS + tone 補判 + 全視覺對照完成
