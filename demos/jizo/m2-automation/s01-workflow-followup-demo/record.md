# s01-workflow-followup-demo — Workflow Builder Demo（Scenario #1 追擊）

- 係乜：SML 點名要睇嘅 Workflow Builder demo — 用 Scenario #1「Broadcast 追擊」做場景：步驟庫拖入畫布 → flow（Trigger／Condition／守衛分支／Send／Branch／Assign／End）→ 㩒入一步嘅設定面 → Test Run。底層對返 031 引擎既有能力。
- 現行版本：v3 — https://crfxtech.github.io/crfx-jetty/demos/jizo/m2-automation/s01-workflow-followup-demo/v3/
- 互動版（㩒得郁、真行一次）排：2027-01-04–05 睇版（Mockup 次序表第 4 位），做 v3

## 版本歷史
| 版本 | 日期 | 改咗乜 | 來源 |
|---|---|---|---|
| v1 | 2026-12-26 | 場景圖首版上架；同日照 folder structure 定版搬入 jizo/m2-automation/（舊路徑留 redirect） | Product 總部 |
| v2 | 2026-12-26 | 照 Design review 修正：右欄底部對內講話句改做產品說明文字 | Product 總部 |
| v3 | 2026-12-26 | 互動版：頂部試行列 +「試行一次」真行一次成條 flow 逐步亮燈（未回覆→Send→冇回覆→End 路徑，另一分支自動 dim）；㩒任何一步右欄即換嗰步設定面（7 步齊） | Design v1 review 備註 + SML 加速令今日衝刺 |

## Design review
| 日期 | 結果 | 意見 |
|---|---|---|
| 2026-12-26 | **v1 唔過（更小修）** | 右欄底部有段對內講話寫入咗 demo 畫面（「呢個就係 SML 要嘅『行得通 demo』，唔係靜態版面」）— 改產品說明文字或刪走。備註三項：390 reflow 可接受；icon 之後換正式 set；分支連線互動版畫返 |

> 證據截圖（Zion Design 資料庫）：Design/02-Product-Mockups/jizo/m2-automation/s01-v1-review-shot.png（Drive ID 1xyTYSUkRwUX5ms9BdcxweOqzF-TAWX7B）
| 2026-12-26 | **v2 過關 ✅** | Design 驗證 v2：對內講話句已消失，換成產品說明文字（「試行會用測試聯絡人真行一次成條 flow，逐步亮燈顯示行到邊步 — 設定完即刻驗證成條自動化啱唔啱，唔使等真客入嚟先知」），寫法合格。三項備註照紀錄排 v3 互動版。放行俾 SML。 |
| 2026-12-26 | **v3 過關 ✅（快線）** | 互動版驗證：試行一次（runFlow）+ 㩒步換設定面（showSet）實作齊，分支連線已畫返（已回覆／未回覆、有回覆／冇回覆標籤齊）— 跟進 #4 勾銷確認。跟進 #3 icon set **未換**（仍用符號字元），保持 open 順延下一版，唔好勾銷。放行俾 SML。 |

## SML 判定
| 日期 | 判定 | comments 原話 |
|---|---|---|
| — | 等 SML 睇版（Design v2 已過關 2026-12-26） | — |

## 跟進清單
| # | 來源 comment | 改咗未 | 邊版改 |
|---|---|---|---|
| 1 | 對內講話句入咗 demo 畫面 | ✅ 改咗 — 改做產品說明：「設定完即刻驗證成條自動化啱唔啱，唔使等真客入嚟先知」（Design v2 已驗證） | v2 |
| 2 | 備註：390 reflow 可接受 | 知悉，唔使改 | — |
| 3 | 備註：icon 之後換正式 set | 未改 — v3 未換（仍用 ⚡◆✉ 等符號字元），順延下一版（Design v3 review 確認） | 下一版 |
| 4 | 備註：分支連線互動版畫返 | ✅ 改咗 — v3 已出互動版（試行亮燈 + 逐步設定面） | v3 |
