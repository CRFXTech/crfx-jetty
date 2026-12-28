/* CRFX WP Console — Single Source of Truth Registry
 * 165 Functions (ID 1–165) from 01-full-function-list.md
 * Status counts strictly verified: live = 19, partial = 37, missing = 109 (Total = 165)
 * 19-step Flow from 02-onboarding-steps.md (Onboarding 10 + Daily 9)
 */

window.CRFX_FUNCTIONS = [
  // §1 帳戶／登記／自助層 (11)
  { id: 1, sec: '§1', name: '登入：電郵+6位code／Google／密碼／Tenant ID（現行密碼制）', status: 'partial', pri: 'P2', page: 'auth', target: 'Login Form' },
  { id: 2, sec: '§1', name: '登記表＋consent＋「點知我哋」來源', status: 'partial', pri: 'P1', page: 'auth', target: 'Sign Up Tab' },
  { id: 3, sec: '§1', name: 'Onboarding survey（行業/規模/角色/渠道/用途等）→ 落 CRM', status: 'missing', pri: 'P1', page: 'onboarding', target: 'Step 4 Survey' },
  { id: 4, sec: '§1', name: 'Survey 答案即生示範機械人＋導覽', status: 'missing', pri: 'P1', page: 'onboarding', target: 'Step 4 Demo Bot' },
  { id: 5, sec: '§1', name: '免費試用＋trial 剩餘日數 banner', status: 'missing', pri: 'P1', page: 'onboarding', target: 'Trial Banner' },
  { id: 6, sec: '§1', name: 'Onboarding checklist（設定進度）', status: 'missing', pri: 'P1', page: 'dashboard', target: 'Your Progress 4/4' },
  { id: 7, sec: '§1', name: 'Organization 設定層（帳戶/管理員/安全/多 Workspace）', status: 'missing', pri: 'P2', page: 'settings', target: 'Organization Tab' },
  { id: 8, sec: '§1', name: '客戶自助揀 plan／訂閱／轉 plan（現行 CRFX 代辦）', status: 'missing', pri: 'P2', page: 'settings', target: 'Billing & Plan' },
  { id: 9, sec: '§1', name: '結帳前加購（AI 點數/自動化觸發）', status: 'missing', pri: 'P2', page: 'settings', target: 'Billing Add-ons' },
  { id: 10, sec: '§1', name: '計費週期折扣（季/年付）', status: 'missing', pri: 'P2', page: 'settings', target: 'Billing Cycle' },
  { id: 11, sec: '§1', name: '結帳帳單資料（公司/個人）', status: 'missing', pri: 'P2', page: 'settings', target: 'Billing Profile' },

  // §2 連接渠道 (14)
  { id: 12, sec: '§2', name: 'WhatsApp 連接（全新號碼）', status: 'live', pri: '—', page: 'channels', target: 'WhatsApp Card' },
  { id: 13, sec: '§2', name: 'WhatsApp Coexistence（App 號碼共存；註冊未完成，Meta 個案跟進中）', status: 'partial', pri: 'P1', page: 'channels', target: 'WhatsApp Coexistence' },
  { id: 14, sec: '§2', name: '共用試用號碼（未連號先試玩成個循環）', status: 'missing', pri: 'P1', page: 'channels', target: 'Shared Trial Number' },
  { id: 15, sec: '§2', name: 'Instagram 連接 ★（渠道整合未起）', status: 'missing', pri: '—', page: 'channels', target: 'Instagram Card' },
  { id: 16, sec: '§2', name: 'Messenger 連接 ★（渠道整合未起）', status: 'missing', pri: '—', page: 'channels', target: 'Messenger Card' },
  { id: 17, sec: '§2', name: 'TikTok 連接', status: 'missing', pri: 'P3', page: 'channels', target: 'TikTok Card' },
  { id: 18, sec: '§2', name: 'SMS 多供應商（Twilio/Bird/Vonage/Telnyx/Custom）', status: 'missing', pri: 'P3', page: 'channels', target: 'SMS Card' },
  { id: 19, sec: '§2', name: 'Email 多供應商（Google/Gmail/Yahoo/M365/SMTP）', status: 'missing', pri: 'P3', page: 'channels', target: 'Email Card' },
  { id: 20, sec: '§2', name: 'RCS', status: 'missing', pri: 'P3', page: 'channels', target: 'RCS Card' },
  { id: 21, sec: '§2', name: '網站 Live Chat', status: 'missing', pri: 'P3', page: 'channels', target: 'Live Chat Card' },
  { id: 22, sec: '§2', name: 'Telegram／LINE／Viber／WeChat', status: 'missing', pri: 'P3', page: 'channels', target: 'LINE Standalone & Messaging Cards' },
  { id: 23, sec: '§2', name: 'Custom Channel（自訂渠道接入）', status: 'missing', pri: 'P3', page: 'channels', target: 'Custom Channel Card' },
  { id: 24, sec: '§2', name: '每渠道獨立連接狀態＋狀態字眼統一', status: 'partial', pri: 'P1', page: 'channels', target: 'Unified Status Dots' },
  { id: 25, sec: '§2', name: '連接前好處鋪墊版（好處清單＋兩條路二選一；現版直跳 Meta）', status: 'missing', pri: 'P1', page: 'onboarding', target: 'Pre-connect Intro' },

  // §3 Inbox (19)
  { id: 26, sec: '§3', name: '團隊收件匣本體（收發/清單）', status: 'live', pri: '—', page: 'inbox', target: 'Thread & List' },
  { id: 27, sec: '§3', name: '視圖：All／Mine／Unassigned／Collaborations', status: 'partial', pri: 'P1', page: 'inbox', target: 'Sub-panel Views' },
  { id: 28, sec: '§3', name: '自訂收件匣 Custom Inbox（篩選存成視圖，私人/公開/共享）', status: 'missing', pri: 'P2', page: 'inbox', target: 'Custom Inbox +' },
  { id: 29, sec: '§3', name: 'Lifecycle 階段做 inbox 分段', status: 'missing', pri: 'P2', page: 'inbox', target: 'Lifecycle Tree' },
  { id: 30, sec: '§3', name: '排序（Newest/Oldest/Longest Open/Shortest Open）', status: 'partial', pri: 'P2', page: 'inbox', target: 'Sort Dropdown' },
  { id: 31, sec: '§3', name: 'Unreplied 篩選開關', status: 'missing', pri: 'P1', page: 'inbox', target: 'Unreplied Toggle' },
  { id: 32, sec: '§3', name: '進階篩選 drawer（欄位/指派/標籤/渠道/情緒/時間；現有名稱搜尋，冇標籤搜尋）', status: 'partial', pri: 'P1', page: 'inbox', target: 'Advanced Filter Drawer' },
  { id: 33, sec: '§3', name: '人手指派＋對話頁頭 Assign', status: 'live', pri: '—', page: 'inbox', target: 'Header Assignee' },
  { id: 34, sec: '§3', name: '自動/輪流指派', status: 'live', pri: '—', page: 'inbox', target: 'Auto/Round-Robin' },
  { id: 35, sec: '§3', name: '指派審計 log（邊個轉俾邊個/來源/時間）', status: 'missing', pri: 'P1', page: 'inbox', target: 'History Drawer' },
  { id: 36, sec: '§3', name: 'Snooze 擱置', status: 'live', pri: '—', page: 'inbox', target: 'Snooze Button' },
  { id: 37, sec: '§3', name: '內部備註/留言（交接摘要格式）', status: 'live', pri: '—', page: 'inbox', target: 'Internal Note Mode' },
  { id: 38, sec: '§3', name: 'Closing notes＋分類（設定有）', status: 'partial', pri: 'P1', page: 'inbox', target: 'Close Modal' },
  { id: 39, sec: '§3', name: '關閉時 AI 情緒標籤（正/中/負＋一句原因）', status: 'missing', pri: 'P2', page: 'inbox', target: 'Close AI Sentiment' },
  { id: 40, sec: '§3', name: 'Composer 工具列（emoji/格式/附件/範本/語音；現欠 emoji 掣、語音掣）', status: 'partial', pri: 'P1', page: 'inbox', target: 'Composer Toolbar' },
  { id: 41, sec: '§3', name: 'Snippets 罐頭回覆（/叫出、變數、附件、Topic 分類；種子 Saved replies 4 條已入）', status: 'partial', pri: 'P1', page: 'inbox', target: 'Snippets Popover' },
  { id: 42, sec: '§3', name: '在線狀態（啟用/離線/離開）＋離開暫停自動指派（狀態有，聯動未齊）', status: 'partial', pri: 'P2', page: 'inbox', target: 'Agent Status' },
  { id: 43, sec: '§3', name: '對話時間線系統事件行', status: 'missing', pri: 'P2', page: 'inbox', target: 'Timeline Events' },
  { id: 44, sec: '§3', name: '清單行顯示負責人', status: 'missing', pri: 'P1', page: 'inbox', target: 'Conversation Row' },

  // §4 Contacts (11)
  { id: 45, sec: '§4', name: '聯絡人列表＋完整欄位', status: 'live', pri: '—', page: 'contacts', target: 'Directory Table' },
  { id: 46, sec: '§4', name: '自訂欄位管理（Name/Field ID/類型/可見性）', status: 'partial', pri: 'P1', page: 'contacts', target: 'Custom Fields Tab' },
  { id: 47, sec: '§4', name: '聯絡人屬性（俾規則/broadcast 分眾用；種子屬性 21 已入）', status: 'partial', pri: 'P1', page: 'contacts', target: 'Attributes (21)' },
  { id: 48, sec: '§4', name: '標籤管理', status: 'live', pri: '—', page: 'contacts', target: 'Tags & Lifecycle' },
  { id: 49, sec: '§4', name: 'Segments 分眾（預設段＋條件自建；現 chips 式）', status: 'partial', pri: 'P2', page: 'contacts', target: 'Segments Builder' },
  { id: 50, sec: '§4', name: '聯絡人匯入 CSV（上限 20MB/200,000 行＋mapping 流程）', status: 'missing', pri: 'P2', page: 'contacts', target: 'CSV Import Modal' },
  { id: 51, sec: '§4', name: '聯絡人匯出', status: 'live', pri: '—', page: 'contacts', target: 'Export CSV' },
  { id: 52, sec: '§4', name: '聯絡人合併 Merge', status: 'live', pri: '—', page: 'contacts', target: 'Merge Drawer' },
  { id: 53, sec: '§4', name: 'Lifecycle 階段自訂（加階段/Lost 階段）★種子 7 階段已入 live，設定管理 UI 未齊', status: 'partial', pri: 'P2', page: 'contacts', target: 'Lifecycle Manager' },
  { id: 54, sec: '§4', name: '封鎖聯絡人 Block Contact', status: 'missing', pri: 'P3', page: 'contacts', target: 'Block Action' },
  { id: 55, sec: '§4', name: 'CRM 登記庫（登記人＋survey profile＋email 跟進）', status: 'missing', pri: 'P1', page: 'contacts', target: 'CRM Tab' },

  // §5 範本 (10) — 併入 Broadcasts 區 (D-07)
  { id: 56, sec: '§5', name: '標準範本建立（標題/內文/頁腳/掣，連限制數字）', status: 'live', pri: '—', page: 'broadcasts', target: 'Templates Section' },
  { id: 57, sec: '§5', name: '目錄範本形態', status: 'missing', pri: 'P2', page: 'broadcasts', target: 'Catalog Template' },
  { id: 58, sec: '§5', name: '輪播範本形態（卡 0/5）', status: 'missing', pri: 'P2', page: 'broadcasts', target: 'Carousel Template' },
  { id: 59, sec: '§5', name: '限時優惠範本形態（優惠碼/時區/點擊追蹤）', status: 'missing', pri: 'P2', page: 'broadcasts', target: 'Limited Offer Template' },
  { id: 60, sec: '§5', name: '範本 editor＋高像真手機預覽（picker 有，editor 預覽未到像真度）', status: 'partial', pri: 'P1', page: 'broadcasts', target: 'Phone Preview' },
  { id: 61, sec: '§5', name: '變數系統（具名＋位置式）', status: 'partial', pri: 'P1', page: 'broadcasts', target: 'Variables Picker' },
  { id: 62, sec: '§5', name: '範本 AI 強化（㩒前要標示扣點）', status: 'missing', pri: 'P2', page: 'broadcasts', target: 'AI Enhance' },
  { id: 63, sec: '§5', name: '種子範本包（開戶即有）★15 款已入庫 live', status: 'live', pri: 'P1', page: 'broadcasts', target: 'Seeded 15 Templates' },
  { id: 64, sec: '§5', name: '範本庫（場景 Script 超市）', status: 'missing', pri: 'P1', page: 'broadcasts', target: 'Script Library' },
  { id: 65, sec: '§5', name: '互動按鈕訊息（掣上限/種類齊）', status: 'missing', pri: 'P1', page: 'broadcasts', target: 'Interactive Buttons' },

  // §6 Broadcasts (10)
  { id: 66, sec: '§6', name: 'Broadcast 建立/排程/狀態流', status: 'live', pri: '—', page: 'broadcasts', target: 'List / Calendar / Edit' },
  { id: 67, sec: '§6', name: '受眾分眾（段/標籤/屬性；進階篩選深化中）', status: 'partial', pri: 'P1', page: 'broadcasts', target: 'Edit Audience' },
  { id: 68, sec: '§6', name: '首次引導三步（加自己做測試聯絡人→檢閱範本→先試發）', status: 'missing', pri: 'P1', page: 'broadcasts', target: 'First-Send Guide' },
  { id: 69, sec: '§6', name: 'Test Broadcast（trial 都俾試）', status: 'missing', pri: 'P1', page: 'broadcasts', target: 'Send Test Modal' },
  { id: 70, sec: '§6', name: '發送節奏 Pace（Gradual）', status: 'missing', pri: 'P2', page: 'broadcasts', target: 'Broadcast Pace' },
  { id: 71, sec: '§6', name: '逐人送達報告', status: 'live', pri: '—', page: 'broadcasts', target: 'Record Drawer' },
  { id: 72, sec: '§6', name: '退訂處理（STOP/退訂屬性）', status: 'live', pri: '—', page: 'broadcasts', target: 'Opt-out Guard' },
  { id: 73, sec: '§6', name: 'Broadcast 分析（按渠道/標籤）', status: 'partial', pri: 'P2', page: 'analytics', target: 'Broadcast Report' },
  { id: 161, sec: '§6', name: '再行銷 Retarget（對睇過/互動過/冇買嘅受眾再出）', status: 'missing', pri: 'P1', page: 'broadcasts', target: 'Retarget Action' },
  { id: 162, sec: '§6', name: '商品瀏覽放棄追蹤（瀏覽冇買 → 事件 → 分群/追擊；依賴事件源）', status: 'missing', pri: 'P2', page: 'broadcasts', target: 'Browse Abandonment' },

  // §7 Flow Builder／自動化 (12)
  { id: 74, sec: '§7', name: '關鍵字規則（fuzzy/完全/包含＋門檻）', status: 'live', pri: '—', page: 'workflows', target: 'Automation Rules' },
  { id: 75, sec: '§7', name: 'AI 意圖匹配篩選（扣點標示＋信心門檻＋只行最高）', status: 'missing', pri: 'P2', page: 'workflows', target: 'AI Intent Rule' },
  { id: 76, sec: '§7', name: '時間/辦公時間篩選＋自動分流', status: 'partial', pri: 'P1', page: 'workflows', target: 'Hours Routing' },
  { id: 77, sec: '§7', name: '內建規則（Welcome/OOO/Unsubscribe）', status: 'partial', pri: 'P1', page: 'workflows', target: 'Built-in Rules' },
  { id: 78, sec: '§7', name: '規則拖拽重排 priority', status: 'missing', pri: 'P2', page: 'workflows', target: 'Priority Reorder' },
  { id: 79, sec: '§7', name: 'Visual Workflow Builder（畫布；容量指標支援 200 步）', status: 'missing', pri: 'P2', page: 'workflows', target: 'Visual Canvas' },
  { id: 80, sec: '§7', name: 'Workflow 步驟目錄（19 步：Assign/Branch/Wait/HTTP…）', status: 'missing', pri: 'P2', page: 'workflows', target: '19-Step Catalog' },
  { id: 81, sec: '§7', name: 'Workflow 範本庫（37 條成流程）', status: 'missing', pri: 'P2', page: 'workflows', target: '37 Templates' },
  { id: 82, sec: '§7', name: 'Chatbot builder（節點/版本歷史/記錄）', status: 'missing', pri: 'P2', page: 'workflows', target: 'Chatbot Builder' },
  { id: 83, sec: '§7', name: 'HTTP Request 步驟/觸發（引擎有 webhook action，builder 節點未有）', status: 'partial', pri: 'P3', page: 'workflows', target: 'HTTP Step' },
  { id: 84, sec: '§7', name: '預設指令版（訊息規則＋行為開關；設定有，版面難用）', status: 'partial', pri: 'P1', page: 'workflows', target: 'Default Rules' },
  { id: 85, sec: '§7', name: '辦公時間編輯器（逐日/多時段/假期模式）', status: 'partial', pri: 'P1', page: 'workflows', target: 'Business Hours' },

  // §8 AI Chatbot (25)
  { id: 86, sec: '§8', name: 'AI Agent 本體（角色/人格/支援範圍）★本體 + 內置 skills 在場，真 LLM 未接通', status: 'partial', pri: 'P1', page: 'ai', target: 'Agent Cards' },
  { id: 87, sec: '§8', name: 'Instructions 骨架（章節＋指引＋字數上限）', status: 'missing', pri: 'P1', page: 'ai', target: 'Instructions Tab' },
  { id: 88, sec: '§8', name: 'Prompt 範本（成段插入；AI 內容種子未接通，唔當已有）', status: 'missing', pri: 'P1', page: 'ai', target: 'Prompt Templates' },
  { id: 89, sec: '§8', name: 'Optimize（AI 改寫 instructions，連前後對照）', status: 'missing', pri: 'P2', page: 'ai', target: 'Optimize Diff' },
  { id: 90, sec: '§8', name: 'KB 來源系統 ★文件上載已 live；連結/sitemap/resync 未有', status: 'partial', pri: 'P1', page: 'ai', target: 'KB Sources' },
  { id: 91, sec: '§8', name: 'KB 來源優先＋fallback 規則', status: 'missing', pri: 'P1', page: 'ai', target: 'KB Priority' },
  { id: 92, sec: '§8', name: 'AI Skills（技能卡＋白話規則；內容種子未接通）', status: 'missing', pri: 'P1', page: 'ai', target: 'AI Skills Tab' },
  { id: 93, sec: '§8', name: 'Suggested skills（新 agent 起步建議）', status: 'missing', pri: 'P1', page: 'ai', target: 'Suggested Skills' },
  { id: 94, sec: '§8', name: 'Test panel（即試＋出處徽章＋Reset）', status: 'missing', pri: 'P1', page: 'ai', target: 'Test Panel' },
  { id: 95, sec: '§8', name: 'Review 把關（AI 檢查＋建議 fix＋套用掣）', status: 'missing', pri: 'P2', page: 'ai', target: 'Review Panel' },
  { id: 96, sec: '§8', name: 'Publish 流程＋狀態', status: 'missing', pri: 'P1', page: 'ai', target: 'Publish Modal' },
  { id: 97, sec: '§8', name: '預設 AI Agent（新對話自動指派＋撞 workflow 警告）', status: 'missing', pri: 'P2', page: 'ai', target: 'Default Agent Banner' },
  { id: 98, sec: '§8', name: '回覆前等候時間（等客打完先覆）', status: 'missing', pri: 'P2', page: 'ai', target: 'Capability Summary' },
  { id: 99, sec: '§8', name: 'AI Assist 草擬回覆', status: 'missing', pri: 'P2', page: 'inbox', target: 'AI Assist Modal' },
  { id: 100, sec: '§8', name: 'AI Prompts（Tone/Translate/Spelling/Simplify＋自訂）', status: 'missing', pri: 'P2', page: 'ai', target: 'AI Capabilities' },
  { id: 101, sec: '§8', name: '對話摘要／交接摘要', status: 'missing', pri: 'P2', page: 'inbox', target: 'Summarize Modal' },
  { id: 102, sec: '§8', name: 'AI 翻譯', status: 'missing', pri: 'P3', page: 'ai', target: 'AI Capabilities' },
  { id: 103, sec: '§8', name: 'CX 評分（1–5＋分數寫返 CRM 俾分眾）', status: 'missing', pri: 'P2', page: 'ai', target: 'AI Capabilities' },
  { id: 104, sec: '§8', name: '關閉時情緒分析（計入 Reports）', status: 'missing', pri: 'P2', page: 'ai', target: 'AI Capabilities' },
  { id: 105, sec: '§8', name: '語音 AI／通話轉錄＋摘要＋情緒', status: 'missing', pri: 'P3', page: 'calls-ads', target: 'Voice AI Panel' },
  { id: 106, sec: '§8', name: 'Ask AI 問數（自然語言查儀表板）', status: 'missing', pri: 'P3', page: 'analytics', target: 'Ask AI Bar' },
  { id: 107, sec: '§8', name: 'AI 點數制＋用量版（credit ledger 設計有，未上 AI 面）', status: 'partial', pri: 'P1', page: 'ai', target: 'Credits Usage' },
  { id: 108, sec: '§8', name: '逐項 AI 成本標示（㩒前知扣幾多）', status: 'missing', pri: 'P1', page: 'ai', target: 'Cost Badges' },
  { id: 109, sec: '§8', name: 'BYOK／自帶 AI（設計已定，未起）', status: 'missing', pri: 'P2', page: 'ai', target: 'BYOK Settings' },
  { id: 110, sec: '§8', name: 'MCP 連接（俾外部 AI 工具連入）', status: 'missing', pri: 'P3', page: 'ai', target: 'MCP Connector' },

  // §9 Analytics・Report (14)
  { id: 111, sec: '§9', name: 'Dashboard 概覽 KPI', status: 'partial', pri: 'P1', page: 'analytics', target: 'Report 1 KPI' },
  { id: 112, sec: '§9', name: '客服表現（首次回覆/解決時間＋分桶）', status: 'missing', pri: 'P2', page: 'analytics', target: 'Report 2 Performance' },
  { id: 113, sec: '§9', name: '訊息洞察（方向×類別×送達狀態）', status: 'missing', pri: 'P2', page: 'analytics', target: 'Report 3 Messages' },
  { id: 114, sec: '§9', name: '銷售/Lifecycle 報告', status: 'missing', pri: 'P2', page: 'analytics', target: 'Report 4 Lifecycle' },
  { id: 115, sec: '§9', name: '通話報告', status: 'missing', pri: 'P3', page: 'analytics', target: 'Report 5 Calls' },
  { id: 116, sec: '§9', name: '自動化執行 log（逐動作成功/失敗/略過）', status: 'partial', pri: 'P2', page: 'analytics', target: 'Report 6 Automation' },
  { id: 117, sec: '§9', name: '機械人/Agent 分析（節點到達/放棄/版本）', status: 'missing', pri: 'P3', page: 'analytics', target: 'Report 7 Bot/Agent' },
  { id: 118, sec: '§9', name: 'CX 洞察（主題洞察＋客服員週報連 AI 改善摘要；內部向）', status: 'missing', pri: 'P2', page: 'analytics', target: 'Report 8 CX' },
  { id: 119, sec: '§9', name: 'Leaderboard（頭 10 客服/團隊）', status: 'missing', pri: 'P3', page: 'analytics', target: 'Report 9 Leaderboard' },
  { id: 120, sec: '§9', name: 'Broadcast 報告', status: 'partial', pri: 'P2', page: 'analytics', target: 'Report 10 Broadcast' },
  { id: 121, sec: '§9', name: '範例儀表板開關（示例數據預覽）', status: 'missing', pri: 'P2', page: 'analytics', target: 'Sample Toggle' },
  { id: 122, sec: '§9', name: '每卡下載/匯出＋上一期間比較', status: 'missing', pri: 'P2', page: 'analytics', target: 'Download & Compare' },
  { id: 163, sec: '§9', name: 'CAPI／ROAS 追蹤報告（廣告歸因＋成效報告面）', status: 'missing', pri: 'P2', page: 'analytics', target: 'Report 11 CAPI/ROAS' },
  { id: 165, sec: '§9', name: 'Workspace 週報 email（Weekly Recap 商戶向 digest；同 #118 內部週報分開）', status: 'missing', pri: 'P2', page: 'analytics', target: 'Weekly Recap Modal' },

  // §10 Catalog／電商 (6)
  { id: 123, sec: '§10', name: '產品目錄（collection/同步）', status: 'missing', pri: 'P3', page: 'catalog', target: 'Products Tab' },
  { id: 124, sec: '§10', name: '訂單列表（篩選/匯出）', status: 'missing', pri: 'P3', page: 'catalog', target: 'Orders Tab' },
  { id: 125, sec: '§10', name: '結帳/付款閘道整合', status: 'missing', pri: 'P3', page: 'catalog', target: 'Checkout Gateways' },
  { id: 126, sec: '§10', name: 'Shopify 整合', status: 'missing', pri: 'P3', page: 'catalog', target: 'Store Integrations' },
  { id: 127, sec: '§10', name: 'WooCommerce 整合', status: 'missing', pri: 'P3', page: 'catalog', target: 'Store Integrations' },
  { id: 128, sec: '§10', name: '對話內產品卡/付款連結一鍵發送', status: 'missing', pri: 'P3', page: 'catalog', target: 'In-chat Card Preview' },

  // §11 設定／管理／開發者 (15)
  { id: 129, sec: '§11', name: '用戶管理＋邀請（角色多選）', status: 'live', pri: '—', page: 'settings', target: 'Users & Invites' },
  { id: 130, sec: '§11', name: '角色體系（細粒度角色/限制項；現 3 角色）', status: 'partial', pri: 'P2', page: 'settings', target: 'Roles Matrix' },
  { id: 131, sec: '§11', name: '團隊管理（團隊做共享/指派單位）', status: 'partial', pri: 'P2', page: 'settings', target: 'Teams' },
  { id: 132, sec: '§11', name: '通知矩陣（逐事件×桌面×聲音）', status: 'missing', pri: 'P2', page: 'settings', target: 'Notifications' },
  { id: 133, sec: '§11', name: '個人資料/改密碼/介面語言', status: 'partial', pri: 'P3', page: 'settings', target: 'Profile' },
  { id: 134, sec: '§11', name: 'API 金鑰管理（只顯示一次/撤銷/到期/範圍）', status: 'missing', pri: 'P3', page: 'settings', target: 'Developer API Keys' },
  { id: 135, sec: '§11', name: 'API Reference（endpoint 目錄）', status: 'missing', pri: 'P3', page: 'settings', target: 'API Reference' },
  { id: 136, sec: '§11', name: 'Webhooks（事件目錄＋傳送 log；入站有，出站未成套）', status: 'partial', pri: 'P3', page: 'settings', target: 'Webhooks & Log' },
  { id: 137, sec: '§11', name: 'Integrations 目錄（目標 8 項：Shopify/FB/Google Sheet/Woo/WhatsApp Shop/Make/Zendesk/Salesforce）', status: 'missing', pri: 'P3', page: 'settings', target: 'Integrations (8)' },
  { id: 138, sec: '§11', name: 'Growth Widgets（網站聊天掣/QR）', status: 'missing', pri: 'P3', page: 'settings', target: 'Growth Widgets' },
  { id: 139, sec: '§11', name: 'Data export（揀資料種類＋非同步通知）', status: 'partial', pri: 'P2', page: 'settings', target: 'Data Export' },
  { id: 140, sec: '§11', name: 'Files 檔案庫（訊息/broadcast 共用）', status: 'partial', pri: 'P2', page: 'settings', target: 'Files Library' },
  { id: 141, sec: '§11', name: '安全：2FA ★020 已落地（MFA TOTP 通）', status: 'live', pri: 'P2', page: 'settings', target: 'Security 2FA' },
  { id: 142, sec: '§11', name: '安全：SSO／遮罩電話電郵／惡意軟件掃描', status: 'missing', pri: 'P3', page: 'settings', target: 'Security Controls' },
  { id: 164, sec: '§11', name: 'Login as（Admin Impersonation，連 audit/banner/限制）★已落地 live', status: 'live', pri: 'P1', page: 'settings', target: 'Admin Login As' },

  // §12 教學／內容／公開站 (12)
  { id: 143, sec: '§12', name: '空狀態教學（inbox 空版教點開始）', status: 'missing', pri: 'P1', page: 'academy', target: 'Empty States' },
  { id: 144, sec: '§12', name: '引導橫額/教學 modal', status: 'missing', pri: 'P1', page: 'academy', target: 'Coachmarks' },
  { id: 145, sec: '§12', name: '學堂/課程（互動 demo 課程）', status: 'missing', pri: 'P3', page: 'academy', target: 'Demo Courses' },
  { id: 146, sec: '§12', name: '支援 widget（AI 答＋轉真人）', status: 'missing', pri: 'P3', page: 'academy', target: 'Support Widget' },
  { id: 147, sec: '§12', name: '遊戲化解鎖彈窗', status: 'missing', pri: 'P3', page: 'academy', target: 'Unlock Modal' },
  { id: 148, sec: '§12', name: '公開站首頁（現行得 Coming soon）', status: 'partial', pri: 'P1', page: 'public', target: 'Hero Landing' },
  { id: 149, sec: '§12', name: '公開收費頁（plan 表＋加購實價）', status: 'missing', pri: 'P1', page: 'public', target: 'Pricing (待定)' },
  { id: 150, sec: '§12', name: 'Compare plans 全表（功能×plan 矩陣）', status: 'missing', pri: 'P1', page: 'public', target: 'Compare Plans' },
  { id: 151, sec: '§12', name: 'FAQ', status: 'missing', pri: 'P1', page: 'public', target: 'FAQ Accordion' },
  { id: 152, sec: '§12', name: '免費工具（廣播分數/QR/聊天連結/AI ROI 計算器等）', status: 'missing', pri: 'P3', page: 'public', target: 'Free Tools' },
  { id: 153, sec: '§12', name: 'Compare 對手比較頁', status: 'missing', pri: 'P3', page: 'public', target: 'Competitor Compare' },
  { id: 154, sec: '§12', name: '產品 mega-menu／整合牆／基建數字', status: 'missing', pri: 'P2', page: 'public', target: 'Mega-menu & Wall' },

  // §13 通話／廣告 (6)
  { id: 155, sec: '§13', name: 'WhatsApp 通話（打入/打出/錄音/下載）', status: 'missing', pri: 'P3', page: 'calls-ads', target: 'WA Calls' },
  { id: 156, sec: '§13', name: '通話價錢計算器', status: 'missing', pri: 'P3', page: 'calls-ads', target: 'Call Calculator' },
  { id: 157, sec: '§13', name: '未接來電自動跟進（workflow 範本）', status: 'missing', pri: 'P3', page: 'calls-ads', target: 'Missed Call WF' },
  { id: 158, sec: '§13', name: 'Click-to-WhatsApp 廣告管理', status: 'missing', pri: 'P3', page: 'calls-ads', target: 'CTWA Ads' },
  { id: 159, sec: '§13', name: 'TikTok 廣告＋leads 回報', status: 'missing', pri: 'P3', page: 'calls-ads', target: 'TikTok Ads' },
  { id: 160, sec: '§13', name: 'Conversions API 事件回傳', status: 'missing', pri: 'P3', page: 'calls-ads', target: 'CAPI Events' }
];

// 19-Step Flow (02-onboarding-steps.md — Onboarding 10 + Daily 9)
window.CRFX_FLOW_STEPS = [
  // Part 1: Onboarding (1–10)
  { step: 1, phase: 'Onboarding', label: '註冊：入 email + 密碼開帳戶', cat: '①', status: 'partial', sys: 'Admin 嚮導開 workspace + 發 owner invite（非公開自助註冊）；兌換 + 驗證 email 自動出；MFA 綁定流程未驗齊', page: 'auth', sub: 'signup' },
  { step: 2, phase: 'Onboarding', label: '開 workspace：入公司名', cat: '②', sys: 'Admin 嚮導開 workspace，開完做 Owner；預設種子跟住入', page: 'settings', sub: 'org' },
  { step: 3, phase: 'Onboarding', label: '連 WhatsApp 號：用自己 FB 登入揀公司號', cat: '①', sys: '1 號 = 1 workspace；embedded signup 未有，現照 SOP 人手協助；共存 Meta 個案 30106467712370246 跟進中', page: 'channels', sub: 'whatsapp' },
  { step: 4, phase: 'Onboarding', label: '答一條問題：你係邊個行業？', cat: '③', sys: '未有 — 行業範本庫起草中；目標係 survey 答完即生示範機械人同導覽', page: 'onboarding', sub: 'survey' },
  { step: 5, phase: 'Onboarding', label: '乜都唔使做（開 workspace 即有）', cat: '②', sys: '種子五樣已入：範本 15 / Lifecycle 7 / Labels 7 / Saved replies 4 / 屬性 21；AI 內容包種子未接通', page: 'contacts', sub: 'fields' },
  { step: 6, phase: 'Onboarding', label: '請同事入嚟：入同事 email', cat: '①', sys: 'Invite 自動出；兌換 + 驗證 + 重發成鏈已 live（#105 Pass）', page: 'settings', sub: 'users' },
  { step: 7, phase: 'Onboarding', label: '俾料 AI：上載 FAQ／價目／政策文件', cat: '①', sys: '檔案上載入 KB 已 live（cap 4.0MB）；貼網址/sitemap/resync 未有；r3 檢索部署中', page: 'ai', sub: 'kb' },
  { step: 8, phase: 'Onboarding', label: '揀 AI 語氣同邊界：答兩三條問題', cat: '③', sys: '未有 — 無問答即 set 流程；BYOK 亦未起；目標喺 Agent Build Details 設定', page: 'ai', sub: 'create' },
  { step: 9, phase: 'Onboarding', label: '第一次群發：揀範本、揀客群、㩒發送', cat: '①', sys: 'Broadcast 本體已 live；15 款庫種子去到客 WABA 需提交 Meta 審批；追擊 Engine 預設行', page: 'broadcasts', sub: 'edit' },
  { step: 10, phase: 'Onboarding', label: '日常用：Inbox 覆客、睇報表', cat: '②', sys: 'Inbox/Contacts/Broadcasts 已 live；Dashboard KPI 有，N9 完整報告同 #165 週報未有', page: 'dashboard', sub: 'done' },
  // Part 2: Daily (11–19)
  { step: 11, phase: 'Daily', label: '朝早開工：開 Dashboard 睇昨日盤數', cat: '②', sys: 'KPI 真數已接；但 live 未有 Unreplied 卡及 #165 每朝自動 recap', page: 'dashboard', sub: 'done' },
  { step: 12, phase: 'Daily', label: '覆客：入 Inbox 覆客', cat: '①', sys: 'Saved replies 種子 4 條 + 自加；AI 自動覆客同硬觸發轉真人未證已起', page: 'inbox', sub: 'all' },
  { step: 13, phase: 'Daily', label: '派單：㩒掣分派同事跟進', cat: '①', sys: 'Assign／Resolve／Reopen 全路已驗 live', page: 'inbox', sub: 'assign' },
  { step: 14, phase: 'Daily', label: '跟進 leads：睇 Lifecycle 階段推前一步', cat: '①', sys: 'Lifecycle 7 階段睇板 + 人手轉已通；自動轉階段（無訂單事件源）未有', page: 'inbox', sub: 'lifecycle' },
  { step: 15, phase: 'Daily', label: '追擊：乜都唔使做', cat: '②', sys: 'Engine 自動已實證 fired + delivered（互動 + idle 觸發；「冇買」系統分唔到）', page: 'workflows', sub: 'rules' },
  { step: 16, phase: 'Daily', label: '出廣播：揀範本、客群、排時間發', cat: '①', sys: '發送與掣互動自動入對話已通；逐客完整報告面屬部分（#120）', page: 'broadcasts', sub: 'list' },
  { step: 17, phase: 'Daily', label: '收工前：掃未解決對話、set 非辦公時間回覆', cat: '①', sys: '未解決對話保留；非辦公時間有範本種子，預設自動出規則未證武裝', page: 'workflows', sub: 'hours' },
  { step: 18, phase: 'Daily', label: '每週：睇成週成績', cat: '②', sys: 'Dashboard KPI + Cases 報告有；同事表現報告（#112）同週 digest（#165）未有', page: 'analytics', sub: 'performance' },
  { step: 19, phase: 'Daily', label: '（補格）覆完客滿意度收集 CSAT', cat: '③', sys: '未有 — N3 未起，無問卷發送與分數回收，畫面不作假值', page: 'contacts', sub: 'list' }
];

// Shared Domain Seed Data (Sample / Mockup Data)
window.CRFX_SEED = {
  lifecycles: ['New Lead', 'Qualified', 'Hot Lead', 'Payment', 'Customer', 'Repeat', 'Cold Lead'],
  labels: ['vip', 'hk-retail', 'livefire-test', 'qa-test', 'promo-dec', 'follow-up', 'wholesale'],
  savedReplies: [
    { id: 'sr1', topic: 'Shipping', shortcut: '/ship', title: 'HK Shipping ETA', text: 'Thanks for reaching out to CruFex! We ship across Hong Kong via courier within 1–2 business days.' },
    { id: 'sr2', topic: 'Hours', shortcut: '/hours', title: 'Tsim Sha Tsui Pickup', text: 'Weekend pickup is available Sat–Sun, 11:00–20:00 at our Tsim Sha Tsui studio.' },
    { id: 'sr3', topic: 'Payment', shortcut: '/fps', title: 'FPS Verification', text: 'We have received your FPS reference. Our team is verifying payment and will confirm dispatch shortly.' },
    { id: 'sr4', topic: 'Support', shortcut: '/handoff', title: 'Escalate to Specialist', text: 'Let me loop in a specialist from our HK team to assist you directly.' }
  ],
  defaultAttributes: [
    { id: 'first_name', label: 'First Name', type: 'Text', visible: true, core: true },
    { id: 'last_name', label: 'Last Name', type: 'Text', visible: true, core: true },
    { id: 'phone', label: 'Phone Number', type: 'Phone', visible: true, core: true },
    { id: 'email', label: 'Email Address', type: 'Email', visible: true, core: true },
    { id: 'language', label: 'Language', type: 'Select', visible: true, core: true },
    { id: 'country', label: 'Country', type: 'Text', visible: true, core: true },
    { id: 'lifecycle', label: 'Lifecycle Stage', type: 'Select', visible: true, core: true },
    { id: 'assignee', label: 'Assignee', type: 'User', visible: true, core: true },
    { id: 'tags', label: 'Labels / Tags', type: 'Multi-select', visible: true, core: true },
    { id: 'opt_in_wa', label: 'WhatsApp Opt-in', type: 'Boolean', visible: true, core: true },
    { id: 'opt_out_stop', label: 'STOP Unsubscribed', type: 'Boolean', visible: true, core: true },
    { id: 'source_channel', label: 'Source Channel', type: 'Text', visible: true, core: true },
    { id: 'lead_source', label: 'Lead Source', type: 'Text', visible: true, core: false },
    { id: 'company_name', label: 'Company Name', type: 'Text', visible: true, core: false },
    { id: 'industry', label: 'Industry', type: 'Select', visible: false, core: false },
    { id: 'team_size', label: 'Team Size', type: 'Select', visible: false, core: false },
    { id: 'last_campaign', label: 'Last Broadcast', type: 'Text', visible: true, core: false },
    { id: 'last_active_at', label: 'Last Active', type: 'Datetime', visible: true, core: false },
    { id: 'utm_campaign', label: 'UTM Campaign', type: 'Text', visible: false, core: false },
    { id: 'cx_score', label: 'CX Score (1–5)', type: 'Number', visible: false, core: false },
    { id: 'preferred_branch', label: 'Preferred Branch', type: 'Text', visible: true, core: false }
  ],
  templates15: [
    { id: 't1', name: 'welcome_new_lead', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: '你好 {{1}}，多謝聯絡 CruFex！有咩幫到你？', footer: 'CRFX WP Console', buttons: ['查詢產品', '聯絡真人'] },
    { id: 't2', name: 'order_delivered_hk', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'en', body: 'Your order {{1}} has been delivered. Thank you for shopping with us!', footer: 'Reply HELP for support', buttons: ['Track Order'] },
    { id: 't3', name: 'dec_vip_promo', cat: 'Marketing', type: 'Limited Offer', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: '尊貴會員 {{1}}，年終禮遇碼 {{2}} 限時生效！', footer: '回覆 STOP 退訂', buttons: ['立即查看', '優惠碼'] },
    { id: 't4', name: 'fps_payment_reminder', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: '你好 {{1}}，溫馨提示訂單 {{2}} 尚待核對 FPS 轉數。', footer: 'CruFex HK', buttons: ['已轉數', '需要協助'] },
    { id: 't5', name: 'pickup_ready_tst', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: '你嘅訂單 {{1}} 已備妥，可於尖沙咀店 11:00–20:00 自取。', footer: 'CRFX Retail', buttons: ['查看地址'] },
    { id: 't6', name: 'appointment_confirm', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'en', body: 'Hi {{1}}, your appointment is confirmed for {{2}}.', footer: 'Reply RESCHEDULE to change', buttons: ['Confirm', 'Reschedule'] },
    { id: 't7', name: 'followup_idle_button', cat: 'Marketing', type: 'Interactive', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: '啱啱見你撳咗產品資料，想唔想預約試用或直接問價？', footer: '回覆 STOP 退訂', buttons: ['預約試用', '直接問價'] },
    { id: 't8', name: 'out_of_hours_notice', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: '多謝留言！我哋目前非辦公時間，同事將於下一個工作天回覆。', footer: '辦公時間 09:30–18:30', buttons: ['留低問題'] },
    { id: 't9', name: 'qa_db11_retest', cat: 'Utility', type: 'Standard', status: 'Approved (Test)', lang: 'en', body: 'QA verification broadcast {{1}}. Please ignore if received on test device.', footer: 'CRFX QA', buttons: ['OK'] },
    { id: 't10', name: 'new_season_carousel', cat: 'Marketing', type: 'Carousel', status: 'Draft', lang: 'zh_HK', body: '精選 5 款冬季新品推介，即刻向左滑動睇詳情。', footer: '回覆 STOP 退訂', buttons: ['瀏覽系列'] },
    { id: 't11', name: 'catalog_highlight', cat: 'Marketing', type: 'Catalog', status: 'Draft', lang: 'zh_HK', body: '打開 WhatsApp 產品目錄一鍵選購熱賣項目。', footer: '回覆 STOP 退訂', buttons: ['開啟目錄'] },
    { id: 't12', name: 'winback_30d', cat: 'Marketing', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: '好耐冇見 {{1}}！今期有新貨到港，歡迎返嚟睇睇。', footer: '回覆 STOP 退訂', buttons: ['睇新貨'] },
    { id: 't13', name: 'shipping_delay_update', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'en', body: 'Update: Order {{1}} courier ETA moved to {{2}} due to weather.', footer: 'CRFX Support', buttons: ['Contact Agent'] },
    { id: 't14', name: 'webinar_invite', cat: 'Marketing', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: '誠邀你參加 {{1}} 網上分享會，名額有限。', footer: '回覆 STOP 退訂', buttons: ['立即報名'] },
    { id: 't15', name: 'invoice_issued', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'en', body: 'Invoice {{1}} has been issued for your account.', footer: 'CruFex Billing', buttons: ['View Invoice'] }
  ],
  workflowSteps19: [
    { cat: 'Triggers', name: 'Inbound Message', desc: 'Trigger when message received' },
    { cat: 'Triggers', name: 'Button Reply', desc: 'Trigger on template quick reply' },
    { cat: 'Triggers', name: 'Lifecycle Changed', desc: 'When contact stage moves' },
    { cat: 'Triggers', name: 'Scheduled Time', desc: 'Run daily / cron schedule' },
    { cat: 'Triggers', name: 'Incoming Webhook', desc: 'External HTTP POST trigger' },
    { cat: 'Actions', name: 'Send Message', desc: 'Free-form or snippet reply' },
    { cat: 'Actions', name: 'Send Template', desc: 'Approved WhatsApp template' },
    { cat: 'Actions', name: 'Assign Agent / Team', desc: 'Direct or round-robin assign' },
    { cat: 'Actions', name: 'Update Lifecycle', desc: 'Move contact stage' },
    { cat: 'Actions', name: 'Add / Remove Label', desc: 'Tag contact for segmentation' },
    { cat: 'Actions', name: 'Set Contact Field', desc: 'Write attribute value' },
    { cat: 'Actions', name: 'Add Internal Note', desc: 'Handoff summary note' },
    { cat: 'Actions', name: 'Close Conversation', desc: 'Resolve with closing note' },
    { cat: 'Logic', name: 'Branch / Condition', desc: 'If/else attribute or text check' },
    { cat: 'Logic', name: 'Wait / Delay', desc: 'Pause minutes, hours, or days' },
    { cat: 'Logic', name: 'Business Hours Gate', desc: 'Route in/out of hours' },
    { cat: 'Logic', name: 'AI Intent Classifier', desc: 'Detect intent (credits apply)' },
    { cat: 'Logic', name: 'Trigger AI Agent', desc: 'Hand over to AI Chatbot' },
    { cat: 'Developer', name: 'HTTP Request', desc: 'Call external API endpoint' }
  ],
  workflowTemplates37: [
    'Welcome New Lead', 'Button Follow-up (Idle 2h)', 'Out-of-Hours Auto Reply', 'STOP Unsubscribe Guard',
    'Round-Robin HK Sales', 'VIP Fast-track Routing', 'FPS Payment Check', 'Missed Call Follow-up',
    'Delivery ETA Inquiry', 'Order Status Webhook', 'Warranty Registration', 'Return & Exchange Intake',
    'Booking Reminder 24h', 'Booking Confirmation', 'No-show Re-engagement', 'Lead Qualification 3-Q',
    'Catalog Inquiry Handoff', 'Wholesale Quote Intake', 'Multi-language Route', 'SLA Escalation 15m',
    'Reopen Dormant Lead', 'Post-Delivery Check-in', 'Event Registration', 'Seminar Countdown',
    'Promo Code Redemption', 'Referral Reward Intake', 'Survey Follow-up', 'Negative Sentiment Alert',
    'AI Receptionist Handoff', 'Invoice Reminder 3d', 'Birthday Greeting', 'Store Pickup Ready',
    'Branch Locator Flow', 'Stock Back-in Alert', 'Cart Event (Pending Source)', 'Browse Abandonment (Pending)', 'Weekly Internal Escalation'
  ],
  analyticsReports11: [
    {
      key: 'kpi', idRef: '#111', title: 'Dashboard KPI Summary', status: 'partial',
      desc: 'Workspace top-level volume, open queue, contacts, and broadcast snapshot.',
      cols: ['Metric', 'Current Period', 'Previous Period', 'Delta', 'Source'],
      rows: [
        ['Inbound Messages', '1,482', '1,290', '+14.9%', 'WA Cloud API'],
        ['Outbound Messages', '1,105', '984', '+12.3%', 'Inbox + Broadcast'],
        ['Open Conversations', '10', '14', '-28.6%', 'Inbox Live'],
        ['Unreplied Queue', '4', '6', '-33.3%', 'Inbox Filter'],
        ['Active Contacts', '628', '581', '+8.1%', 'Contacts Model'],
        ['Broadcasts Sent', '12', '9', '+33.3%', 'Broadcast Engine']
      ]
    },
    {
      key: 'performance', idRef: '#112', title: 'Agent Performance', status: 'missing',
      desc: 'First response time (FRT), resolution time, and response-time buckets by teammate.',
      cols: ['Agent', 'Assigned', 'Resolved', 'Median FRT', 'FRT < 5m', 'FRT > 30m'],
      rows: [
        ['Samuel Lai', '42', '39', '3m 18s', '78%', '4%'],
        ['John Lai', '38', '35', '4m 42s', '66%', '8%'],
        ['Mia Chan', '29', '27', '2m 54s', '83%', '3%'],
        ['Unassigned Queue', '4', '0', '—', '—', '—']
      ]
    },
    {
      key: 'messages', idRef: '#113', title: 'Message Insights', status: 'missing',
      desc: 'Cross-tab breakdown by direction, message category, and delivery status.',
      cols: ['Direction', 'Category', 'Queued', 'Sent', 'Delivered', 'Read', 'Failed'],
      rows: [
        ['Outbound', 'Utility Template', '0', '420', '412', '368', '8'],
        ['Outbound', 'Marketing Template', '12', '640', '619', '405', '21'],
        ['Outbound', 'Service (24h Window)', '0', '530', '526', '489', '4'],
        ['Inbound', 'Customer Free-form', '0', '—', '1,482', '—', '0']
      ]
    },
    {
      key: 'lifecycle', idRef: '#114', title: 'Sales & Lifecycle Funnel', status: 'missing',
      desc: 'Stage distribution across the 7 seeded Lifecycle stages (manual transitions).',
      cols: ['Stage', 'Contacts', 'Share', 'Avg Days in Stage', 'Transition Mode'],
      rows: [
        ['New Lead', '194', '30.9%', '1.8d', 'Manual / Rule'],
        ['Qualified', '128', '20.4%', '3.2d', 'Manual'],
        ['Hot Lead', '76', '12.1%', '2.1d', 'Manual'],
        ['Payment', '42', '6.7%', '1.4d', 'Manual'],
        ['Customer', '132', '21.0%', '—', 'Manual'],
        ['Repeat', '38', '6.1%', '—', 'Manual'],
        ['Cold Lead', '18', '2.9%', '14.0d', 'Manual']
      ]
    },
    {
      key: 'calls', idRef: '#115', title: 'Calls Report', status: 'missing',
      desc: 'WhatsApp voice call volume, duration, missed rate, and recording coverage.',
      cols: ['Date', 'Inbound Calls', 'Outbound Calls', 'Missed', 'Avg Duration', 'Recorded'],
      rows: [
        ['2026-12-28', '—', '—', '—', '—', 'Feature not live'],
        ['2026-12-27', '—', '—', '—', '—', 'Enable in Channels'],
        ['2026-12-26', '—', '—', '—', '—', 'Pending WA Voice']
      ]
    },
    {
      key: 'automation', idRef: '#116', title: 'Automation Execution Log', status: 'partial',
      desc: 'Per-action execution trace across rules and follow-up engine triggers.',
      cols: ['Timestamp', 'Rule / Workflow', 'Trigger', 'Action', 'Outcome', 'Latency'],
      rows: [
        ['12-28 10:05', 'Button Follow-up (Idle)', 'Quick Reply + 2h', 'Send Template #t7', 'Succeeded', '420ms'],
        ['12-28 09:42', 'Keyword: FPS', 'Inbound Match', 'Add Note + Assign', 'Succeeded', '190ms'],
        ['12-28 09:15', 'STOP Opt-out Guard', 'Keyword: STOP', 'Set opt_out_stop=true', 'Succeeded', '110ms'],
        ['12-28 08:50', 'Out-of-Hours Route', 'Off-hours Gate', 'Skipped (No armed rule)', 'Skipped', '45ms'],
        ['12-27 21:10', 'QA Webhook Action', 'HTTP POST', 'External Endpoint', 'Failed (504)', '3012ms']
      ]
    },
    {
      key: 'bot', idRef: '#117', title: 'Bot & Agent Flow Analytics', status: 'missing',
      desc: 'Node reach, drop-off points, handoff rate, and version breakdown.',
      cols: ['Node / Version', 'Version', 'Reached', 'Completed', 'Dropped', 'Human Handoff'],
      rows: [
        ['Greeting & Intent Menu', 'v1.4', '310', '289', '21 (6.8%)', '0'],
        ['FAQ KB Lookup', 'v1.4', '214', '166', '18 (8.4%)', '30'],
        ['Pricing Clarification', 'v1.3', '92', '64', '12 (13.0%)', '16'],
        ['Fallback Escalation', 'v1.4', '46', '46', '0 (0.0%)', '46']
      ]
    },
    {
      key: 'cx', idRef: '#118', title: 'CX Insights (Internal Weekly)', status: 'missing',
      desc: 'Topic clustering and internal weekly coaching digest (separate from #165 merchant recap).',
      cols: ['Topic', 'Mentions', 'Sentiment Mix', 'AI Coaching Note', 'Trend'],
      rows: [
        ['Shipping / ETA', '48', 'Pos 62% / Neu 28% / Neg 10%', 'Share courier tracking earlier', '+12%'],
        ['FPS Payment Verification', '31', 'Pos 45% / Neu 42% / Neg 13%', 'Confirm receipt SLA clearly', '+5%'],
        ['Stock & Sizing', '26', 'Pos 70% / Neu 25% / Neg 5%', 'Add stock snippet to /size', '-3%'],
        ['Coexistence Setup', '9', 'Pos 22% / Neu 56% / Neg 22%', 'Point to Meta case SOP', '+9%']
      ]
    },
    {
      key: 'leaderboard', idRef: '#119', title: 'Leaderboard (Top 10 Agents)', status: 'missing',
      desc: 'Rankings across resolved conversations and SLA adherence.',
      cols: ['Rank', 'Agent / Team', 'Resolved', 'SLA Met', 'Reopen Rate', 'CSAT'],
      rows: [
        ['1', 'Mia Chan (HK Support)', '27', '96%', '3.7%', '—'],
        ['2', 'Samuel Lai (Owner)', '39', '92%', '2.6%', '—'],
        ['3', 'John Lai (HK Ops)', '35', '89%', '5.7%', '—']
      ]
    },
    {
      key: 'broadcast', idRef: '#120', title: 'Broadcast Report', status: 'partial',
      desc: 'Channel and label performance across recent broadcast campaigns.',
      cols: ['Campaign', 'Channel', 'Label', 'Recipients', 'Delivered', 'Read', 'Replied', 'Failed'],
      rows: [
        ['QA DB11 retest 20261228', 'WhatsApp', 'qa-test', '12', '10', '8', '2', '2'],
        ['Year-End VIP Preview', 'WhatsApp', 'vip', '240', '231', '174', '38', '9'],
        ['TST Pickup Reminder', 'WhatsApp', 'hk-retail', '86', '84', '71', '19', '2'],
        ['Winter Catalog Teaser', 'WhatsApp', 'promo-dec', '410', '396', '262', '41', '14']
      ]
    },
    {
      key: 'capi', idRef: '#163', title: 'CAPI / ROAS Attribution Report', status: 'missing',
      desc: 'Meta Conversions API event feedback and attributed campaign return.',
      cols: ['Ad Campaign', 'Source', 'Click-to-WA Leads', 'CAPI Events Sent', 'Attributed Spend', 'ROAS'],
      rows: [
        ['HK Holiday CTWA', 'Meta Ads', '128', '94 (Purchase/Lead)', '待定', '—'],
        ['TST Studio Lookalike', 'Meta Ads', '64', '48 (Lead)', '待定', '—'],
        ['TikTok Promo Form', 'TikTok Ads', '22', '0 (Pending)', '待定', '—']
      ]
    }
  ]
};
