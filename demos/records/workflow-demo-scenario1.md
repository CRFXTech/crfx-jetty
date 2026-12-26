# workflow-demo-scenario1 — Workflow Builder Demo（Scenario #1 追擊）

- 係乜：SML 點名要睇嘅 Workflow Builder demo — 用 Scenario #1「Broadcast 追擊」做場景：步驟庫拖入畫布 → flow（Trigger／Condition／守衛分支／Send／Branch／Assign／End）→ 㩒入一步嘅設定面 → Test Run。底層對返 031 引擎既有能力。
- 現行版本：v1（場景圖）— https://crfxtech.github.io/crfx-jetty/demos/workflow-demo-scenario1/v1/
- 互動版（㩒得郁、真行一次）排：2027-01-04–05 睇版（Mockup 次序表第 4 位）

## 版本歷史
| 版本 | 日期 | 改咗乜 | 來源 |
|---|---|---|---|
| v1 | 2026-12-26 | 場景圖首版上架 | Product 總部 |

## Design review
| 日期 | 結果 | 意見 |
|---|---|---|
| 2026-12-26 | **唔過（小修，改完可過）** | 主體對辦：三欄佈局專業（步驟庫／畫布／設定面）、flow 完整行到落尾、守衛分支有出樣、設定面欄位真實（範本／變數／發送守衛／每人上限）、Test Run 有位，合標準一、三嘅精神。**一格要改（標準三：呈現要專業）**：右欄底部有段對內講話寫咗入 demo 畫面 —「呢個就係 SML 要嘅『行得通 demo』，唔係靜態版面」— demo 畫面唔應該有對內／辯護式字眼，改成產品內說明文字或者刪走。備註（唔阻通過）：①390px 唔 reflow（1280 定闊）— Console desktop-first + 場景圖性質，可接受；②步驟 icon 用 emoji glyph，正式 mockup 要換返正式 icon set；③Condition 分支去左右兩格冇畫明連線，靠位置估，互動版要畫返線。 |

## SML 判定
| 日期 | 判定 | comments 原話 |
|---|---|---|
| — | 待 confirm | — |

## 跟進清單
| # | 來源 comment | 改咗未 | 邊版改 |
|---|---|---|---|
| 1 | Design review 2026-12-26：右欄底部對內講話（「SML 要嘅…唔係靜態版面」）改成產品說明文字或刪走 | 未 | — |
