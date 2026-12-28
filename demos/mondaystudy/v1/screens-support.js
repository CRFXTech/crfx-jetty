/* CRFX Console — Supporting Screens (Auth, Onboarding, Channels, Settings/Org/Admin, Catalog, Calls/Ads, Academy, Public Site) */
(function () {
  const C = window.CRFX;
  const D = window.CRFX_DATA;
  const { esc, statusDot, fnTag, toast, openModal, navigate } = C;

  /* ================= 8. AUTH / SIGNUP / INVITE REDEEM (§1 #1, #2) ================= */
  C.registerScreen("auth", {
    title: "Auth / 登記與邀請兌換",
    subtitle: "§1 #1–#2 · 現行唔係公開自助註冊（Admin 開 workspace + owner invite 兌換）",
    defaultSub: "invite",
    render(st) {
      const sub = st.sub || "invite";
      return `
        <div class="pane" style="height:100%;">
          <div class="subtab-bar">
            <button class="subtab ${sub === "invite" ? "is-active" : ""}" data-sub="invite">Owner Invite 兌換（現行真路徑）</button>
            <button class="subtab ${sub === "login" ? "is-active" : ""}" data-sub="login">登入目標形態 ${fnTag(1)}</button>
            <button class="subtab ${sub === "signup" ? "is-active" : ""}" data-sub="signup">公開登記表目標形態 ${fnTag(2)}</button>
          </div>
          <div class="pane-layout">
            <div class="pane" style="flex:1;padding:28px 36px;overflow-y:auto;">
              ${sub === "invite" ? `
                <div style="max-width:440px;">
                  <div class="note-callout warn mb-12">核實正本（Onboarding 第 1 格）：現行<strong>冇公開自助註冊</strong>。由 Admin 嚮導開 Workspace 並發 owner invite；客撳連結兌換、設密碼及驗證 email（#105 CLOSED Pass）。</div>
                  <h2 style="font-size:18px;margin-bottom:12px;">兌換邀請並設立密碼</h2>
                  <div class="kv-form"><label>邀請電郵（已驗證連結）</label><input class="input" value="owner@demo-hk.example" readonly /></div>
                  <div class="kv-form"><label>設定密碼</label><input class="input" type="password" value="••••••••••" /></div>
                  <div class="note-callout gray mb-12 text-xs">MFA TOTP (#141)：API 層已通並與 020 共用 validator，但<strong>綁定流程嗰半未驗齊</strong>，唔當全齊。</div>
                  <button class="btn btn-primary w-full" type="button" data-nav="onboarding" data-subtab="survey">完成開戶，前往下一步 →</button>
                </div>
              ` : sub === "login" ? `
                <div style="max-width:440px;">
                  <h2 style="font-size:18px;margin-bottom:12px;">登入 CRFX Console ${fnTag(1)}</h2>
                  <div class="kv-form"><label>Tenant ID（選填）</label><input class="input" placeholder="e.g. demo-hk" /></div>
                  <div class="kv-form"><label>電郵</label><input class="input" placeholder="name@company.hk" /></div>
                  <div class="kv-form"><label>密碼 / 6 位驗證碼（電郵 code 為目標形態）</label><input class="input" type="password" placeholder="••••••" /></div>
                  <div class="col-gap">
                    <button class="btn btn-primary w-full" type="button" data-nav="dashboard">登入（示範）</button>
                    <button class="btn w-full" type="button" onclick="CRFX.toast('Google 登入（#1 目標形態，現行密碼制）')">使用 Google 帳戶繼續</button>
                  </div>
                </div>
              ` : `
                <div style="max-width:460px;">
                  <div class="note-callout gray mb-12">目標形態：公開自助登記表 + consent + 「點知我哋」來源（#2 部分）。</div>
                  <div class="kv-form"><label>公司名稱</label><input class="input" placeholder="香江精品茶室" /></div>
                  <div class="kv-form"><label>工作電郵</label><input class="input" placeholder="owner@company.hk" /></div>
                  <div class="kv-form"><label>點知我哋？（來源寫入 CRM #55）</label><select class="select"><option>朋友 / 同行轉介</option><option>Google 搜尋</option><option>Instagram / Facebook 廣告</option><option>活動 / 講座</option></select></div>
                  <label class="row-start text-xs mb-12"><input type="checkbox" checked /> 同意條款及私隱政策（consent）</label>
                  <button class="btn btn-primary w-full" type="button" data-nav="onboarding" data-subtab="survey">建立試用帳戶 →</button>
                </div>
              `}
            </div>
            <div class="pane pane-subtle" style="width:380px;flex:0 0 380px;padding:28px;">
              <h3 style="font-size:15px;margin-bottom:10px;">註冊設定 10 格摘要</h3>
              <div class="col-gap" style="gap:6px;">
                ${D.onboardingSteps.map((s) => `<div class="field-row"><span>${s.step}. ${esc(s.title.split("：")[0])}</span>${statusDot(s.status)}</div>`).join("")}
              </div>
              <div class="mt-12"><button class="btn-link" type="button" id="authOpenFlowBtn">打開完整對照表 →</button></div>
            </div>
          </div>
        </div>
      `;
    },
    bind(root) {
      root.querySelectorAll("[data-sub]").forEach((b) => b.addEventListener("click", () => navigate("auth", b.dataset.sub)));
      root.querySelector("#authOpenFlowBtn").addEventListener("click", C.openFlowMatrixModal);
    }
  });

  /* ================= 9. ONBOARDING 10-STEP WIZARD (§1 #3-#6) ================= */
  C.registerScreen("onboarding", {
    title: "Onboarding 設定流程",
    subtitle: "註冊設定 10 格（含 Survey 目標形態、示範機械人、種子 5 樣實況）",
    defaultSub: "checklist",
    render(st) {
      const sub = st.sub || "checklist";
      const doneCnt = Object.values(st.checklistDone).filter(Boolean).length;
      return `
        <div class="pane" style="height:100%;">
          <div class="subtab-bar">
            <button class="subtab ${sub === "checklist" ? "is-active" : ""}" data-sub="checklist">Checklist 10 格進度 ${fnTag(6)}</button>
            <button class="subtab ${sub === "survey" ? "is-active" : ""}" data-sub="survey">行業 Survey (第 4 格) ${fnTag(3)}</button>
            <button class="subtab ${sub === "demobot" ? "is-active" : ""}" data-sub="demobot">示範機械人＋導覽 ${fnTag(4)}</button>
          </div>
          <div class="scroll-pane">
            ${sub === "checklist" ? `
              <div class="page-section">
                <div class="row-between mb-12">
                  <div><strong style="font-size:15px;">完成進度：${doneCnt} / 10</strong> <span class="text-xs muted">（① 客自己 set · ② System 自動 · ③ 問一條問題幫佢 set）</span></div>
                  <div class="row-start"><button class="btn btn-sm" type="button" data-nav="channels" data-subtab="pre">連 WhatsApp 號 →</button><button class="btn btn-sm btn-primary" type="button" data-nav="dashboard">前往 Dashboard</button></div>
                </div>
                <div class="progress-track mb-16"><div class="progress-fill" style="width:${doneCnt * 10}%;"></div></div>
                <div class="card">
                  ${D.onboardingSteps.map((s) => `
                    <div class="step-list-item">
                      <span class="step-circle ${st.checklistDone[s.step] ? "done" : ""}" data-toggle-step="${s.step}">${st.checklistDone[s.step] ? "✓" : s.step}</span>
                      <div style="flex:1;min-width:0;">
                        <div class="row-between">
                          <strong>${s.step}. ${esc(s.title)}</strong>
                          <div class="row-start"><span class="chip">類 ${s.cat}</span>${statusDot(s.status)}</div>
                        </div>
                        <div class="text-xs muted mt-8">${esc(s.system)}</div>
                      </div>
                      <button class="btn btn-sm" type="button" data-nav="${s.route}" data-subtab="${s.sub}">前往</button>
                    </div>
                  `).join("")}
                </div>
                <div class="note-callout warn mt-12">
                  <strong>第 5 格種子核實：</strong>數據層 5 樣已入（範本 <strong>15</strong> / Lifecycle <strong>7</strong> / Labels <strong>7</strong> / Saved replies <strong>4</strong> / 預設屬性 <strong>21</strong>）。AI 內容包種子未接通（live 0/0/0），唔當已有。
                </div>
              </div>
            ` : sub === "survey" ? `
              <div class="page-section" style="max-width:680px;">
                <div class="note-callout gray mb-12">Onboarding Survey ${fnTag(3)}（未有，目標形態）：問客行業/規模/角色/渠道/用途 → 落 CRM 登記庫 (#55) 並即生示範機械人 (#4)。</div>
                <div class="card card-pad">
                  <div class="kv-form"><label>你係邊個行業？</label><select class="select"><option>餐飲 / 茶餐廳</option><option>零售 / 網店電商</option><option>美容 / 診所預約</option><option>B2B 批發服務</option></select></div>
                  <div class="kv-form"><label>團隊規模</label><select class="select"><option>1–5 人</option><option>6–20 人</option><option>21–50 人</option></select></div>
                  <div class="kv-form"><label>主要目標</label><div class="row-start"><label class="chip"><input type="checkbox" checked /> 客服收發</label><label class="chip"><input type="checkbox" checked /> 廣播推廣</label><label class="chip"><input type="checkbox" /> 預約提醒</label></div></div>
                  <button class="btn btn-primary mt-12" type="button" data-sub="demobot">生成示範機械人預覽 →</button>
                </div>
              </div>
            ` : `
              <div class="page-section" style="max-width:680px;">
                <div class="note-callout gray mb-12">Survey 即生示範機械人＋導覽 ${fnTag(4)}（未有，目標形態）。</div>
                <div class="card card-pad">
                  <div class="card-title mb-8">已按「餐飲 / 茶餐廳」生成示範設定（模擬）</div>
                  <div class="field-row"><span>建議歡迎語</span><span>「歡迎光臨！想訂座定睇餐牌？」</span></div>
                  <div class="field-row"><span>建議標籤</span><span>晚市訂座 / 外賣自取 / 熟客</span></div>
                  <div class="field-row" style="border-bottom:0;"><span>注意</span><span>AI 內容包種子未接通，現只套用通用 5 樣種子。</span></div>
                  <div class="mt-12"><button class="btn btn-primary" type="button" data-nav="ai" data-subtab="agent">去 AI Chatbot 檢視 →</button></div>
                </div>
              </div>
            `}
          </div>
        </div>
      `;
    },
    bind(root, st) {
      root.querySelectorAll("[data-sub]").forEach((b) => b.addEventListener("click", () => navigate("onboarding", b.dataset.sub)));
      root.querySelectorAll("[data-toggle-step]").forEach((c) => c.addEventListener("click", () => {
        const k = Number(c.dataset.toggleStep);
        st.checklistDone[k] = !st.checklistDone[k];
        navigate("onboarding", "checklist");
      }));
    }
  });

  /* ================= 10. CHANNELS (§2 #12-#25) ================= */
  C.registerScreen("channels", {
    title: "Channels 渠道連接",
    subtitle: "★ IG / Messenger 核實未起（Coming soon）· WhatsApp 新號已 live",
    defaultSub: "grid",
    render(st) {
      const sub = st.sub || "grid";
      const list = [
        { id: 12, name: "WhatsApp Business（全新號碼）", st: "live", txt: "已連接 · +852 5XXX 0192（1 號 = 1 Workspace）", act: "Test Connection" },
        { id: 13, name: "WhatsApp Coexistence（App 共存）", st: "partial", txt: "註冊未完成 · Meta 個案 30106467712370246 (error 133010)", act: "查看指引" },
        { id: 15, name: "Instagram DM ★", st: "missing", txt: "未連接 / Coming soon（渠道整合未起）", act: "未起" },
        { id: 16, name: "Facebook Messenger ★", st: "missing", txt: "未連接 / Coming soon（渠道整合未起）", act: "未起" },
        { id: 17, name: "TikTok", st: "missing", txt: "未連接 · 目標形態 (P3)", act: "未起" },
        { id: 18, name: "SMS 多供應商", st: "missing", txt: "Twilio / Bird / Vonage / Telnyx / Custom", act: "未起" },
        { id: 19, name: "Email 多供應商", st: "missing", txt: "Google / Gmail / Yahoo / M365 / SMTP", act: "未起" },
        { id: 20, name: "RCS", st: "missing", txt: "未連接 · 目標形態 (P3)", act: "未起" },
        { id: 21, name: "網站 Live Chat", st: "missing", txt: "未連接 · 目標形態 (P3)", act: "未起" },
        { id: 22, name: "Telegram / LINE / Viber / WeChat", st: "missing", txt: "未連接 · 目標形態 (P3)", act: "未起" },
        { id: 23, name: "Custom Channel 自訂渠道", st: "missing", txt: "未連接 · 目標形態 (P3)", act: "未起" }
      ];
      return `
        <div class="pane" style="height:100%;">
          <div class="subtab-bar">
            <button class="subtab ${sub === "grid" ? "is-active" : ""}" data-sub="grid">所有渠道與統一狀態 ${fnTag(24)}</button>
            <button class="subtab ${sub === "pre" ? "is-active" : ""}" data-sub="pre">連接前鋪墊版 & 共用試用號 ${fnTag(25)} ${fnTag(14)}</button>
          </div>
          <div class="scroll-pane">
            ${sub === "pre" ? `
              <div class="page-section" style="max-width:860px;">
                <div class="note-callout warn mb-12"><strong>連號實況（照 02-onboarding-steps.md 專節）：</strong>Embedded signup 未有，現由我哋照 SOP 陪客行；App 同 API 共存未通（error 133010），唔准向客保證共存得。</div>
                <div class="grid-2">
                  <div class="card card-pad">
                    <div class="row-between mb-8"><strong>路徑 A：全新 WhatsApp 號碼</strong>${statusDot("live", "建議 / 已 live")}</div>
                    <p class="text-sm muted">照標準流程連去你自己 Meta 帳戶，號碼與付款由你直接擁有，連完即用。</p>
                    <button class="btn btn-primary btn-sm" type="button" data-sub="grid">檢視連接卡 (#12)</button>
                  </div>
                  <div class="card card-pad">
                    <div class="row-between mb-8"><strong>路徑 B：先用共用試用號碼</strong>${statusDot("missing", "#14 未有")}</div>
                    <p class="text-sm muted">未準備好號碼前，先試玩收發、Snippets 同追擊循環（目標形態）。</p>
                    <button class="btn btn-sm" type="button" onclick="CRFX.toast('共用試用號碼為 #14 目標形態（未有）')">啟動試用號</button>
                  </div>
                </div>
              </div>
            ` : `
              <div class="page-section">
                <div class="grid-3">
                  ${list.map((ch) => `
                    <div class="card card-pad">
                      <div class="row-between mb-8">
                        <strong style="font-size:13px;">${esc(ch.name)}</strong>
                        ${fnTag(ch.id)}
                      </div>
                      <div class="mb-8">${statusDot(ch.st, ch.st === "live" ? "Connected" : ch.st === "partial" ? "Waiting / 跟進中" : "未連接")}</div>
                      <div class="text-xs muted mb-12" style="min-height:30px;">${esc(ch.txt)}</div>
                      <button class="btn btn-sm" type="button" ${ch.st === "missing" ? "disabled" : ""} onclick="CRFX.toast('${esc(ch.name)}：${esc(ch.act)}')">${esc(ch.act)}</button>
                    </div>
                  `).join("")}
                </div>
              </div>
            `}
          </div>
        </div>
      `;
    },
    bind(root) {
      root.querySelectorAll("[data-sub]").forEach((b) => b.addEventListener("click", () => navigate("channels", b.dataset.sub)));
    }
  });

  /* ================= 11. SETTINGS / ORG / ADMIN / DEV (§1 #7-#11, §11 #129-#142, #164) ================= */
  C.registerScreen("settings", {
    title: "Settings / 管理與開發者",
    subtitle: "左設定目錄 + 右貼滿內容面（含 Org 層、2FA、Login as 已 live）",
    defaultSub: "users",
    render(st) {
      const sub = st.sub || "users";
      const items = [
        ["org", "Organization / 多 Workspace", 7, "Org Tier"],
        ["billing", "Plan / 加購 / 折扣 / 帳單", 8, "Org Tier"],
        ["users", "用戶管理與邀請", 129, "Workspace"],
        ["roles", "角色體系", 130, "Workspace"],
        ["teams", "團隊管理", 131, "Workspace"],
        ["notifications", "通知矩陣", 132, "Workspace"],
        ["profile", "個人資料 / 密碼 / 語言", 133, "Workspace"],
        ["security", "安全（2FA / SSO / 遮罩）", 141, "Security"],
        ["impersonate", "Login as (Impersonation)", 164, "Security"],
        ["api", "API 金鑰管理", 134, "Developer"],
        ["api_ref", "API Reference", 135, "Developer"],
        ["webhooks", "Webhooks (入/出站)", 136, "Developer"],
        ["integrations", "Integrations 目錄 (8 項)", 137, "Growth"],
        ["widgets", "Growth Widgets (聊天掣/QR)", 138, "Growth"],
        ["export", "Data Export", 139, "Data"],
        ["files", "Files 檔案庫", 140, "Data"]
      ];

      let body = "";
      if (sub === "org") {
        body = `<div class="note-callout gray mb-12">Organization 設定層 ${fnTag(7)}（未有，目標形態）：跨 Workspace 管理帳戶、管理員與安全策略。</div>
          <div class="card"><table class="data-table"><thead><tr><th>Workspace</th><th>成員</th><th>WhatsApp 號</th><th>狀態</th></tr></thead><tbody>
            <tr><td>旺角門市與網店</td><td>8</td><td>+852 5XXX 0192</td><td>${statusDot("live", "運作中")}</td></tr>
            <tr><td>銅鑼灣旗艦店 (示例)</td><td>4</td><td>未連接</td><td>${statusDot("missing", "未連接")}</td></tr>
            <tr><td>B2B 批發查詢 (示例)</td><td>2</td><td>未連接</td><td>${statusDot("missing", "未連接")}</td></tr>
          </tbody></table></div>`;
      } else if (sub === "billing") {
        body = `<div class="note-callout gray mb-12">客戶自助揀 plan／加購／季年折扣／帳單資料 ${fnTag(8)} ${fnTag(9)} ${fnTag(10)} ${fnTag(11)}（未有，現行由 CRFX 代辦）。</div>
          <div class="grid-3 mb-12">
            <div class="card card-pad"><strong>Starter (示例)</strong><div style="font-size:20px;font-weight:700;margin:6px 0;">HK$490/月</div><div class="text-xs muted">季付 -10% / 年付 -20%</div></div>
            <div class="card card-pad" style="border-color:var(--primary);"><strong>Growth (示例)</strong><div style="font-size:20px;font-weight:700;margin:6px 0;color:var(--primary);">HK$1,290/月</div><div class="text-xs muted">加購 AI 點數 / 自動化觸發 (#9)</div></div>
            <div class="card card-pad"><strong>Enterprise (示例)</strong><div style="font-size:20px;font-weight:700;margin:6px 0;">聯絡報價</div><div class="text-xs muted">多 Workspace / SSO</div></div>
          </div>
          <div class="card card-pad"><div class="card-title mb-8">結帳帳單資料 (#11 目標形態)</div><div class="row-start"><label class="chip"><input type="radio" name="btype" checked /> 公司發票</label><label class="chip"><input type="radio" name="btype" /> 個人</label></div></div>`;
      } else if (sub === "users") {
        body = `<div class="note-callout live mb-12">用戶管理＋邀請 #129 已 live（invite 兌換 + 驗證 + 重發成鏈 #105 CLOSED Pass）。</div>
          <div class="row-between mb-12"><input class="input input-sm" style="width:260px;" placeholder="輸入同事 email 邀請..." /><button class="btn btn-sm btn-primary" type="button" onclick="CRFX.toast('已發出邀請連結（#129 已 live）')">發送 Invite</button></div>
          <div class="card"><table class="data-table"><thead><tr><th>成員</th><th>Email</th><th>角色</th><th>狀態</th></tr></thead><tbody>
            <tr><td>Chan Mei</td><td>chanmei@demo.hk</td><td>Owner</td><td>${statusDot("live", "已啟用")}</td></tr>
            <tr><td>Ho Kit</td><td>hokit@demo.hk</td><td>Agent</td><td>${statusDot("live", "已啟用")}</td></tr>
            <tr><td>Wong Siu</td><td>wong@demo.hk</td><td>Agent</td><td>${statusDot("partial", "待兌換 / 可重發")}</td></tr>
          </tbody></table></div>`;
      } else if (sub === "roles") {
        body = `<div class="note-callout warn mb-12">角色體系 ${fnTag(130)}（部分）：現行 3 角色（Owner / Admin / Agent），細粒度權限與限制項為目標形態。</div>`;
      } else if (sub === "teams") {
        body = `<div class="note-callout warn mb-12">團隊管理 ${fnTag(131)}（部分）：支援以團隊做共享及指派單位。</div><div class="card card-pad">旺角晚市訂座組 (3 人) · 網店客服組 (2 人)</div>`;
      } else if (sub === "notifications") {
        body = `<div class="note-callout gray mb-12">通知矩陣 ${fnTag(132)}（未有）：逐事件 × 桌面通知 × 聲音提示。</div><div class="card"><table class="data-table"><thead><tr><th>事件</th><th>桌面通知</th><th>聲音</th></tr></thead><tbody><tr><td>新未分派對話</td><td><input type="checkbox" checked /></td><td><input type="checkbox" checked /></td></tr><tr><td>被指派對話</td><td><input type="checkbox" checked /></td><td><input type="checkbox" /></td></tr></tbody></table></div>`;
      } else if (sub === "profile") {
        body = `<div class="card card-pad" style="max-width:480px;"><div class="card-title mb-8">個人資料 / 改密碼 / 介面語言 ${fnTag(133)}（部分）</div><div class="kv-form"><label>顯示名稱</label><input class="input" value="Chan Mei" /></div><div class="kv-form"><label>介面語言</label><select class="select"><option>繁體中文 (香港)</option><option>English</option></select></div></div>`;
      } else if (sub === "security") {
        body = `<div class="col-gap">
          <div class="card card-pad"><div class="row-between"><strong>2FA / MFA TOTP ${fnTag(141)}</strong>${statusDot("live", "★ 020 已落地 live")}</div><div class="text-xs muted mt-8">API 層真登入已通；提醒：onboarding 綁定流程嗰半未驗齊。</div></div>
          <div class="card card-pad"><div class="row-between"><strong>SSO / 遮罩電話電郵 / 惡意軟件掃描 ${fnTag(142)}</strong>${statusDot("missing", "未有")}</div><div class="text-xs muted mt-8">P3 企業安全目標形態。</div></div>
        </div>`;
      } else if (sub === "impersonate") {
        body = `<div class="note-callout live mb-12">★ Login as (Admin Impersonation) ${fnTag(164)} 已落地 live — 連 audit log、頂部 banner 及敏感操作限制。</div>
          <button class="btn btn-primary" type="button" id="triggerImpBtn">${st.impersonating ? "退出 Login as 模式" : "模擬進入 Login as（顯示頂部 Audit Banner）"}</button>`;
      } else if (sub === "api") {
        body = `<div class="note-callout gray mb-12">API 金鑰管理 ${fnTag(134)}（未有）：只顯示一次 / 撤銷 / 到期 / 權限範圍。</div><button class="btn btn-sm btn-primary" type="button" disabled>＋ 建立 API Key（未有）</button>`;
      } else if (sub === "api_ref") {
        body = `<div class="note-callout gray mb-12">API Reference endpoint 目錄 ${fnTag(135)}（未有）：<code>GET /v1/contacts</code>、<code>POST /v1/messages</code>、<code>GET /v1/broadcasts</code>。</div>`;
      } else if (sub === "webhooks") {
        body = `<div class="note-callout warn mb-12">Webhooks ${fnTag(136)}（部分）：入站已有；出站事件目錄與傳送 log 未成套。</div>`;
      } else if (sub === "integrations") {
        body = `<div class="note-callout gray mb-12">Integrations 目錄 ${fnTag(137)}（目標 8 項，未有）：</div>
          <div class="grid-4">${["Shopify", "Facebook", "Google Sheet", "WooCommerce", "WhatsApp Shop", "Make", "Zendesk", "Salesforce"].map((x) => `<div class="card card-pad"><strong>${x}</strong><div class="mt-8">${statusDot("missing", "未連接")}</div></div>`).join("")}</div>`;
      } else if (sub === "widgets") {
        body = `<div class="note-callout gray mb-12">Growth Widgets ${fnTag(138)}（未有）：網站懸浮聊天掣 embed code + WhatsApp QR Code 產生器。</div>`;
      } else if (sub === "export") {
        body = `<div class="note-callout warn mb-12">Data export ${fnTag(139)}（部分）：揀選資料種類 + 非同步完成通知。</div><button class="btn btn-sm btn-primary" type="button" onclick="CRFX.toast('已排程非同步匯出（示例）')">申請匯出</button>`;
      } else {
        body = `<div class="note-callout warn mb-12">Files 檔案庫 ${fnTag(140)}（部分）：訊息及 Broadcast 共用圖片/PDF 素材。</div><div class="card card-pad">FAQ_2026_HK.pdf (1.4 MB) · weekend_tea.jpg (480 KB)</div>`;
      }

      let lastGrp = "";
      const tree = items.map(([k, lbl, id, grp]) => {
        const hdr = grp !== lastGrp ? `<div class="tree-group-title">${grp}</div>` : "";
        lastGrp = grp;
        return `${hdr}<button class="tree-item ${sub === k ? "is-active" : ""}" data-sub="${k}"><span>${lbl}</span>${fnTag(id)}</button>`;
      }).join("");

      return `
        <div class="pane-layout">
          <div class="pane pane-subtle" style="width:270px;flex:0 0 270px;">
            <div class="pane-head"><strong class="text-sm">設定目錄</strong></div>
            <div class="pane-body">${tree}</div>
          </div>
          <div class="pane" style="flex:1;overflow-y:auto;"><div class="pane-pad">${body}</div></div>
        </div>
      `;
    },
    bind(root, st) {
      root.querySelectorAll("[data-sub]").forEach((b) => b.addEventListener("click", () => navigate("settings", b.dataset.sub)));
      const imp = root.querySelector("#triggerImpBtn");
      if (imp) imp.addEventListener("click", () => { C.setImpersonating(!st.impersonating); navigate("settings", "impersonate"); });
    }
  });

  /* ================= 12. CATALOG / E-COMMERCE (§10 #123-#128) ================= */
  C.registerScreen("catalog", {
    title: "Catalog / 電商",
    subtitle: "§10 #123–#128（全部未有，目標形態支撐區）",
    defaultSub: "products",
    render(st) {
      const sub = st.sub || "products";
      return `
        <div class="pane" style="height:100%;">
          <div class="subtab-bar">
            <button class="subtab ${sub === "products" ? "is-active" : ""}" data-sub="products">產品目錄 ${fnTag(123)}</button>
            <button class="subtab ${sub === "orders" ? "is-active" : ""}" data-sub="orders">訂單列表 ${fnTag(124)}</button>
            <button class="subtab ${sub === "payments" ? "is-active" : ""}" data-sub="payments">結帳 / 產品卡 ${fnTag(125)} ${fnTag(128)}</button>
            <button class="subtab ${sub === "integrations" ? "is-active" : ""}" data-sub="integrations">Shopify / Woo ${fnTag(126)} ${fnTag(127)}</button>
          </div>
          <div class="page-section scroll-pane">
            <div class="note-callout gray mb-12">支撐區（P3 未有）：起好後會提供訂單事件源，先至可自動觸發 Lifecycle 成交階段同「冇買」放棄追擊 (#162)。</div>
            ${sub === "products" ? `<div class="card"><table class="data-table"><thead><tr><th>SKU</th><th>產品 (示例)</th><th>價格</th><th>同步狀態</th></tr></thead><tbody><tr><td>HK-001</td><td>手沖壺 600ml</td><td>HK$368</td><td>${statusDot("missing", "未同步")}</td></tr><tr><td>HK-002</td><td>港式精品茶葉禮盒</td><td>HK$228</td><td>${statusDot("missing", "未同步")}</td></tr></tbody></table></div>`
            : sub === "orders" ? `<div class="card"><table class="data-table"><thead><tr><th>單號 (示例)</th><th>客人</th><th>金額</th><th>狀態</th></tr></thead><tbody><tr><td>#HK8821</td><td>周小姐</td><td>HK$368</td><td>${statusDot("missing", "示例 / 無真事件源")}</td></tr></tbody></table></div>`
            : sub === "payments" ? `<div class="card card-pad">支援結帳/付款閘道 (#125) 及對話內產品卡/付款連結一鍵發送 (#128)，現未接通。</div>`
            : `<div class="grid-2"><div class="card card-pad"><strong>Shopify 整合 ${fnTag(126)}</strong><div class="mt-8">${statusDot("missing", "未連接")}</div></div><div class="card card-pad"><strong>WooCommerce 整合 ${fnTag(127)}</strong><div class="mt-8">${statusDot("missing", "未連接")}</div></div></div>`}
          </div>
        </div>
      `;
    },
    bind(root) { root.querySelectorAll("[data-sub]").forEach((b) => b.addEventListener("click", () => navigate("catalog", b.dataset.sub))); }
  });

  /* ================= 13. CALLS & ADS (§13 #155-#160) ================= */
  C.registerScreen("calls_ads", {
    title: "通話與廣告",
    subtitle: "§13 #155–#160（全部未有，目標形態支撐區）",
    defaultSub: "calls",
    render(st) {
      const sub = st.sub || "calls";
      return `
        <div class="pane" style="height:100%;">
          <div class="subtab-bar">
            <button class="subtab ${sub === "calls" ? "is-active" : ""}" data-sub="calls">WhatsApp 通話 ${fnTag(155)}</button>
            <button class="subtab ${sub === "calc" ? "is-active" : ""}" data-sub="calc">通話價錢計算器 ${fnTag(156)}</button>
            <button class="subtab ${sub === "missed" ? "is-active" : ""}" data-sub="missed">未接來電跟進 ${fnTag(157)}</button>
            <button class="subtab ${sub === "ctwa" ? "is-active" : ""}" data-sub="ctwa">CTWA 廣告 ${fnTag(158)}</button>
            <button class="subtab ${sub === "tiktok" ? "is-active" : ""}" data-sub="tiktok">TikTok 廣告 ${fnTag(159)}</button>
            <button class="subtab ${sub === "capi" ? "is-active" : ""}" data-sub="capi">Conversions API ${fnTag(160)}</button>
          </div>
          <div class="page-section scroll-pane">
            ${sub === "calc" ? `
              <div class="card card-pad" style="max-width:460px;">
                <div class="card-title mb-8">通話價錢計算器（#156 互動示例）</div>
                <div class="kv-form"><label>每月通話分鐘數</label><input class="input" id="callMinInp" type="number" value="500" /></div>
                <div class="field-row" style="border-bottom:0;"><span>估算費用（假設示例單價 HK$0.12/分）</span><strong id="callCostOut">HK$60.00</strong></div>
              </div>
            ` : sub === "missed" ? `
              <div class="note-callout gray">未接來電自動跟進 ${fnTag(157)}：預載於 Flow Builder 範本庫（未有）。<div class="mt-8"><a data-nav="flows" data-subtab="templates">去 Flow 範本庫睇 →</a></div></div>
            ` : `
              <div class="note-callout gray">呢區屬於 P3 目標形態（未有）：支援 ${sub === "calls" ? "WhatsApp 打入/打出/錄音/下載" : sub === "ctwa" ? "Click-to-WhatsApp 廣告管理" : sub === "tiktok" ? "TikTok 廣告＋leads 回報" : "Conversions API 事件回傳（連動 #163 ROAS 報告）"}。</div>
            `}
          </div>
        </div>
      `;
    },
    bind(root) {
      root.querySelectorAll("[data-sub]").forEach((b) => b.addEventListener("click", () => navigate("calls_ads", b.dataset.sub)));
      const inp = root.querySelector("#callMinInp");
      const out = root.querySelector("#callCostOut");
      if (inp && out) inp.addEventListener("input", () => { out.textContent = "HK$" + ((Number(inp.value) || 0) * 0.12).toFixed(2); });
    }
  });

  /* ================= 14. ACADEMY / IN-APP HELP (§12 #143-#147) ================= */
  C.registerScreen("academy", {
    title: "學堂與教學 (In-app Help)",
    subtitle: "§12 #143–#147（目標形態）",
    defaultSub: "courses",
    render() {
      return `
        <div class="scroll-pane page-section">
          <div class="grid-3">
            <div class="card card-pad"><div class="card-title mb-8">空狀態教學 ${fnTag(143)}</div><p class="text-sm muted">Inbox 空版教商戶點開始。</p><button class="btn btn-sm" type="button" data-nav="inbox">去 Inbox 睇預覽</button></div>
            <div class="card card-pad"><div class="card-title mb-8">引導橫額 / Modal ${fnTag(144)}</div><p class="text-sm muted">首次登入彈出快速設定步驟。</p><button class="btn btn-sm" type="button" data-nav="dashboard">去 Dashboard 觸發</button></div>
            <div class="card card-pad"><div class="card-title mb-8">學堂 / 互動 Demo 課程 ${fnTag(145)}</div><p class="text-sm muted">3 堂短課：連號 SOP / 第一次群發 / KB 準備。</p>${statusDot("missing", "未有")}</div>
            <div class="card card-pad"><div class="card-title mb-8">支援 Widget ${fnTag(146)}</div><p class="text-sm muted">右下角可即場打開（AI 答＋轉真人）。</p><button class="btn btn-sm" type="button" onclick="document.getElementById('supportPopup').classList.add('is-open')">打開右下角 Widget</button></div>
            <div class="card card-pad"><div class="card-title mb-8">遊戲化解鎖彈窗 ${fnTag(147)}</div><p class="text-sm muted">完成里程碑解鎖指南與進度條。</p><button class="btn btn-sm" type="button" data-nav="dashboard">去 Dashboard 觸發</button></div>
          </div>
        </div>
      `;
    }
  });

  /* ================= 15. PUBLIC SITE PREVIEW (§12 #148-#154) ================= */
  C.registerScreen("public_site", {
    title: "公開站與定價預覽",
    subtitle: "§12 #148–#154（支撐預覽，唔同六大功能區爭主位）",
    defaultSub: "home",
    render(st) {
      const sub = st.sub || "home";
      return `
        <div class="pane" style="height:100%;">
          <div class="subtab-bar">
            <button class="subtab ${sub === "home" ? "is-active" : ""}" data-sub="home">首頁 ${fnTag(148)}</button>
            <button class="subtab ${sub === "pricing" ? "is-active" : ""}" data-sub="pricing">收費頁 ${fnTag(149)}</button>
            <button class="subtab ${sub === "compare_plans" ? "is-active" : ""}" data-sub="compare_plans">Compare Plans ${fnTag(150)}</button>
            <button class="subtab ${sub === "faq" ? "is-active" : ""}" data-sub="faq">FAQ ${fnTag(151)}</button>
            <button class="subtab ${sub === "tools" ? "is-active" : ""}" data-sub="tools">免費工具 ${fnTag(152)}</button>
            <button class="subtab ${sub === "vs" ? "is-active" : ""}" data-sub="vs">對手比較 ${fnTag(153)}</button>
            <button class="subtab ${sub === "megamenu" ? "is-active" : ""}" data-sub="megamenu">Mega-menu / 基建 ${fnTag(154)}</button>
          </div>
          <div class="page-section scroll-pane">
            ${sub === "home" ? `
              <div class="note-callout warn mb-12">公開站首頁現行只有 Coming soon (#148 部分)；呢度展示目標形態框架。</div>
              <div class="card card-pad"><h2 style="font-size:20px;margin-bottom:8px;">CRFX — 香港中小企 WhatsApp 團隊客服與自動化平台</h2><p class="text-sm muted">統一 Inbox・CRM・廣播・Flow 自動化・AI 客服（示例文案）。</p><button class="btn btn-primary btn-sm" type="button" data-nav="auth" data-subtab="signup">開始免費試用</button></div>
            ` : sub === "pricing" ? `
              <div class="grid-3"><div class="card card-pad"><strong>Starter</strong><div style="font-size:20px;font-weight:700;margin:6px 0;">HK$490</div><div class="text-xs muted">示例實價（未定案）</div></div><div class="card card-pad"><strong>Growth</strong><div style="font-size:20px;font-weight:700;margin:6px 0;">HK$1,290</div><div class="text-xs muted">可加購 AI Credits / 自動化觸發</div></div><div class="card card-pad"><strong>Enterprise</strong><div style="font-size:20px;font-weight:700;margin:6px 0;">定制</div><div class="text-xs muted">SSO / 專屬支援</div></div></div>
            ` : sub === "compare_plans" ? `
              <div class="card"><table class="data-table"><thead><tr><th>功能</th><th>Starter</th><th>Growth</th><th>Enterprise</th></tr></thead><tbody><tr><td>Inbox 團隊協作</td><td>✓</td><td>✓</td><td>✓</td></tr><tr><td>AI Chatbot / KB</td><td>加購</td><td>包含配額</td><td>BYOK / 專屬</td></tr><tr><td>SSO / 安全遮罩</td><td>—</td><td>—</td><td>✓</td></tr></tbody></table></div>
            ` : sub === "faq" ? `
              <div class="col-gap"><div class="card card-pad"><strong>Q: WhatsApp Business App 可以同 API 共存嗎？</strong><div class="text-sm muted mt-8">現時共存未通（Meta 個案 30106467712370246 跟進中），建議先用新號行 API。</div></div><div class="card card-pad"><strong>Q: 15 款種子範本係咪即刻可以群發？</strong><div class="text-sm muted mt-8">唔係，需喺你嘅自己 WABA 提交 Meta 審批先發得。</div></div></div>
            ` : sub === "tools" ? `
              <div class="card card-pad" style="max-width:520px;"><div class="card-title mb-8">免費工具：WhatsApp 聊天連結 / QR 產生器 (#152 目標形態)</div><div class="kv-form"><label>輸入號碼 (例：85291234567)</label><input class="input" id="waLinkNum" value="85291234567" /></div><div class="field-row" style="border-bottom:0;"><span>產生連結：</span><code id="waLinkOut">https://wa.me/85291234567</code></div></div>
            ` : sub === "vs" ? `
              <div class="card"><table class="data-table"><thead><tr><th>比較項目</th><th>CRFX Console</th><th>傳統外國 SaaS (示例)</th></tr></thead><tbody><tr><td>廣東話 / HK 中小企場景</td><td>原生</td><td>需自行翻譯</td></tr><tr><td>連號陪行 SOP</td><td>專人跟進</td><td>純自助</td></tr></tbody></table></div>
            ` : `
              <div class="card card-pad"><div class="card-title mb-8">產品 Mega-menu / 整合牆 / 基建數字 ${fnTag(154)}</div><p class="text-sm muted">展示 8 大整合目標及 SLA/基建指標（目標形態，未有）。</p></div>
            `}
          </div>
        </div>
      `;
    },
    bind(root) {
      root.querySelectorAll("[data-sub]").forEach((b) => b.addEventListener("click", () => navigate("public_site", b.dataset.sub)));
      const num = root.querySelector("#waLinkNum");
      const out = root.querySelector("#waLinkOut");
      if (num && out) num.addEventListener("input", () => { out.textContent = "https://wa.me/" + num.value.replace(/\D/g, ""); });
    }
  });
})();
