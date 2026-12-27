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
