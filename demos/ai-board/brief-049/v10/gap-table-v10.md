# v10 交版對照表 — 差距全表逐格狀態（2026-12-30）

基底：mockup HTML 本體（MD5 e5356084…，84,426 B）｜v10 成品：demos/ai-board/brief-049/v10/（以 mockup 本體改，定版功能 port 入）
狀態字眼：收咗／收咗（轉化）／有意跌＋理由／未掂


## 卷頭

| 頁 | 元素 | 原判定（mockup vs v9） | v10 狀態 |
|---|---|---|---|

## 一、頁面／section 清單對位

| 頁 | 元素 | 原判定（mockup vs v9） | v10 狀態 |
|---|---|---|---|
| 全域 | 頁面架構 | 走樣 | 收咗 — mockup 3-view 本體（Ask／Control／Agents）；定版報告以第 4 view「Report」新增（port 必要，申報） |
| 全域 | Sidebar brand | 走樣 | 收咗 — mockup 基底本體保留 |
| 全域 | Nav 項目 | 走樣 | 收咗 — mockup 3 項本體（Ask／Control Room 帶 LIVE chip／Agents）；Report 一項完成會議後先出現（新增，申報） |
| 全域 | Sidebar footer 狀態 | 走樣 | 收咗 — mockup 基底本體保留 |
| 全域 | Topbar | 走樣 | 收咗 — mockup 基底本體保留 |
| 全域 | Role 色系統 | 走樣 | 收咗（兔哥嗰半申報）— v10 色值逐位照 mockup AGENTS 原文 color：CSO #7C3AED／CPO #EA580C／CFO #059669／CTO #2563EB／CMO #DB2777／COO #D97706／CRO #4F46E5／RISK #B45309／LEGAL #0891B2／CHRO #0D9488；tint／border／glow 照 mockup CSS 由 color 衍生，冇改值；v9 嗰套 --role-* 色冇帶入。判定嗰半等 BA desk 補 |
| 全域 | Mini activity pill（邊兩位辯論緊） | 缺 | 收咗 — mockup 基底本體保留 |

## 二、Control Room

| 頁 | 元素 | 原判定（mockup vs v9） | v10 狀態 |
|---|---|---|---|
| Control Room | 成頁 arena 舞台 | 缺 | 收咗 — mockup 基底本體保留 |
| Control Room | Sonar 擴散波 | 缺 | 收咗 — mockup 基底本體保留 |
| Control Room | Radar 旋轉環 | 缺 | 收咗 — mockup 基底本體保留 |
| Control Room | Central Hub 資訊 | 走樣 | 收咗 — mockup 基底本體保留 |
| Control Room | Flying bots 行為 | 弱 | 收咗 — mockup 60fps 本體（真飛行＋thought bubble＋halo） |
| Control Room | Curved beams & packets | 缺 | 收咗 — mockup 基底本體保留 |
| Control Room | KPI row | 走樣 | 收咗 — mockup 基底本體保留 |
| Control Room | Progress bar | 弱 | 收咗 — mockup 本體（四色漸變＋條紋＋comet）；會議模式下進度由會議步數＋評審步數真驅動，唔係計時假行 |
| Control Room | Live Debate Stream 成欄 | 缺 | 收咗 — 成欄保留（mockup 本體），兼載定版會議問答／小結論／數據位／§5A gate 卡 |
| Control Room | Debate msg-card 結構 | 缺 | 收咗 — mockup 基底本體保留 |
| Control Room | Logs tab | 弱 | 收咗 — mockup 基底本體保留 |
| Control Room | Typing row | 缺 | 收咗 — mockup 基底本體保留 |
| Control Room | Inject 中途插嘴 | 缺 | 收咗 — mockup 基底本體保留 |
| Control Room | Pause／1x／Re-run 控制 | 缺 | 收咗 — mockup 基底本體保留 |
| Control Room | 計時 clock | 缺 | 收咗 — mockup 基底本體保留 |
| Control Room | Executive Network Status Strip | 缺 | 收咗 — mockup 基底本體保留 |
| Control Room | Consensus 卡 + Copy Summary | 缺 | 收咗 — 卡照 mockup；內容換定版總判三格（Pivot or Test／死穴／30 日方案），加「查看完整報告 →」掣入報告 view |

## 三、動畫 keyframes 逐組對位

| 頁 | 元素 | 原判定（mockup vs v9） | v10 狀態 |
|---|---|---|---|
| 動畫 | `driftAurora` | 在 | 收咗 — 基底本體保留 |
| 動畫 | `gradientShift` | 缺 | 收咗 — mockup 基底本體保留 |
| 動畫 | `spinSlow` | 缺 | 收咗 — mockup 基底本體保留 |
| 動畫 | `dotRing` | 缺 | 收咗 — mockup 基底本體保留 |
| 動畫 | `blinkSoft` | 缺 | 收咗 — mockup 基底本體保留 |
| 動畫 | `viewFade` | 缺 | 收咗 — mockup 基底本體保留 |
| 動畫 | `floatUp` | 缺 | 收咗 — mockup 基底本體保留 |
| 動畫 | `svgSpin` | 缺 | 收咗 — mockup 基底本體保留 |
| 動畫 | `svgSpinRev` | 缺 | 收咗 — mockup 基底本體保留 |
| 動畫 | `sonarExpand` | 缺 | 收咗 — mockup 基底本體保留 |
| 動畫 | `hubMorph` | 缺 | 收咗 — mockup 基底本體保留 |
| 動畫 | `dotBounce` | 在 | 收咗 — 基底本體保留 |
| 動畫 | `botHalo` | 缺 | 收咗 — mockup 基底本體保留 |
| 動畫 | `moveStripes` | 缺 | 收咗 — mockup 基底本體保留 |
| 動畫 | `eqBounce` | 缺 | 收咗 — mockup 基底本體保留 |
| 動畫 | `msgPop` | 缺 | 收咗 — mockup 基底本體保留 |
| 動畫 | `dotPulse` | 多出 | 有意跌 — v9 自加元素；v10 以 mockup 本體為準（mockup 有自家對應形／唔再需要），唔保留 |
| 動畫 | `rotateCW` | 多出 | 有意跌 — v9 自加元素；v10 以 mockup 本體為準（mockup 有自家對應形／唔再需要），唔保留 |
| 動畫 | `rotateCCW` | 多出 | 有意跌 — v9 自加元素；v10 以 mockup 本體為準（mockup 有自家對應形／唔再需要），唔保留 |
| 動畫 | `corePulse` | 多出 | 有意跌 — v9 自加元素；v10 以 mockup 本體為準（mockup 有自家對應形／唔再需要），唔保留 |
| 動畫 | `nodeBreathe` | 多出 | 有意跌 — v9 自加元素；v10 以 mockup 本體為準（mockup 有自家對應形／唔再需要），唔保留 |
| 動畫 | `corePulse3` | 多出 | 有意跌 — v9 自加元素；v10 以 mockup 本體為準（mockup 有自家對應形／唔再需要），唔保留 |
| 動畫 | `orbitSlow` | 多出 | 有意跌 — v9 自加元素；v10 以 mockup 本體為準（mockup 有自家對應形／唔再需要），唔保留 |
| 動畫 | `bobA`／`bobB`／`bobC`／`bobD` | 多出 | 有意跌 — v9 自加元素；v10 以 mockup 本體為準（mockup 有自家對應形／唔再需要），唔保留 |
| 動畫 | `statePulse` | 多出 | 有意跌 — v9 自加元素；v10 以 mockup 本體為準（mockup 有自家對應形／唔再需要），唔保留 |
| 動畫 | `rowIn` | 多出 | 收咗（轉化）— 報告／清單行入場，keyframes 已隨報告 CSS port 入 v10 |
| 動畫 | `barGrow` | 多出 | 收咗（轉化）— 報告分項 bar 用，keyframes 已隨報告 CSS port 入 v10 |
| 動畫 | `heroIn` | 多出 | 有意跌 — v9 自加元素；v10 以 mockup 本體為準（mockup 有自家對應形／唔再需要），唔保留 |
| 動畫 | `modalIn` | 多出 | 有意跌 — 出處：mockup modal 本體入場動畫係自家 keyframe `msgPop`（`.modal-card { animation: msgPop 0.28s ease }`，v10 index.html CSS 在場），v10 照本體用 msgPop，v9 嗰個 modalIn 唔再需要、唔保留 |
| 動畫 | `pulseGlow` | 多出 | 有意跌 — v9 自加元素；v10 以 mockup 本體為準（mockup 有自家對應形／唔再需要），唔保留 |

## 四、Ask 頁

| 頁 | 元素 | 原判定（mockup vs v9） | v10 狀態 |
|---|---|---|---|
| Ask | 步驟架構 | 走樣 | 收咗 — mockup 基底本體保留 |
| Ask | 輸入類型 3 格 | 缺 | 收咗 — mockup 基底本體保留 |
| Ask | 問題輸入框 | 弱 | 收咗 — mockup 長問句框本體，兼作創業構想輸入（Activate 攞嚟開會）；v9 嗰個 300 字一句構想框唔另設 |
| Ask | Quick prompt chips | 弱 | 收咗 — mockup 基底本體保留 |
| Ask | Response Depth 3 格 | 缺 | 收咗 — mockup 基底本體保留 |
| Ask | Intelligence Mode 2 格 | 缺 | 收咗 — mockup 基底本體保留 |
| Ask | Agent Selection Auto／Manual | 缺 | 收咗 — 形照 mockup；預設 panel 按 SML 混合案改定版 8 位，Auto 文案同步改「standard 8-executive panel」 |
| Ask | Agent picker 卡 | 走樣 | 收咗 — 10 位池照 mockup；RISK（魔鬼代言人）加 🔒 LOCKED，㩒佢出 toast 講明鎖死原因 |
| Ask | Activate CTA | 走樣 | 收咗 — 掣照 mockup；行為改接定版開會流程（R1–R3 問答＋§5A 驗證＋評審＋報告） |

## 五、Agents 頁

| 頁 | 元素 | 原判定（mockup vs v9） | v10 狀態 |
|---|---|---|---|
| Agents | 目錄頁標題／說明 | 走樣 | 收咗 — mockup 基底本體保留 |
| Agents | Agent 卡欄位 | 走樣 | 收咗 — mockup 10 位高管池本體（色／domain 照 AGENTS 原文） |
| Agents | Profile 彈窗本體 | 在 | 收咗 — mockup agentModal 本體 |
| Agents | 彈窗欄位 — Primary Mission | 缺 | 收咗 — mockup AGENTS 本體自帶齊全內容（10 位逐位四格齊） |
| Agents | 彈窗欄位 — Decision Lens | 缺 | 收咗 — mockup AGENTS 本體自帶齊全內容（10 位逐位四格齊） |
| Agents | 彈窗欄位 — Best Used When | 缺 | 收咗 — mockup AGENTS 本體自帶齊全內容（10 位逐位四格齊） |
| Agents | 彈窗欄位 — Key Questions This Agent Asks | 缺 | 收咗 — mockup 10 位高管池本體（色／domain 照 AGENTS 原文） |
| Agents | CFO — Chief Financial Officer | 缺 | 收咗 — mockup 10 位高管池本體（色／domain 照 AGENTS 原文） |
| Agents | CTO — Chief Technology Officer | 缺 | 收咗 — mockup 10 位高管池本體（色／domain 照 AGENTS 原文） |
| Agents | CMO — Chief Marketing Officer | 缺 | 收咗 — mockup 10 位高管池本體（色／domain 照 AGENTS 原文） |
| Agents | COO — Chief Operations Officer | 缺 | 收咗 — mockup 10 位高管池本體（色／domain 照 AGENTS 原文） |
| Agents | CSO — Chief Strategy Officer | 缺 | 收咗 — mockup 10 位高管池本體（色／domain 照 AGENTS 原文） |
| Agents | CPO — Chief Product Officer | 缺 | 收咗 — mockup 10 位高管池本體（色／domain 照 AGENTS 原文） |
| Agents | CRO — Chief Revenue Officer | 缺 | 收咗 — mockup 10 位高管池本體（色／domain 照 AGENTS 原文） |
| Agents | LEGAL — General Counsel | 缺 | 收咗 — mockup 10 位高管池本體（色／domain 照 AGENTS 原文） |
| Agents | RISK — Chief Risk Officer | 缺 | 收咗 — mockup 10 位高管池本體（色／domain 照 AGENTS 原文） |
| Agents | CHRO — Chief People Officer | 缺 | 收咗 — mockup 10 位高管池本體（色／domain 照 AGENTS 原文） |
| Agents | PM 主席（pm） | 多出 | 收咗（轉化）— 定版 8 席功能保留，身份對應落 mockup 高管池：主席→CSO／Product→CPO／Finance→CFO／Design→COO／Marketing→CMO／魔鬼代言人→RISK（鎖死）／客人本人→CRO／對手本人→CSO（對手視角） |
| Agents | Product（product） | 多出 | 收咗（轉化）— 定版 8 席功能保留，身份對應落 mockup 高管池：主席→CSO／Product→CPO／Finance→CFO／Design→COO／Marketing→CMO／魔鬼代言人→RISK（鎖死）／客人本人→CRO／對手本人→CSO（對手視角） |
| Agents | Finance（finance） | 多出 | 收咗（轉化）— 定版 8 席功能保留，身份對應落 mockup 高管池：主席→CSO／Product→CPO／Finance→CFO／Design→COO／Marketing→CMO／魔鬼代言人→RISK（鎖死）／客人本人→CRO／對手本人→CSO（對手視角） |
| Agents | Design（design） | 多出 | 收咗（轉化）— 定版 8 席功能保留，身份對應落 mockup 高管池：主席→CSO／Product→CPO／Finance→CFO／Design→COO／Marketing→CMO／魔鬼代言人→RISK（鎖死）／客人本人→CRO／對手本人→CSO（對手視角） |
| Agents | Marketing（marketing） | 多出 | 收咗（轉化）— 定版 8 席功能保留，身份對應落 mockup 高管池：主席→CSO／Product→CPO／Finance→CFO／Design→COO／Marketing→CMO／魔鬼代言人→RISK（鎖死）／客人本人→CRO／對手本人→CSO（對手視角） |
| Agents | 魔鬼代言人（devil） | 多出 | 收咗（轉化）— 定版 8 席功能保留，身份對應落 mockup 高管池：主席→CSO／Product→CPO／Finance→CFO／Design→COO／Marketing→CMO／魔鬼代言人→RISK（鎖死）／客人本人→CRO／對手本人→CSO（對手視角） |
| Agents | 客人本人（customer） | 多出 | 收咗（轉化）— 定版 8 席功能保留，身份對應落 mockup 高管池：主席→CSO／Product→CPO／Finance→CFO／Design→COO／Marketing→CMO／魔鬼代言人→RISK（鎖死）／客人本人→CRO／對手本人→CSO（對手視角） |
| Agents | 對手本人（competitor） | 多出 | 收咗（轉化）— 定版 8 席功能保留，身份對應落 mockup 高管池：主席→CSO／Product→CPO／Finance→CFO／Design→COO／Marketing→CMO／魔鬼代言人→RISK（鎖死）／客人本人→CRO／對手本人→CSO（對手視角） |

## 六、Colour tone

| 頁 | 元素 | 原判定（mockup vs v9） | v10 狀態 |
|---|---|---|---|
| 全域 | 底色 `--bg-canvas` | 在 | 收咗 — 基底本體保留 |
| 全域 | 點陣背景 | 在 | 收咗 — 基底本體保留 |
| 全域 | Aurora blobs | 走樣 | 收咗 — mockup 基底本體保留 |
| 全域 | 主色 | 走樣 | 收咗 — mockup 基底本體保留 |
| 全域 | 漸變組合 | 走樣 | 收咗 — mockup 基底本體保留 |
| 全域 | 玻璃面 | 在 | 收咗 — 基底本體保留 |
| 全域 | Ink／muted | 走樣 | 收咗 — mockup 基底本體保留 |
| 全域 | 字體 | 走樣 | 收咗 — mockup 基底本體保留 |

## 未核到 2 格（照 brief 企住，唔估）

- mockup modal backdrop 關閉：已核 — mockup 本體 code 在場（backdrop 㩒落自己度即關，v10 index.html `$('agentModal')` click handler），v10 原樣保留
- ESC 關閉：mockup 原稿冇呢格 — **已按 Product 總部 2026-12-30 裁示補入做標準（對原稿嘅有意改良，唔係修缺陷）**：v10 內唯一 modal（agentModal）ESC 可關，CDP 實測過
- flying bot 點擊行為：mockup 本體 = 㩒 bot 開該位 agent profile 彈窗（code 在場）；實際點擊手感未逐位實測，企住待 QA

統計（本表逐格，全表 96 行判定＋未核到 2 格；總部 brief 計 109 格，同全表行數差 13，請 BA desk 對返計法）：收咗／轉化 84 格／有意跌 12 格（全屬 v9 自加 keyframes／元素，mockup 有對應形）／未掂 0 格（未核到 2 格另列，照 brief 企住）