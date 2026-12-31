# BRIEF — VS Code 試做 #2：crfx-console-demo 尾數清理

日期：2026-12-30。範圍得兩格，係上一輪 Copilot 補缺口收口嗰陣留低既尾數：
1. `data-functions.js` 內部中文描述 → 英文
2. Broadcast 範例姓名 → 中性佔位

PMO 喺 v2 zip 副本預掃既實數（你部機嗰份可能有出入，**以你自己掃出既清單為準**）：
- `data-functions.js`：183 行有中文 — 主體係功能清單 dataset 既 `name` 欄（§1–§13）+ 8 行 section 註解
- `app-core.js`：3 行有中文 — 2 行係 Broadcast 逐人送達報告入面既 `Samuel 苗`、1 行係 status map 既 key `'已 live'`（**陷阱格，見下**）
- 其餘檔案：0 行中文

---

## 俾 Copilot 既 prompt（成段貼入 crfx-console-demo 嗰個 VS Code 資料夾既 Chat）

```
今次淨清兩格尾數，唔掂任何結構同邏輯。照舊規矩：workspace 相對路徑、唔好估（冇寫明既入 docs/missing-spec.md）、唔掂 live／GitHub、唔開 branch。

【開工前先出清單，等我覆「確認」先改】
掃晒成個資料夾所有 .js／.html，將所有含中文字既字串逐行列出（檔案 + 行號 + 原文），分三組：
- A 組：data-functions.js 功能清單 dataset 既 name 欄 + section 註解
- B 組：Broadcast 範圍入面既人名範例（預掃見到 app-core.js 有兩行 Samuel 苗，喺逐人送達報告度；你掃到其他 Broadcast 範圍既人名都列埋）
- C 組：其他任何含中文既字串（逐行列，唔好自己分類做「唔使改」）
另外獨立一格：全資料夾搜「Samuel」同「苗」既所有出現位（檔案 + 行號），分開標明邊啲喺 Broadcast 範圍、邊啲喺 Inbox／Contacts 主人公範例度。

【改法 — 確認後先做】
1. A 組：逐行忠實譯做英文。淨改字串內容 —id／sec／status／pri／page／target 欄、數字、★ 等符號、括號結構一律唔郁。譯文要同原意逐格對得返（例：「種子屬性 21 已入」入面既 21 要保留）。
2. B 組：人名換中性佔位 — Samuel 苗 → Sample Customer 1；如果掃到其他人名，照 Sample Customer 2、3… 順序編落去，同一個原名全程用同一個佔位。Inbox／Contacts 主人公嗰啲 Samuel 苗出現位唔准掂（唔喺今次範圍）。
3. C 組：逐行喺清單度等我確認先改，冇確認既唔好郁。
4. 陷阱格（唔好中招）：app-core.js 有個 status map 用左 '已 live' 做 key — key 係邏輯唔係顯示文字，今次唔准改佢。你只准喺交付報告度寫低你既分析：有冇任何數據會 emit '已 live' 呢個值、改佢會咬到邊度。

【硬規矩】
- 成輪改動只准係字串字面內容既替換：唔准改 key、欄名、id、status 值、函數、結構、格式排版（縮排／引號款式照舊）。
- 改完每個 .js 行 node --check；再全資料夾重掃中文：data-functions.js 要去到 0（除左 C 組未確認嗰啲，逐行列明）；app-core.js 淨返可以有 '已 live' key 嗰一行。
- 唔准順手改其他嘢（版面、顏色、邏輯、其他檔案既英文文案一律唔掂）。

【交付】
1. 改好既檔案（預期淨係 data-functions.js + app-core.js；多過呢兩個要喺報告解釋點解）。
2. docs/tails-run-20261230.md：一張完整對照表（原文 → 新文、檔案 + 行號）、重掃結果數字、node --check 結果、'已 live' key 既分析、[MISSING_SPEC] 追補。
```

---

## 驗收點（PMO 判）

1. **字串限定**：PMO 將新舊兩版各自抽走字串內容後逐行對 — 除字串外必須全等（key／結構／邏輯零改動）；node --check 全過。
2. **A 組齊**：data-functions.js 中文行數 → 0（C 組未確認行除外，逐行有列）；抽查譯文同原意對位、數字／符號冇跌。
3. **B 組齊 + 冇過界**：Broadcast 範圍既 Samuel 苗 = 0；Inbox／Contacts 主人公既 Samuel 苗出現次數同改前一致（PMO 會數）。
4. **陷阱格企得住**：`'已 live'` key 原封不動；報告入面有佢既 emit 分析。
5. **對照表完整**：PMO 用自己既預掃清單逐行勾 — 表入面缺任何一行 = 嗰格未交。
