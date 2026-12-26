# p001-stage2-full-plan — Jizo 全盤計劃 Presentation

- 係乜：俾 SML 睇嘅全盤計劃 presentation — 定位定版、160 項功能次序全表（逐項 Phase + 排產包）、Mockup 次序表、Workflow demo 場景、10 條 Scenario 對照、Design 專業標準。
- 現行版本：v2 — https://crfxtech.github.io/crfx-jetty/demos/jizo/_plan/p001-stage2-full-plan/v2/
- 來源底據：STAGE2 定版 160 項（Research）+ 排產表 20261226（Product 總部）

## 版本歷史
| 版本 | 日期 | 改咗乜 | 來源 |
|---|---|---|---|
| v1 | 2026-12-26 | 首版上架；同日照 folder structure 定版搬入 jizo/_plan/（舊路徑留 redirect） | Product 總部 |
| v2 | 2026-12-26 | 照 Design review 修正：全表狀態／Phase 改跟 FINAL 原文（生成器首字判定 + 程式一致性 gate，pill 實數 18/35/107、Phase 50/52/40/18）；#92 Phase 改返「1（骨幹）/2（齊目錄）」；#34/#51/#52/#74 狀態改返「有」+ 標已交付 port；Q1/Q4/N3「—」加註計入邊包 | Product 總部 |

## Design review
| 日期 | 結果 | 意見 |
|---|---|---|
| 2026-12-26 | **v1 唔過（小修）** | §2 數字卡（有 18／部分 35／冇 107、Phase 1 = 50）同 §8 全表 pill 實數（有 14／部分 45／冇 101、Phase 1 = 49、已有 = 19）唔一致 — 要對返 STAGE2 定版源頭改到一致；#92 標「冇」但 Phase「已有」；#34/#51/#52/#74 標「部分」但 Phase「已有」兼冇排產包落點；Q1/Q4/N3 項數「—」要加註計入邊包 |

> 證據截圖（Zion Design 資料庫）：Design/02-Product-Mockups/jizo/_plan/p001-v1-review-shot-top.png（Drive ID 1IOmluK22mLvmAfQodvjrjx4NMXCvfTbE）
| 2026-12-26 | **v2 過關 ✅** | Design 照上次同一方法逐粒重數 v2：狀態 有 18／部分 35／冇 107；Phase 1 = 49 + #92「1（骨幹）/2（齊目錄）」= 50、Phase 2 = 52、Phase 3 = 40、已有 = 18，總數 160 — 同 §2 數字卡同 FINAL 原文全部一致。#34/#51/#52/#74 已改「有」+ 包格標已交付 port（006/038/031）；Q1/Q4/N3 三行註已加齊（唔佔 160 編號、計入邊包寫明）。上次 4 條跟進全部改齊，放行俾 SML。 |

## SML 判定
| 日期 | 判定 | comments 原話 |
|---|---|---|
| — | 等 SML 睇版（Design v2 已過關 2026-12-26） | — |

## 跟進清單
| # | 來源 comment | 改咗未 | 邊版改 |
|---|---|---|---|
| 1 | 全表 pill 數同數字卡唔一致（Design 逐粒數） | ✅ 改咗 — 根因係生成器用全字比對，「有（006）」等帶註腳狀態被誤判做「部分」；改首字判定重出 + 加程式 gate 逐粒核實 = 18/35/107、Phase 50/52/40/18，同 FINAL 原文一致（Design v2 已重數驗證） | v2 |
| 2 | #92 標「冇」但 Phase「已有」 | ✅ 改咗 — Phase 改返 FINAL 原文「Phase 1（骨幹）／2（齊目錄）」 | v2 |
| 3 | #34/#51/#52/#74「部分」+「已有」+冇落點 | ✅ 改咗 — 狀態改返「有」，包格標明已交付 port（#34=006、#51/#52=038、#74=031） | v2 |
| 4 | Q1/Q4/N3 項數「—」冇註 | ✅ 改咗 — 三行加註：Q1 計入 N1 前置、Q4 計入 Q3 橫切守衛、N3 計入 Phase 1，全部唔佔 160 編號 | v2 |
