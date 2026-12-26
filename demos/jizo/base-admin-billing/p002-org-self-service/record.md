# p002-org-self-service — Org 自助層（N10 包）

- 係乜：Organization 自助層 — 組織概覽／Workspaces 管理／成員總覽／Plan 與 Billing 自助。而家呢層靠 CRFX 代開戶，商家自己管唔到；對手（Respond.io Org 層）有，我哋未有。
- 現行版本：v1 — https://crfxtech.github.io/crfx-jetty/demos/jizo/base-admin-billing/p002-org-self-service/v1/
- 來源底據：排產表 N10；Admin 定版（Billing 權限矩陣、二次確認、Audit Log）；046 Phase 表 Org 層容量

## 版本歷史
| 版本 | 日期 | 改咗乜 | 來源 |
|---|---|---|---|
| v1 | 2026-12-26 | 首版草版：左 Org 設定樹（Org 層 + Workspace 層分開）／組織概覽／Workspaces 表（狀態・成員・用量條）／Plan 與 Billing 自助（AI 點數・credit 餘額・出單）／危險區（二次確認+Audit 註明） | 總部直出（SML 加速令：今日 mockup 衝刺） |

## Design review
| 日期 | 對邊版 | 結果 |
|---|---|---|
| 2026-12-26 | v1 | **過關 ✅（快線，判方向）** — Org 層／Workspace 層分開，Plan 與 Billing 自助對返 Admin 定版（透支上限 HK$0・警告線 HK$200・逐項標價），危險區有二次確認 + Audit Log 註明。放行俾 SML。 |

## SML 判定
| 日期 | 判定 | 原話 |
|---|---|---|
| — | 待 SML 睇版 | — |

## 跟進清單
| # | 來源 comment | 改咗未 | 邊版改 |
|---|---|---|---|
| — | 暫時冇 | — | — |
| R1 | SML 2026-12-26 13:07 裁決 + 總部覆核：本版屬趕工直出貨，視覺水準未過新標準，列入重做。重做路線：先圖後碼線 — 總部出圖 brief → 兔哥出圖 → SML confirm 圖 → 起 HTML | 未改 | — |
