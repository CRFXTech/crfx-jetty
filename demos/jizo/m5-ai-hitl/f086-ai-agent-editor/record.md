# f086-ai-agent-editor — N1 AI Agent 編輯器 Mockup

- 係乜：AI Agent 編輯器（N1 骨幹）— Agent 清單／編輯器／發布前檢查 3 格；編輯器賣點 = 資料來源優先序（知識庫 → Instructions → 冇就明講）、Skills 逐項點數定價 + 逐項開關、測試對話逐條回覆標出處。
- 現行版本：v1 已上架（2026-12-26，兔哥線生成 → 討伐現場檔案級 QA → Design review 中）
- 路徑：https://crfxtech.github.io/crfx-jetty/demos/jizo/m5-ai-hitl/f086-ai-agent-editor/v1/
- 來源：Gemini（Samuel Lai Plus）對話 https://gemini.google.com/u/3/app/2b08e1bb44a28819?pageId=none ；全份 code 經 Export to Docs 攞返（Doc 1328afNnoUNLFoTwQ4naqMQIyXQ4OcBJD0jKb_zgG8Z4，share johnlai1230）；正本入 Zion 02-CRFX Design 庫 02-Product-Mockups/jizo/m5-ai-hitl
- QA 證據：1280 渲染截圖 6 張（清單／編輯器 Instructions／知識來源／Skills／行為與安全／發布前檢查）入 Zion 同一 folder（review-shots），本地副本 workspace/layout-html/n1-ai-agent-editor/v1/review-shots/

## 版本歷史
| 版本 | 日期 | 改咗乜 | 來源 |
|---|---|---|---|
| v1 | 2026-12-26 | 首版：3 格畫面一個 HTML、頂部 tab 切換、坐入 L1 左 rail 收起態殼（56px）；產品名未定版 — logo 位幾何 mark + CRFX 細字中性佔位，全檔冇 Jizo 字樣（grep 0）；檔案 45,140 bytes／1,414 行（Gemini 自報 743 行與實測不符，以實測為準；Docs 匯出會將每行隔空一行，行數約為自報兩倍，L1 同樣情況） | gen pack docs/gen-pack-n1-ai-agent-editor-20261226.md（Product 總部） |

## 討伐現場 QA（2026-12-26，檔案級）
| 格 | 結果 |
|---|---|
| Agent 清單 | 跟：卡片（名／狀態 pill 已發布・草稿／使用模型／本月 Credit 用量，標示範價）+「新增 Agent」掣；範例 Agent 售前諮詢、售後支援 |
| 編輯器・Instructions | 跟：大 textarea（角色／語氣／規則，茶餐廳・網店客服口吻）+「資料來源優先序（固定生效）」卡顯眼置頂（①知識庫 → ②Instructions 內資料 → ③冇資料就明講冇，唔准估） |
| 編輯器・知識來源 | 跟：已掛 KB 文件清單（名／段數／狀態）+「未有知識庫」空狀態格，格內有 AI 明講冇知識庫、唔准估既句子 |
| 編輯器・Skills | 跟：逐項列（建議回覆草稿 2 點/次／對話摘要 3 點/次／自動回覆 5 點/次，全標「示範價」）+ 每項獨立開關 |
| 編輯器・行為與安全 | 跟：身份披露開關 ON（文案「AI 回覆會表明身份 + 講明點搵真人」）、真人接手即停 AI 開關、超範圍轉真人規則區 |
| 測試對話欄 | 跟：每條 AI 回覆下方有來源標籤，三種齊（來源：知識庫第 4 段／來源：Instructions／來源：冇資料） |
| 發布前檢查 | 跟：清單式（身份披露已開 ✓／知識來源已掛 ✓／測試對話已跑 ⚠ 未跑）+ 發布掣（骨架） |
| 共通 | 1280 渲染 3 格 + 編輯器 4 子頁全部無 overflow（scrollWidth=1280）；rail 56px 實測；字型 Space Grotesk + Inter、主色 #2f72f6、底 #f6f7f9；範例內容全標「示例數據／placeholder」 |
| 未跟（v1 已知，草版判方向範圍外） | 測試對話輸入未接真回覆邏輯（預載對話判出處用）；發布掣只彈提示、冇後端；清單頁同檢查頁內容偏短（900px 視窗下半部留白）；未畫 Billing 頁／KB 管理頁本身（pack 明文唔使畫） |

## Design review
| 日期 | 結果 | 意見 |
|---|---|---|
| 2026-12-26 | **v1 過關 ✅（快線，判方向）** | Design 獨立驗證（CDP 逐格切換截圖）：3 格齊（Agent 清單卡連狀態/模型/Credit 用量標示範價／編輯器 4 子頁／發布前檢查清單連 ✓/⚠ 狀態）；賣點三格實睇齊 — ①資料來源優先序卡置頂（知識庫 → Instructions → 冇就明講，核心規則徽章）②Skills 逐項標價（2/3/5 點/次，標示範價）+ 每項獨立開關 ③測試欄三種出處標籤齊（知識庫第 4 段／Instructions／冇資料），AI 回覆標明示例；坐入 L1 rail 殼、1280 無 overflow、產品名 grep = 0。record 既「未跟」（測試未接真邏輯、發布掣無後端、兩頁偏短）屬草版範圍外、已如實申報，唔計錯項。放行俾 SML。 |

## SML 判定
| 日期 | 判定 | comments 原話 |
|---|---|---|
| — | — | — |

## 跟進清單
| # | 來源 comment | 改咗未 | 邊版改 |
|---|---|---|---|
| — | （未有） | — | — |
| R1 | SML 2026-12-26 13:07 裁決 + 總部覆核：本版屬趕工直出貨，視覺水準未過新標準，列入重做。重做路線：底圖線 — 跟 Respond.io AI Agent 底圖 R11 1:1 起版（討伐現場主理） | 未改 | — |
