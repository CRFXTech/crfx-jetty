# f112-reports-pack — Reports 三份 + 分派審計（N9 包）

- 係乜：Reports 先行三份（回覆時間／解決時間／指派）+ 分派審計 log — 補深度覆核大執 #111 Dashboard（得 overdue 一卡）同 #35 分派審計 log 缺口。KPI 卡帶上一期間比較（#122）。
- 現行版本：v1 — https://crfxtech.github.io/crfx-jetty/demos/jizo/base-reports/f112-reports-pack/v1/
- 來源底據：STAGE2 #111/#112/#35/#122；排產表 N9；Respond.io R09/R10 深度對照
- 註：folder 用新基本盤類 `base-reports`（原結構六類未包 Reports）— 已響 record 標明，等 Design／SOP 下次修訂嗰陣一齊入冊。

## 版本歷史
| 版本 | 日期 | 改咗乜 | 來源 |
|---|---|---|---|
| v1 | 2026-12-26 | 首版草版：KPI 四卡（連上期比較）／三份報告 tab／回覆時間分桶表（FRT 定義註明）／分派審計 log 三行範例（自動・人手・系統回收） | 總部直出（SML 加速令：今日 mockup 衝刺） |

## Design review
| 日期 | 對邊版 | 結果 |
|---|---|---|
| 2026-12-26 | v1 | **過關 ✅（快線，判方向）** — KPI 四卡連上期比較、FRT 定義註明、分派審計 log 三種來源（自動／人手／系統）齊。跟進兩項見清單。放行俾 SML。 |

## SML 判定
| 日期 | 判定 | 原話 |
|---|---|---|
| — | 待 SML 睇版 | — |

## 跟進清單
| # | 來源 comment | 改咗未 | 邊版改 |
|---|---|---|---|
| 1 | Design v1 review：審計 log 範例出現內部測試帳名「qa-owner@」— 範例資料要換商家語境名，唔好用內部 QA 名 | 未改 | 下一版 |
| 2 | Design v1 review：頁腳有內部參照字眼（「006 已定版」「補 #35…160 表 P1」）— 正式版清走 | 未改 | 正式版 |
