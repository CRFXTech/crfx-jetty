# R09 Reports · Resolutions — Respond.io 底版 1:1 HTML mockup

## v1（2026-12-26）
- 底圖：Respond.io 深研 R09-reports-resolutions.png（Zion 02-CRFX/Product-Research/Respondio-Templates/；本地 ~/workspace/competitor-deep-research/respondio/）
- 定版依據：SML 2026-12-26 14:00 指令（經競品實試 chat 派工）：底圖即定版圖，照圖 1:1 起 HTML；文字／名／數據換中性佔位
- 做法：banner、rail、Reports 左欄（11 項，Resolutions 選中）、頁頭（Resolutions + Last updated／Time Zone）、說明行、篩選行（日期範圍 chip + Add filter + Clear all）、2×2 卡格（Average Resolution Time 圖卡 + Resolution Time Breakdown 表 + Average First Assignment to Close Time 圖卡 + 對應 Breakdown 表）逐格跟足；圖卡連空數據 tooltip「The selected filter(s) have no applicable data.」
- QA：CDP 1440×900 真渲染截圖（shot-1440.png），scrollWidth = clientWidth = 1440，無 overflow；逐格肉眼對底圖
- Live：https://crfxtech.github.io/crfx-jetty/demos/jizo/_base-respondio/r09-reports/v1/
- 狀態：已上架，Design review 中

## 同底圖差異清單（v1）
1. 頂 banner 換中文示例佔位 — 刻意，唔留對方真數據
2. 日期範圍／時區照底圖保留（Dec 13–26, 2026、Asia/Hong_Kong）— 係日曆期間同空數據（全 0%），唔係真業務數據；待 Design 判要唔要轉示例標示
3. 圖表係靜態線框重現（格線 + 虛線軸 + tooltip），冇真 chart 引擎 — mockup 階段刻意，功能實作嗰陣先接
4. Reports 左欄闊度 172px 按底圖比例估算，未逐 px 量度

## 定位更新（SML 2026-12-26 14:04–14:05 裁決）
本件收作「功能／flow 對照底版」：Respond.io 只作功能與流程參考（邊格有咩功能、流程點行），**唔當視覺定版** — 視覺標準係現行 live Console 嗰套 template/tone，後續工作係喺現行 template 上補功能、版面慢慢調。上面既忠實度 QA 同差異清單照舊保留，俾補功能嗰陣對照。
