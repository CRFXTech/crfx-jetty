# R11 AI Agent 編輯版 — Respond.io 底版 1:1 HTML mockup

## v1（2026-12-26）
- 底圖：Respond.io 深研 R11-ai-agent-editor-support-agent.png（Zion 02-CRFX/Product-Research/Respondio-Templates/；本地 ~/workspace/competitor-deep-research/respondio/）
- 定版依據：SML 2026-12-26 14:00 指令（經競品實試 chat 派工）：底圖即定版圖，照圖 1:1 起 HTML；文字／名／數據換中性佔位
- 做法：banner、頂 bar（Support Agent + Unreviewed／Inactive／Last updated + Cancel／Save／Publish）、左編輯欄三卡（Instructions 連 CONTEXT／DATA 種子骨架 + 變數 chips + 工具列 + Add prompt templates／Optimize；Knowledge sources 連琥珀色提示條 + Add；AI skills 連 Assign to agent or team 子卡）、右 Test panel（Test／Review tab、Chat／Contact fields、Reset Chat、空態文案、訊息輸入框 + 底部 integration 註腳）逐格跟足；主色換 CI #2f72f6
- QA：CDP 1440×900 真渲染截圖（shot-1440.png），scrollWidth = clientWidth = 1440，無 overflow；逐格肉眼對底圖
- Live：https://crfxtech.github.io/crfx-jetty/demos/jizo/_base-respondio/r11-ai-agent/v1/
- 狀態：已上架，Design review 中

## 同底圖差異清單（v1）
1. Instructions／Skill 種子文字：照底圖原文保留（係佢哋預設範本骨架，入面只有 <your company name> 類佔位，冇真公司／真用戶數據）— 待 Design／SML 判要唔要換我哋版本（同 R14 第 2 項同一裁決位）
2. 主色／Publish 掣換 CI #2f72f6 — 刻意，依「換我哋元素」正路
3. 頂 banner 換中文示例佔位 — 刻意，唔留對方真數據
4. 工具列細圖標用近似 SVG／符號（底圖係佢哋自家 icon set）— 未完全跟到
5. 左欄 rail：底圖 R11 截圖左邊被裁到只剩半截 icon 列；我哋呢版冇出 rail（編輯版響底圖可見範圍本身就冇完整 rail）— 同 R13／R20 嗰套 rail 未統一，待之後合併殼嗰陣對齊

## 定位更新（SML 2026-12-26 14:04–14:05 裁決）
本件收作「功能／flow 對照底版」：Respond.io 只作功能與流程參考（邊格有咩功能、流程點行），**唔當視覺定版** — 視覺標準係現行 live Console 嗰套 template/tone，後續工作係喺現行 template 上補功能、版面慢慢調。上面既忠實度 QA 同差異清單照舊保留，俾補功能嗰陣對照。
