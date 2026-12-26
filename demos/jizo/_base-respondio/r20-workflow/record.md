# R20 Workflow Builder — Respond.io 底版 1:1 HTML mockup

## v1（2026-12-26）
- 底圖：Respond.io 深研 R20-workflow-builder-deeptest.png（Zion 02-CRFX/Product-Research/Respondio-Templates/；本地 ~/workspace/competitor-deep-research/respondio/）
- 定版依據：SML 2026-12-26 14:00 指令（經競品實試 chat 派工）：底圖即定版圖，照圖 1:1 起 HTML；文字／名／數據換中性佔位
- 做法：頂 bar（流程名＋說明＋Last updated＋Save／Test／Publish）、banner、rail、畫布點陣 + 左浮 zoom／undo 卡、節點鏈（Trigger → Branch #1 → Branch 1／Else 分支 → Assign To #1 → Success → Wait #1 → Send a Message #1）、右 Trigger panel（select／hint／Trigger Conditions／Trigger Variables／Advanced Settings + toggle）逐格跟足；主色換 CI #2f72f6；流程名、負責人、訊息內容換中文示例佔位
- QA：CDP 1440×900 真渲染截圖（shot-1440.png），scrollWidth = clientWidth = 1440，無 overflow；逐格肉眼對底圖
- Live：https://crfxtech.github.io/crfx-jetty/demos/jizo/_base-respondio/r20-workflow/v1/
- 狀態：已上架，Design review 中

## 同底圖差異清單（v1）
1. Trigger 節點：底圖截圖入面佢被捲到得返下半截；我哋出完整一張卡（紅邊、Conversation Opened）— 版面完整度優先，結構不變
2. 主色／Publish 掣換 CI #2f72f6（底圖係 respond.io 靛藍）— 刻意，依「換我哋元素」正路
3. 頂 banner 換中文示例佔位（底圖係佢哋試用真文案）— 刻意，唔留對方真數據
4. 節點圖標用文字／符號近似（Branch ⑂、Assign 👥、Wait ◷、Send ➤）；底圖係佢哋自家細圖標 — 未完全跟到
5. 負責人「John Lai」換「示例同事 A」、訊息內容換中文示例訊息 — 刻意，中性佔位
6. 節點鏈水平位置：底圖主鏈響畫布中線偏左（跟 Branch 1 落點），我哋跟同樣邏輯；節點卡闊度 196px，同底圖比例相若但未逐 px 量度

## 定位更新（SML 2026-12-26 14:04–14:05 裁決）
本件收作「功能／flow 對照底版」：Respond.io 只作功能與流程參考（邊格有咩功能、流程點行），**唔當視覺定版** — 視覺標準係現行 live Console 嗰套 template/tone，後續工作係喺現行 template 上補功能、版面慢慢調。上面既忠實度 QA 同差異清單照舊保留，俾補功能嗰陣對照。
