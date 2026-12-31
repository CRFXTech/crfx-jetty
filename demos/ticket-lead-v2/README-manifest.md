# Ticket／Lead Mockup 一套（連 Flow）— 交付清單

- 出圖：兔哥 2026-12-31；內容底稿：`ba-desk/ticket-lead-mockup-content-pack-20261231.md`（Research 出）
- 本地正本：`~/workspace/layout-html/ticket-lead/`（gen.py 生成 18 張 HTML + render-all.mjs 出圖；改版改 gen.py 重出）
- 冇 deploy live（照規矩，gen 包經 Zion 交收）

## 畫面（Zion 01-Inbox，檔名前綴 ticket-lead-mockup-）

| 圖 | 內容 | Zion ID |
|---|---|---|
| 00-flow.png | Flow 總覽：主 flow 8 步 + 畫面清單 + TBD 留位表 | 1YtBMFA5YMSltH4UNoNaNMNu_1KD8rb6f |
| 01-tickets-multi.png | §1 票列表 — 多票主態（Guard 資訊格照定版句） | 1jHetNbt08UxifUYyEufSq-Tmefe63kQO |
| 01b-tickets-single.png | §1 得 1 張票 | 12Em4306HCwHBxDqoReBvH4lEZHF92Ugm |
| 01c-tickets-nowaiting.png | §1 Waiting = 0 | 1zIS7Pe8ZkjFMjqoYvBfIHkughcaj6BV3 |
| 01d-tickets-guardoff.png | §1 Guard OFF 成版樣 | 1uLe4L8BenhQbsC88TPxbwYIyyGJK6kB0 |
| 01e-tickets-empty.png | §1 空狀態 | 1t4s2a7Ol6FfB55Z5zd3TBocSvTFDGUKN |
| 02-ticket-detail.png | §2 票詳情 + Service Log 時間線（雙視圖掣／摺起長命票／auto vs 人手結案分開標） | 1RScMQBr9DRPu-sYNYkf_dNt1UMfNbA2V |
| 03a-new-ticket-guard.png | §3 開票 + Guard 彈出（force_new_issue 預設唔剔） | 1KR_sCx3QDnZmsRn2hDmbdbNsor8xXx9o |
| 03b-orphan-ticket.png | §3 孤兒票表單（assignee 唔准空；reason code 留位） | 1NziO9Mgl7oScg97AmJgD_wiBgLeqK0IY |
| 03c-waiting-selector.png | §3 Waiting 重開選擇器（>1 主態 + =1 自動／=0 冇候選兩分支同版交代） | 1P9eNRr11ruFPRg9HbCLuzNpfLsE_cozj |
| 04-closing.png | §4 Closing 面（TC-002 預覽／TC-007 Promise 提示／fallback 原文照抄） | 1OYSrvIL7-5tX7NespgMMOwuUxkby-Luw |
| 05-tasks.png | §5 Task 列表 + 詳情（Promise 來源標記／Overdue／Stale） | 1kP9p78o_0MqpPAVav8zO2EqidksvP44R |
| 06-contact-lead.png | §6 Contact — Lead 態（banner 人話版／頁籤收起／歸因摺起區／Latest 真 3 條） | 1icwCEJt35Nj-swyuNEcbdDTczoW9Vwsy |
| 06b-contact-customer.png | §6 Contact — Customer 態（頁籤出返晒） | 1QeiAngIpaYcO1Ztf_mbKvFKHm8gYBb3e |
| 07-reports.png | §7 CS 報表四項（口徑註腳齊／工作量分欄／示例數標明） | 1Izq1MM6IhQzF2Xg9NujIic5bMbsQZdqZ |
| 08-settings.png | §8 設定（清單 mode+語言分組／編輯／恆常 Preview／進階展開示範） | 1zaaSUtouVQyi4oKb2pAZgsaF-r4Urou6 |
| 08b-settings-guardoff.png | §8 Guard OFF 態（頁頭 pill 轉灰／banner／進階停用／Promise 標籤 Paused） | 1qYlAxVwpeEc4ieg7pHyEM5z_tpjDD2BF |
| 10-assistant.png | §10 AI Assistant 第一期（唯讀摘要／確認後寫預覽卡／主動建議／三級邊界／audit 提示） | 1iBl9gg1Flyl5ePlNIgoTvH8XEWsaSQRH |

## 照 §0 基準自查

- 全標籤 sidebar + Workspace 左欄頂 + CHANNELS 狀態點 ✓；主 CTA 一律藍掣 #2f72f6、冇黑掣 ✓
- Status pill 全圖同一套（Open 藍／In Progress 琥珀／Resolved 綠／Closed 灰；Sub-status 描邊 pill）✓
- 每個列表有空狀態 ✓；版面冇 dev 欄名（banner 改人話；欄名 key 只喺孤兒票系統位註解出現）✓
- §1 五個分支齊；§3 選擇器三分支齊（=1 自動嗰格以註解卡交代，唔係獨立畫面 — 因為嗰個態本身冇 UI 出）

## TBD 留位（冇估、原位標紫色 TBD 牌）

- TBD-1 變數符號：§8 編輯格用中性 [票號] 佔位 + 牌仔講明未定，冇跟舊 mockup {name} 款
- TBD-2 §6 pill 照 enum 出（LEAD／CUSTOMER）；TBD-3 頁籤跟 A10 寫 Surveys，牌仔標住對位中
- TBD-4 §6 階段紀錄格標留位；TBD-5 §5 狀態照稿用語（待辦／Overdue／Stale）；TBD-6 §3b reason code 淨出空揀位
- TBD-8 Priority 值照稿示例（Normal／Low／High）+ 主列表第一行標牌；TBD-12 Category 示例值 + §3a 標牌
- §9 Welcome／CSAT Phase 2 — 冇畫（照派工）
