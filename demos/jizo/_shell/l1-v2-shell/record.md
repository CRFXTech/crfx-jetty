# l1-v2-shell — L1 v2 換殼 Mockup

- 係乜：Jizo Console v2 版面殼 — 新導航／設定架構／Org 層容量，後端已 live 引擎（031／票務／CRM／Broadcast）原封接入（方案乙「換殼唔換引擎」）。第一件正式行 demo site 新流程嘅貨。
- 現行版本：v1 已上架（2026-12-26，兔哥線生成 → 討伐現場檔案級 QA → Design review 中）
- 路徑：https://crfxtech.github.io/crfx-jetty/demos/jizo/_shell/l1-v2-shell/v1/
- 來源：Gemini（Samuel Lai Plus）對話 https://gemini.google.com/u/3/app/046857a3672255d0?pageId=none ；全份 code 經 Export to Docs 攞返（Doc 1ooU2sP1WTipjsTO40bBrEL5oo56wpb9PuMj_Xeprvlc，share johnlai1230）；正本入 Zion 02-CRFX Design 庫 02-Product-Mockups/jizo/_shell
- QA 證據：1280 渲染截圖 6 張（5 格 + rail 展開態）入 Zion 同一 folder（review-shots），本地副本 workspace/layout-html/l1-v2-shell/v1/review-shots/

## 版本歷史
| 版本 | 日期 | 改咗乜 | 來源 |
|---|---|---|---|
| v1 | 2026-12-26 | 首版：5 格畫面（Dashboard／Inbox／Settings 雙層／Cases／Templates）一個 HTML、頂部 tab 切換、左 rail 56px 收起（預設）／200px 展開；產品名未定版 — logo 位幾何 mark + CRFX 細字中性佔位，全檔冇 Jizo 字樣（grep 0）；檔案 50,710 bytes／1,619 行（Gemini 自報 792 行／約 25 KB 與實測不符，以實測為準） | gen pack docs/gen-pack-l1-v2-shell-20261226.md（Product 總部） |

## 討伐現場 QA（2026-12-26，檔案級）
| 格 | 結果 |
|---|---|
| Dashboard | 跟：4 KPI 卡（待處理對話／未分派／Overdue 票／今日新對話）+ Broadcast 最近表現卡 + AI 用量卡（餘額標示例數據） |
| Inbox | 跟：三欄（清單搜尋+All/Unread/Assigned pill／對話 stream／右客戶欄 300px 連渠道 pill、欄位、Tags）；範例為香港中小企情境（茶餐廳訂座／網店問價） |
| Settings | 跟：Org 層（組織名／成員總覽／Plan・Billing 入口）+ Workspace 設定樹 7 項，內容示範為渠道連接（WhatsApp／FB／IG 狀態卡） |
| Cases | 跟：四格統計（Open／In Progress／Resolved／Closed）+ 六欄表（編號／客人／標題／狀態 pill／負責人／SLA 剩餘） |
| Templates | 跟：清單（名／語言／類別／審批狀態 pill）+ 右手機預覽，㩒行換預覽 |
| 共通 | 1280 渲染 5 格全部無 overflow（scrollWidth=1280）；rail 收起 56px 實測、展開 200px 實測、CRFX 品牌字展開態顯示；字型 Space Grotesk + Inter、主色 #2f72f6、底 #f6f7f9；範例數字／人名全標「示例數據／Placeholder data」 |
| 未跟（v1 已知，草版判方向範圍外） | Inbox 搜尋未接 filter、對話回覆唔留存；Settings 非渠道頁未有獨立表單畫面；Cases 未有篩選／搜尋／詳情抽屜；Templates 未有變數／header／掣元件同審批拒絕原因；各格內容高度偏短（900px 視窗下半部留白） |

## Design review
| 日期 | 結果 | 意見 |
|---|---|---|
| 2026-12-26 | **v1 過關 ✅（快線，判方向）** | Design 独立驗證（CDP 逐格㩒 tab 截圖）：5 格齊（Dashboard KPI 4 卡 + Broadcast/AI 用量卡／Inbox 三欄連渠道 pill + 右客戶欄／Settings 雙層 Org+Workspace 樹 + 渠道狀態卡／Cases 四格統計 + 六欄表連 SLA／Templates 清單 + 手機預覽）；1280 無 overflow（scrollWidth=clientWidth=1280）；rail 收起 56／展開 200 兩態實測行到，展開態有 CRFX 字樣 + 用戶卡；CI 色/字型對版；範例數據全標示例；產品名 grep = 0（連正文 innerText 核實）。record 既「未跟」清單（互動接線、內容偏短等）屬草版範圍外、已如實申報，照單全收做下一版範圍，唔計錯項。放行俾 SML。 |

## SML 判定
| 日期 | 判定 | comments 原話 |
|---|---|---|
| 2026-12-26 13:07 | ❌ 唔收貨 | 「mockup 好難睇! 有無搵免哥? 太唔專業喇! 我地之前個個都靚好多! 你呢個太難睇, 唔得. ! 一次過做太多, 所以唔得? HTML似唔乎唔 work, 先俾個 img, confirm 左再做. 唔單單係功能, 仲要有靚 UI! 你個 template 太唔好睇喇. 如果真係唔得, 就直接跟 responsd.io 一樣, 要改我地原素.」（「免哥」指兔哥）— 新流程：先圖後碼（圖經兔哥 Gemini 生成、SML confirm 先起 HTML）；UI 做唔到水準就直接跟 respond.io UI 換我哋元素 |


**退回原因（定性）**：視覺水準唔達標 — 唔係功能問題（功能格已逐格驗齊）。Design review 放行咗一個視覺唔達標嘅版面，Design 已認呢個缺口並改用新 review 尺（加視覺對照閘）。重做行「先圖後碼」新流程。

## 跟進清單
| # | 來源 comment | 改咗未 | 邊版改 |
|---|---|---|---|
| — | （未有） | — | — |
