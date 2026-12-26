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

## 定位更新（SML 2026-12-26 14:04–14:05 裁決）
本件收作「功能／flow 對照底版」：Respond.io 只作功能與流程參考（邊格有咩功能、流程點行），**唔當視覺定版** — 視覺標準係現行 live Console 嗰套 template/tone，後續工作係喺現行 template 上補功能、版面慢慢調。上面既忠實度 QA 同差異清單照舊保留，俾補功能嗰陣對照。
