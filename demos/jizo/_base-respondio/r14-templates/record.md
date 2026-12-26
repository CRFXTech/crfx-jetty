# R14 Workflow 範本庫 — Respond.io 底版 1:1 HTML mockup

## v1（2026-12-26）
- 底圖：Respond.io 深研 R14-workflow-templates-gallery.png（Zion 02-CRFX/Product-Research/Respondio-Templates/；本地 ~/workspace/competitor-deep-research/respondio/）
- 定版依據：SML 2026-12-26 14:00 指令（經競品實試 chat 派工）：底圖即定版圖，照圖 1:1 起 HTML；文字／名／數據換中性佔位
- 做法：banner、rail、頁頭（Browse Workflow Templates + 副標 + Start From Scratch）、左欄（Search Templates + 7 分類，All Templates 選中態）、4 欄範本卡格（插圖區 + 標題 + 描述 + Use Template 掣）逐格跟足；底圖可見 12 張卡全數入版；主色換 CI #2f72f6
- QA：CDP 1440×900 真渲染截圖（shot-1440.png），scrollWidth = clientWidth = 1440，無 overflow；逐格肉眼對底圖
- Live：https://crfxtech.github.io/crfx-jetty/demos/jizo/_base-respondio/r14-templates/v1/
- 狀態：已上架，Design review 中

## 同底圖差異清單（v1）
1. 卡插圖：底圖係 respond.io 自家插畫（人物／電話／流程圖混合）；我哋用簡化線框迷你流程圖（節點 + 連線，淺藍）統一代替 — 擺位／面積跟足，插畫內容未跟到
2. 範本標題／描述：照底圖原文保留（屬通用功能範本名同說明，唔係品牌名或用戶真數據）— 待 Design／SML 判要唔要換我哋版本
3. 主色／Start From Scratch 掣換 CI #2f72f6 — 刻意，依「換我哋元素」正路
4. 頂 banner 換中文示例佔位 — 刻意，唔留對方真數據
5. 底圖底部仲有半行卡（被截圖裁走）：我哋只出完整可見嗰 12 張，冇估被裁部分

## 定位更新（SML 2026-12-26 14:04–14:05 裁決）
本件收作「功能／flow 對照底版」：Respond.io 只作功能與流程參考（邊格有咩功能、流程點行），**唔當視覺定版** — 視覺標準係現行 live Console 嗰套 template/tone，後續工作係喺現行 template 上補功能、版面慢慢調。上面既忠實度 QA 同差異清單照舊保留，俾補功能嗰陣對照。
