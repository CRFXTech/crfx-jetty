# Record — Contacts（第 2 區）修版 mockup

判讀正本：docs/zone-comparison-contacts-thread056-20261227.md（Design 已驗收）。報數：格局差距 5 格 + 非共用 element 2 格；未接功能 4 項另欄（21 屬性 UI／Contact 級 Labels UI／Smart list builder／合併 study），唔入版面差距數。

## v1（2026-12-27）
- View 1 清單：左樹（頂搜尋 → GROUP 渠道同步組 → LIST「+」+ 6 張 [Template] 種子 + Smart list 預留位，冇假條件卡）／工具列一行（搜尋 + More actions + Manage properties 次掣 + Create new contact 主掣）／狀態行分開一層（總數 + Default view ▾ + Advanced filters + Columns ▾）／表格預設核心欄（Name/Email/Phone/Lifecycle stage/Labels/Lists），Labels 只畫 Contact 級嗰份
- View 2 空態：置中引導 + Import/Create 雙掣（共用組件，冇抄本尊圓掣配色）
- View 3 Manage properties：左類型篩／主區列表（系統 vs 自訂、可刪與否）／Drawer 編輯骨 + 「此變更套用於聯絡人檔案」標示 — **本尊圖冇開到呢面，照 findings 文字出・【未驗】**
- 示例行只示範欄位同密度，唔係真客資料
- QA：1440 闊渲染無 overflow（sw=cw=1425）
- 狀態：交 Design 驗收
- 並排對照圖：等我哋 Contacts 真 live 圖（舊 port 殼真樣）到手先組裝 — live 圖提取同 Inbox 同一個阻滯（browser 交唔到圖檔），已報總部

## 次序變更（2026-12-27 12:12，總部定）
- Contacts 修版改新流程：**先 wireframe 俾 SML 拍板，拍咗先套 token 起 hi-fi**
- v1 hi-fi 係舊次序產物 — 唔刪，留做之後 hi-fi 既底稿參考；眼前交付 = wireframe 先行
- Wireframe v1：灰階線框，三畫面（清單／空態／Manage properties【未驗】）+ 每畫面 flow 行 + 拍板點 4 項；狀態：交 Design → SML 拍板

## Design 驗收（2026-12-27 12:14）
- v1 hi-fi：結構 PASS，做內部草稿（唔直接上 SML）；wireframe 已出（見上），SML 拍咗先返嚟對 v1 做 hi-fi 準版
- Hi-fi 嗰轉先執 2 點（記低，唔使即改）：① View 3 Drawer 提示框米黃底撞 Token Lock → 改全域共用 Alert 底色 ② View 1 主區頁頭「GROUPS／Contacts」同左欄標題重複 → 主區頁頭改用揀中既 group/list 名

## 對照圖組裝 v1（2026-12-27）
- 右圖 = 生產線代影 live-contacts-list_1512.png（Zion 01-Inbox `1HkLeO73OsUNEUlZAuwzh5fMCnoIUy3CU`)；圖說 ?v=20261227-bcast-seg
- 標記：格局 5 格 + 非共用 2 格 + 未接 4 項另欄；右欄詳細面本尊未覆蓋部分唔標已對齊
- 路徑：contacts/compare-v1/；狀態：交 Design 驗收

## SML 裁決（2026-12-27 13:09）：退回
- SML 原話：「你個版本根本未有改到，同舊的一樣。你比較一下 respond.io 佢地的樣，差好多！」
- wireframe v1 + hi-fi v1 唔再係候選版（留檔做調查對照，唔刪）
- 事實交代已出（三格：貨分工／改法問題／冇跟 respond.io 實樣對）；重做等 PM 調查 + Design 重做 brief，主底改用 respond.io 實樣

## 重做（2026-12-27 13:12 brief：respond.io 主骨）
- Brief 正本：Zion Gen-Packs `11NH7LiA3X_OuKxMZmp_5x2WzvxyxNqFT`；骨 = 海獺師傅第 31 輪判讀
- Wireframe v2：主骨 respond.io（單一 Filter/Search Bar + 企業級主表 + 右 Detail Drawer 唔跳頁 + Manage Properties 表頭入口 + 詳情四分區）；證據級別逐格標（R05 實證 vs 一般認識・待補影）；清單欄序/批次密度唔估，等 Step 0 補影
- 驗收加硬：hi-fi 後 Design 拎 respond.io 真截圖逐格並排對
- 狀態：交 Design 驗 → SML 拍 → 先套皮

## Wireframe v3 定稿（2026-12-27 13:16，照 RC01–RC21 實證）
- Step 0 證據到（respondio/06-contacts-list-evidence-RC.md）；v2 → v3 改 6 格：窄 panel+4 icon tab／14 欄+Name 釘左／篩選雙軌／批次列照實證（Add to List 標【我哋加既】）／••• 得兩項／Add contact 照常 + 空態 RC20
- 階段名用我哋 7 種子，唔抄本尊
- 狀態：交 Design 驗 → 連圖俾 SML 拍（拍板點更新 4 項）

## 緊急煞停（2026-12-27 13:20 SML 更正）
- Contacts 新 layout 已照 SML × Gemini 夾嗰套改好（live 現行版：左樹 GROUP+LISTS/SEGMENTS、工具列 Manage properties/Import CSV/Create contact、Contact/Channels/Tags/Status/Last Active 表、右 Quick Add/Import rail）
- Wireframe v3 → hi-fi 線煞停，唔照第 31 輪 brief 重砌；v2/v3 留檔做對帳材料
- 等 Design 對帳（新 Gemini 對話 + live 現行版 vs brief）結果：已做到剔走，淨返真未有先做

## 對帳完成（2026-12-27 13:24）
- 對帳全文：Zion `1nXRJokzqSr1d0cURHfumld4hxKlhLIHh`（contacts-reconciliation-20261227.md)
- SML × Gemini 定案嗰套已覆蓋 brief 大部分 → Step 1 換骨作廢；wireframe v2/v3（14 欄/RC 批次列等）同定案衝突，唔用，泊住留 record
- 淨返細項（等 Design 細 brief 先開工）：Manage Properties 欄位頁（照 R05)、Advanced filters 條件 builder（接 N12、UI 合約先）
- 詳情互動/批次清單等 SML 定；Step 3 接線歸生產線

## 對帳更正（2026-12-27 13:24 補影實證）
- 殼已 live（A9 收口），但 Contacts 內容區仍係舊卡片式 — 定案嗰套未入 live（更正 13:20 嗰句既理解）
- 淨返既工 = 生產線照定案 mockup（SML × Gemini 嗰張）起版：分組欄/工具列/7 欄表/右 rail；兔哥唔使再畫 mockup，唔照 brief/RC 出圖
- Design 照定案驗收
