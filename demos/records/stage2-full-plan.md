# stage2-full-plan — Jizo 全盤計劃 Presentation

- 係乜：俾 SML 睇嘅全盤計劃 presentation — 定位定版、160 項功能次序全表（逐項 Phase + 排產包）、Mockup 次序表、Workflow demo 場景、10 條 Scenario 對照、Design 專業標準。
- 現行版本：v1 — https://crfxtech.github.io/crfx-jetty/demos/stage2-full-plan/v1/
- 來源底據：STAGE2 定版 160 項（Research）+ 排產表 20261226（Product 總部）

## 版本歷史
| 版本 | 日期 | 改咗乜 | 來源 |
|---|---|---|---|
| v1 | 2026-12-26 | 首版上架（原響 workspace docs 出，照 SML 09:18 新規矩搬上 demo site） | Product 總部 |

## Design review
| 日期 | 結果 | 意見 |
|---|---|---|
| 2026-12-26 | **唔過（待改，改完可過）** | 照六條標準核：版面、數字卡呈現、來源標示（底據有出處）對辦；§3 排產包項數同 §8 逐項數全部對得返（N1 18、N5 12、Q3 12、N9 12…）。**但標準二（狀態字眼要齊要準）有一格硬傷：§2 數字卡同 §8 全表 pill 數對唔返** — 卡寫「已有 18／部分 35／冇 107、Phase 1 = 50」，Design 逐粒 pill 數 §8 實得「有 14／部分 45／冇 101、Phase 1 = 49、Phase 已有 = 19」。兩組數必有一組錯，要對返 STAGE2 定版源頭改到一致先俾 SML 睇（SML 一定會逐格數）。另外個別行狀態自相矛盾：#92 AI Skills 標「冇」但 Phase 標「已有」；#34／#51／#52／#74 標「部分」但 Phase「已有」兼冇排產包 — 「部分」餘下嗰截冇落點，要定義清楚或者改狀態。小註：Q1／Q4／N3 三包用「—」冇項數，建議加一行註明項數計入邊個包，免俾人以為漏計。 |

## SML 判定
| 日期 | 判定 | comments 原話 |
|---|---|---|
| — | 待 confirm | — |

## 跟進清單
| # | 來源 comment | 改咗未 | 邊版改 |
|---|---|---|---|
| 1 | Design review 2026-12-26：§2 數字卡 vs §8 pill 數對唔返（18/35/107 + P1=50 vs 實數 14/45/101 + P1=49），對返 STAGE2 源頭改到一致 | 未 | — |
| 2 | Design review 2026-12-26：#92（冇+Phase 已有）、#34/#51/#52/#74（部分+Phase 已有+冇包）狀態定義要改齊 | 未 | — |
| 3 | Design review 2026-12-26：Q1／Q4／N3「—」加註項數計入邊包 | 未 | — |
