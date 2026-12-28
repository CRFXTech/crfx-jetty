/* CRFX WP Console — Supporting Screens (8 pages -> 15 total)
 * 8.  auth       (Live-matched Login / Sign Up / 6-digit code / Google / Tenant ID)
 * 9.  onboarding (10-step wizard + Survey + Demo Bot + Pre-connect benefits)
 * 10. channels   (1 card per channel; LINE strictly standalone Coming soon)
 * 11. catalog    (Products / Orders / Gateways / Shopify / Woo / In-chat card)
 * 12. calls-ads  (WA Calls / Price Calc / Missed Call / CTWA / TikTok / CAPI / Voice AI)
 * 13. settings   (Org / Billing 待定 / Users / Roles Matrix / Webhooks + Log / Security / Admin)
 * 14. academy    (Cases Queue + Academy / Empty States / Courses / Support Widget / Unlock)
 * 15. public     (Hero slogan: Start small. Build with craft. Scale with AI. / Pricing 待定)
 */

(function () {
  window.CRFX_SCREENS = window.CRFX_SCREENS || {};
  const C = window.CRFX;
  const esc = C.escapeHtml;
  const fn = C.fnTag;
  const dot = C.dotHtml;
  const stLbl = C.statusLabel;

  /* ---------------- 8. AUTH (MATCHES cap-live-login.png) ---------------- */
  window.CRFX_SCREENS.auth = function (root) {
    const tab = C.state.authTab || 'login';
    root.innerHTML = `
      <div class="auth-page">
        <div class="auth-topbar">
          <div>crfx.com / console / <strong style="color:var(--text-primary);">${tab === 'login' ? 'login' : 'signup'}</strong></div>
          <div>Need help? Contact support at <button class="link-btn" style="font-size:12px;" onclick="window.CRFX.toast('support@crufex.com')">crufex.com</button></div>
        </div>
        <div class="auth-center">
          <div class="auth-card">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;">
              <img src="${C.CRFX_LOGO_DATA_URI}" alt="CRFX" style="width:28px;height:28px;border-radius:6px;background:var(--dark-cta);" />
              <div style="line-height:1.1;">
                <div class="heading-font" style="font-weight:700;font-size:13.5px;">CRFX</div>
                <div class="muted" style="font-size:10.5px;">WP Console</div>
              </div>
            </div>

            ${tab === 'login' ? `
              <h1 class="heading-font" style="margin:0 0 4px;font-size:21px;font-weight:700;letter-spacing:-.02em;">Sign in to <span style="color:var(--accent);">CRFX WP Console</span></h1>
              <p class="muted" style="margin:0 0 14px;font-size:12px;">CRFX WP Console (WhatsApp Cloud API) ${fn(1)}</p>

              <div class="notice-bar" style="margin-bottom:16px;font-size:11.5px;display:block;">
                <strong>&bull; WhatsApp Cloud API</strong> &mdash; sign in to see your number's live connection status on the Dashboard.
              </div>

              <div style="display:flex;flex-direction:column;gap:12px;">
                <div class="field"><label>Work Email</label><input class="auth-input" type="email" value="samuel.lai@crufex.com" /></div>
                <div class="field">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <label>Password</label>
                    <button class="link-btn" style="font-size:11px;" onclick="window.CRFX.toast('Password reset link sent')">Forgot password?</button>
                  </div>
                  <input class="auth-input" type="password" value="••••••••••••••" />
                </div>
                <label style="display:flex;align-items:center;gap:7px;font-size:12px;color:var(--text-secondary);">
                  <input type="checkbox" checked /> Remember me / Keep signed in
                </label>
                <button class="btn btn-dark" style="height:38px;width:100%;font-size:13px;" onclick="window.CRFX.go('dashboard')">Sign In</button>
                <div style="display:flex;gap:8px;justify-content:center;font-size:11.5px;padding-top:4px;border-top:1px solid var(--border);">
                  <button class="link-btn" style="font-size:11.5px;" onclick="window.CRFX.toast('Email + 6-digit code login 未有 (#1)')">6-digit code</button>
                  <span class="muted">&middot;</span>
                  <button class="link-btn" style="font-size:11.5px;" onclick="window.CRFX.toast('Google SSO 未有 (#1)')">Google</button>
                  <span class="muted">&middot;</span>
                  <button class="link-btn" style="font-size:11.5px;" onclick="window.CRFX.toast('Tenant ID lookup 未有 (#1)')">Tenant ID</button>
                </div>
                <div style="text-align:center;font-size:12px;color:var(--text-muted);">
                  Don't have an account? <button class="link-btn" style="font-size:12px;" onclick="window.CRFX.state.authTab='signup';window.CRFX.renderScreen()">Create one</button>
                </div>
              </div>
            ` : `
              <h1 class="heading-font" style="margin:0 0 4px;font-size:20px;font-weight:700;">Create your workspace</h1>
              <p class="muted" style="margin:0 0 12px;font-size:11.5px;">現行係 Admin 嚮導開 workspace + 發 owner invite（非公開自助註冊）。${fn(2)}</p>
              <div style="display:flex;flex-direction:column;gap:10px;">
                <div class="field"><label>Work Email</label><input class="auth-input" placeholder="you@company.com" /></div>
                <div class="field"><label>Company Name</label><input class="auth-input" placeholder="e.g. Koegao HK" /></div>
                <div class="field"><label>How did you hear about us?</label><select class="auth-input"><option>Referral / Friend</option><option>Google Search</option><option>LinkedIn / Social</option><option>Event</option></select></div>
                <label style="display:flex;align-items:flex-start;gap:7px;font-size:11.5px;color:var(--text-secondary);"><input type="checkbox" checked /> I agree to the Terms of Service and Privacy Policy.</label>
                <button class="btn btn-dark" style="height:38px;width:100%;" onclick="window.CRFX.go('onboarding')">Continue to Onboarding</button>
                <div style="text-align:center;font-size:12px;color:var(--text-muted);">Already have an invite? <button class="link-btn" style="font-size:12px;" onclick="window.CRFX.state.authTab='login';window.CRFX.renderScreen()">Sign in</button></div>
              </div>
            `}
          </div>
          <div class="auth-footer">
            <div><button class="link-btn" style="font-size:11.5px;" onclick="window.CRFX.go('public')">Terms</button> &bull; <button class="link-btn" style="font-size:11.5px;" onclick="window.CRFX.go('public')">Privacy</button></div>
            <div>&copy; 2026 CruFex Limited. All rights reserved.</div>
          </div>
        </div>
      </div>`;
  };

  /* ---------------- 9. ONBOARDING (10 STEPS) ---------------- */
  window.CRFX_SCREENS.onboarding = function (root) {
    const steps = window.CRFX_FLOW_STEPS.slice(0, 10);
    const cur = C.state.onboardingStep || 4;
    root.innerHTML = `
      <div class="page-scroll">
        <div class="page-inner">
          <div class="notice-bar info">
            <span><strong>Free Trial Banner ${fn(5)}</strong> &mdash; 14 days remaining (目標形態，未有). Explore Inbox &amp; Broadcasts safely with test number.</span>
            <button class="btn btn-sm" onclick="window.CRFX.go('settings','billing')">View Plan (待定)</button>
          </div>
          <div class="page-head">
            <div>
              <p class="page-kicker">CRFX CONSOLE ONBOARDING MATERIALS &middot; 10 STEPS</p>
              <h1 class="page-title">Workspace Onboarding</h1>
              <p class="page-sub">對應 02-onboarding-steps.md 第一部分（1–10 格）。</p>
            </div>
            <button class="btn btn-primary" onclick="window.CRFX.go('dashboard')">Go to Dashboard</button>
          </div>

          <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:14px;align-items:start;">
            <div class="card">
              <h2 class="card-title" style="margin-bottom:10px;">10-Step Setup Sequence</h2>
              <div class="step-list">
                ${steps.map(s => `
                  <button class="step-row ${s.step === cur ? 'active' : ''}" onclick="window.CRFX.state.onboardingStep=${s.step};window.CRFX.renderScreen()">
                    <span class="step-ic ${s.status === 'live' ? 'done' : (s.status === 'partial' ? 'prog' : '')}">${s.step}</span>
                    <div style="flex:1;min-width:0;">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                        <strong style="font-size:12.5px;">${esc(s.label)}</strong>
                        <span class="pill" style="font-size:10px;">${s.cat} &middot; ${s.status === 'live' ? '已 live' : (s.status === 'partial' ? '部分' : '未有')}</span>
                      </div>
                      <div class="muted" style="font-size:11.5px;margin-top:2px;">${esc(s.sys)}</div>
                    </div>
                  </button>`).join('')}
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card">
                <div class="card-head"><h2 class="card-title">Step 4 Survey &amp; Demo Bot ${fn(3)} ${fn(4)}</h2>${stLbl('missing')}</div>
                <div style="display:flex;flex-direction:column;gap:10px;">
                  <div class="field"><label>Industry</label><select><option>Retail / E-commerce</option><option>Beauty / Clinic</option><option>Education</option><option>B2B Services</option></select></div>
                  <div class="field"><label>Team Size</label><select><option>1–5</option><option>6–20</option><option>21–50</option><option>50+</option></select></div>
                  <div class="field"><label>Primary Goal</label><select><option>Customer Support</option><option>Broadcast Promotions</option><option>Lead Qualification</option></select></div>
                  <button class="btn btn-primary btn-sm" onclick="window.CRFX.toast('Survey saved to CRM & demo bot target generated (未有 #3/#4)')">Generate Demo Bot &amp; Tour</button>
                </div>
              </div>

              <div class="card">
                <div class="card-head"><h2 class="card-title">Pre-connect WhatsApp Intro ${fn(25)}</h2>${stLbl('missing')}</div>
                <p class="sec" style="font-size:12px;margin:0 0 10px;">連接前好處鋪墊版（兩條路二選一）：</p>
                <div class="grid-2">
                  <div style="border:1px solid var(--border);border-radius:8px;padding:10px;font-size:11.5px;">
                    <strong>1. 全新號碼行 API</strong>
                    <div class="muted" style="margin:4px 0 8px;">標準流程，連去自己 Meta 帳戶即用。</div>
                    <button class="btn btn-sm btn-primary" onclick="window.CRFX.go('channels')">Choose New</button>
                  </div>
                  <div style="border:1px solid var(--border);border-radius:8px;padding:10px;font-size:11.5px;">
                    <strong>2. 現有 App 共存</strong>
                    <div class="muted" style="margin:4px 0 8px;">Meta 個案 30106467712370246 跟進中，暫未保證得。</div>
                    <button class="btn btn-sm" onclick="window.CRFX.go('channels')">View Status</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  };

  /* ---------------- 10. CHANNELS (LINE STANDALONE CARD) ---------------- */
  window.CRFX_SCREENS.channels = function (root) {
    const channels = [
      { name: 'WhatsApp Cloud API (New Number)', ref: '#12', status: 'live', desc: '+1 555-148-5530 (Test Number) connected. Webhook active & listening. Quality GREEN.' },
      { name: 'WhatsApp Coexistence', ref: '#13', status: 'partial', desc: 'Company number (+852 5615 9914) Meta Case 30106467712370246 pending (error 133010). Use new number for now.' },
      { name: 'Shared Trial Number', ref: '#14', status: 'missing', desc: 'Try the full broadcast -> reply -> inbox loop before connecting your own WABA.' },
      { name: 'Instagram', ref: '#15', status: 'missing', desc: '★ Verified status: 未有（渠道整合未起）。左欄 CHANNELS 狀態同註冊表一致（X-04）。' },
      { name: 'Facebook Messenger', ref: '#16', status: 'missing', desc: '★ Verified status: 未有（渠道整合未起）。左欄 CHANNELS 狀態同註冊表一致（X-04）。' },
      { name: 'LINE', ref: '#22', status: 'missing', badge: 'Coming soon', standalone: true, desc: 'Standalone LINE Official Account card (獨立卡片，唔同其他渠道埋一齊).' },
      { name: 'TikTok', ref: '#17', status: 'missing', desc: 'Direct messaging & lead form webhook integration.' },
      { name: 'SMS Multi-Provider', ref: '#18', status: 'missing', desc: 'Twilio / Bird / Vonage / Telnyx / Custom SMS gateway.' },
      { name: 'Email Multi-Provider', ref: '#19', status: 'missing', desc: 'Google / Gmail / Yahoo / M365 / Custom SMTP.' },
      { name: 'RCS', ref: '#20', status: 'missing', desc: 'Rich Communication Services verified business messaging.' },
      { name: 'Website Live Chat', ref: '#21', status: 'missing', desc: 'Embeddable chat widget routed directly into Inbox.' },
      { name: 'Telegram / Viber / WeChat', ref: '#22', status: 'missing', desc: 'Additional regional messaging connectors.' },
      { name: 'Custom Channel', ref: '#23', status: 'missing', desc: 'Bring-your-own inbound/outbound REST webhook adapter.' }
    ];

    root.innerHTML = `
      <div class="page-scroll">
        <div class="page-inner wide">
          <div class="page-head">
            <div>
              <p class="page-kicker">OMNICHANNEL CONNECTORS ${fn(24)}</p>
              <h1 class="page-title">Channels</h1>
              <p class="page-sub">每個渠道獨立一張卡，狀態統一以細圓點呈現；LINE 獨立成卡（Coming soon）。</p>
            </div>
            <button class="btn" onclick="window.CRFX.openConnectionModal()">Test WA Connection</button>
          </div>

          <div class="grid-3">
            ${channels.map(ch => `
              <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
                <div>
                  <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:6px;">
                    <strong style="font-size:13.5px;">${esc(ch.name)}</strong>
                    <span class="pill">${ch.badge ? esc(ch.badge) : stLbl(ch.status)}</span>
                  </div>
                  <p class="sec" style="font-size:12px;margin:0;">${esc(ch.desc)}</p>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--border);padding-top:10px;">
                  <span class="muted mono" style="font-size:10.5px;">${esc(ch.ref)}</span>
                  <button class="btn btn-sm ${ch.status === 'live' ? '' : 'btn-primary'}" onclick="window.CRFX.toast('${esc(ch.name)} — ${ch.status === 'live' ? 'Connection healthy' : 'Target flow (not live)'}')">${ch.status === 'live' ? 'Manage' : (ch.badge || 'Configure')}</button>
                </div>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  };

  /* ---------------- 11. CATALOG & ECOMMERCE ---------------- */
  window.CRFX_SCREENS.catalog = function (root) {
    const tab = C.state.catalog.tab;
    root.innerHTML = `
      <div class="page-scroll">
        <div class="page-inner wide">
          <div class="page-head">
            <div>
              <p class="page-kicker">CATALOG &amp; E-COMMERCE ${fn(123)}</p>
              <h1 class="page-title">Catalog &amp; Orders</h1>
              <p class="page-sub">電商支撐區（未有，P3）— 價格欄位一律標示「待定」。</p>
            </div>
            <button class="btn btn-primary" onclick="window.CRFX.toast('In-chat product card preview copied')">Preview Product Card</button>
          </div>
          <div class="sub-tabs">
            ${[['products', 'Products'], ['orders', 'Orders'], ['integrations', 'Checkout & Stores'], ['card', 'In-chat Product Card']].map(([k, lbl]) => `<button class="sub-tab ${tab === k ? 'active' : ''}" onclick="window.CRFX.state.catalog.tab='${k}';window.CRFX.renderScreen()">${lbl}</button>`).join('')}
          </div>
          ${tab === 'products' ? `
            <div class="table-wrap"><table class="data-table">
              <thead><tr><th>SKU</th><th>Product</th><th>Collection</th><th>Price</th><th>Stock</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td class="mono">CRFX-001</td><td>Starter Studio Kit</td><td>Core</td><td>待定</td><td class="num">42</td><td>${stLbl('missing')}</td></tr>
                <tr><td class="mono">CRFX-002</td><td>HK Express Bundle</td><td>Seasonal</td><td>待定</td><td class="num">18</td><td>${stLbl('missing')}</td></tr>
              </tbody>
            </table></div>` : ''}
          ${tab === 'orders' ? `
            <div class="table-wrap"><table class="data-table">
              <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Payment</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td class="mono">#ORD-9041</td><td>Samuel 苗</td><td>待定</td><td>FPS</td><td>Awaiting Check</td></tr>
                <tr><td class="mono">#ORD-9040</td><td>Miu Chan</td><td>待定</td><td>Card</td><td>Delivered</td></tr>
              </tbody>
            </table></div>` : ''}
          ${tab === 'integrations' ? `
            <div class="grid-3">
              ${[['Checkout / Payment Gateways', '#125'], ['Shopify Integration', '#126'], ['WooCommerce Integration', '#127']].map(([n, r]) => `<div class="card"><strong>${n}</strong><div class="muted" style="font-size:11.5px;margin:6px 0;">${r} &middot; ${stLbl('missing')}</div><button class="btn btn-sm" onclick="window.CRFX.toast('${n} — coming in later phase')">Connect</button></div>`).join('')}
            </div>` : ''}
          ${tab === 'card' ? `
            <div class="card" style="max-width:340px;">
              <strong>In-chat Product Card ${fn(128)}</strong>
              <div style="margin-top:10px;border:1px solid var(--border);border-radius:10px;padding:12px;background:var(--bg-subtle);">
                <div style="height:90px;border-radius:6px;background:var(--bg-hover);display:grid;place-items:center;color:var(--text-muted);font-size:11px;margin-bottom:8px;">Product Media Preview</div>
                <strong>Starter Studio Kit</strong>
                <div class="muted" style="font-size:12px;">Price: 待定</div>
                <button class="btn btn-primary btn-sm" style="width:100%;margin-top:8px;">Send Payment Link</button>
              </div>
            </div>` : ''}
        </div>
      </div>`;
  };

  /* ---------------- 12. CALLS & ADS ---------------- */
  window.CRFX_SCREENS['calls-ads'] = function (root) {
    const mins = C.state.callsAds.minutes || 120;
    root.innerHTML = `
      <div class="page-scroll">
        <div class="page-inner wide">
          <div class="page-head">
            <div>
              <p class="page-kicker">CALLS, VOICE AI &amp; ADS ${fn(155)}</p>
              <h1 class="page-title">Calls &amp; Ads</h1>
              <p class="page-sub">全部屬未有（P3 支撐區），價錢計算機單價標示為「待定」。</p>
            </div>
          </div>
          <div class="grid-3">
            <div class="card">
              <div class="card-head"><strong>WhatsApp Calls ${fn(155)}</strong>${stLbl('missing')}</div>
              <p class="sec" style="font-size:12px;">Inbound / outbound calling, recording, and downloadable audio inside Inbox.</p>
              <button class="btn btn-sm" onclick="window.CRFX.go('channels')">Enable in Channels</button>
            </div>
            <div class="card">
              <div class="card-head"><strong>Call Price Calculator ${fn(156)}</strong>${stLbl('missing')}</div>
              <div class="field"><label>Monthly Minutes</label><input type="number" value="${mins}" oninput="window.CRFX.state.callsAds.minutes=Number(this.value)||0;window.CRFX.renderScreen()" /></div>
              <div class="muted" style="font-size:12px;margin-top:8px;">Est. total (${mins} min × 單價待定): <strong>待定</strong></div>
            </div>
            <div class="card">
              <div class="card-head"><strong>Missed Call Auto Follow-up ${fn(157)}</strong>${stLbl('missing')}</div>
              <p class="sec" style="font-size:12px;">Trigger a WhatsApp template automatically when an inbound call goes unanswered.</p>
              <button class="btn btn-sm" onclick="window.CRFX.go('workflows','builder')">Open Flow Builder</button>
            </div>
            <div class="card">
              <div class="card-head"><strong>Click-to-WhatsApp Ads ${fn(158)}</strong>${stLbl('missing')}</div>
              <p class="sec" style="font-size:12px;">Track Meta ad entries routed into Inbox with referral metadata.</p>
            </div>
            <div class="card">
              <div class="card-head"><strong>TikTok Ads &amp; Leads ${fn(159)}</strong>${stLbl('missing')}</div>
              <p class="sec" style="font-size:12px;">Sync TikTok instant form leads directly into Contacts.</p>
            </div>
            <div class="card">
              <div class="card-head"><strong>Conversions API (CAPI) ${fn(160)}</strong>${stLbl('missing')}</div>
              <p class="sec" style="font-size:12px;">Send Lead / Purchase events back to Meta CAPI for ROAS attribution.</p>
            </div>
          </div>
          <div class="card">
            <div class="card-head"><strong>Voice AI Transcription &amp; Summary ${fn(105)}</strong>${stLbl('missing')}</div>
            <div class="notice-bar">目標形態：自動轉錄錄音 → 摘要 → 情緒標記（正/中/負）→ 寫入對話時間線。</div>
          </div>
        </div>
      </div>`;
  };

  /* ---------------- 13. SETTINGS / SECURITY / ADMIN ---------------- */
  window.CRFX_SCREENS.settings = function (root) {
    const tab = C.state.settings.tab || 'org';
    // P-1..P-6 grouping: Workspace (tenant daily) vs Admin / Security (account & platform layer)
    const menuWS = [
      ['org', 'Workspace'], ['users', 'Users & Invites'],
      ['roles', 'Roles Matrix'], ['teams', 'Teams'], ['notifications', 'Notifications'],
      ['profile', 'Profile'], ['webhooks', 'Webhooks & Log'],
      ['integrations', 'Integrations (8)'], ['widgets', 'Growth Widgets'], ['export', 'Data Export'],
      ['files', 'Files Library']
    ];
    const menuAdmin = [
      ['orgacct', 'Organization Account'], ['billing', 'Plan & Billing'], ['ledger', 'Usage & Costs (Ledger)'],
      ['developer', 'API Keys & BYOK'], ['security', 'Security (2FA / SSO)'], ['admin', 'Admin (Login as)']
    ];
    const menu = [...menuWS, ...menuAdmin];
    const grpHdr = t => `<div style="padding:10px 8px 6px;font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em;">${t}</div>`;
    const navBtn = ([k, lbl]) => `<button class="sub-nav-item ${tab === k ? 'active' : ''}" style="margin:0;width:100%;" onclick="window.CRFX.state.settings.tab='${k}';window.CRFX.renderScreen()"><span>${lbl}</span></button>`;
    root.innerHTML = `
      <div class="split-shell">
        <aside class="bc-status-rail" style="width:210px;overflow-y:auto;">
          ${grpHdr('Workspace')}
          ${menuWS.map(navBtn).join('')}
          ${grpHdr('Admin / Security')}
          ${menuAdmin.map(navBtn).join('')}
        </aside>

        <section class="page-scroll" style="flex:1;">
          <div class="page-inner">
            ${tab === 'org' ? `
              <div class="page-head"><div><p class="page-kicker">WORKSPACE</p><h1 class="page-title">Workspace Settings</h1></div></div>
              <div class="card"><div class="form-grid-2">
                <div class="field"><label>Workspace Name</label><input value="Crufex Limited (Koegao)" /></div>
                <div class="field"><label>Default Timezone</label><input value="Asia/Hong_Kong (UTC+8)" /></div>
              </div></div>` : ''}

            ${tab === 'billing' ? `
              <div class="page-head"><div><p class="page-kicker">SELF-SERVE BILLING ${fn(8)}</p><h1 class="page-title">Plan &amp; Billing</h1></div>${stLbl('missing')}</div>
              <div class="grid-3">
                ${['Starter', 'Growth', 'Enterprise'].map(p => `<div class="card"><strong>${p}</strong><div class="heading-font" style="font-size:22px;font-weight:700;margin:8px 0;">待定</div><div class="muted" style="font-size:11.5px;margin-bottom:10px;">季付/年付折扣：待定 ${fn(10)}</div><button class="btn btn-sm" onclick="window.CRFX.toast('Self-serve billing 未有，現由 CRFX 代辦')">Select</button></div>`).join('')}
              </div>
              <div class="card"><strong>Add-ons &amp; Billing Profile ${fn(9)} ${fn(11)}</strong><div class="muted" style="font-size:12px;margin-top:4px;">AI Credits 加購：待定 &middot; 自動化觸發加購：待定 &middot; 公司/個人帳單資料表單目標形態已預留。</div></div>
              <div class="notice-bar warn" style="margin-top:10px;font-size:11.5px;"><span><strong>計費未接通</strong> — 自助付款未上線，現由 CRFX 代辦；上面價錢一律「待定」，唔好當已可購買。用量數字去 Ledger 睇（嗰邊係用量記錄，唔係帳單）。</span></div>` : ''}

            ${tab === 'orgacct' ? `
              <div class="page-head"><div><p class="page-kicker">ORGANIZATION ACCOUNT ${fn(7)}</p><h1 class="page-title">Organization Account</h1></div>${stLbl('missing')}</div>
              <div class="card"><p class="sec" style="font-size:12.5px;margin:0;">帳戶層（一個帳戶管多個 Workspace、管理員總管）— <strong>未有</strong>。按 P-4 定版：而家唔起全套，只做 data 預留（用戶 = 帳戶級實體、角色 = Workspace 級授權），有真需求先升層。現時一個帳戶 = 一個 Workspace，設定去 Workspace 分區。</p></div>` : ''}

            ${tab === 'ledger' ? `
              <div class="page-head"><div><p class="page-kicker">USAGE &amp; COSTS — SINGLE LEDGER (P-1)</p><h1 class="page-title">Usage &amp; Costs</h1></div></div>
              <div class="notice-bar info" style="margin-bottom:10px;font-size:11.5px;"><span>同一 ledger：呢度、Analytics 同 Admin/Tenants 讀同一來源（usage_events），唔起兩套數。WABA 訊息費屬 Meta 帳單，標 Est./Final；BYOK 用量照記但唔入平台 credits。</span></div>
              <div class="grid-3">
                <div class="card"><div class="muted" style="font-size:11px;font-weight:600;">AI Credits — 本月已用</div><div class="heading-font" style="font-size:22px;font-weight:700;margin:6px 0;">12,480</div><div class="muted" style="font-size:11.5px;">Rate card v3 · 對話 61% / KB 22% / 工具 17%</div></div>
                <div class="card"><div class="muted" style="font-size:11px;font-weight:600;">AI Credits — 餘額</div><div class="heading-font" style="font-size:22px;font-weight:700;margin:6px 0;">37,520</div><div class="muted" style="font-size:11.5px;">加購去 Plan &amp; Billing（待定，CRFX 代辦）</div></div>
                <div class="card"><div class="muted" style="font-size:11px;font-weight:600;">異常帳單</div><div class="heading-font" style="font-size:22px;font-weight:700;margin:6px 0;">0</div><div class="muted" style="font-size:11.5px;">異常先標 ANOMALY REVIEW，唔靜默剔除</div></div>
              </div>
              <div class="table-wrap"><table class="data-table">
                <thead><tr><th>Time</th><th>Category</th><th>Model</th><th>Tokens (in / cached / out)</th><th>Credits</th><th>Ref</th></tr></thead>
                <tbody>
                  <tr><td class="num">12-28 14:03</td><td>Agent 對話</td><td class="mono">gemini-3.8-flash</td><td class="num">1,240 / 860 / 312</td><td class="num">18</td><td class="mono">req_9f2c</td></tr>
                  <tr><td class="num">12-28 14:01</td><td>KB (rerank)</td><td class="mono">rerank (pool 120)</td><td class="num">—</td><td class="num">2</td><td class="mono">req_9f1a</td></tr>
                  <tr><td class="num">12-28 13:58</td><td>AI 工具 (Optimize)</td><td class="mono">gemini-3.8-flash</td><td class="num">2,105 / 0 / 940</td><td class="num">31</td><td class="mono">req_9e77</td></tr>
                  <tr><td class="num">12-28 13:52</td><td>失敗 / 重試</td><td class="mono">gemini-3.8-flash</td><td class="num">—</td><td class="num">0（冇重覆扣）</td><td class="mono">req_9e51 · idem</td></tr>
                </tbody>
              </table></div>` : ''}

            ${tab === 'users' ? `
              <div class="page-head"><div><p class="page-kicker">USERS &amp; INVITES ${fn(129)}</p><h1 class="page-title">Team Members</h1></div><button class="btn btn-primary btn-sm" onclick="window.CRFX.toast('Invite email sent (#105 live)')">+ Invite User</button></div>
              <div class="table-wrap"><table class="data-table">
                <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th></tr></thead>
                <tbody>
                  <tr><td><strong>Samuel Lai</strong></td><td>samuel.lai@crufex.com</td><td>Owner</td><td>${stLbl('live')}</td></tr>
                  <tr><td><strong>John Lai</strong></td><td>john@crufex.com</td><td>Admin</td><td>${stLbl('live')}</td></tr>
                  <tr><td><strong>Mia Chan</strong></td><td>mia@crufex.com</td><td>Agent</td><td>${stLbl('live')}</td></tr>
                </tbody>
              </table></div>` : ''}

            ${tab === 'roles' ? `
              <div class="page-head"><div><p class="page-kicker">ROLE MATRIX ${fn(130)}</p><h1 class="page-title">Roles &amp; Permissions</h1></div>${stLbl('partial')}</div>
              <div class="table-wrap"><table class="data-table">
                <thead><tr><th>Permission</th><th>Owner</th><th>Admin</th><th>Agent (現行 3 角色)</th><th>Custom (目標)</th></tr></thead>
                <tbody>
                  <tr><td>View &amp; reply Inbox</td><td>Yes</td><td>Yes</td><td>Assigned / Team</td><td>Configurable</td></tr>
                  <tr><td>Export Contacts CSV</td><td>Yes</td><td>Yes</td><td>Restricted</td><td>Configurable</td></tr>
                  <tr><td>Send Broadcasts</td><td>Yes</td><td>Yes</td><td>No</td><td>Configurable</td></tr>
                  <tr><td>Manage users &amp; roles</td><td>Yes</td><td>Yes</td><td>No</td><td>Configurable</td></tr>
                  <tr><td>Admin area (account management)</td><td>Yes</td><td>Yes</td><td>No</td><td>No</td></tr>
                  <tr><td>Plan &amp; Billing changes</td><td>Yes</td><td>Limited (view + add-ons)</td><td>No</td><td>No</td></tr>
                  <tr><td>API Keys &amp; BYOK keys</td><td>Yes</td><td>Yes</td><td>No</td><td>No</td></tr>
                  <tr><td>Login as / impersonation (#164)</td><td>No</td><td>No</td><td>No</td><td>No</td></tr>
                </tbody>
              </table></div>
              <div class="notice-bar" style="margin-top:10px;font-size:11.5px;"><span><strong>Guard (P-3):</strong> Login as is a <strong>Platform Admin</strong> capability, not a tenant role — no tenant role (incl. Owner) can use it. Every use requires a reason, writes an audit entry and shows a banner in the tenant workspace. The Admin area is visible to Owner / Admin only; members do not see the Admin entry.</span></div>` : ''}

            ${tab === 'developer' ? `
              <div class="page-head"><div><p class="page-kicker">API KEYS &amp; BYOK (P-6) ${fn(134)}</p><h1 class="page-title">API Keys &amp; BYOK</h1></div>${stLbl('partial')}</div>
              <div class="notice-bar info" style="margin-bottom:10px;font-size:11.5px;"><span>金鑰收埋一面管理（P-6）：對外 API 金鑰 + BYOK provider 金鑰同位；AI Agents 頁只揀 provider／模型，唔再存金鑰。金鑰只顯示一次；撤銷即時生效並入 Audit。</span></div>
              <div class="card" style="margin-bottom:12px;">
                <div class="card-head"><h2 class="card-title">API Keys</h2><button class="btn btn-sm" onclick="window.CRFX.toast('New API key created — shown once only (demo)')">+ Create Key</button></div>
                <div class="table-wrap"><table class="data-table">
                  <thead><tr><th>Name</th><th>Key</th><th>Scope</th><th>Created</th><th>Expires</th><th></th></tr></thead>
                  <tbody>
                    <tr><td>Website widget</td><td class="mono">crfx_live_••••••••4f2a</td><td>Read-only</td><td>12 Dec 2026</td><td>—</td><td><button class="link-btn" onclick="window.CRFX.toast('Key revoked + audit entry written (demo)')">Revoke</button></td></tr>
                    <tr><td>Partner integration</td><td class="mono">crfx_live_••••••••9c1e</td><td>Read / Write</td><td>20 Dec 2026</td><td>31 Mar 2027</td><td><button class="link-btn" onclick="window.CRFX.toast('Key revoked + audit entry written (demo)')">Revoke</button></td></tr>
                  </tbody>
                </table></div>
              </div>
              <div class="card">
                <div class="card-head"><h2 class="card-title">BYOK Provider Keys ${fn(109)}</h2><button class="btn btn-sm" onclick="window.CRFX.toast('Add BYOK key — encrypted at rest (demo)')">+ Add Provider Key</button></div>
                <div class="table-wrap"><table class="data-table">
                  <thead><tr><th>Provider</th><th>Key</th><th>Status</th><th>Last Test</th><th></th></tr></thead>
                  <tbody>
                    <tr><td>Google Vertex AI</td><td class="mono">sa-json •••• (Secrets Manager)</td><td>${stLbl('live')}</td><td>28 Dec 2026 · pass</td><td><button class="link-btn" onclick="window.CRFX.toast('BYOK revoked — retrieval on this key stops immediately (KB Spec v2)')">Revoke</button></td></tr>
                    <tr><td>OpenAI (BYOK)</td><td class="mono">sk-••••••••••</td><td>${stLbl('missing')}</td><td>—</td><td><button class="link-btn" onclick="window.CRFX.toast('Test connection (demo)')">Test</button></td></tr>
                  </tbody>
                </table></div>
                <p class="muted" style="font-size:11.5px;margin:8px 0 0;">撤銷 BYOK = 即時停用該 key 嘅檢索（KB Spec v2 已簽）；重連要先過 test connection + index 完整性核實先恢復。</p>
              </div>` : ''}

            ${tab === 'webhooks' ? `
              <div class="page-head"><div><p class="page-kicker">DEVELOPER WEBHOOKS ${fn(136)}</p><h1 class="page-title">Webhooks &amp; Delivery Log</h1></div>${stLbl('partial')}</div>
              <div class="card">
                <h2 class="card-title" style="margin-bottom:8px;">Event Catalog</h2>
                <div class="tags" style="gap:8px;">
                  ${['message.inbound', 'message.status', 'conversation.assigned', 'conversation.closed', 'contact.created', 'lifecycle.updated', 'broadcast.completed'].map(e => `<span class="pill mono">${e}</span>`).join('')}
                </div>
              </div>
              <div class="table-wrap"><table class="data-table">
                <thead><tr><th>Timestamp</th><th>Event</th><th>Endpoint</th><th>HTTP</th><th>Retries</th><th>Latency</th></tr></thead>
                <tbody>
                  <tr><td class="num">12-28 10:05</td><td class="mono">message.status</td><td class="mono">https://api.crufex.com/hooks/wa</td><td>200 OK</td><td class="num">0</td><td class="num">142ms</td></tr>
                  <tr><td class="num">12-28 09:41</td><td class="mono">contact.created</td><td class="mono">https://api.crufex.com/hooks/crm</td><td>200 OK</td><td class="num">0</td><td class="num">205ms</td></tr>
                  <tr><td class="num">12-27 21:10</td><td class="mono">broadcast.completed</td><td class="mono">https://partner.example/hook</td><td>504 Timeout</td><td class="num">3</td><td class="num">3012ms</td></tr>
                </tbody>
              </table></div>` : ''}

            ${tab === 'integrations' ? `
              <div class="page-head"><div><p class="page-kicker">INTEGRATIONS DIRECTORY ${fn(137)}</p><h1 class="page-title">8 Target Integrations</h1></div>${stLbl('missing')}</div>
              <div class="grid-4">
                ${['Shopify', 'Facebook', 'Google Sheets', 'WooCommerce', 'WhatsApp Shop', 'Make', 'Zendesk', 'Salesforce'].map(n => `<div class="card card-tight"><strong>${n}</strong><div class="muted" style="font-size:11px;margin-top:4px;">${stLbl('missing')}</div></div>`).join('')}
              </div>` : ''}

            ${tab === 'security' ? `
              <div class="page-head"><div><p class="page-kicker">SECURITY &amp; COMPLIANCE</p><h1 class="page-title">Security Controls</h1></div></div>
              <div class="grid-2">
                <div class="card"><div class="card-head"><strong>2FA / MFA (TOTP) ${fn(141)}</strong>${stLbl('live')}</div><p class="sec" style="font-size:12px;">020 已落地，API 層真登入驗證通過（綁定 UI 引導續完善中）。</p></div>
                <div class="card"><div class="card-head"><strong>SSO / Data Masking / Malware Scan ${fn(142)}</strong>${stLbl('missing')}</div><p class="sec" style="font-size:12px;">遮罩電話電郵、SAML SSO 及附件惡意軟件掃描目標形態。</p></div>
              </div>` : ''}

            ${tab === 'admin' ? `
              <div class="page-head"><div><p class="page-kicker">PLATFORM ADMIN ${fn(164)}</p><h1 class="page-title">Admin Impersonation (Login as)</h1></div>${stLbl('live')}</div>
              <div class="card">
                <p class="sec" style="font-size:12px;margin:0 0 10px;">已落地 live：支援 Admin 透過 Login as 進入商戶 workspace 協助排查，全程寫入 audit log 並顯示頂部提示條。</p>
                <button class="btn btn-primary btn-sm" onclick="window.CRFX.toast('Impersonation audit entry logged (demo)')">Simulate Login as Owner</button>
              </div>` : ''}

            ${['teams','notifications','profile','widgets','export','files'].includes(tab) ? `
              <div class="page-head"><div><p class="page-kicker">SETTINGS</p><h1 class="page-title">${esc(menu.find(x => x[0] === tab)?.[1] || tab)}</h1></div></div>
              <div class="card"><div class="muted" style="font-size:12.5px;">已納入完整功能註冊表落點（請開右上「165 項註冊表」核對對應編號與狀態：Teams #131、Notifications #132、Profile #133、API Keys #134/#135、Growth Widgets #138、Data Export #139、Files Library #140）。</div></div>` : ''}
          </div>
        </section>
      </div>`;
  };

  /* ---------------- 14. CASES & ACADEMY ---------------- */
  window.CRFX_SCREENS.academy = function (root) {
    const tab = C.state.academy.tab || 'academy';
    root.innerHTML = `
      <div class="page-scroll">
        <div class="page-inner wide">
          <div class="page-head">
            <div>
              <p class="page-kicker">${tab === 'cases' ? 'SUPPORT CASES' : 'ACADEMY & HELP CENTER'}</p>
              <h1 class="page-title">${tab === 'cases' ? 'Cases' : 'Academy & Tutorials'}</h1>
            </div>
            <div style="display:flex;gap:8px;">
              <button class="btn ${tab === 'cases' ? 'btn-primary' : ''}" onclick="window.CRFX.state.academy.tab='cases';window.CRFX.renderScreen()">Cases Queue</button>
              <button class="btn ${tab === 'academy' ? 'btn-primary' : ''}" onclick="window.CRFX.state.academy.tab='academy';window.CRFX.renderScreen()">Academy</button>
            </div>
          </div>

          ${tab === 'cases' ? `
            <div class="table-wrap"><table class="data-table">
              <thead><tr><th>Case ID</th><th>Subject</th><th>Contact</th><th>Owner</th><th>Status</th><th>Updated</th></tr></thead>
              <tbody>
                <tr><td class="mono">CASE-104</td><td>Coexistence Meta case follow-up</td><td>Crufex HK</td><td>Samuel Lai</td><td>${dot('amber')} Pending Meta</td><td>Today 10:15</td></tr>
                <tr><td class="mono">CASE-103</td><td>FPS payment dispatch check</td><td>Samuel 苗</td><td>John Lai</td><td>${dot('blue')} In Progress</td><td>Yesterday</td></tr>
                <tr><td class="mono">CASE-102</td><td>Template allowlist test (#131030)</td><td>+15550107998</td><td>Samuel Lai</td><td>${dot('green')} Resolved</td><td>28 Dec</td></tr>
              </tbody>
            </table></div>
          ` : `
            <div class="grid-3">
              ${[
                ['Empty State Tutorials', '#143', 'Guide first-time operators when Inbox or Broadcasts has 0 items.'],
                ['Onboarding Coachmarks', '#144', 'Contextual modal / banner walkthrough triggers.'],
                ['Interactive Demo Courses', '#145', 'Hands-on lessons for WhatsApp Cloud API & segmentation.'],
                ['Support Widget (AI + Human)', '#146', 'Embedded help widget with AI answer and agent escalation.'],
                ['Gamified Unlock Modal', '#147', 'Celebrate milestone completion (connect number, first broadcast).']
              ].map(([t, r, d]) => `<div class="card"><div class="card-head"><strong>${t}</strong>${stLbl('missing')}</div><p class="sec" style="font-size:12px;">${d}</p><span class="muted mono" style="font-size:10.5px;">${r}</span></div>`).join('')}
            </div>
          `}
        </div>
      </div>`;
  };

  /* ---------------- 15. PUBLIC SITE ---------------- */
  window.CRFX_SCREENS.public = function (root) {
    root.innerHTML = `
      <div style="width:100%;height:100%;overflow-y:auto;background:var(--bg-canvas);">
        <header style="height:56px;background:var(--bg-surface);border-bottom:1px solid var(--border);padding:0 28px;display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:9px;cursor:pointer;" onclick="window.CRFX.go('dashboard')">
            <img src="${C.CRFX_LOGO_DATA_URI}" alt="CRFX" style="width:26px;height:26px;border-radius:6px;background:var(--dark-cta);" />
            <strong class="heading-font" style="font-size:14px;">CRFX</strong>
          </div>
          <div style="display:flex;gap:14px;align-items:center;">
            <span class="muted" style="font-size:12px;">Product &middot; Pricing (待定) &middot; Compare &middot; Free Tools &middot; FAQ</span>
            <button class="btn btn-sm" onclick="window.CRFX.go('auth')">Sign In</button>
            <button class="btn btn-primary btn-sm" onclick="window.CRFX.go('dashboard')">Open Console</button>
          </div>
        </header>

        <div style="max-width:1060px;margin:0 auto;padding:44px 24px;display:flex;flex-direction:column;gap:28px;">
          <section class="card" style="padding:36px 32px;text-align:center;">
            <span class="pill accent" style="margin-bottom:12px;">CRFX WP Console ${fn(148)}</span>
            <h1 class="heading-font" style="font-size:34px;margin:0 0 10px;letter-spacing:-.025em;">Start small. Build with craft. Scale with AI.</h1>
            <p class="sec" style="font-size:14px;max-width:560px;margin:0 auto 20px;">俾香港中小企用 WhatsApp Cloud API 做客服、群發、自動化嘅工作台。</p>
            <div style="display:flex;gap:10px;justify-content:center;">
              <button class="btn btn-primary" onclick="window.CRFX.go('onboarding')">Start Onboarding</button>
              <button class="btn" onclick="window.CRFX.go('dashboard')">Explore Console</button>
            </div>
          </section>

          <section>
            <h2 class="heading-font" style="margin:0 0 12px;font-size:18px;">Pricing Plans ${fn(149)} ${fn(150)}</h2>
            <div class="grid-3">
              ${['Starter', 'Growth', 'Scale'].map(p => `<div class="card"><strong>${p}</strong><div class="heading-font" style="font-size:24px;font-weight:700;margin:8px 0;">待定</div><div class="muted" style="font-size:12px;">加購及詳細比較表未定案，暫不填寫示範銀碼。</div></div>`).join('')}
            </div>
          </section>

          <section class="grid-3">
            <div class="card"><strong>FAQ ${fn(151)}</strong><p class="sec" style="font-size:12px;margin:6px 0 0;">WhatsApp Cloud API, coexistence case timeline, and WABA template review rules.</p></div>
            <div class="card"><strong>Free Tools ${fn(152)}</strong><p class="sec" style="font-size:12px;margin:6px 0 0;">Broadcast Score Checker, QR Generator, Chat Link Builder, AI ROI Calculator.</p></div>
            <div class="card"><strong>Compare &amp; Integrations ${fn(153)} ${fn(154)}</strong><p class="sec" style="font-size:12px;margin:6px 0 0;">Competitor matrix, product mega-menu, integrations wall &amp; infra stats.</p></div>
          </section>

          <footer class="app-footer">&copy; 2026 CruFex Limited. All rights reserved.</footer>
        </div>
      </div>`;
  };
})();
