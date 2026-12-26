# f049-segments-builder — Segments Builder（N12 包）

- 係乜：多條件 AND/OR segment builder — 補 #49 Segments 而家得單層 AND 嗰個深度缺口（深度覆核標「大執」）。人數預覽分開顯示 符合／可 send／已剔除；未有事件源嘅欄位（訂單次數等）響 builder 標明「等邊個源」，唔扮有。
- 現行版本：v1 — https://crfxtech.github.io/crfx-jetty/demos/jizo/m3-minicdp/f049-segments-builder/v1/
- 來源底據：STAGE2 #49；排產表 N12；深度覆核 docs/stage2-depth-reaudit-20261226.md（#49／#67 大執）

## 版本歷史
| 版本 | 日期 | 改咗乜 | 來源 |
|---|---|---|---|
| v1 | 2026-12-26 | 首版草版：左段清單（預設段+自建段）／條件組 AND・OR 切換／排除組／行為欄位 disabled 標明等事件源／人數預覽三格（符合・可 send・已剔除） | 總部直出（SML 加速令：今日 mockup 衝刺，草版判方向） |

## Design review
| 日期 | 對邊版 | 結果 |
|---|---|---|
| 2026-12-26 | v1 | **過關 ✅（快線，判方向）** — AND/OR 條件組 + 排除組齊；未有源嘅欄位（訂單次數）disabled 兼標明等 Orders/Shopify 事件源，冇扮有；人數預覽三格（符合 1,284／可 send 1,031／已剔除 253）數字自洽。放行俾 SML。 |

## SML 判定
| 日期 | 判定 | 原話 |
|---|---|---|
| — | 待 SML 睇版 | — |

## 跟進清單
| # | 來源 comment | 改咗未 | 邊版改 |
|---|---|---|---|
| — | 暫時冇 | — | — |
| R1 | SML 2026-12-26 13:07 裁決 + 總部覆核：本版屬趕工直出貨，視覺水準未過新標準，列入重做。重做路線：先圖後碼線 — 總部出圖 brief → 兔哥出圖 → SML confirm 圖 → 起 HTML | 未改 | — |
