# f060-template-editor — 範本 Editor（N2 包）

- 係乜：範本建立／編輯器 — 補深度覆核兩格大執：#56「標準範本建立」名不副實（live 建立路徑只支援 BODY）、#60 editor+手機預覽未齊。呢版畫齊 Header（文/圖/片）／Body 變數+example／Footer／Buttons（Quick Reply・URL・Call）+ 即時手機預覽 + 送審預檢提示。
- 現行版本：v1 — https://crfxtech.github.io/crfx-jetty/demos/jizo/base-templates/f060-template-editor/v1/
- 來源底據：STAGE2 #56/#60；排產表 N2（P8 組成升級）；深度覆核 docs/stage2-depth-reaudit-20261226.md

## 版本歷史
| 版本 | 日期 | 改咗乜 | 來源 |
|---|---|---|---|
| v1 | 2026-12-26 | 首版草版：基本（名/語言/類別）／Header 四揀／Body 變數+example 逐格／Footer／Buttons 四行開關／手機預覽連 example 渲染／預檢警告條 | 總部直出（SML 加速令：今日 mockup 衝刺） |

## Design review
| 日期 | 對邊版 | 結果 |
|---|---|---|
| 2026-12-26 | v1 | **過關 ✅（快線，判方向）** — Header（冇／文字／圖片／影片）／Body 變數 + example 逐格／Footer／Buttons 齊，手機預覽用 example 值即時渲染，送審預檢提示有齊。放行俾 SML。 |

## SML 判定
| 日期 | 判定 | 原話 |
|---|---|---|
| — | 待 SML 睇版 | — |

## 跟進清單
| # | 來源 comment | 改咗未 | 邊版改 |
|---|---|---|---|
| 1 | Design v1 review：頁頂副題有內部編號字眼（#56／#60 深度缺口）同「草版 v1」框架字眼 — 俾 SML 睇版冇問題，正式版要清走，唔好入產品畫面 | 未改 | 正式版 |
| R1 | SML 2026-12-26 13:07 裁決 + 總部覆核：本版屬趕工直出貨，視覺水準未過新標準，列入重做。重做路線：底圖線 — 跟 Respond.io 範本庫底圖 R14 起版（討伐現場主理） | 未改 | — |
