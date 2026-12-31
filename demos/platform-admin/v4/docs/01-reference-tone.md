# Reference MD — Platform Admin 視覺 Tone 正本

- 來源：SML 提供既參考 mockup `CRFX_Platform_Admin_Mockup_v1.0.html`（Tenants 總覽頁）+ 截圖
- 用法：呢份係 **tone 正本**；同參考 HTML 實物打架嗰陣，以 HTML 為準。內容（欄位／頁面）唔喺呢份，睇 Spec MD。

## 一句講晒個 tone

深 slate 營運後台：近黑藍灰側欄 + 深灰頂帶 + 白工具列 + 淺灰內容區 + 純白卡／表；資訊密度高、字細而齊、狀態用細 pill 同點講晒；專業、克制、冇裝飾性元素。

## 色板（照參考 HTML 實值）

- 側欄底：`#0f172a`（slate-900）；側欄內次層／hover：`#1e293b`（slate-800）
- 頂帶（Platform Control strip）：深 slate（同側欄同族、略淺一階，照 HTML 實物）
- 內容區底：`#f8fafc`／`#f9fafb`；卡同表：純白 `#ffffff`
- Hairline 邊：`#e2e8f0`／`#e5e7eb`
- 文字：主 `#0f172a`／`#1e293b`；次 `#475569`／`#64748b`；淡 `#94a3b8`；側欄淡字 `#cbd5e1`
- 主色（掣／連結／進度 bar／選中態）：藍 `#2f72f6`（同 CRFX 品牌藍）；淺藍 tint `#eef4ff`、亮藍點綴 `#93c5fd`
- 狀態色：正常綠 `#34d399`（底 tint `#ecfdf5`）；警告琥珀 `#d97706`／`#b45309`（tint `#fffbeb`／`#fef3c7`）；危險紅 `#dc2626`（tint `#fef2f2`／`#fecaca`）
- 側欄底部 SRE Health 卡：半透明深色卡（slate-800 底 + 細字燈號）

## 字體

- 正文／介面：**Inter**
- 標題／KPI 大數字：**Space Grotesk**
- 編號／帳目數字／ID 類：**ui-monospace**（等寬）
- 字級整體偏細（表格正文約 13px 嗰種密度），標題先放大；唔好用大字做裝飾

## 版面骨架（每頁共通、照參考 HTML）

1. **左側欄（約 244px、深 slate、成高）**：頂 = CRFX logo mark + 「CRFX / Platform Admin」；中 = 導航 10 項（icon + 字、選中項淺色底 pill、Tenants 嗰項右邊有 count badge）；底 = Platform SRE Health 卡 + Super Admin Session（頭像 + 名 + email）
2. **頂帶**：置中細字「CRFX PLATFORM CONTROL」+ pill「SUPER ADMIN • CONTROL PLANE」
3. **白工具列**：左 = 全域健康狀態（綠點 + 「All Services: Healthy (…)」）；中 = 全域搜尋框（搜 tenants／owners／WABA numbers／slugs）；右 = Filter 掣、藍色主掣「+ Provision Tenant」、Impersonate Workspace 掣、Alerts (n) 掣、Admin 用戶 chip（頭像 + 名 + role + email）
4. **內容區**：頁標題（Space Grotesk）+ breadcrumb 細字；標題右邊一列頁面動作掣（主掣藍、次掣白底 hairline）
5. **KPI 卡列**（如適用）：白卡、細標籤 + 大數字（Space Grotesk）+ 細註腳／增減；有上限既數加幼 progress bar（藍）
6. **主表**：白卡包住；表頭細灰字；行高密；欄位按 Spec；狀態 = 細 pill（tint 底 + 同色字 + 點）；行尾動作掣組（白底細掣：主動作／Manage 類／Pause 類／「…」選單）；有需要嗰陣加 tab 列（計劃分組嗰種）同 filter dropdown 列

## 元件形狀

- Radius：卡／表容器 8px（大卡可 12px）；掣 6–8px；pill／chip／badge／進度 bar 一律 999px 全圓
- 陰影：近乎冇 — 靠 hairline 分隔；Modal／下拉先有輕陰影
- 掣：主掣藍底白字；次掣白底 hairline + 深字；危險掣紅字／紅 tint；細掣為主（工具列同表行）
- Progress bar：幼（約 6px）、藍、灰軌、圓角；百分比細字喺右
- 狀態 pill：tint 底、同色深字、左邊一個細點；Trial = 琥珀、Suspended = 紅、Active = 綠
- 渠道 icon：WhatsApp 綠 icon、FB／IG 細 icon 照參考頁咁並排
- Modal：白卡置中、標題 + 說明 + 欄位 + Reason 欄（如適用）+ 取消／確認掣（危險確認掣用紅）

## 唔好做既嘢

- 唔好用返 CRFX 租戶 Console 嗰套淺色側欄 tone — 呢套係 Control Area 專用、深色側欄係刻意分開既
- 唔好加漸變、插圖、emoji、裝飾圖案；唔好將密度攤疏扮「現代感」— 呢個 tone 既專業感正正嚟自密度同克制
- 唔好自創第二套狀態色；唔好將 KPI 數字用非等寬以外既花字
