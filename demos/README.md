# CRFX Demo Site（demos/）

SML 2026-12-26 定版流程：**所有 mockup／demo 一律上 demo site 俾 confirm，唔再響 chat 貼 HTML 檔睇版**（會移位、唔實在）。Chat 只俾 demo site 連結 + 響 demo site 實際渲染截出嚟嘅圖。正式規矩見 SOP：CRFX-SOP-20261226-01（Zion 02-CRFX）。

- 網址：https://crfxtech.github.io/crfx-jetty/demos/
- **位置定版（SML 2026-12-26 拍板「Keep it」）：就用 CRFXTech/crfx-jetty 嘅 `demos/` 專區做正式 demo site，唔開獨立 repo、唔搬。**
- 定位：GitHub Pages = 實驗／睇版用；正式嘢照舊 S3／crufex.com，唔好混

## 結構（三層：Project → Module／Flow → 貨件）
```
demos/
  index.html                    跨 project 總表
  <project>/index.html          該 project 嘅 Demo Page List（keep update，硬要求）
  <project>/<module>/<貨件>/
      record.md                 版本歷史／Design review／SML 判定原話／跟進清單（編號制）
      v1/index.html             第 1 版（唔覆蓋）
      v2/index.html             第 2 版（另開路徑，舊版保留）
```
- Project：`jizo`／`console`／`crfx`
- Module：`m1-inbox`／`m2-automation`／`m3-minicdp`／`m4-attribution-omo`／`m5-ai-hitl`／`m6-chat-commerce`；基本盤入 `base-<類>`；跨 module 入 `_plan`／`_shell`
- 貨件編號：`f###` = STAGE2 功能編號、`s##` = Scenario、`p###` = 計劃類、`l#` = 版面殼

證據截圖（Design review 嗰啲）入 Zion Design 資料庫（02-CRFX/Design/）做正本，record.md 寫明 Zion 路徑 + Drive ID 引用 — git 只放文字檔，圖片唔入 git（SOP v1.3）。

## 流程（每件貨照行）
1. 上架新版本（新路徑）→ **同一個 commit** 更新：project Demo Page List 嗰行 + 根總表嗰格 + record.md（三處唔同步 = 未交貨）
2. **Design team review** → 結果入 record.md；唔過轉「退回待改」，唔准卡響「review 中」
3. 俾 SML demo site 連結睇版 → 佢嘅判定（對／錯）同 comments **原話**入 record.md
4. 下一版：逐項對返 comments — record.md「跟進清單」逐項編號寫改咗未／邊版改，reviewer 覆核按編號勾銷

## 狀態字眼（固定六態）
開發中 → Design review 中 → 退回待改（第 X 版）→ 等 SML 睇版 → SML 已判（對／錯）→ 已跟進（新版）
Demo Page List 每行另有「未改錯項」格：跟進清單未勾銷條數。
