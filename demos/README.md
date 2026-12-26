# CRFX Demo Site（demos/）

SML 2026-12-26 定版流程：**所有 mockup／demo 一律上 demo site 俾 confirm，唔再響 chat 貼 HTML 檔睇版**（會移位、唔實在）。Chat 只俾 demo site 連結 + 響 demo site 實際渲染截出嚟嘅圖。

- 網址：https://crfxtech.github.io/crfx-jetty/demos/
- Repo：CRFXTech/crfx-jetty（`demos/` 專區；新 repo 建立俾 GitHub App 權限擋住，SML 若要獨立 repo，開空 repo 後成套搬過去，git 歷史跟走）
- 定位：GitHub Pages = 實驗／睇版用；正式嘢照舊 S3／crufex.com，唔好混

## 結構
```
demos/
  index.html            總表（每件貨一格：版本／上架日／Design review／SML 判定／連結）
  records/<slug>.md     每件貨一個紀錄檔（見下面格式）
  <slug>/v1/index.html  第 1 版（版本號入路徑）
  <slug>/v2/index.html  第 2 版（另開路徑，舊版唔覆蓋唔刪除）
```

## 流程（每件貨照行）
1. 上架新版本（新路徑）→ 更新總表嗰格 + 紀錄檔版本歷史
2. **Design team review** → 結果入紀錄檔；未過唔好俾 SML
3. 俾 SML demo site 連結睇版 → 佢嘅判定（對／錯）同 comments **原話**入紀錄檔
4. 下一版：逐項對返 comments — 紀錄檔「跟進清單」逐項寫改咗未／邊版改，唔准改完當冇事

## 紀錄檔格式（records/<slug>.md）
- 係乜（一段）／現行版本／上架（日期＋邊個）
- 版本歷史表：版本｜日期｜改咗乜｜來源（邊個要求改）
- Design review 表：日期｜結果｜意見
- SML 判定表：日期｜判定（對／錯）｜comments 原話
- 跟進清單表：#｜來源 comment｜改咗未｜邊版改
