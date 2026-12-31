# Ticket／Lead Mockup 改版 Rev2 — 交付清單（2026-12-31）

- 改版依據：SML comments（內容包附錄 B）+ 海獺師傅 thread 096 scenario + 雙語名詞表（含 5b）
- Zion 01-Inbox 檔名前綴：`ticket-lead-mockup-rev2-`；本地正本 layout-html/ticket-lead/（gen.py）
- v1 嗰套已被今版 supersede；logic 零改動，今輪只改 presentation

## 改版四格

1. **分家**：票列表 = Support case 專版（簡單 ticketing），sales_lead 行已抽走；Lead／Sales 喺 §6 線
2. **分類欄**：列表 + 詳情頁頭補 Category／Sub-Category（基本大類 + 客人 custom category；示例值，正式照 005b）
3. **改名**：孤兒票 → **內部票／Internal Ticket**（全套統一，實查零殘留）
4. **票詳情真內容**（新）：票頭 → 案件內容卡 → 處理狀態卡 → 分流邊界格 → 時間線（最尾、原有唔郁）
   - 案件內容：客人問緊乜（原話摘要）／想做乜（期望結果）分開兩格、Case Type、Product＋SKU、關聯訂單／發票／上次工單、有冇問價、入線 Channel
   - 處理狀態：已核實事實 vs 待核實問題兩欄、阻塞點＋等待方、SLA＋已作承諾＋下一步負責方、核對紀錄
   - 示例兩版：(a) 02 回電票（漏件、WhatsApp 轉入要求回撥、回電窗口／結果、補寄承諾上限）(b) 02b 問價票（FB 入線、購買意圖分流標示、交接原因、Sales 下一步）

## 圖（19 張）

| 圖 | Zion ID |
|---|---|
| 00-flow | 1r4JJPNH-QynzK5y_v1vhRrPWEbCiiGD_ |
| 01-tickets-multi | 1sNrL4LTfM9ysQzhb_TWxdq5WiVt390ca |
| 01b-tickets-single | 1Z_eoVVoDIDEZXyLn_UazuLoSTT6CwTpt |
| 01c-tickets-nowaiting | 1Ixt9cOmf4UIQuaZZvB3s1oKrPCwGWBxk |
| 01d-tickets-guardoff | 1yQJGMYZDzD_j5lknzw9yrLTm0MxNGCZf |
| 01e-tickets-empty | 165T9xlGY9rSRuqwQCTJIYty-6j6ToEGf |
| 02-ticket-detail（a 回電票） | 1Wi1R7nb0dhzI9_sLNwvtIUQNqAJrtz2K |
| 02b-ticket-detail-price（b 問價票） | 1Izgd0losW07r5AinctZuCUtbyvAoSChS |
| 03a-new-ticket-guard | 1jDFVD8joVRv5Uc7IRPj5YO4CY3M-h3Tk |
| 03b-orphan-ticket（版面已改名內部票；檔名保留舊 slug） | 1xvoeNM5D34SjbFRoqlDtK-q96QspR0uD |
| 03c-waiting-selector | 1o-jFT88_vAIboc974U-DRmGNIbG9fMam |
| 04-closing | 1yjPn1pNnjpnM7VBbv85LIAXF0B2X8p4a |
| 05-tasks | 1vcYo748iMUaSKLdx5Gbkf-i3wYdQfvQE |
| 06-contact-lead | 1AVbrA4OQIZ9q1OKO5FWJmi-zJ2SyA5Wp |
| 06b-contact-customer | 1uMqWWWCktLinTpOEJX9HKsE42p0JMxRn |
| 07-reports | 1kYb28Vvaidj4-BtM-ZoXo2NWtVNoO5nn |
| 08-settings | 1s6SBak4C3XP9UeptpIT7-da1jL7WWUyd |
| 08b-settings-guardoff | 1Icvh6j7AkcBgS1P20nSKKYiRwcKH6-rI |
| 10-assistant | 1GK4mnnim98PMpWd8hdkKn6IskjTrEtL9 |

## 自報兩格（照實）

- (a) 票 Category 示例用「送貨查詢／其他」：細類示例值表冇「漏件」呢個細類，冇自己作新值，用「其他」頂住；Case Type 先係「漏件 Missing Item」。Research 對內容嗰陣可裁要唔要補細類值。
- (b) 票 Case Type 用「使用教學 How-to」（問分別／啱唔啱用嗰部分），問價本身靠 Price Asked 旗標 + 分流格表達；如果 scenario 原意係問價票唔入 Case Type，請 Research 裁示點標。
- 名詞照雙語表落（5b 18 對齊）；表入面「建議」嗰啲名 SML 拍完如果改，全套跟住換。
