/* CRFX Console — Complete 165-Item Registry, Onboarding 10 + Daily 9 Flow Data & HK SME Sample Data */
window.CRFX_DATA = (function () {
  // Status: live = 已 live, partial = 部分, missing = 未有
  // Exact 165 entries matching 01-full-function-list.md (2026-12-28 verified ★)
  const functions = [
    // §1 帳戶／登記／自助層 (1-11)
    { id: 1, sec: "§1", name: "登入：電郵+6位code／Google／密碼／Tenant ID（現行密碼制）", status: "partial", pri: "P2", route: "auth", sub: "login" },
    { id: 2, sec: "§1", name: "登記表＋consent＋「點知我哋」來源", status: "partial", pri: "P1", route: "auth", sub: "signup" },
    { id: 3, sec: "§1", name: "Onboarding survey（行業/規模/角色/渠道/用途等）→ 落 CRM", status: "missing", pri: "P1", route: "onboarding", sub: "survey" },
    { id: 4, sec: "§1", name: "Survey 答案即生示範機械人＋導覽", status: "missing", pri: "P1", route: "onboarding", sub: "demobot" },
    { id: 5, sec: "§1", name: "免費試用＋trial 剩餘日數 banner", status: "missing", pri: "P1", route: "dashboard", sub: "" },
    { id: 6, sec: "§1", name: "Onboarding checklist（設定進度）", status: "missing", pri: "P1", route: "onboarding", sub: "checklist" },
    { id: 7, sec: "§1", name: "Organization 設定層（帳戶/管理員/安全/多 Workspace）", status: "missing", pri: "P2", route: "settings", sub: "org" },
    { id: 8, sec: "§1", name: "客戶自助揀 plan／訂閱／轉 plan（現行 CRFX 代辦）", status: "missing", pri: "P2", route: "settings", sub: "billing" },
    { id: 9, sec: "§1", name: "結帳前加購（AI 點數/自動化觸發）", status: "missing", pri: "P2", route: "settings", sub: "billing" },
    { id: 10, sec: "§1", name: "計費週期折扣（季/年付）", status: "missing", pri: "P2", route: "settings", sub: "billing" },
    { id: 11, sec: "§1", name: "結帳帳單資料（公司/個人）", status: "missing", pri: "P2", route: "settings", sub: "billing" },

    // §2 連接渠道 (12-25)
    { id: 12, sec: "§2", name: "WhatsApp 連接（全新號碼）", status: "live", pri: "—", route: "channels", sub: "grid" },
    { id: 13, sec: "§2", name: "WhatsApp Coexistence（App 號碼共存；註冊未完成，Meta 個案跟進中）", status: "partial", pri: "P1", route: "channels", sub: "grid" },
    { id: 14, sec: "§2", name: "共用試用號碼（未連號先試玩成個循環）", status: "missing", pri: "P1", route: "channels", sub: "pre" },
    { id: 15, sec: "§2", name: "Instagram 連接 ★（渠道整合未起）", status: "missing", pri: "—", star: true, route: "channels", sub: "grid" },
    { id: 16, sec: "§2", name: "Messenger 連接 ★（渠道整合未起）", status: "missing", pri: "—", star: true, route: "channels", sub: "grid" },
    { id: 17, sec: "§2", name: "TikTok 連接", status: "missing", pri: "P3", route: "channels", sub: "grid" },
    { id: 18, sec: "§2", name: "SMS 多供應商（Twilio/Bird/Vonage/Telnyx/Custom）", status: "missing", pri: "P3", route: "channels", sub: "grid" },
    { id: 19, sec: "§2", name: "Email 多供應商（Google/Gmail/Yahoo/M365/SMTP）", status: "missing", pri: "P3", route: "channels", sub: "grid" },
    { id: 20, sec: "§2", name: "RCS", status: "missing", pri: "P3", route: "channels", sub: "grid" },
    { id: 21, sec: "§2", name: "網站 Live Chat", status: "missing", pri: "P3", route: "channels", sub: "grid" },
    { id: 22, sec: "§2", name: "Telegram／LINE／Viber／WeChat", status: "missing", pri: "P3", route: "channels", sub: "grid" },
    { id: 23, sec: "§2", name: "Custom Channel（自訂渠道接入）", status: "missing", pri: "P3", route: "channels", sub: "grid" },
    { id: 24, sec: "§2", name: "每渠道獨立連接狀態＋狀態字眼統一", status: "partial", pri: "P1", route: "channels", sub: "grid" },
    { id: 25, sec: "§2", name: "連接前好處鋪墊版（好處清單＋兩條路二選一；現版直跳 Meta）", status: "missing", pri: "P1", route: "channels", sub: "pre" },

    // §3 Inbox (26-44)
    { id: 26, sec: "§3", name: "團隊收件匣本體（收發/清單）", status: "live", pri: "—", route: "inbox", sub: "" },
    { id: 27, sec: "§3", name: "視圖：All／Mine／Unassigned／Collaborations", status: "partial", pri: "P1", route: "inbox", sub: "" },
    { id: 28, sec: "§3", name: "自訂收件匣 Custom Inbox（篩選存成視圖，私人/公開/共享）", status: "missing", pri: "P2", route: "inbox", sub: "" },
    { id: 29, sec: "§3", name: "Lifecycle 階段做 inbox 分段", status: "missing", pri: "P2", route: "inbox", sub: "" },
    { id: 30, sec: "§3", name: "排序（Newest/Oldest/Longest Open/Shortest Open）", status: "partial", pri: "P2", route: "inbox", sub: "" },
    { id: 31, sec: "§3", name: "Unreplied 篩選開關", status: "missing", pri: "P1", route: "inbox", sub: "" },
    { id: 32, sec: "§3", name: "進階篩選 drawer（欄位/指派/標籤/渠道/情緒/時間；現有名稱搜尋，冇標籤搜尋）", status: "partial", pri: "P1", route: "inbox", sub: "" },
    { id: 33, sec: "§3", name: "人手指派＋對話頁頭 Assign", status: "live", pri: "—", route: "inbox", sub: "" },
    { id: 34, sec: "§3", name: "自動/輪流指派", status: "live", pri: "—", route: "inbox", sub: "" },
    { id: 35, sec: "§3", name: "指派審計 log（邊個轉俾邊個/來源/時間）", status: "missing", pri: "P1", route: "inbox", sub: "" },
    { id: 36, sec: "§3", name: "Snooze 擱置", status: "live", pri: "—", route: "inbox", sub: "" },
    { id: 37, sec: "§3", name: "內部備註/留言（交接摘要格式）", status: "live", pri: "—", route: "inbox", sub: "" },
    { id: 38, sec: "§3", name: "Closing notes＋分類（設定有）", status: "partial", pri: "P1", route: "inbox", sub: "" },
    { id: 39, sec: "§3", name: "關閉時 AI 情緒標籤（正/中/負＋一句原因）", status: "missing", pri: "P2", route: "inbox", sub: "" },
    { id: 40, sec: "§3", name: "Composer 工具列（emoji/格式/附件/範本/語音；現欠 emoji 掣、語音掣）", status: "partial", pri: "P1", route: "inbox", sub: "" },
    { id: 41, sec: "§3", name: "Snippets 罐頭回覆（/叫出、變數、附件、Topic 分類；種子 Saved replies 4 條已入）", status: "partial", pri: "P1", route: "inbox", sub: "" },
    { id: 42, sec: "§3", name: "在線狀態（啟用/離線/離開）＋離開暫停自動指派（狀態有，聯動未齊）", status: "partial", pri: "P2", route: "inbox", sub: "" },
    { id: 43, sec: "§3", name: "對話時間線系統事件行", status: "missing", pri: "P2", route: "inbox", sub: "" },
    { id: 44, sec: "§3", name: "清單行顯示負責人", status: "missing", pri: "P1", route: "inbox", sub: "" },

    // §4 Contacts (45-55)
    { id: 45, sec: "§4", name: "聯絡人列表＋完整欄位", status: "live", pri: "—", route: "contacts", sub: "list" },
    { id: 46, sec: "§4", name: "自訂欄位管理（Name/Field ID/類型/可見性）", status: "partial", pri: "P1", route: "contacts", sub: "fields" },
    { id: 47, sec: "§4", name: "聯絡人屬性（俾規則/broadcast 分眾用；種子屬性 21 已入）", status: "partial", pri: "P1", route: "contacts", sub: "attrs" },
    { id: 48, sec: "§4", name: "標籤管理", status: "live", pri: "—", route: "contacts", sub: "tags" },
    { id: 49, sec: "§4", name: "Segments 分眾（預設段＋條件自建；現 chips 式）", status: "partial", pri: "P2", route: "contacts", sub: "segments" },
    { id: 50, sec: "§4", name: "聯絡人匯入 CSV（上限 20MB/200,000 行＋mapping 流程）", status: "missing", pri: "P2", route: "contacts", sub: "list" },
    { id: 51, sec: "§4", name: "聯絡人匯出", status: "live", pri: "—", route: "contacts", sub: "list" },
    { id: 52, sec: "§4", name: "聯絡人合併 Merge", status: "live", pri: "—", route: "contacts", sub: "list" },
    { id: 53, sec: "§4", name: "Lifecycle 階段自訂（加階段/Lost 階段）★種子 7 階段已入 live，設定管理 UI 未齊", status: "partial", pri: "P2", star: true, route: "contacts", sub: "lifecycle" },
    { id: 54, sec: "§4", name: "封鎖聯絡人 Block Contact", status: "missing", pri: "P3", route: "contacts", sub: "list" },
    { id: 55, sec: "§4", name: "CRM 登記庫（登記人＋survey profile＋email 跟進）", status: "missing", pri: "P1", route: "contacts", sub: "crm" },

    // §5 範本 (56-65)
    { id: 56, sec: "§5", name: "標準範本建立（標題/內文/頁腳/掣，連限制數字）", status: "live", pri: "—", route: "broadcasts", sub: "tpl_editor" },
    { id: 57, sec: "§5", name: "目錄範本形態", status: "missing", pri: "P2", route: "broadcasts", sub: "tpl_editor" },
    { id: 58, sec: "§5", name: "輪播範本形態（卡 0/5）", status: "missing", pri: "P2", route: "broadcasts", sub: "tpl_editor" },
    { id: 59, sec: "§5", name: "限時優惠範本形態（優惠碼/時區/點擊追蹤）", status: "missing", pri: "P2", route: "broadcasts", sub: "tpl_editor" },
    { id: 60, sec: "§5", name: "範本 editor＋高像真手機預覽（picker 有，editor 預覽未到像真度）", status: "partial", pri: "P1", route: "broadcasts", sub: "tpl_editor" },
    { id: 61, sec: "§5", name: "變數系統（具名＋位置式）", status: "partial", pri: "P1", route: "broadcasts", sub: "tpl_editor" },
    { id: 62, sec: "§5", name: "範本 AI 強化（㩒前要標示扣點）", status: "missing", pri: "P2", route: "broadcasts", sub: "tpl_editor" },
    { id: 63, sec: "§5", name: "種子範本包（開戶即有）★15 款已入庫 live", status: "live", pri: "P1", star: true, route: "broadcasts", sub: "templates" },
    { id: 64, sec: "§5", name: "範本庫（場景 Script 超市）", status: "missing", pri: "P1", route: "broadcasts", sub: "tpl_library" },
    { id: 65, sec: "§5", name: "互動按鈕訊息（掣上限/種類齊）", status: "missing", pri: "P1", route: "broadcasts", sub: "tpl_editor" },

    // §6 Broadcasts (66-73, 161-162)
    { id: 66, sec: "§6", name: "Broadcast 建立/排程/狀態流", status: "live", pri: "—", route: "broadcasts", sub: "list" },
    { id: 67, sec: "§6", name: "受眾分眾（段/標籤/屬性；進階篩選深化中）", status: "partial", pri: "P1", route: "broadcasts", sub: "composer" },
    { id: 68, sec: "§6", name: "首次引導三步（加自己做測試聯絡人→檢閱範本→先試發）", status: "missing", pri: "P1", route: "broadcasts", sub: "first" },
    { id: 69, sec: "§6", name: "Test Broadcast（trial 都俾試）", status: "missing", pri: "P1", route: "broadcasts", sub: "composer" },
    { id: 70, sec: "§6", name: "發送節奏 Pace（Gradual）", status: "missing", pri: "P2", route: "broadcasts", sub: "composer" },
    { id: 71, sec: "§6", name: "逐人送達報告", status: "live", pri: "—", route: "broadcasts", sub: "list" },
    { id: 72, sec: "§6", name: "退訂處理（STOP/退訂屬性）", status: "live", pri: "—", route: "broadcasts", sub: "unsub" },
    { id: 73, sec: "§6", name: "Broadcast 分析（按渠道/標籤）", status: "partial", pri: "P2", route: "broadcasts", sub: "retarget" },
    { id: 161, sec: "§6", name: "再行銷 Retarget（對睇過/互動過/冇買嘅受眾再出）", status: "missing", pri: "P1", route: "broadcasts", sub: "retarget" },
    { id: 162, sec: "§6", name: "商品瀏覽放棄追蹤（瀏覽冇買 → 事件 → 分群/追擊；依賴事件源）", status: "missing", pri: "P2", route: "broadcasts", sub: "retarget" },

    // §7 Flow Builder／自動化 (74-85)
    { id: 74, sec: "§7", name: "關鍵字規則（fuzzy/完全/包含＋門檻）", status: "live", pri: "—", route: "flows", sub: "rules" },
    { id: 75, sec: "§7", name: "AI 意圖匹配篩選（扣點標示＋信心門檻＋只行最高）", status: "missing", pri: "P2", route: "flows", sub: "rules" },
    { id: 76, sec: "§7", name: "時間/辦公時間篩選＋自動分流", status: "partial", pri: "P1", route: "flows", sub: "hours" },
    { id: 77, sec: "§7", name: "內建規則（Welcome/OOO/Unsubscribe）", status: "partial", pri: "P1", route: "flows", sub: "rules" },
    { id: 78, sec: "§7", name: "規則拖拽重排 priority", status: "missing", pri: "P2", route: "flows", sub: "rules" },
    { id: 79, sec: "§7", name: "Visual Workflow Builder（畫布；容量指標支援 200 步）", status: "missing", pri: "P2", route: "flows", sub: "canvas" },
    { id: 80, sec: "§7", name: "Workflow 步驟目錄（19 步：Assign/Branch/Wait/HTTP…）", status: "missing", pri: "P2", route: "flows", sub: "canvas" },
    { id: 81, sec: "§7", name: "Workflow 範本庫（37 條成流程）", status: "missing", pri: "P2", route: "flows", sub: "templates" },
    { id: 82, sec: "§7", name: "Chatbot builder（節點/版本歷史/記錄）", status: "missing", pri: "P2", route: "flows", sub: "chatbot" },
    { id: 83, sec: "§7", name: "HTTP Request 步驟/觸發（引擎有 webhook action，builder 節點未有）", status: "partial", pri: "P3", route: "flows", sub: "canvas" },
    { id: 84, sec: "§7", name: "預設指令版（訊息規則＋行為開關；設定有，版面難用）", status: "partial", pri: "P1", route: "flows", sub: "defaults" },
    { id: 85, sec: "§7", name: "辦公時間編輯器（逐日/多時段/假期模式）", status: "partial", pri: "P1", route: "flows", sub: "hours" },

    // §8 AI Chatbot (86-110)
    { id: 86, sec: "§8", name: "AI Agent 本體（角色/人格/支援範圍）★本體 + 內置 skills 在場，真 LLM 未接通", status: "partial", pri: "P1", star: true, route: "ai", sub: "agent" },
    { id: 87, sec: "§8", name: "Instructions 骨架（章節＋指引＋字數上限）", status: "missing", pri: "P1", route: "ai", sub: "instructions" },
    { id: 88, sec: "§8", name: "Prompt 範本（成段插入；AI 內容種子未接通，唔當已有）", status: "missing", pri: "P1", route: "ai", sub: "instructions" },
    { id: 89, sec: "§8", name: "Optimize（AI 改寫 instructions，連前後對照）", status: "missing", pri: "P2", route: "ai", sub: "instructions" },
    { id: 90, sec: "§8", name: "KB 來源系統 ★文件上載已 live；連結/sitemap/resync 未有", status: "partial", pri: "P1", star: true, route: "ai", sub: "kb" },
    { id: 91, sec: "§8", name: "KB 來源優先＋fallback 規則", status: "missing", pri: "P1", route: "ai", sub: "kb" },
    { id: 92, sec: "§8", name: "AI Skills（技能卡＋白話規則；內容種子未接通）", status: "missing", pri: "P1", route: "ai", sub: "skills" },
    { id: 93, sec: "§8", name: "Suggested skills（新 agent 起步建議）", status: "missing", pri: "P1", route: "ai", sub: "skills" },
    { id: 94, sec: "§8", name: "Test panel（即試＋出處徽章＋Reset）", status: "missing", pri: "P1", route: "ai", sub: "agent" },
    { id: 95, sec: "§8", name: "Review 把關（AI 檢查＋建議 fix＋套用掣）", status: "missing", pri: "P2", route: "ai", sub: "publish" },
    { id: 96, sec: "§8", name: "Publish 流程＋狀態", status: "missing", pri: "P1", route: "ai", sub: "publish" },
    { id: 97, sec: "§8", name: "預設 AI Agent（新對話自動指派＋撞 workflow 警告）", status: "missing", pri: "P2", route: "ai", sub: "publish" },
    { id: 98, sec: "§8", name: "回覆前等候時間（等客打完先覆）", status: "missing", pri: "P2", route: "ai", sub: "agent" },
    { id: 99, sec: "§8", name: "AI Assist 草擬回覆", status: "missing", pri: "P2", route: "inbox", sub: "" },
    { id: 100, sec: "§8", name: "AI Prompts（Tone/Translate/Spelling/Simplify＋自訂）", status: "missing", pri: "P2", route: "inbox", sub: "" },
    { id: 101, sec: "§8", name: "對話摘要／交接摘要", status: "missing", pri: "P2", route: "inbox", sub: "" },
    { id: 102, sec: "§8", name: "AI 翻譯", status: "missing", pri: "P3", route: "inbox", sub: "" },
    { id: 103, sec: "§8", name: "CX 評分（1–5＋分數寫返 CRM 俾分眾）", status: "missing", pri: "P2", route: "inbox", sub: "" },
    { id: 104, sec: "§8", name: "關閉時情緒分析（計入 Reports）", status: "missing", pri: "P2", route: "analytics", sub: "cx" },
    { id: 105, sec: "§8", name: "語音 AI／通話轉錄＋摘要＋情緒", status: "missing", pri: "P3", route: "analytics", sub: "calls" },
    { id: 106, sec: "§8", name: "Ask AI 問數（自然語言查儀表板）", status: "missing", pri: "P3", route: "analytics", sub: "overview" },
    { id: 107, sec: "§8", name: "AI 點數制＋用量版（credit ledger 設計有，未上 AI 面）", status: "partial", pri: "P1", route: "ai", sub: "credits" },
    { id: 108, sec: "§8", name: "逐項 AI 成本標示（㩒前知扣幾多）", status: "missing", pri: "P1", route: "ai", sub: "credits" },
    { id: 109, sec: "§8", name: "BYOK／自帶 AI（設計已定，未起）", status: "missing", pri: "P2", route: "ai", sub: "byok" },
    { id: 110, sec: "§8", name: "MCP 連接（俾外部 AI 工具連入）", status: "missing", pri: "P3", route: "ai", sub: "byok" },

    // §9 Analytics・Report (111-122, 163, 165)
    { id: 111, sec: "§9", name: "Dashboard 概覽 KPI", status: "partial", pri: "P1", route: "dashboard", sub: "" },
    { id: 112, sec: "§9", name: "客服表現（首次回覆/解決時間＋分桶）", status: "missing", pri: "P2", route: "analytics", sub: "agents" },
    { id: 113, sec: "§9", name: "訊息洞察（方向×類別×送達狀態）", status: "missing", pri: "P2", route: "analytics", sub: "messages" },
    { id: 114, sec: "§9", name: "銷售/Lifecycle 報告", status: "missing", pri: "P2", route: "analytics", sub: "lifecycle" },
    { id: 115, sec: "§9", name: "通話報告", status: "missing", pri: "P3", route: "analytics", sub: "calls" },
    { id: 116, sec: "§9", name: "自動化執行 log（逐動作成功/失敗/略過）", status: "partial", pri: "P2", route: "analytics", sub: "auto_log" },
    { id: 117, sec: "§9", name: "機械人/Agent 分析（節點到達/放棄/版本）", status: "missing", pri: "P3", route: "analytics", sub: "bot" },
    { id: 118, sec: "§9", name: "CX 洞察（主題洞察＋客服員週報連 AI 改善摘要；內部向）", status: "missing", pri: "P2", route: "analytics", sub: "cx" },
    { id: 119, sec: "§9", name: "Leaderboard（頭 10 客服/團隊）", status: "missing", pri: "P3", route: "analytics", sub: "agents" },
    { id: 120, sec: "§9", name: "Broadcast 報告", status: "partial", pri: "P2", route: "analytics", sub: "broadcast" },
    { id: 121, sec: "§9", name: "範例儀表板開關（示例數據預覽）", status: "missing", pri: "P2", route: "analytics", sub: "overview" },
    { id: 122, sec: "§9", name: "每卡下載/匯出＋上一期間比較", status: "missing", pri: "P2", route: "analytics", sub: "overview" },
    { id: 163, sec: "§9", name: "CAPI／ROAS 追蹤報告（廣告歸因＋成效報告面）", status: "missing", pri: "P2", route: "analytics", sub: "capi" },
    { id: 165, sec: "§9", name: "Workspace 週報 email（Weekly Recap 商戶向 digest；同 #118 內部週報分開）", status: "missing", pri: "P2", route: "analytics", sub: "weekly_digest" },

    // §10 Catalog／電商 (123-128)
    { id: 123, sec: "§10", name: "產品目錄（collection/同步）", status: "missing", pri: "P3", route: "catalog", sub: "products" },
    { id: 124, sec: "§10", name: "訂單列表（篩選/匯出）", status: "missing", pri: "P3", route: "catalog", sub: "orders" },
    { id: 125, sec: "§10", name: "結帳/付款閘道整合", status: "missing", pri: "P3", route: "catalog", sub: "payments" },
    { id: 126, sec: "§10", name: "Shopify 整合", status: "missing", pri: "P3", route: "catalog", sub: "integrations" },
    { id: 127, sec: "§10", name: "WooCommerce 整合", status: "missing", pri: "P3", route: "catalog", sub: "integrations" },
    { id: 128, sec: "§10", name: "對話內產品卡/付款連結一鍵發送", status: "missing", pri: "P3", route: "catalog", sub: "payments" },

    // §11 設定／管理／開發者 (129-142, 164)
    { id: 129, sec: "§11", name: "用戶管理＋邀請（角色多選）", status: "live", pri: "—", route: "settings", sub: "users" },
    { id: 130, sec: "§11", name: "角色體系（細粒度角色/限制項；現 3 角色）", status: "partial", pri: "P2", route: "settings", sub: "roles" },
    { id: 131, sec: "§11", name: "團隊管理（團隊做共享/指派單位）", status: "partial", pri: "P2", route: "settings", sub: "teams" },
    { id: 132, sec: "§11", name: "通知矩陣（逐事件×桌面×聲音）", status: "missing", pri: "P2", route: "settings", sub: "notifications" },
    { id: 133, sec: "§11", name: "個人資料/改密碼/介面語言", status: "partial", pri: "P3", route: "settings", sub: "profile" },
    { id: 134, sec: "§11", name: "API 金鑰管理（只顯示一次/撤銷/到期/範圍）", status: "missing", pri: "P3", route: "settings", sub: "api" },
    { id: 135, sec: "§11", name: "API Reference（endpoint 目錄）", status: "missing", pri: "P3", route: "settings", sub: "api_ref" },
    { id: 136, sec: "§11", name: "Webhooks（事件目錄＋傳送 log；入站有，出站未成套）", status: "partial", pri: "P3", route: "settings", sub: "webhooks" },
    { id: 137, sec: "§11", name: "Integrations 目錄（目標 8 項：Shopify/FB/Google Sheet/Woo/WhatsApp Shop/Make/Zendesk/Salesforce）", status: "missing", pri: "P3", route: "settings", sub: "integrations" },
    { id: 138, sec: "§11", name: "Growth Widgets（網站聊天掣/QR）", status: "missing", pri: "P3", route: "settings", sub: "widgets" },
    { id: 139, sec: "§11", name: "Data export（揀資料種類＋非同步通知）", status: "partial", pri: "P2", route: "settings", sub: "export" },
    { id: 140, sec: "§11", name: "Files 檔案庫（訊息/broadcast 共用）", status: "partial", pri: "P2", route: "settings", sub: "files" },
    { id: 141, sec: "§11", name: "安全：2FA ★020 已落地（MFA TOTP 通）", status: "live", pri: "P2", star: true, route: "settings", sub: "security" },
    { id: 142, sec: "§11", name: "安全：SSO／遮罩電話電郵／惡意軟件掃描", status: "missing", pri: "P3", route: "settings", sub: "security" },
    { id: 164, sec: "§11", name: "Login as（Admin Impersonation，連 audit/banner/限制）★已落地 live", status: "live", pri: "P1", star: true, route: "settings", sub: "impersonate" },

    // §12 教學／內容／公開站 (143-154)
    { id: 143, sec: "§12", name: "空狀態教學（inbox 空版教點開始）", status: "missing", pri: "P1", route: "academy", sub: "empty" },
    { id: 144, sec: "§12", name: "引導橫額/教學 modal", status: "missing", pri: "P1", route: "academy", sub: "banners" },
    { id: 145, sec: "§12", name: "學堂/課程（互動 demo 課程）", status: "missing", pri: "P3", route: "academy", sub: "courses" },
    { id: 146, sec: "§12", name: "支援 widget（AI 答＋轉真人）", status: "missing", pri: "P3", route: "academy", sub: "widget" },
    { id: 147, sec: "§12", name: "遊戲化解鎖彈窗", status: "missing", pri: "P3", route: "academy", sub: "unlock" },
    { id: 148, sec: "§12", name: "公開站首頁（現行得 Coming soon）", status: "partial", pri: "P1", route: "public_site", sub: "home" },
    { id: 149, sec: "§12", name: "公開收費頁（plan 表＋加購實價）", status: "missing", pri: "P1", route: "public_site", sub: "pricing" },
    { id: 150, sec: "§12", name: "Compare plans 全表（功能×plan 矩陣）", status: "missing", pri: "P1", route: "public_site", sub: "compare_plans" },
    { id: 151, sec: "§12", name: "FAQ", status: "missing", pri: "P1", route: "public_site", sub: "faq" },
    { id: 152, sec: "§12", name: "免費工具（廣播分數/QR/聊天連結/AI ROI 計算器等）", status: "missing", pri: "P3", route: "public_site", sub: "tools" },
    { id: 153, sec: "§12", name: "Compare 對手比較頁", status: "missing", pri: "P3", route: "public_site", sub: "vs" },
    { id: 154, sec: "§12", name: "產品 mega-menu／整合牆／基建數字", status: "missing", pri: "P2", route: "public_site", sub: "megamenu" },

    // §13 通話／廣告 (155-160)
    { id: 155, sec: "§13", name: "WhatsApp 通話（打入/打出/錄音/下載）", status: "missing", pri: "P3", route: "calls_ads", sub: "calls" },
    { id: 156, sec: "§13", name: "通話價錢計算器", status: "missing", pri: "P3", route: "calls_ads", sub: "calc" },
    { id: 157, sec: "§13", name: "未接來電自動跟進（workflow 範本）", status: "missing", pri: "P3", route: "calls_ads", sub: "missed" },
    { id: 158, sec: "§13", name: "Click-to-WhatsApp 廣告管理", status: "missing", pri: "P3", route: "calls_ads", sub: "ctwa" },
    { id: 159, sec: "§13", name: "TikTok 廣告＋leads 回報", status: "missing", pri: "P3", route: "calls_ads", sub: "tiktok" },
    { id: 160, sec: "§13", name: "Conversions API 事件回傳", status: "missing", pri: "P3", route: "calls_ads", sub: "capi" }
  ];

  // 02-onboarding-steps.md — Part 1: 註冊設定 10 格
  const onboardingSteps = [
    { step: 1, title: "註冊：入 email + 密碼開帳戶", cat: "①", status: "partial", route: "auth", sub: "invite", system: "現行唔係公開自助註冊：Admin 嚮導開 workspace + 發 owner invite，客兌換 + 設密碼 + 驗證（#105 Pass）。MFA 綁定嗰半未驗齊。" },
    { step: 2, title: "開 workspace：入公司名", cat: "②", status: "partial", route: "settings", sub: "org", system: "Admin 嚮導開（唔係客自助㩒完即有），開完佢做 Owner；預設種子跟住入（見第 5 格）。" },
    { step: 3, title: "連 WhatsApp 號：用自己 FB 登入揀自己公司號", cat: "①", status: "partial", route: "channels", sub: "pre", system: "1 號 = 1 workspace、付款喺客自己 Meta。embedded signup 未有，現照 SOP 人手陪行；App 共存未通（Meta 個案 30106467712370246 / error 133010）。" },
    { step: 4, title: "答一條問題：你係邊個行業？", cat: "③", status: "missing", route: "onboarding", sub: "survey", system: "未有 — 行業範本庫起草中；現時只套通用種子，呢格係目標做法。" },
    { step: 5, title: "乜都唔使做（開 workspace 即有）", cat: "②", status: "partial", route: "onboarding", sub: "checklist", system: "數據層 5 樣已入：範本 15 / Lifecycle 7 / Labels 7 / Saved replies 4 / 預設屬性 21。AI 內容包種子未接通（live 0/0/0），部分管理 UI 未齊。" },
    { step: 6, title: "請同事入嚟：入同事 email", cat: "①", status: "live", route: "settings", sub: "users", system: "invite 自動出；兌換 + 驗證 + 重發成鏈已 live（#105 CLOSED Pass）。" },
    { step: 7, title: "俾料 AI：上載 FAQ／價目／政策文件", cat: "①", status: "partial", route: "ai", sub: "kb", system: "檔案上載入 KB 已 live（cap 4.0MB）。貼網址／sitemap／重同步未有；檢索新路 r3 部署中。" },
    { step: 8, title: "揀 AI 語氣同邊界：答兩三條問題", cat: "③", status: "missing", route: "ai", sub: "instructions", system: "未有 — 冇問答即 set 流程；語氣／邊界／轉真人規則及 BYOK 均未起。" },
    { step: 9, title: "第一次群發：揀範本、揀客群、㩒發送", cat: "①", status: "partial", route: "broadcasts", sub: "first", system: "Broadcast 本體已 live。15 款種子需喺客自己 WABA 提交 Meta 審批先發得；追擊 Engine 已 live（互動＋idle 觸發）。" },
    { step: 10, title: "日常用：Inbox 覆客、睇報表", cat: "②", status: "partial", route: "dashboard", sub: "", system: "Inbox／Contacts／Broadcasts 已 live。報表只有 Dashboard KPI + Cases 報告，N9 完整報告及 #165 週報 email 未有。" }
  ];

  // 02-onboarding-steps.md — Part 2: 商戶日常 9 格
  const dailySteps = [
    { step: 1, title: "朝早開工：開 Dashboard 睇昨日盤數", slot: "朝早開工", status: "partial", route: "dashboard", sub: "", system: "KPI 真數已接；Dashboard 未有 Unreplied 卡（現於 Inbox 篩選睇）；#165 朝早自動 recap 未有。" },
    { step: 2, title: "覆客：入 Inbox 覆客", slot: "覆客", status: "partial", route: "inbox", sub: "", system: "Saved replies 種子 4 條 + 自加 ✓。AI 自動覆客真 LLM 未接通，轉真人硬觸發未證已起，現以人手覆為主。" },
    { step: 3, title: "派單：㩒掣分派同事跟進", slot: "派單", status: "live", route: "inbox", sub: "", system: "Assign／Resolve／Reopen 全路已驗 live。" },
    { step: 4, title: "跟進 leads：睇客停喺邊個 Lifecycle 階段", slot: "跟進 leads", status: "partial", route: "contacts", sub: "lifecycle", system: "Lifecycle 7 階段睇板 + 人手轉階段 ✓；冇訂單事件源，自動轉階段未有。" },
    { step: 5, title: "追擊：乜都唔使做", slot: "追擊", status: "live", route: "flows", sub: "canvas", system: "Engine 自動已實證 fired + delivered。觸發為「互動(㩒掣) + idle」；系統分唔到「冇買」。" },
    { step: 6, title: "出廣播：揀範本、揀客群、排時間發", slot: "出廣播", status: "partial", route: "broadcasts", sub: "list", system: "發送 + 掣互動自動入對話 ✓；逐個客送達/已讀完整報告面係部分 (#120)。" },
    { step: 7, title: "收工前：掃未解決對話、set 非辦公回覆", slot: "收工前", status: "partial", route: "flows", sub: "hours", system: "未解決對話留住唔會唔見 ✓；out_of_hours 只有範本種子，自動出嗰條預設規則未證入 workspace。" },
    { step: 8, title: "每週：睇成週成績", slot: "每週", status: "partial", route: "analytics", sub: "overview", system: "Dashboard KPI + Cases 報告有；同事表現報告 (#112) 同週報 email (#165) 未有。" },
    { step: 9, title: "補格：覆完客有冇滿意度收集 (CSAT)", slot: "補格", status: "missing", route: "analytics", sub: "cx", system: "CSAT 未有（N3 未起）— 冇問卷發送、冇分數回收。" }
  ];

  // Seed data counts verified in 02-onboarding-steps.md
  const seedTemplates15 = [
    { name: "booking_confirm_hk", lang: "zh_HK", cat: "UTILITY", type: "標準", status: "庫種子（需於客 WABA 送審）", body: "您好 {{name}}！已確認 {{date}} {{time}} 於 {{branch}} 之 {{pax}} 人訂座，保留 15 分鐘。如需改期請直接回覆。", btns: ["確認出席", "更改時間"] },
    { name: "order_dispatch_notice", lang: "zh_HK", cat: "UTILITY", type: "標準", status: "庫種子（需於客 WABA 送審）", body: "您好 {{name}}，您的訂單 #{{order_id}} 已交由速遞派送，追蹤號：{{tracking}}。", btns: ["查看物流"] },
    { name: "weekend_tea_promo", lang: "zh_HK", cat: "MARKETING", type: "限時優惠", status: "庫種子（需於客 WABA 送審）", body: "【示例】週末下午茶精選套餐 88 折！優惠碼 TEA88，今日 23:59 前有效（Asia/Hong_Kong）。", btns: ["立即預約", "領取優惠碼"] },
    { name: "welcome_first_msg", lang: "zh_HK", cat: "UTILITY", type: "標準", status: "庫種子（需於客 WABA 送審）", body: "歡迎聯絡 {{brand}}！請問想查詢訂座、貨品定訂單狀態？我哋盡快回覆你。", btns: ["查詢價目", "聯絡同事"] },
    { name: "out_of_hours_reply", lang: "zh_HK", cat: "UTILITY", type: "標準", status: "庫種子（自動觸發未武裝）", body: "而家係非辦公時間，我哋聽日 10:00 開工後會優先跟進你嘅訊息。", btns: ["留下查詢"] },
    { name: "follow_up_idle_nudge", lang: "zh_HK", cat: "MARKETING", type: "互動按鈕", status: "庫種子（追擊 Engine 已驗）", body: "Hi {{name}}，見到你頭先撳過 {{item}} 想了解更多，仲需要我幫手留貨嗎？", btns: ["OK 留貨", "再諗諗"] },
    { name: "payment_reminder_hk", lang: "zh_HK", cat: "UTILITY", type: "標準", status: "庫種子（需於客 WABA 送審）", body: "您好 {{name}}，訂單 #{{order_id}} 尚待付款 HK${{amount}}，可透過付款連結完成。", btns: ["前往付款"] },
    { name: "catalog_featured_hk", lang: "zh_HK", cat: "MARKETING", type: "目錄", status: "庫種子（目標形態）", body: "今期熱賣精選目錄已更新，撳入去即時瀏覽同落單。", btns: ["瀏覽目錄"] },
    { name: "carousel_new_arrivals", lang: "zh_HK", cat: "MARKETING", type: "輪播", status: "庫種子（目標形態）", body: "本週 5 款新品上架：手沖壺、濾杯套裝、咖啡豆禮盒等（輪播卡 0/5 示例）。", btns: ["查看款式"] },
    { name: "restock_alert_hk", lang: "zh_HK", cat: "MARKETING", type: "標準", status: "庫種子（需於客 WABA 送審）", body: "你收藏嘅 {{product}} 已經返貨啦！現貨數量有限，回覆「留貨」即可安排。", btns: ["留貨"] },
    { name: "appointment_remind_24h", lang: "zh_HK", cat: "UTILITY", type: "標準", status: "庫種子（需於客 WABA 送審）", body: "溫馨提示：你預約咗聽日 {{time}} 嘅 {{service}}，期待見到你！", btns: ["準時出席", "改期"] },
    { name: "receipt_issued_hk", lang: "zh_HK", cat: "UTILITY", type: "標準", status: "庫種子（需於客 WABA 送審）", body: "已為訂單 #{{order_id}} 開立電子收據，並寄出至 {{email}}。", btns: ["聯絡財務"] },
    { name: "member_tier_upgrade", lang: "zh_HK", cat: "MARKETING", type: "標準", status: "庫種子（需於客 WABA 送審）", body: "恭喜 {{name}} 升級為 {{tier}} 會員！享全年免運及專屬優先留貨。", btns: ["查看權益"] },
    { name: "csat_survey_draft", lang: "zh_HK", cat: "UTILITY", type: "互動按鈕", status: "庫種子（CSAT #103 未起）", body: "多謝你嘅聯絡！如果 1–5 分你會俾今日嘅服務幾多分？", btns: ["5 分滿意", "一般", "需改善"] },
    { name: "unsubscribe_confirm", lang: "zh_HK", cat: "UTILITY", type: "標準", status: "庫種子（需於客 WABA 送審）", body: "收到 STOP 指令，已停止向你發送推廣訊息。如欲重新訂閱請回覆 START。", btns: [] }
  ];

  const lifecycleStages = [
    { id: "new", name: "New Lead 新線索", count: 42 },
    { id: "engaged", name: "Engaged 已互動", count: 29 },
    { id: "quoted", name: "Quoted 已報價", count: 18 },
    { id: "followup", name: "Follow-up 跟進中", count: 14 },
    { id: "hot", name: "Hot 意向高", count: 9 },
    { id: "won", name: "Won 已成交（人手）", count: 64 },
    { id: "lost", name: "Lost 流失", count: 11 }
  ];

  const labels7 = ["茶餐廳訂座", "晚市熟客", "網店問價", "家居廚具", "公司訂餐", "急單跟進", "STOP 退訂"];

  const savedReplies4 = [
    { slash: "/hi", topic: "開場", text: "你好 {{name}}！多謝聯絡 {{brand}}，請問今日有咩幫到你？" },
    { slash: "/addr", topic: "門市", text: "旺角分店地址：彌敦道 XXX 號地舖（營業時間 10:00–22:00）。" },
    { slash: "/ship", topic: "運費", text: "九龍及港島滿 HK$500 免運，未滿統一收 HK$38 順豐到付。" },
    { slash: "/hand", topic: "交接", text: "幫你轉交俾專責同事跟進，請稍等幾分鐘唔好意思！" }
  ];

  const defaultAttrs21 = [
    "phone", "email", "display_name", "language", "country", "district", "branch_pref", "source_channel",
    "utm_source", "utm_campaign", "lifecycle_stage", "owner_id", "team_id", "first_seen_at", "last_inbound_at",
    "last_outbound_at", "opt_in_marketing", "unsubscribed_stop", "csat_last_score", "last_sentiment", "order_count_manual"
  ];

  const conversations = [
    {
      id: "c1", name: "林生 (茶餐廳訂座)", phone: "+852 9XXX 4120", channel: "WhatsApp", chStatus: "live",
      time: "10:54", preview: "好呀，幫我留位先，我哋準時到。", owner: "Chan Mei", assigned: true, mine: true,
      collab: false, unreplied: true, stage: "Follow-up 跟進中", area: "油尖旺 / 旺角",
      tags: ["茶餐廳訂座", "晚市熟客"], sentiment: "正向", lastActive: "2 分鐘前",
      messages: [
        { type: "sys", text: "系統事件：對話由 WhatsApp (+852 5XXX 0192) 建立 · 10:51" },
        { type: "in", text: "你好，想問今晚 7 點半有冇 6 人卡位？想留定少少凍檸茶。", time: "10:52" },
        { type: "sys", text: "指派審計 (#35)：自動輪流指派 → Chan Mei · 10:52" },
        { type: "out", text: "林生你好！今晚 7:30 旺角店仲有 6 人卡位，可為你保留 15 分鐘。請問需要加配餐飲嗎？", time: "10:53" },
        { type: "note", text: "內部交接備註：熟客偏好靠窗卡位，如逾時 10 分鐘請致電確認。", time: "10:53" },
        { type: "in", text: "好呀，幫我留位先，我哋準時到。", time: "10:54" }
      ],
      audit: [
        { t: "10:52", act: "自動輪流指派", from: "系統", to: "Chan Mei" },
        { t: "10:51", act: "入站建立對話", from: "WhatsApp", to: "Unassigned" }
      ]
    },
    {
      id: "c2", name: "周小姐 (網店問價)", phone: "+852 6XXX 8821", channel: "WhatsApp", chStatus: "live",
      time: "10:41", preview: "呢款手沖壺寄九龍灣運費幾錢？", owner: "未分派", assigned: false, mine: false,
      collab: false, unreplied: true, stage: "Quoted 已報價", area: "觀塘 / 九龍灣",
      tags: ["網店問價", "家居廚具"], sentiment: "中性", lastActive: "15 分鐘前",
      messages: [
        { type: "sys", text: "系統事件：經 Broadcast 掣互動「OK」自動入返對話 · 10:40" },
        { type: "in", text: "呢款手沖壺寄九龍灣運費幾錢？有現貨嗎？", time: "10:41" }
      ],
      audit: [
        { t: "10:40", act: "Broadcast 互動觸發", from: "追擊 Engine", to: "Unassigned" }
      ]
    },
    {
      id: "c3", name: "何先生 (公司訂餐)", phone: "+852 5XXX 3319", channel: "WhatsApp", chStatus: "live",
      time: "09:58", preview: "已收到收據，多謝幫忙。", owner: "Ho Kit", assigned: true, mine: false,
      collab: true, unreplied: false, stage: "Won 已成交（人手）", area: "尖沙咀",
      tags: ["公司訂餐"], sentiment: "正向", lastActive: "58 分鐘前",
      messages: [
        { type: "in", text: "請問公司午飯單可唔可以開電子收據？", time: "09:50" },
        { type: "out", text: "可以，已為你補發 PDF 收據至登記電郵。", time: "09:55" },
        { type: "in", text: "已收到收據，多謝幫忙。", time: "09:58" }
      ],
      audit: [
        { t: "09:51", act: "人手指派", from: "Chan Mei", to: "Ho Kit" }
      ]
    },
    {
      id: "c4", name: "陳太 (禮盒查詢)", phone: "+852 9XXX 7740", channel: "WhatsApp", chStatus: "live",
      time: "昨日", preview: "唔好意思，想問仲有冇紅色禮盒？", owner: "Wong Siu", assigned: true, mine: false,
      collab: false, unreplied: true, stage: "New Lead 新線索", area: "沙田",
      tags: ["急單跟進"], sentiment: "中性", lastActive: "18 小時前",
      messages: [
        { type: "in", text: "唔好意思，想問仲有冇紅色禮盒？急要聽日送禮。", time: "昨日 17:12" }
      ],
      audit: [
        { t: "昨日 17:12", act: "自動輪流指派", from: "系統", to: "Wong Siu" }
      ]
    }
  ];

  const contacts = [
    { id: "ct1", name: "林生", phone: "+852 9XXX 4120", email: "lam.demo@example.hk", area: "油尖旺", stage: "Follow-up 跟進中", tags: ["茶餐廳訂座", "晚市熟客"], owner: "Chan Mei", optIn: "是", csat: "—", source: "WhatsApp 入站" },
    { id: "ct2", name: "周小姐", phone: "+852 6XXX 8821", email: "chow.demo@example.hk", area: "觀塘", stage: "Quoted 已報價", tags: ["網店問價", "家居廚具"], owner: "未分派", optIn: "是", csat: "—", source: "Broadcast 互動" },
    { id: "ct3", name: "何先生", phone: "+852 5XXX 3319", email: "ho.corp@example.hk", area: "尖沙咀", stage: "Won 已成交（人手）", tags: ["公司訂餐"], owner: "Ho Kit", optIn: "是", csat: "5", source: "WhatsApp 入站" },
    { id: "ct4", name: "陳太", phone: "+852 9XXX 7740", email: "chan.demo@example.hk", area: "沙田", stage: "New Lead 新線索", tags: ["急單跟進"], owner: "Wong Siu", optIn: "是", csat: "—", source: "WhatsApp 入站" },
    { id: "ct5", name: "張先生 (已退訂)", phone: "+852 6XXX 1029", email: "cheung@example.hk", area: "荃灣", stage: "Lost 流失", tags: ["STOP 退訂"], owner: "—", optIn: "否 (STOP)", csat: "—", source: "CSV 匯入示例" }
  ];

  const broadcasts = [
    { id: "b1", name: "週末下午茶限定 88 折（示例）", tpl: "weekend_tea_promo", audience: "晚市熟客 + 已同意接收", count: 420, delivered: 405, read: 318, replied: 62, stop: 3, status: "已完成", sentAt: "2026-12-26 11:00" },
    { id: "b2", name: "手沖壺新品返貨通知（示例）", tpl: "restock_alert_hk", audience: "網店問價", count: 165, delivered: 159, read: 121, replied: 28, stop: 1, status: "已排程", sentAt: "2026-12-29 14:30" },
    { id: "b3", name: "首次測試發送 (Test Broadcast)", tpl: "booking_confirm_hk", audience: "測試聯絡人（自己）", count: 1, delivered: 1, read: 1, replied: 1, stop: 0, status: "草稿", sentAt: "未排程" }
  ];

  const statusMeta = {
    live: { label: "已 live", cls: "live" },
    partial: { label: "部分", cls: "partial" },
    missing: { label: "未有", cls: "missing" }
  };

  return {
    functions,
    onboardingSteps,
    dailySteps,
    seedTemplates15,
    lifecycleStages,
    labels7,
    savedReplies4,
    defaultAttrs21,
    conversations,
    contacts,
    broadcasts,
    statusMeta
  };
})();
