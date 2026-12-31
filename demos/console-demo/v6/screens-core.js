/* CRFX WP Console — Core Product Screens (7 screens)
 * 1. Dashboard (Default ALL SET + Getting Started comparison toggle)
 * 2. Inbox (Locked v2.1 4-column, auto-collapse-left drawer, full Create Contact)
 * 3. Contacts (Unified with Customers, Merge, CSV Import w/ errors, Segments builder)
 * 4. Broadcasts (List 9-col table / Calendar / 360px Record Drawer / Edit + Phone Preview / Templates)
 * 5. AI Chatbot / Agents (7-step main -> template -> build -> KB -> publish/delete confirm)
 * 6. Flow Builder & Automation (19-step catalog, 37 templates, Chatbot tree, Business Hours)
 * 7. Analytics & Reports (11 distinct reports, unique columns & datasets, CSV export)
 */

(function () {
  window.CRFX_SCREENS = window.CRFX_SCREENS || {};
  const C = window.CRFX;
  const esc = C.escapeHtml;
  const fn = C.fnTag;
  const dot = C.dotHtml;
  const stLbl = C.statusLabel;

  /* ---------------- 1. DASHBOARD ---------------- */
  window.CRFX_SCREENS.dashboard = function (root) {
    const s = C.state;
    const isDone = s.dashVariant === 'done';
    const openCount = isDone ? 10 : 1;
    const unrepliedCount = isDone ? 4 : 1;

    const steps = isDone
      ? [
          { id: 1, title: 'Connect a WhatsApp number', badge: 'Done', desc: 'Connected — +1 555-148-5530 is live.', go: 'channels' },
          { id: 2, title: 'Set up lifecycle stages & templates', badge: 'Done', desc: 'Lifecycle stages organise every conversation on your Inbox tree, and templates are what your broadcasts send.', go: 'contacts' },
          { id: 3, title: 'Send your first broadcast', badge: 'Done', desc: 'Choose a template and an audience, send a test to yourself, then send for real.', go: 'broadcasts' },
          { id: 4, title: 'Turn on follow-up automation', badge: 'Done', desc: 'Follow-up automation chases replies for you. It unlocks once your first broadcast is sent.', go: 'workflows' }
        ]
      : [
          { id: 1, title: 'Connect a WhatsApp number', badge: 'In progress', prog: true, desc: 'Test number is live. Company number (+852 5615 9914) coexistence is still pending with Meta (case 30106467712370246).', go: 'channels' },
          { id: 2, title: 'Set up lifecycle stages & templates', badge: 'Done', desc: '7 lifecycle stages are on your Inbox tree, and 15 template seeds are loaded.', go: 'contacts' },
          { id: 3, title: 'Send your first broadcast', badge: '', desc: 'Choose a template and an audience, send a test to yourself, then send for real.', go: 'broadcasts' },
          { id: 4, title: 'Turn on follow-up automation', badge: '', desc: 'Follow-up stays Off until your first broadcast flow is proven.', go: 'workflows' }
        ];

    root.innerHTML = `
      <div class="page-scroll">
        <div class="page-inner" style="max-width:1080px;">
          <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div>
              <p class="page-kicker">GETTING STARTED ${fn(6)}</p>
              <h1 class="page-title">Set up your Koegao workspace</h1>
            </div>
            <div style="display:inline-flex;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-surface);overflow:hidden;">
              <button class="btn btn-sm" style="border:none;border-radius:0;${isDone ? 'background:var(--accent-soft);color:var(--accent);font-weight:600;' : ''}" onclick="window.CRFX.state.dashVariant='done';window.CRFX.renderScreen()">Completed view (default)</button>
              <button class="btn btn-sm" style="border:none;border-left:1px solid var(--border);border-radius:0;${!isDone ? 'background:var(--accent-soft);color:var(--accent);font-weight:600;' : ''}" onclick="window.CRFX.state.dashVariant='getting-started';window.CRFX.renderScreen()">Setup progress comparison (1/4)</button>
            </div>
          </div>

          <section class="dash-hero">
            <div>
              <span class="pill accent" style="margin-bottom:9px;">${isDone ? '&#10003; ALL SET' : '&bull; STEP 3 OF 4'}</span>
              <h2 class="heading-font" style="margin:0 0 6px;font-size:19px;font-weight:700;">${isDone ? "You're all set" : 'Send your first broadcast'}</h2>
              <p class="sec" style="margin:0 0 14px;max-width:460px;font-size:12.5px;">${isDone ? 'Your workspace is set up. Replies, broadcasts and follow-ups all run from here — keep the conversation going.' : 'Pick a template, choose who receives it, and send — replies land in your Inbox where your team can follow up.'}</p>
              <button class="btn btn-primary" onclick="window.CRFX.go('${isDone ? 'inbox' : 'broadcasts'}')">${isDone ? 'Open Inbox' : 'Start a broadcast'}</button>
            </div>
            <div class="dash-flow-box">
              <div class="dash-flow-row"><span class="dash-flow-node">A</span><span class="dash-flow-line"></span><span class="dash-flow-chip">Sent</span></div>
              <div class="dash-flow-row"><span class="dash-flow-node">B</span><span class="dash-flow-line"></span><span class="dash-flow-chip">Read</span></div>
              <div class="dash-flow-row"><span class="dash-flow-node">C</span><span class="dash-flow-line"></span><span class="dash-flow-chip replied">Replied</span></div>
              <div class="muted" style="font-size:10.5px;">Broadcast &rarr; Inbox follow-up</div>
            </div>
          </section>

          <section class="kpi-grid">
            <div class="kpi-card">
              <span class="kpi-lbl">Unreplied ${fn(111)}</span>
              <span class="kpi-val num">${unrepliedCount}</span>
              <button class="link-btn" style="font-size:11.5px;" onclick="window.CRFX.state.inbox.unrepliedOnly=true;window.CRFX.go('inbox')">Open in Inbox &rarr;</button>
            </div>
            <div class="kpi-card">
              <span class="kpi-lbl">Open conversations</span>
              <span class="kpi-val num">${openCount}</span>
              <button class="link-btn" style="font-size:11.5px;" onclick="window.CRFX.state.inbox.unrepliedOnly=false;window.CRFX.go('inbox')">Open in Inbox &rarr;</button>
            </div>
            <div class="kpi-card">
              <span class="kpi-lbl">Latest broadcast</span>
              <span class="kpi-val ${isDone ? 'sm' : 'sm muted'}" style="padding-top:4px;">${isDone ? 'QA DB11 retest 20261228' : '&mdash; none sent yet'}</span>
              <button class="link-btn" style="font-size:11.5px;" onclick="window.CRFX.state.broadcasts.selectedId='b1';window.CRFX.go('broadcasts','list')">${isDone ? 'Sent &middot; 28 Dec 2026' : 'Status appears after your first send'}</button>
            </div>
          </section>

          <section class="dash-split">
            <div class="card">
              <div class="card-head">
                <h2 class="card-title">Your progress <span class="muted" style="font-weight:400;font-size:12px;margin-left:4px;">${isDone ? '4 / 4 completed' : '1 / 4 completed'}</span></h2>
                <span class="muted num" style="font-size:12px;font-weight:600;">${isDone ? '100%' : '25%'}</span>
              </div>
              <div class="prog-bar"><div class="prog-fill" style="width:${isDone ? 100 : 25}%;"></div></div>
              <div class="step-list">
                ${steps.map(st => `
                  <button class="step-row ${st.prog ? 'active' : ''}" onclick="window.CRFX.go('${st.go}')">
                    <span class="step-ic ${st.badge === 'Done' ? 'done' : (st.prog ? 'prog' : '')}">${st.badge === 'Done' ? '&#10003;' : st.id}</span>
                    <div style="flex:1;min-width:0;">
                      <div style="font-weight:600;font-size:12.5px;color:var(--text-primary);">${esc(st.title)} ${st.badge ? `<span style="font-size:11px;font-weight:600;color:${st.prog ? 'var(--accent)' : 'var(--success-text)'};margin-left:4px;">&bull; ${st.badge}</span>` : ''}</div>
                      <div class="muted" style="font-size:11.5px;margin-top:2px;">${esc(st.desc)}</div>
                    </div>
                    <span class="muted">${C.ICONS.chevRight}</span>
                  </button>`).join('')}
              </div>
            </div>

            <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <h2 class="card-title" style="margin-bottom:6px;">See what Koegao can do for your business</h2>
                <p class="sec" style="font-size:12px;margin:0 0 12px;">Preview the Inbox with sample conversations — nothing you do there affects real customers.</p>
                <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
                  <button class="cap-item" onclick="window.CRFX.openModal({title:'New incoming message',bodyHtml:'<div class=notice-bar>Sample inbound WhatsApp message arrives in Unassigned queue for team triage.</div>'})"><span>New incoming message</span><span class="muted">Preview</span></button>
                  <button class="cap-item" onclick="window.CRFX.go('ai')"><span>AI agent replies</span><span class="pill">Preview</span></button>
                  <button class="cap-item" onclick="window.CRFX.go('inbox')"><span>Assign to your team</span><span class="muted">Open</span></button>
                </div>
              </div>
              <button class="link-btn" onclick="window.CRFX.go('inbox')">Preview Inbox experience &rarr;</button>
            </div>
          </section>

          <section class="shortcut-grid">
            <button class="shortcut-card" onclick="window.CRFX.go('inbox')"><strong>Inbox</strong><span class="muted" style="font-size:11.5px;">${openCount} open &middot; ${unrepliedCount} unreplied</span></button>
            <button class="shortcut-card" onclick="window.CRFX.go('contacts')"><strong>Contacts</strong><span class="muted" style="font-size:11.5px;">Lifecycle &amp; labels</span></button>
            <button class="shortcut-card" onclick="window.CRFX.go('broadcasts','list')"><strong>Broadcasts</strong><span class="muted" style="font-size:11.5px;">Templates &amp; segments</span></button>
            <button class="shortcut-card" onclick="window.CRFX.go('workflows','builder')"><strong>Flow Builder</strong><span class="muted" style="font-size:11.5px;">Automation flows</span></button>
            <button class="shortcut-card" onclick="window.CRFX.go('analytics','kpi')"><strong>Analytics</strong><span class="muted" style="font-size:11.5px;">11 reports &amp; exports</span></button>
            <button class="shortcut-card" onclick="window.CRFX.go('ai','main')"><strong>AI Chatbot</strong><span class="muted" style="font-size:11.5px;">Agents &amp; skills</span></button>
          </section>

          <section class="api-status-card">
            <div style="display:flex;align-items:center;gap:12px;min-width:0;">
              <div class="wa-badge-box">${C.ICONS.wa}</div>
              <div style="min-width:0;">
                <div class="muted" style="font-size:11px;font-weight:600;margin-bottom:2px;">WhatsApp Cloud API Status ${fn(12)}</div>
                <div style="font-size:13px;font-weight:700;display:flex;align-items:center;gap:6px;">Connected ${dot('green')}</div>
                <div class="muted" style="font-size:11.5px;">Webhook Status: <strong>Active &amp; Listening</strong> (configured) &bull; Phone: +1 555-148-5530 &bull; Test Number &bull; Quality: GREEN &bull; WABA review: APPROVED</div>
              </div>
            </div>
            <button class="btn" onclick="window.CRFX.toast('WhatsApp Cloud API ping OK (184ms)')">Test Connection</button>
          </section>

          <footer class="app-footer">&copy; 2026 CruFex Limited. All rights reserved.</footer>
        </div>
      </div>`;
  };

  /* ---------------- 2. INBOX (LOCKED v2.1 4-COLUMN) ---------------- */
  function getInboxCounts() {
    const convs = C.state.inbox.conversations.filter(c => c.status === 'open');
    const stageCounts = {};
    C.state.contacts.lifecycles.forEach(st => { stageCounts[st] = convs.filter(c => c.stage === st).length; });
    return {
      all: convs.length,
      unread: convs.reduce((a, c) => a + c.unread, 0),
      mine: convs.filter(c => c.assignee === 'Samuel Lai' || c.assignee === 'John Lai').length,
      collab: convs.filter(c => c.collaborators.length > 0).length,
      unassigned: convs.filter(c => c.assignee === 'Unassigned').length,
      unreplied: convs.filter(c => !c.replied).length,
      followup: convs.filter(c => c.tags.includes('follow-up') || c.tags.includes('qa-test')).length,
      stageCounts
    };
  }

  function getFilteredConvs() {
    const ib = C.state.inbox;
    let rows = C.state.inbox.conversations.slice();
    if (ib.filterType === 'queue') {
      if (ib.filterValue === 'mine') rows = rows.filter(c => c.assignee === 'Samuel Lai' || c.assignee === 'John Lai');
      if (ib.filterValue === 'collaborations') rows = rows.filter(c => c.collaborators.length > 0);
      if (ib.filterValue === 'unassigned') rows = rows.filter(c => c.assignee === 'Unassigned');
      if (ib.filterValue === 'unreplied') rows = rows.filter(c => !c.replied);
      if (ib.filterValue === 'followup') rows = rows.filter(c => c.tags.includes('follow-up') || c.tags.includes('qa-test'));
    } else if (ib.filterType === 'lifecycle') {
      rows = rows.filter(c => c.stage === ib.filterValue);
    } else if (ib.filterType === 'custom') {
      const ci = ib.customInboxes.find(x => x.id === ib.filterValue);
      if (ci) rows = rows.filter(c => c.tags.includes(ci.filter) || c.name.toLowerCase().includes(ci.filter.toLowerCase()));
    }
    if (ib.unrepliedOnly) rows = rows.filter(c => !c.replied);
    if (ib.sortBy === 'open-newest') rows = rows.filter(c => c.status === 'open');
    const q = (document.getElementById('inboxSearch')?.value || '').trim().toLowerCase();
    if (q) rows = rows.filter(c => `${c.name} ${c.phone} ${c.assignee} ${c.tags.join(' ')}`.toLowerCase().includes(q));

    if (ib.sortBy === 'oldest') rows.sort((a, b) => a.lastTs - b.lastTs);
    else if (ib.sortBy === 'longest-open') rows.sort((a, b) => (b.openSinceHrs || 0) - (a.openSinceHrs || 0));
    else if (ib.sortBy === 'shortest-open') rows.sort((a, b) => (a.openSinceHrs || 0) - (b.openSinceHrs || 0));
    else if (ib.sortBy === 'unread') rows.sort((a, b) => b.unread - a.unread || b.lastTs - a.lastTs);
    else rows.sort((a, b) => b.lastTs - a.lastTs);
    return rows;
  }

  function applyInboxDrawerLayout() {
    const ib = C.state.inbox;
    if (ib.drawerMode === 'auto-collapse-left') {
      if (ib.drawerOpen && !C.state.leftCollapsed) {
        C.state.leftCollapsed = true;
        C.state.leftAutoCollapsed = true;
        C.renderLeftRail();
      } else if (!ib.drawerOpen && C.state.leftAutoCollapsed) {
        C.state.leftCollapsed = false;
        C.state.leftAutoCollapsed = false;
        C.renderLeftRail();
      }
    }
  }

  window.CRFX_SCREENS.inbox = function (root) {
    const ib = C.state.inbox;
    const cnt = getInboxCounts();
    const convs = getFilteredConvs();
    const activeConv = ib.conversations.find(c => c.id === ib.selectedId) || convs[0] || ib.conversations[0];
    const callGroups = ib.callRecords.reduce((groups, call) => {
      const contactId = call.contact_id || call.contactId || '';
      let group = groups.find(item => item.contactId === contactId);
      if (!group) {
        group = { contactId, records: [] };
        groups.push(group);
      }
      group.records.push(call);
      return groups;
    }, []);
    if (activeConv) ib.selectedId = activeConv.id;

    const drawerHtml = () => {
      if (!ib.drawerOpen) return '';
      if (ib.drawerTab === 'new-contact') {
        return `
          <div class="drawer-head">
            <strong style="font-size:13px;">New Contact</strong>
            <button class="icon-btn" aria-label="Close" data-tooltip="Close" onclick="window.CRFX.requestCloseCreateContact(()=>{window.CRFX.state.inbox.drawerOpen=false;window.CRFX.state.inbox.drawerTab=null;window.CRFX._applyInboxDrawer();window.CRFX.renderScreen();})">&times;</button>
          </div>
          <div class="drawer-body">${C.renderCreateContactFormHtml('window.CRFX.renderScreen()')}</div>
          <div class="drawer-foot">
            <button class="btn" onclick="window.CRFX.requestCloseCreateContact(()=>{window.CRFX.state.inbox.drawerOpen=false;window.CRFX.state.inbox.drawerTab=null;window.CRFX._applyInboxDrawer();window.CRFX.renderScreen();})">Cancel</button>
            <button class="btn btn-primary" onclick="if(window.CRFX.commitCreateContact(()=>{window.CRFX.state.inbox.drawerTab='contact';window.CRFX.state.inbox.filterType='queue';window.CRFX.state.inbox.filterValue='all';window.CRFX.renderScreen();})){ }else{window.CRFX.renderScreen();}">Create contact</button>
          </div>`;
      }
      if (ib.drawerTab === 'calls') {
        return `
          <div class="drawer-head"><strong style="font-size:13px;">Calls</strong><span class="pill">${esc(ib.drawerMode)}</span></div>
          <div class="drawer-body" style="align-items:center;justify-content:center;text-align:center;">
            ${C.ICONS.phone}
            <strong>Enable calls</strong>
            <span class="integration-pill">Not connected</span>
            <div class="muted" style="font-size:12px;">WhatsApp Voice is not connected yet. Set it up in Channels.</div>
            <button class="btn btn-sm" onclick="window.CRFX.go('calls-ads')">Open Calls &amp; Ads</button>
          </div>`;
      }
      if (ib.drawerTab === 'history') {
        return `
          <div class="drawer-head"><strong style="font-size:13px;">History &amp; Audit</strong><span class="pill">${esc(ib.drawerMode)}</span></div>
          <div class="drawer-body">
            ${(activeConv?.activities || []).map(a => `
              <div style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg-subtle);font-size:12px;">
                <div style="font-weight:600;">${esc(a.group)}</div>
                <div class="sec">${esc(a.text)}</div>
                <div class="muted" style="font-size:10.5px;margin-top:2px;">${esc(a.time)}</div>
              </div>`).join('')}
          </div>`;
      }
      const allRecentOrders = C.getContactOrders(activeConv);
      const recentOrderQuery = (ib.recentOrderSearch || '').trim().toLowerCase();
      const filteredRecentOrders = allRecentOrders.filter(order => {
        if (ib.recentOrderFilter === 'active' && ['Cancelled', 'Refunded'].includes(order.status)) return false;
        if (ib.recentOrderFilter === 'excluded' && !['Cancelled', 'Refunded'].includes(order.status)) return false;
        if (recentOrderQuery) {
          const haystack = `${order.orderId} ${order.items.map(item => `${item.sku} ${item.name}`).join(' ')}`.toLowerCase();
          if (!haystack.includes(recentOrderQuery)) return false;
        }
        return true;
      }).slice(0, 3);
      return `
        <div class="drawer-head"><strong style="font-size:13px;">Contact details</strong><span class="pill">${esc(ib.drawerMode)}</span></div>
        <div class="drawer-body">
          <div style="display:flex;align-items:center;gap:10px;padding-bottom:10px;border-bottom:1px solid var(--border);">
            <span class="avatar md ${activeConv.tone}">${esc(activeConv.initials)}</span>
            <div style="min-width:0;">
              <div style="font-weight:700;font-size:13px;">${esc(activeConv.name)}</div>
              <div class="muted mono" style="font-size:10.5px;">ID: ${esc(activeConv.contactId)}</div>
            </div>
          </div>
          <div class="field"><label>Phone</label><input type="text" value="${esc(activeConv.phone)}" onchange="window.CRFX._updateConvField('phone',this.value)" /></div>
          <div class="field"><label>Email</label><input type="text" value="${esc(activeConv.email)}" placeholder="Add email..." onchange="window.CRFX._updateConvField('email',this.value)" /></div>
          <div class="field"><label>Country</label><input type="text" value="${esc(activeConv.country)}" onchange="window.CRFX._updateConvField('country',this.value)" /></div>
          <div class="field"><label>Language</label><input type="text" value="${esc(activeConv.language)}" onchange="window.CRFX._updateConvField('language',this.value)" /></div>
          <div class="field">
            <label>Tags</label>
            <div class="tags">${activeConv.tags.map(t => `<span class="tag">${esc(t)} <button onclick="window.CRFX._removeConvTag('${esc(t)}')">&times;</button></span>`).join('') || '<span class="muted" style="font-size:11px;">No tags</span>'}</div>
            <div style="display:flex;gap:6px;margin-top:4px;">
              <input id="ibNewTag" style="flex:1;" placeholder="Add tag..." onkeydown="if(event.key==='Enter')window.CRFX._addConvTag()" />
              <button class="btn btn-sm" onclick="window.CRFX._addConvTag()">Add</button>
            </div>
          </div>
          <div class="field recent-orders">
            <div class="recent-orders-head">
              <label>Recent Orders</label>
              <span class="integration-pill">API pending</span>
            </div>
            <div class="recent-orders-filter">
              ${[['all', 'All'], ['active', 'Active'], ['excluded', 'Cancelled / Refunded']].map(([key, label]) => `<button class="pill crm-filter-pill ${ib.recentOrderFilter === key ? 'accent' : ''}" onclick="window.CRFX.state.inbox.recentOrderFilter='${key}';window.CRFX.renderScreen()">${label}</button>`).join('')}
            </div>
            <input class="search-input recent-orders-search" placeholder="Search orders..." value="${esc(ib.recentOrderSearch)}" oninput="window.CRFX.state.inbox.recentOrderSearch=this.value;window.CRFX.renderScreen()" />
            ${filteredRecentOrders.length ? filteredRecentOrders.map(order => `
              <button class="recent-order-row" onclick="window.CRFX._openProfileOrder('${esc(activeConv.id)}','${esc(order.id)}')">
                <span><strong>${esc(order.orderId)}</strong><small>${esc(new Date(order.placedAt).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}))} · ${esc(order.status)}</small></span>
                <span class="num">${typeof order.total === 'number' ? `${esc(order.currency)} ${Number(order.total).toLocaleString('en-US')}` : '待定'}</span>
              </button>`).join('') : (recentOrderQuery
                ? `<div class="muted recent-orders-empty">No orders match "${esc(recentOrderQuery)}". <button class="link-btn" onclick="window.CRFX.state.inbox.recentOrderSearch='';window.CRFX.renderScreen()">Clear</button></div>`
                : allRecentOrders.length
                  ? '<div class="muted recent-orders-empty">No orders match this filter.</div>'
                  : '<div class="muted recent-orders-empty">No orders linked yet · Order sync API pending (#124)<br><button class="link-btn" onclick="window.CRFX.go(\'catalog\',\'orders\')">Search orders in Catalog</button></div>')}
            <div class="recent-orders-actions">
              <button class="link-btn" onclick="window.CRFX.openContactProfile('${esc(activeConv.id)}','orders')">View all in CRM</button>
            </div>
          </div>
          <div class="notice-bar" style="font-size:11px;">CSAT is not connected.</div>
        </div>`;
    };

    root.innerHTML = `
      <div class="split-shell ${ib.drawerMode === 'overlay' ? 'drawer-overlay' : ''}" id="inboxShell">
        <!-- 1. Sub-panel -->
        <aside class="inbox-sub ${ib.subCollapsed ? 'collapsed' : ''}">
          <div class="inbox-sub-mini">
            <button class="icon-btn" data-tooltip="Expand queues" aria-label="Expand queues" onclick="window.CRFX.state.inbox.subCollapsed=false;window.CRFX.renderScreen()">${C.ICONS.chevRight}</button>
            <button class="icon-btn ${ib.filterValue === 'all' ? 'active' : ''}" data-tooltip="All" aria-label="All queues" onclick="window.CRFX._setIbFilter('queue','all')">${C.ICONS.inbox}</button>
            <button class="icon-btn ${ib.filterValue === 'unassigned' ? 'active' : ''}" data-tooltip="Unassigned" aria-label="Unassigned queues" onclick="window.CRFX._setIbFilter('queue','unassigned')">${C.ICONS.user}</button>
          </div>
          <div class="inbox-sub-head-full">
            <div style="display:flex;align-items:center;gap:6px;">
              <strong style="font-size:14px;">Inbox</strong>
              <span class="nav-badge">${cnt.all}</span>
            </div>
            <button class="icon-btn" data-tooltip="Collapse" aria-label="Collapse queues" onclick="window.CRFX.state.inbox.subCollapsed=true;window.CRFX.renderScreen()">${C.ICONS.chevLeft}</button>
          </div>
          <div class="inbox-sub-body">
            ${[
              ['all', 'All', cnt.all], ['mine', 'Mine', cnt.mine], ['collaborations', 'Collaborations', cnt.collab],
              ['unassigned', 'Unassigned', cnt.unassigned], ['unreplied', 'Unreplied', cnt.unreplied], ['followup', 'Follow-up', cnt.followup]
            ].map(([k, lbl, n]) => `<button class="sub-nav-item ${ib.filterType === 'queue' && ib.filterValue === k ? 'active' : ''}" onclick="window.CRFX._setIbFilter('queue','${k}')"><span>${lbl}</span><span class="num muted">${n}</span></button>`).join('')}

            <div class="sub-group-title"><span>Incoming Calls</span></div>
            <div class="muted" style="padding:2px 12px 6px;font-size:11.5px;">No calls yet.</div>

            <div class="sub-group-title" style="cursor:pointer;" onclick="window.CRFX.state.inbox.lifecycleExpanded=!window.CRFX.state.inbox.lifecycleExpanded;window.CRFX.renderScreen()">
              <span>${ib.lifecycleExpanded ? '▾' : '▸'} Lifecycle</span>
            </div>
            ${ib.lifecycleExpanded ? C.state.contacts.lifecycles.map(st => `<button class="sub-nav-item ${ib.filterType === 'lifecycle' && ib.filterValue === st ? 'active' : ''}" onclick="window.CRFX._setIbFilter('lifecycle','${esc(st)}')"><span>${esc(st)}</span><span class="num muted">${cnt.stageCounts[st] || 0}</span></button>`).join('') : ''}

            <div class="sub-group-title"><span>Team Inbox</span><button class="icon-btn" style="width:18px;height:18px;" aria-label="Add team inbox" data-tooltip="Add team" onclick="window.CRFX.toast('Team Inbox management in Settings → Teams')">+</button></div>
            <div class="muted" style="padding:2px 12px 6px;font-size:11px;">Coming in a later phase.</div>

            <div class="sub-group-title"><span>Custom Inbox</span><button class="icon-btn" style="width:18px;height:18px;" aria-label="Add custom inbox" data-tooltip="Add inbox" onclick="window.CRFX._openAddCustomInbox()">+</button></div>
            ${ib.customInboxes.map(ci => `<button class="sub-nav-item ${ib.filterType === 'custom' && ib.filterValue === ci.id ? 'active' : ''}" onclick="window.CRFX._setIbFilter('custom','${ci.id}')"><span>${esc(ci.name)}</span><span class="muted" style="font-size:10px;">${esc(ci.visibility)}</span></button>`).join('')}
          </div>
        </aside>

        <!-- 2. Conversation List -->
        <section class="conv-list-pane">
          <div class="conv-tabs">
            <div style="display:flex;gap:14px;height:100%;">
              <button class="sub-tab ${ib.listTab === 'chats' ? 'active' : ''}" style="height:100%;" onclick="window.CRFX.state.inbox.listTab='chats';window.CRFX.renderScreen()">Chats</button>
              <button class="sub-tab ${ib.listTab === 'calls' ? 'active' : ''}" style="height:100%;" onclick="window.CRFX.state.inbox.listTab='calls';window.CRFX.renderScreen()">Calls</button>
            </div>
            <div style="display:flex;gap:2px;">
              <button class="icon-btn bordered" data-tooltip="Create contact" aria-label="Create contact" onclick="window.CRFX._openInboxNewContact()">${C.ICONS.userPlus}</button>
              <button class="icon-btn" data-tooltip="Refresh" aria-label="Refresh inbox" onclick="window.CRFX.toast('Inbox synced')">${C.ICONS.refresh}</button>
            </div>
          </div>

          ${ib.listTab === 'chats' ? `
            <div class="conv-toolbar">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <select class="flow-select" style="min-width:128px;height:26px;" onchange="window.CRFX.state.inbox.sortBy=this.value;window.CRFX.renderScreen()">
                  <option value="all-newest" ${ib.sortBy === 'all-newest' ? 'selected' : ''}>All, Newest</option>
                  <option value="open-newest" ${ib.sortBy === 'open-newest' ? 'selected' : ''}>Open, Newest</option>
                  <option value="oldest" ${ib.sortBy === 'oldest' ? 'selected' : ''}>Oldest</option>
                  <option value="longest-open" ${ib.sortBy === 'longest-open' ? 'selected' : ''}>Longest Open</option>
                  <option value="shortest-open" ${ib.sortBy === 'shortest-open' ? 'selected' : ''}>Shortest Open</option>
                  <option value="unread" ${ib.sortBy === 'unread' ? 'selected' : ''}>Unread First</option>
                </select>
                <span class="pill num">${convs.length}</span>
                <button class="icon-btn ${ib.filterDrawerOpen ? 'active' : ''}" data-tooltip="Filters" aria-label="Advanced filters" onclick="window.CRFX.state.inbox.filterDrawerOpen=!window.CRFX.state.inbox.filterDrawerOpen;window.CRFX.renderScreen()">${C.ICONS.filter}</button>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label class="switch"><input type="checkbox" ${ib.unrepliedOnly ? 'checked' : ''} onchange="window.CRFX.state.inbox.unrepliedOnly=this.checked;window.CRFX.renderScreen()"><span class="switch-track"></span>                <span style="font-size:11px;">Unreplied</span></label>
                <select class="flow-select" style="min-width:0;width:116px;height:24px;" data-tooltip="Assignment mode" aria-label="Assignment mode" onchange="window.CRFX._setAssignMode(this.value)">
                  <option value="manual" ${ib.assignMode === 'manual' ? 'selected' : ''}>Manual Assign</option>
                  <option value="auto" ${ib.assignMode === 'auto' ? 'selected' : ''}>Auto Assign</option>
                  <option value="round-robin" ${ib.assignMode === 'round-robin' ? 'selected' : ''}>Round-Robin</option>
                </select>
              </div>
              ${ib.filterDrawerOpen ? `
                <div style="border:1px solid var(--border);background:var(--bg-surface);border-radius:8px;padding:8px;display:flex;flex-direction:column;gap:6px;font-size:11.5px;">
                  <div style="font-weight:600;">Advanced Filter</div>
                  <div style="display:flex;gap:4px;flex-wrap:wrap;">
                    ${['WhatsApp', 'Facebook', 'Instagram', 'vip', 'qa-test'].map(tag => `<button class="btn btn-sm" onclick="window.CRFX.toast('Filtered by ${tag}')">${tag}</button>`).join('')}
                  </div>
                </div>` : ''}
            </div>
            <div class="conv-scroll">
              ${convs.map(c => {
                const last = c.messages.slice().reverse().find(m => m.text);
                const active = activeConv && c.id === activeConv.id;
                return `<button class="conv-row ${active ? 'active' : ''}" onclick="window.CRFX._selectConv('${c.id}')">
                  <span class="avatar md ${c.tone}">${esc(c.initials)}</span>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;justify-content:space-between;gap:6px;">
                      <strong style="font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.name)}</strong>
                      <span class="muted num" style="font-size:10.5px;">${esc(c.lastTime)}</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;gap:6px;margin-top:1px;">
                      <span class="sec" style="font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(last ? last.text : '')}</span>
                      ${c.unread > 0 ? `<span class="nav-badge">${c.unread}</span>` : ''}
                    </div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-top:4px;font-size:10.5px;">
                      <span class="muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.phone)} &middot; ${esc(c.assignee)}</span>
                      <span class="pill" style="padding:0 5px;font-size:10px;">${esc(c.stage)}</span>
                    </div>
                  </div>
                </button>`;
              }).join('') || `<div class="muted" style="padding:28px;text-align:center;">No matching conversations.</div>`}
            </div>
          ` : `
            <div class="conv-toolbar" style="flex-direction:row;align-items:center;justify-content:space-between;">
              <span class="muted" style="font-size:11.5px;">Calls grouped by contact</span>
              <label class="switch"><input type="checkbox" ${ib.callRawLogs ? 'checked' : ''} onchange="window.CRFX.state.inbox.callRawLogs=this.checked;window.CRFX.renderScreen()"><span class="switch-track"></span><span style="font-size:11px;">Raw logs</span></label>
            </div>
            <div class="conv-scroll">
              ${ib.callRecords.length === 0 ? `
                <div class="muted" style="padding:24px;text-align:center;">
                  ${C.ICONS.phone}
                  <strong style="display:block;margin:8px 0 4px;">Not connected</strong>
                  <span style="font-size:11.5px;">No call records are connected. PSTN and Instagram Call labels do not imply live call data.</span>
                </div>
              ` : ib.callRawLogs ? ib.callRecords.map(call => {
                const contact = ib.conversations.find(c => c.contactId === (call.contact_id || call.contactId));
                return `<div class="conv-row">
                  <div style="flex:1;min-width:0;">
                    <strong>${esc(contact ? contact.name : (call.contact_id || call.contactId))}</strong>
                    <div class="muted" style="font-size:11px;">${esc(call.startedAt || '')} &middot; ${esc(call.channel || '')} &middot; ${esc(call.direction || '')}</div>
                    <div style="font-size:11.5px;">${esc(call.status || '')} &middot; ${esc(call.duration || '')}</div>
                  </div>
                </div>`;
              }).join('') : callGroups.map(group => {
                const contact = ib.conversations.find(c => c.contactId === group.contactId);
                const ordered = group.records.slice().sort((a, b) => Number(b.status === 'Active') - Number(a.status === 'Active'));
                return `<div class="conv-row">
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;justify-content:space-between;gap:6px;">
                      <strong>${esc(contact ? contact.name : group.contactId)}</strong>
                      <span class="muted" style="font-size:10.5px;">${group.records.length} call${group.records.length === 1 ? '' : 's'}</span>
                    </div>
                    ${ordered.map(call => `<div style="margin-top:5px;font-size:11.5px;">${esc(call.status || '')} · ${esc(call.duration || '')} <span class="muted">${esc(call.channel || '')}</span></div>`).join('')}
                  </div>
                </div>`;
              }).join('')}
            </div>`}
        </section>

        <!-- 3. Thread Pane -->
        <section class="thread-pane">
          ${activeConv ? `
            <div class="thread-head">
              <div class="thread-identity" style="display:flex;align-items:center;gap:10px;min-width:0;">
                <span class="avatar md ${activeConv.tone}">${esc(activeConv.initials)}</span>
                <div class="thread-identity-copy" style="min-width:0;">
                  <div style="font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:8px;">
                    <span>${esc(activeConv.name)}</span>
                    ${activeConv.windowClosed ? `<span class="pill" style="font-size:10.5px;">${dot('amber')} Window closed</span>` : `<span class="pill" style="font-size:10.5px;">${dot('green')} 24h open</span>`}
                  </div>
                  <div class="muted" style="font-size:11px;">${esc(activeConv.phone)} &middot; ${esc(activeConv.channel)}</div>
                </div>
                <button class="icon-btn thread-catalog-trigger" data-tooltip="Catalog" aria-label="Open catalog" onclick="window.CRFX.state.catalog.tab='products';window.CRFX.go('catalog')">${C.ICONS.bag}</button>
              </div>
              <div class="thread-actions" role="group" aria-label="Conversation actions">
                <select class="flow-select thread-action-drawer" data-tooltip="Drawer mode" aria-label="Drawer mode" onchange="window.CRFX._setDrawerMode(this.value)">
                  <option value="auto-collapse-left" ${ib.drawerMode === 'auto-collapse-left' ? 'selected' : ''}>Drawer: auto-collapse-left</option>
                  <option value="overlay" ${ib.drawerMode === 'overlay' ? 'selected' : ''}>Drawer: overlay</option>
                  <option value="push" ${ib.drawerMode === 'push' ? 'selected' : ''}>Drawer: push</option>
                </select>
                <select class="flow-select thread-action-lifecycle" data-tooltip="Lifecycle" aria-label="Lifecycle" onchange="window.CRFX._updateConvField('stage',this.value)">
                  ${C.state.contacts.lifecycles.map(st => `<option value="${st}" ${activeConv.stage === st ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
                <span class="thread-action-assignee-label">Assign to</span>
                <select class="flow-select thread-action-assignee" data-tooltip="Assignee" aria-label="Assign to" onchange="window.CRFX._updateConvField('assignee',this.value)">
                  ${['Unassigned', 'Samuel Lai', 'John Lai', 'Mia Chan', 'Jizo Test Agent'].map(a => `<option value="${a}" ${activeConv.assignee === a ? 'selected' : ''}>${a === 'Jizo Test Agent' ? 'Jizo Test' : a}</option>`).join('')}
                </select>
                <button class="btn btn-sm" data-tooltip="Snooze" onclick="window.CRFX.toast('Snoozed for 2 hours')">Snooze</button>
                <button class="btn btn-sm" data-tooltip="${activeConv.status === 'closed' ? 'Reopen' : 'Close'}" onclick="window.CRFX._openCloseConvModal()">${activeConv.status === 'closed' ? 'Reopen' : 'Close'}</button>
              </div>
            </div>

            <div class="timeline">
              ${activeConv.messages.map(m => {
                if (m.type === 'date') return `<div class="date-div">${esc(m.text)}</div>`;
                if (m.type === 'sys') return `<div class="sys-event">${esc(C.sanitizeTimelineText(m.text))}</div>`;
                if (m.type === 'note') return `<div class="msg-row note"><div class="note-box"><div style="font-size:10.5px;font-weight:700;margin-bottom:2px;">Internal Note &middot; ${esc(m.author)} &middot; ${esc(m.time)}</div>${esc(m.text)}</div></div>`;
                const out = m.type === 'out';
                return `<div class="msg-row ${out ? 'out' : 'in'}">
                  ${!out ? `<span class="avatar sm ${activeConv.tone}">${esc(activeConv.initials)}</span>` : ''}
                  <div>
                    <div class="msg-bubble ${m.error ? 'failed-box' : ''}">
                      ${esc(m.text)}
                      ${m.error ? `<div style="margin-top:6px;padding-top:6px;border-top:1px solid var(--border);font-size:11px;color:var(--danger-text);display:flex;align-items:center;gap:5px;">${dot('red')} ${esc(m.error)}</div>` : ''}
                    </div>
                    <div class="muted" style="font-size:10px;margin-top:2px;${out ? 'text-align:right;' : ''}">${esc(m.time)} ${out ? `&middot; ${esc(m.status || 'Sent')}` : ''}</div>
                  </div>
                </div>`;
              }).join('')}
            </div>

            <div class="composer-area">
              ${activeConv.windowClosed ? `
                <div class="notice-bar" style="margin-bottom:8px;font-size:11.5px;">
                  <span style="display:flex;align-items:center;gap:6px;">${dot('amber')} The 24-hour customer service window for this contact is closed. Free-form replies are locked — use a template message to reopen.</span>
                  <button class="link-btn" style="font-size:11.5px;white-space:nowrap;" onclick="window.CRFX.go('broadcasts','templates')">Pick Template</button>
                </div>` : ''}
              <div class="composer-box ${ib.noteMode ? 'note-mode' : ''}">
                <div style="padding:6px 10px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;background:var(--bg-subtle);">
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span class="pill" style="font-size:11px;">${dot('green')} WhatsApp Cloud API</span>
                    <button class="link-btn" style="font-size:11px;" onclick="window.CRFX.state.inbox.noteMode=!window.CRFX.state.inbox.noteMode;window.CRFX.renderScreen()">${ib.noteMode ? 'Switch to Reply' : 'Internal Note'}</button>
                  </div>
                  <div style="display:flex;gap:6px;">
                    <button class="btn btn-sm" onclick="window.CRFX._openAiAssist()">AI Assist</button>
                    <button class="btn btn-sm" onclick="window.CRFX._openSummarize()">Summarize</button>
                  </div>
                </div>
                <textarea id="ibComposer" placeholder="${ib.noteMode ? 'Add internal handoff note (visible only to team)...' : "Type a message, '/' for saved replies..."}"></textarea>
                <div class="composer-footer-bar">
                  <div class="composer-tools-scroll">
                    <button class="icon-btn" data-tooltip="Snippets" aria-label="Snippets" onclick="window.CRFX._insertSnippet()">/</button>
                    <button class="icon-btn" data-tooltip="Emoji" aria-label="Emoji" onclick="document.getElementById('ibComposer').value+=' :)'">${C.ICONS.smile}</button>
                    <button class="icon-btn" data-tooltip="Voice note" aria-label="Voice note" onclick="window.CRFX.toast('Voice notes are not connected')">${C.ICONS.mic}</button>
                    <button class="icon-btn" data-tooltip="Attachment" aria-label="Attachment" onclick="window.CRFX.toast('Attach file from Files Library')">${C.ICONS.paperclip}</button>
                  </div>
                  <button class="btn btn-primary btn-sm composer-send-cta" onclick="window.CRFX._sendInboxMsg()">${ib.noteMode ? 'Save Note' : 'Send Reply'}</button>
                </div>
              </div>
            </div>
          ` : ''}
        </section>

        <!-- 4. Right Drawer -->
        <aside class="right-drawer ${ib.drawerOpen ? '' : 'closed'}">${drawerHtml()}</aside>

        <!-- Pure Icon Right Rail -->
        <div class="drawer-rail" aria-label="Right Drawer Tabs">
          <button class="icon-btn ${ib.drawerOpen && ib.drawerTab === 'contact' ? 'active' : ''}" data-tooltip="Contact" aria-label="Contact details" onclick="window.CRFX._toggleIbDrawer('contact')">${C.ICONS.user}</button>
          <button class="icon-btn ${ib.drawerOpen && ib.drawerTab === 'calls' ? 'active' : ''}" data-tooltip="Calls" aria-label="Calls" onclick="window.CRFX._toggleIbDrawer('calls')">${C.ICONS.phone}</button>
          <button class="icon-btn ${ib.drawerOpen && ib.drawerTab === 'history' ? 'active' : ''}" data-tooltip="History" aria-label="History" onclick="window.CRFX._toggleIbDrawer('history')">${C.ICONS.clock}</button>
        </div>
      </div>`;
  };

  /* ---------------- 3. CONTACTS (UNIFIED WITH CUSTOMERS) ---------------- */
  window.CRFX_SCREENS.contacts = function (root) {
    const ct = C.state.contacts;
    const convs = C.state.inbox.conversations;
    const q = (ct.search || '').trim().toLowerCase();
    const crmOrders = window.CRFX_SEED.crmOrders || [];
    const orderFilters = ct.orderFilters;
    const orderQuery = {
      orderId: (orderFilters.orderId || '').trim().toLowerCase(),
      customer: (orderFilters.customer || '').trim().toLowerCase(),
      phone: (orderFilters.phone || '').trim().toLowerCase()
    };
    const orderRows = crmOrders.filter(order => {
      if (orderQuery.orderId && !order.orderId.toLowerCase().includes(orderQuery.orderId)) return false;
      if (orderQuery.customer && !order.customerName.toLowerCase().includes(orderQuery.customer)) return false;
      if (orderQuery.phone && !order.phone.toLowerCase().includes(orderQuery.phone)) return false;
      if (orderFilters.channel !== 'all' && order.channel !== orderFilters.channel) return false;
      if (orderFilters.status !== 'all' && order.status !== orderFilters.status) return false;
      return true;
    }).sort((a, b) => {
      const direction = ct.orderSort.direction === 'asc' ? 1 : -1;
      const value = order => {
        if (ct.orderSort.key === 'items') return order.items.reduce((sum, item) => sum + item.quantity, 0);
        if (ct.orderSort.key === 'total') return order.total;
        return order[ct.orderSort.key] || '';
      };
      return String(value(a)).localeCompare(String(value(b)), undefined, { numeric: true }) * direction;
    });
    const sortHeader = (key, label) => `<th><button class="order-sort-btn" onclick="window.CRFX._sortCrmOrders('${key}')">${label}${ct.orderSort.key === key ? (ct.orderSort.direction === 'asc' ? ' ▲' : ' ▼') : ''}</button></th>`;
    const orderWorkspaceHtml = `
      <section class="crm-orders-workspace" aria-label="Order workspace">
        <div class="crm-orders-toolbar">
          <label><span>Order ID</span><input class="search-input" data-order-filter="orderId" aria-label="Filter by Order ID" placeholder="Search order ID" value="${esc(orderFilters.orderId)}" oninput="window.CRFX._setCrmOrderFilter('orderId',this.value)" /></label>
          <label><span>Customer</span><input class="search-input" data-order-filter="customer" aria-label="Filter by customer" placeholder="Search customer" value="${esc(orderFilters.customer)}" oninput="window.CRFX._setCrmOrderFilter('customer',this.value)" /></label>
          <label><span>Phone</span><input class="search-input" data-order-filter="phone" aria-label="Filter by phone" placeholder="Search phone" value="${esc(orderFilters.phone)}" oninput="window.CRFX._setCrmOrderFilter('phone',this.value)" /></label>
          <label><span>Channel</span><select class="flow-select" aria-label="Filter by channel" onchange="window.CRFX._setCrmOrderFilter('channel',this.value)">
            <option value="all" ${orderFilters.channel === 'all' ? 'selected' : ''}>All channels</option>
            ${Array.from(new Set(crmOrders.map(order => order.channel))).map(channel => `<option value="${esc(channel)}" ${orderFilters.channel === channel ? 'selected' : ''}>${esc(channel)}</option>`).join('')}
          </select></label>
          <label><span>Status</span><select class="flow-select" aria-label="Filter by status" onchange="window.CRFX._setCrmOrderFilter('status',this.value)">
            <option value="all" ${orderFilters.status === 'all' ? 'selected' : ''}>All statuses</option>
            ${Array.from(new Set(crmOrders.map(order => order.status))).map(status => `<option value="${esc(status)}" ${orderFilters.status === status ? 'selected' : ''}>${esc(status)}</option>`).join('')}
          </select></label>
          <button class="btn btn-sm" onclick="window.CRFX._resetCrmOrderFilters()">Reset</button>
        </div>
        <div class="crm-orders-meta">
          <span>${orderRows.length} orders</span>
          <span class="integration-pill">Demo / Mock data (API pending)</span>
        </div>
        <div class="table-wrap crm-orders-table-wrap">
          <table class="data-table crm-orders-table">
            <thead><tr>
              ${sortHeader('orderId', 'Order ID')}${sortHeader('placedAt', 'Placed At')}${sortHeader('channel', 'Channel')}
              ${sortHeader('items', 'Items')}${sortHeader('total', 'Total')}${sortHeader('payment', 'Payment')}
              ${sortHeader('fulfillment', 'Fulfillment')}${sortHeader('eta', 'ETA')}
            </tr></thead>
            <tbody>${orderRows.map(order => `
              <tr class="crm-order-row" onclick="window.CRFX._openCrmOrder('${esc(order.id)}','${ct.tab}')">
                <td><button class="link-btn" onclick="event.stopPropagation();window.CRFX._openCrmOrder('${esc(order.id)}','${ct.tab}')">${esc(order.orderId)}</button><div class="muted" style="font-size:10.5px;">${esc(order.customerName)}</div></td>
                <td>${esc(new Date(order.placedAt).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}))}</td>
                <td>${esc(order.channel)}</td>
                <td>${order.items.reduce((sum, item) => sum + item.quantity, 0)} ${order.items.reduce((sum, item) => sum + item.quantity, 0) === 1 ? 'item' : 'items'}</td>
                <td class="num">${esc(order.currency)} ${Number(order.total).toLocaleString('en-US')}</td>
                <td>${esc(order.payment)}</td>
                <td><span class="pill">${esc(order.fulfillment)}</span></td>
                <td>${esc(order.eta)}</td>
              </tr>`).join('') || '<tr><td colspan="8" class="muted crm-orders-empty">No orders match these filters.</td></tr>'}</tbody>
          </table>
        </div>
      </section>`;
    const selectedOrder = crmOrders.find(order => order.id === ct.selectedOrderId);
    const orderDrawerHtml = ct.orderDrawerOpen && selectedOrder ? `
      <div class="order-detail-backdrop" onclick="if(event.target===this)window.CRFX._closeCrmOrder()"></div>
      <aside class="order-detail-drawer" role="dialog" aria-modal="true" aria-label="Order details">
        <div class="order-detail-head">
          <div><span class="muted" style="font-size:11px;">Order details</span><h2>${esc(selectedOrder.orderId)}</h2></div>
          <button class="icon-btn" aria-label="Close order details" data-tooltip="Close" onclick="window.CRFX._closeCrmOrder()">&times;</button>
        </div>
        <div class="order-detail-body">
          <div class="order-detail-badges"><span class="pill">${esc(selectedOrder.status)}</span><span class="integration-pill">Demo / Mock data (API pending)</span></div>
          <section class="order-detail-section"><h3>Customer</h3><strong>${esc(selectedOrder.customerName)}</strong><div>${esc(selectedOrder.phone)}</div><div class="muted">${esc(selectedOrder.customerEmail)}</div><div class="muted">${esc(selectedOrder.channel)} · ${esc(new Date(selectedOrder.placedAt).toLocaleString('en-US'))}</div></section>
          <section class="order-detail-section"><h3>Line items</h3>${selectedOrder.items.map(item => `<div class="order-line-item"><div><strong>${esc(item.name)}</strong><small>SKU ${esc(item.sku)} · Qty ${item.quantity}</small></div><span>${esc(selectedOrder.currency)} ${(item.quantity * item.unitPrice).toLocaleString('en-US')}</span></div>`).join('')}<div class="order-total"><span>Total</span><strong>${esc(selectedOrder.currency)} ${Number(selectedOrder.total).toLocaleString('en-US')}</strong></div></section>
          <section class="order-detail-section"><h3>Payment &amp; fulfillment</h3><div class="order-fact"><span>Payment</span><strong>${esc(selectedOrder.payment)}</strong></div><div class="order-fact"><span>Fulfillment</span><strong>${esc(selectedOrder.fulfillment)}</strong></div><div class="order-fact"><span>ETA</span><strong>${esc(selectedOrder.eta)}</strong></div><div class="order-fact"><span>Tracking</span><strong>${selectedOrder.trackingNumber ? esc(selectedOrder.trackingNumber) : 'Not available'}</strong></div></section>
          <section class="order-detail-section"><h3>Tracking timeline</h3><ol class="order-timeline">${selectedOrder.timeline.map(event => `<li><strong>${esc(event.label)}</strong><time>${esc(event.at)}</time><p>${esc(event.detail)}</p></li>`).join('')}</ol></section>
        </div>
        <div class="order-detail-actions">
          <button class="btn" onclick="window.CRFX._openOrderContact('${esc(selectedOrder.contactId)}')">Open contact</button>
          <button class="btn btn-primary" onclick="window.CRFX.toast('Demo action recorded locally')">Mark as reviewed</button>
        </div>
      </aside>` : '';
    const rows = convs.filter(c => {
      if (ct.segmentFilter !== 'all' && c.stage !== ct.segmentFilter && !c.tags.includes(ct.segmentFilter)) return false;
      if (q && !`${c.name} ${c.phone} ${c.email} ${c.tags.join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });

    if (ct.view === 'profile') {
      const contact = C.getContactById(ct.selectedContactId);
      if (!contact) {
        ct.view = 'list';
        ct.tab = 'directory';
      } else {
        const contactOrders = C.getContactOrders(contact);
        const crmProfile = C.getContactCrmProfile(contact);
        const orderQuery = (ct.orderSearch || '').trim().toLowerCase();
        const visibleOrders = contactOrders.filter(order => {
          if (ct.orderStatusFilter !== 'all' && order.status.toLowerCase() !== ct.orderStatusFilter) return false;
          if (orderQuery && !`${order.orderId} ${order.status} ${order.items.map(item => `${item.sku} ${item.name}`).join(' ')}`.toLowerCase().includes(orderQuery)) return false;
          return true;
        });
        const includedOrders = contactOrders.filter(order => !['Cancelled', 'Refunded'].includes(order.status));
        const excludedOrders = contactOrders.filter(order => ['Cancelled', 'Refunded'].includes(order.status));
        const allPriced = includedOrders.length > 0 && includedOrders.every(order => typeof order.total === 'number');
        const totalSpend = !crmProfile.isTest ? 'API pending' : (includedOrders.length === 0 ? '—' : (allPriced ? `HK$ ${includedOrders.reduce((sum, order) => sum + order.total, 0).toLocaleString('en-US')}` : '—'));
        const averageOrderValue = crmProfile.isTest && includedOrders.length && allPriced
          ? `HK$ ${(includedOrders.reduce((sum, order) => sum + order.total, 0) / includedOrders.length).toLocaleString('en-US', { maximumFractionDigits: 2 })}`
          : '—';
        const loyaltyProgress = crmProfile.loyalty?.isFixture && crmProfile.loyalty.points + crmProfile.loyalty.pointsToNextTier > 0
          ? Math.min(100, Math.round(100 * crmProfile.loyalty.points / (crmProfile.loyalty.points + crmProfile.loyalty.pointsToNextTier)))
          : 0;
        const lastOrderDate = crmProfile.isTest && includedOrders.length ? new Date(includedOrders[0].placedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';
        const addresses = crmProfile.addresses;
        const fixtureChannels = crmProfile.channels;
        const channelByType = {
          whatsapp: fixtureChannels.find(channel => channel.channel === 'whatsapp'),
          facebook: fixtureChannels.find(channel => channel.channel === 'facebook'),
          instagram: fixtureChannels.find(channel => channel.channel === 'instagram'),
          email: fixtureChannels.find(channel => channel.channel === 'email')
        };
        const channelRows = [
          { label: 'WhatsApp', handle: channelByType.whatsapp?.handle || contact.phone || '', status: channelByType.whatsapp?.status || (contact.phone ? 'Linked' : 'Not linked'), consent: channelByType.whatsapp?.marketingConsent || 'unknown' },
          { label: 'Facebook', handle: channelByType.facebook?.handle || '', status: channelByType.facebook?.status || 'Not linked', consent: channelByType.facebook?.marketingConsent || 'unknown' },
          { label: 'Instagram', handle: channelByType.instagram?.handle || '', status: channelByType.instagram?.status || (contact.channel === 'Instagram' ? 'API pending' : 'Not linked'), consent: channelByType.instagram?.marketingConsent || 'unknown' },
          { label: 'Email', handle: channelByType.email?.handle || contact.email || '', status: channelByType.email?.status || (contact.email ? 'Linked' : 'Not linked'), consent: channelByType.email?.marketingConsent || 'unknown' },
          { label: 'SMS', handle: fixtureChannels.find(channel => channel.channel === 'sms')?.handle || '', status: fixtureChannels.find(channel => channel.channel === 'sms')?.status || 'API pending', consent: fixtureChannels.find(channel => channel.channel === 'sms')?.marketingConsent || 'unknown' }
        ];
        const profileOwners = Array.from(new Set([
          'Unassigned',
          ...(contact.assignee && !['Unassigned', 'Sample Agent 1', 'Sample Agent 2', 'Sample Agent 3'].includes(contact.assignee) ? [contact.assignee] : []),
          'Sample Agent 1', 'Sample Agent 2', 'Sample Agent 3'
        ]));
        const timelineEntries = [];
        (contact.messages || []).forEach((message, index) => {
          if (message.type === 'date') return;
          const kind = message.type === 'note' ? 'notes' : (message.type === 'sys' ? 'system' : (message.type === 'call' ? 'calls' : 'messages'));
          timelineEntries.push({ id: `message-${index}`, at: message.time || '', kind, text: message.text || '', actor: message.author || (message.type === 'note' ? 'Agent' : '') });
        });
        (contact.activities || []).forEach((activity, index) => timelineEntries.push({
          id: `activity-${index}`, at: activity.time || '', kind: activity.group === 'Lifecycle' ? 'lifecycle' : (activity.group === 'Note' ? 'notes' : 'system'), text: activity.text || '', actor: activity.group || ''
        }));
        contactOrders.forEach(order => timelineEntries.push({
          id: `order-${order.id}`, at: order.placedAt || '', kind: 'orders', text: `${order.orderId} · ${order.status}`, actor: 'Order'
        }));
        const timelineRows = timelineEntries
          .filter(entry => ct.timelineFilter === 'all' || entry.kind === ct.timelineFilter)
          .sort((a, b) => {
            const ta = Date.parse(a.at);
            const tb = Date.parse(b.at);
            if (Number.isNaN(ta) && Number.isNaN(tb)) return 0;
            if (Number.isNaN(ta)) return 1;
            if (Number.isNaN(tb)) return -1;
            return ta - tb;
          });
        const profileSelectedOrder = ct.orderDrawerOpen ? contactOrders.find(order => order.id === ct.selectedOrderId) : null;
        const profileOrderDrawerHtml = profileSelectedOrder ? (() => {
          const fulfillment = profileSelectedOrder.fulfillment || profileSelectedOrder.status;
          const steps = ['Placed', 'Paid', 'Processing', 'Shipped', 'Delivered'];
          const currentIndex = fulfillment === 'Delivered' ? 4 : (fulfillment === 'Shipped' ? 3 : (fulfillment === 'Processing' ? 2 : (profileSelectedOrder.payment?.startsWith('Paid') ? 1 : 0)));
          const subtotal = profileSelectedOrder.items.reduce((sum, item) => sum + ((typeof item.unitPrice === 'number' ? item.unitPrice : 0) * item.quantity), 0);
          return `
            <div class="order-drawer-backdrop open" onclick="if(event.target===this)window.CRFX._closeCrmOrder()">
              <aside class="order-drawer-panel" role="dialog" aria-modal="true" aria-label="Order details">
                <div class="order-drawer-head">
                  <div><span class="muted" style="font-size:11px;">Order details</span><h2 class="mono">${esc(profileSelectedOrder.orderId)}</h2></div>
                  <button class="icon-btn" aria-label="Close order details" data-tooltip="Close" onclick="window.CRFX._closeCrmOrder()">&times;</button>
                </div>
                <div class="order-drawer-body">
                  <div class="order-detail-badges"><span class="pill">${dot(profileSelectedOrder.status === 'Delivered' ? 'green' : 'amber')} ${esc(profileSelectedOrder.status)}</span><span class="integration-pill">Demo / API pending</span></div>
                  <section class="order-detail-section">
                    <h3>Fulfillment</h3>
                    <div class="order-stepper">
                      ${steps.map((step, index) => `<div class="order-step ${index <= currentIndex ? 'done' : ''}"><span class="order-step-dot">${index <= currentIndex ? '✓' : index + 1}</span><span>${step}</span></div>`).join('')}
                    </div>
                  </section>
                  <section class="order-detail-section">
                    <h3>Line items</h3>
                    <div class="order-lines-box">${profileSelectedOrder.items.map(item => `
                      <div class="order-line-row">
                        <div><strong>${esc(item.name)}</strong><div class="muted mono" style="font-size:10px;">SKU ${esc(item.sku)} · Qty ${item.quantity}</div></div>
                        <span class="num">${typeof item.unitPrice === 'number' ? `${esc(profileSelectedOrder.currency)} ${Number(item.unitPrice * item.quantity).toLocaleString('en-US')}` : '待定'}</span>
                      </div>`).join('')}
                    </div>
                  </section>
                  <section class="order-detail-section">
                    <h3>Payment breakdown</h3>
                    <div class="order-breakdown">
                      <div class="order-fact"><span>Subtotal</span><strong class="num">${typeof profileSelectedOrder.total === 'number' ? `${esc(profileSelectedOrder.currency)} ${subtotal.toLocaleString('en-US')}` : '待定'}</strong></div>
                      <div class="order-fact"><span>Shipping</span><strong class="num">${typeof profileSelectedOrder.shipping === 'number' ? `${esc(profileSelectedOrder.currency)} ${profileSelectedOrder.shipping.toLocaleString('en-US')}` : '—'}</strong></div>
                      <div class="order-fact"><span>Discount</span><strong class="num">${typeof profileSelectedOrder.discount === 'number' ? `−${esc(profileSelectedOrder.currency)} ${profileSelectedOrder.discount.toLocaleString('en-US')}` : '—'}</strong></div>
                      <div class="order-fact"><span>Tax</span><strong class="num">${typeof profileSelectedOrder.tax === 'number' ? `${esc(profileSelectedOrder.currency)} ${profileSelectedOrder.tax.toLocaleString('en-US')}` : '—'}</strong></div>
                      <div class="order-fact"><span>Payment</span><strong>${esc(profileSelectedOrder.payment)}</strong></div>
                      <div class="order-fact"><span>Total</span><strong class="num">${typeof profileSelectedOrder.total === 'number' ? `${esc(profileSelectedOrder.currency)} ${Number(profileSelectedOrder.total).toLocaleString('en-US')}` : '待定'}</strong></div>
                    </div>
                  </section>
                  <section class="order-detail-section">
                    <h3>Tracking</h3>
                    <div class="order-fact"><span>Carrier / Number</span><strong class="mono">${profileSelectedOrder.trackingNumber ? esc(profileSelectedOrder.trackingNumber) : 'Not available'}</strong></div>
                    ${profileSelectedOrder.trackingNumber ? `<button class="btn btn-sm" onclick="window.CRFX._copyProfileTracking('${esc(profileSelectedOrder.trackingNumber)}')">Copy tracking number</button>` : ''}
                  </section>
                  <section class="order-detail-section">
                    <h3>Order actions</h3>
                    <small class="muted">Invoice, ticket, and refund actions are API pending.</small>
                    <div class="crm-order-action-row">
                      <button class="btn btn-sm" onclick="window.CRFX.toast('Invoice API pending')">Invoice</button>
                      <button class="btn btn-sm" onclick="window.CRFX.toast('Support ticket API pending')">Create Ticket</button>
                      <button class="btn btn-sm" onclick="window.CRFX.toast('Refund API pending')">Refund</button>
                    </div>
                  </section>
                </div>
                <div class="order-drawer-foot"><span class="muted">Placed ${esc(new Date(profileSelectedOrder.placedAt).toLocaleString('en-US'))}</span><button class="btn btn-primary" onclick="window.CRFX._closeCrmOrder()">Close</button></div>
              </aside>
            </div>`;
        })() : '';

        root.innerHTML = `
          <div class="page-scroll crm-profile-scroll">
            <div class="crm-profile-shell">
              <header class="crm-profile-header">
                <div class="crm-profile-utility-row">
                  <button class="btn btn-sm crm-back-to-contacts" onclick="window.CRFX.state.contacts.view='list';window.CRFX.state.contacts.tab='directory';window.CRFX.renderScreen()">${C.ICONS.chevLeft}Back to Contacts</button>
                  <button class="btn btn-sm crm-summary-toggle" aria-label="${ct.summaryHidden ? 'Show summary' : 'Hide summary'}" data-tooltip="${ct.summaryHidden ? 'Show summary' : 'Hide summary'}" aria-pressed="${!ct.summaryHidden}" onclick="window.CRFX._toggleProfileSummary()">${ct.summaryHidden ? C.ICONS.chevRight : C.ICONS.collapse}</button>
                </div>
                <div class="crm-profile-header-main">
                  <div class="crm-profile-identity">
                    <span class="crm-header-avatar"><span class="avatar md ${esc(contact.tone)}">${esc(contact.initials)}</span><span class="dot ${contact.status === 'open' ? 'green' : 'gray'}"></span></span>
                    <div class="crm-header-name"><h1 class="page-title">${esc(contact.name)}</h1><div class="crm-profile-title-meta"><span>${esc(crmProfile.chineseName || '—')}</span><span class="mono">${esc(contact.contactId)}</span></div></div>
                    <span class="pill accent">${esc(crmProfile.loyalty?.tier || 'Tier —')}</span>
                    <span class="pill">${dot(contact.stage === 'Customer' || contact.stage === 'Repeat' ? 'green' : 'amber')}${esc(contact.stage)}</span>
                    ${crmProfile.isTest ? '<span class="integration-pill">Demo / Mock · isTest</span>' : '<span class="integration-pill">API pending</span>'}
                  </div>
                  <div class="crm-profile-actions">
                    <button class="btn btn-primary" onclick="window.CRFX.state.inbox.selectedId='${esc(contact.id)}';window.CRFX.go('inbox')">Open in Inbox</button>
                    <button class="btn" onclick="window.CRFX._openEditProfile()">Edit Profile</button>
                    <button class="btn" onclick="window.CRFX._openAddProfileNote()">Add Note</button>
                    <button class="btn" onclick="window.CRFX._openAdjustPoints()">Adjust Points</button>
                    <button class="btn" onclick="window.CRFX._openMergeModal()">Merge</button>
                    <button class="btn ${ct.blockedPhones.includes(contact.phone) ? '' : 'btn-danger'}" onclick="window.CRFX._toggleBlockPhone('${esc(contact.phone)}')">${ct.blockedPhones.includes(contact.phone) ? 'Unblock' : 'Block'}</button>
                  </div>
                </div>
              </header>
              <div class="crm-profile-meta-strip">
                <span>Store <strong>${esc(crmProfile.storeName || 'API pending')}</strong></span>
                <span>Joined <strong>${esc(crmProfile.joinedAt || '—')}</strong></span>
                <span>Opt-in <strong>${crmProfile.isTest ? 'Fixture data' : 'API pending'}</strong></span>
              </div>
              <div class="crm-profile-columns ${ct.summaryHidden ? 'summary-hidden' : ''}">
                <aside class="crm-profile-left">
                  <div class="crm-profile-section">
                    <label class="crm-field-label">Owner</label>
                    <select class="flow-select crm-owner-select" ${crmProfile.isTest ? '' : 'disabled'} onchange="window.CRFX._updateProfileField('assignee',this.value)">
                      ${profileOwners.map(owner => `<option ${contact.assignee === owner ? 'selected' : ''}>${esc(owner)}</option>`).join('')}
                    </select>
                    <div class="crm-profile-fact"><span>Phone</span><strong class="num">${esc(contact.phone || '—')}</strong></div>
                    <div class="crm-profile-fact"><span>Email</span><strong>${esc(contact.email || '—')}</strong></div>
                    <div class="crm-profile-fact"><span>Country</span><strong>${esc(contact.country || '—')}</strong></div>
                    <div class="crm-profile-fact"><span>Language</span><strong>${esc(contact.language || '—')}</strong></div>
                    <div class="crm-profile-fact"><span>Birthday</span><strong>${esc(crmProfile.birthday || '—')}</strong></div>
                    <div class="crm-profile-fact"><span>Gender</span><strong>${esc(crmProfile.gender || '—')}</strong></div>
                  </div>
                  <div class="crm-profile-section">
                    <div class="crm-section-head"><label>Connected Channels</label><button class="link-btn" onclick="window.CRFX.state.contacts.profileTab='channels';window.CRFX.renderScreen()">Manage</button></div>
                    ${channelRows.map(channel => {
                      const consentLabel = channel.consent === 'opted_in' ? 'Opted in' : (channel.consent === 'opted_out' ? 'Opted out' : 'Unknown');
                      const statusClass = channel.status === 'Linked' ? 'pill accent' : 'integration-pill';
                      return `<div class="crm-channel-row">
                        <span><strong>${channel.label}</strong><small>${esc(channel.handle || '—')}</small></span>
                        <span class="${statusClass}">${esc(channel.status)}</span>
                      </div>`;
                    }).join('')}
                  </div>
                  <div class="crm-profile-section">
                    <label>Opt-in Quick Status</label>
                    <div class="crm-optin-grid">
                      ${[
                        ['WhatsApp IN', channelByType.whatsapp?.marketingConsent || 'unknown', 'whatsapp'],
                        ['Email IN', channelByType.email?.marketingConsent || 'unknown', 'email'],
                        ['SMS Mktg OUT', fixtureChannels.find(channel => channel.channel === 'sms')?.marketingConsent || 'unknown', 'sms'],
                        ['IG DM IN', channelByType.instagram?.marketingConsent || 'unknown', 'instagram']
                      ].map(([label, consent, type]) => `<button class="crm-optin-pill ${consent === 'opted_in' ? 'is-in' : (consent === 'opted_out' ? 'is-out' : '')}" ${crmProfile.isTest ? `onclick="window.CRFX._toggleProfileConsent('${type}')"` : 'disabled'}><span class="dot ${consent === 'opted_in' ? 'green' : (consent === 'opted_out' ? 'gray' : 'amber')}"></span>${label}</button>`).join('')}
                    </div>
                    <small class="muted">${crmProfile.isTest ? 'Fixture state · local toggle only' : 'Consent source API pending'}</small>
                  </div>
                  <div class="crm-profile-section">
                    <label>Tags</label>
                    <div class="tags crm-profile-tags">${contact.tags.map(tag => `<span class="tag">${esc(tag)} <button aria-label="Remove ${esc(tag)}" ${crmProfile.isTest ? `onclick="window.CRFX._removeProfileTag('${esc(tag)}')"` : 'disabled'}>&times;</button></span>`).join('') || '<span class="muted">No tags</span>'}</div>
                    <div class="crm-add-tag"><input class="search-input" placeholder="Add tag..." value="${esc(ct.profileTagDraft)}" ${crmProfile.isTest ? '' : 'disabled'} oninput="window.CRFX.state.contacts.profileTagDraft=this.value" onkeydown="if(event.key==='Enter')window.CRFX._addProfileTag()" /><button class="btn btn-sm" ${crmProfile.isTest ? 'onclick="window.CRFX._addProfileTag()"' : 'disabled'}>Add</button></div>
                  </div>
                </aside>
                <main class="crm-profile-main">
                  <div class="sub-tabs crm-profile-tabs">
                    ${[['timeline', `Timeline (${timelineEntries.length})`], ['profile', 'Profile'], ['channels', 'Channels & Consent'], ['orders', `Orders (${contactOrders.length})`], ['loyalty', 'Loyalty & Points'], ['surveys', `Surveys (${crmProfile.surveys.length})`]].map(([key, label]) => `<button class="sub-tab ${ct.profileTab === key ? 'active' : ''}" onclick="window.CRFX.state.contacts.profileTab='${key}';window.CRFX.renderScreen()">${label}</button>`).join('')}
                  </div>
                  ${ct.profileTab === 'timeline' ? `
                    <div class="crm-profile-toolbar">
                      ${[['all', 'All'], ['messages', 'Messages'], ['orders', 'Orders'], ['lifecycle', 'Lifecycle'], ['notes', 'Notes'], ['calls', 'Calls'], ['system', 'System']].map(([key, label]) => `<button class="pill crm-filter-pill ${ct.timelineFilter === key ? 'accent' : ''}" onclick="window.CRFX.state.contacts.timelineFilter='${key}';window.CRFX.renderScreen()">${label}<span class="crm-tab-count">${timelineEntries.filter(entry => key === 'all' || entry.kind === key).length}</span></button>`).join('')}
                    </div>
                    <div class="crm-timeline-composer">
                      <textarea class="search-input" placeholder="${crmProfile.isTest ? 'Add an internal note...' : 'Internal notes API pending'}" ${crmProfile.isTest ? '' : 'disabled'} oninput="window.CRFX.state.contacts.timelineNoteDraft=this.value">${esc(ct.timelineNoteDraft)}</textarea>
                      <button class="btn btn-primary btn-sm" ${crmProfile.isTest ? 'onclick="window.CRFX._saveProfileNote()"' : 'disabled'}>Add Note</button>
                    </div>
                    <div class="crm-timeline">
                      ${timelineRows.length ? timelineRows.map(entry => `
                        <div class="crm-timeline-row ${entry.kind === 'notes' ? 'note-box' : ''}">
                          <div><strong>${esc(entry.actor || entry.kind)}</strong><time class="muted num">${esc(entry.at || '—')}</time></div>
                          <p>${esc(C.sanitizeTimelineText(entry.text))}</p>
                        </div>`).join('') : '<div class="crm-profile-empty">No timeline events match this filter.</div>'}
                    </div>
                  ` : ''}
                  ${ct.profileTab === 'profile' ? `
                    <div class="crm-profile-panel">
                      <section class="crm-profile-block">
                        <div class="crm-profile-block-head"><h2>Basic Information</h2><span class="integration-pill">${crmProfile.isTest ? 'Demo / Mock' : 'API pending'}</span></div>
                        <div class="crm-basic-grid">
                          ${[
                            ['Display name', contact.name], ['Chinese name', crmProfile.chineseName], ['Phone', contact.phone],
                            ['Email', contact.email], ['Country', contact.country], ['Language', contact.language],
                            ['Birthday', crmProfile.birthday], ['Gender', crmProfile.gender], ['Lifecycle', contact.stage],
                            ['Owner', contact.assignee], ['Store', crmProfile.storeName], ['Joined', crmProfile.joinedAt]
                          ].map(([label, value]) => `<label>${label}<input class="search-input" data-profile-field="${label}" value="${esc(value || '')}" ${crmProfile.isTest ? '' : 'disabled'} /></label>`).join('')}
                        </div>
                        <button class="btn btn-primary btn-sm" ${crmProfile.isTest ? `onclick="window.CRFX._saveProfileFields()"` : 'disabled'}>Save Changes</button>
                      </section>
                      <section class="crm-profile-block">
                        <div class="crm-profile-block-head"><h2>Custom CRM Fields</h2><button class="btn btn-sm" onclick="window.CRFX._copyProfileFields()">Copy</button></div>
                        ${crmProfile.customFields.length ? `<div class="crm-custom-fields">${crmProfile.customFields.map(field => `<div><span>${esc(field.label)}</span><strong>${esc(field.value ?? '—')}</strong></div>`).join('')}</div>` : '<div class="crm-profile-empty">Custom fields API pending.</div>'}
                      </section>
                      <section class="crm-profile-block">
                        <div class="crm-profile-block-head"><h2>Saved Addresses</h2><button class="btn btn-sm" ${crmProfile.isTest ? 'onclick="window.CRFX._openAddAddress()"' : 'disabled'}>+ Add Address</button></div>
                        ${addresses.length ? `<div class="crm-address-list">${addresses.map(address => `
                          <article class="crm-address-card">
                            <div><strong>${esc(address.label || 'Address')}</strong><span>${address.isDefault ? '<span class="pill accent">Default Shipping</span>' : ''}${address.isBillingDefault ? '<span class="pill accent">Default Billing</span>' : ''}${address.addressType ? `<span class="pill">${esc(address.addressType)}</span>` : ''}</span></div>
                            <p>${esc(address.recipientName || contact.name)} · ${esc(address.phone || contact.phone)}</p>
                            <p>${esc([address.line1, address.line2, address.district, address.city, address.region, address.postalCode, address.country].filter(Boolean).join(', '))}</p>
                            <div class="crm-profile-actions"><button class="btn btn-sm" onclick="window.CRFX._copyProfileAddress('${esc(address.id)}')">Copy</button><button class="btn btn-sm" ${crmProfile.isTest ? `onclick="window.CRFX._setProfileDefault('${esc(address.id)}','shipping')"` : 'disabled'}>${address.isDefault ? 'Default Shipping' : 'Set Shipping'}</button><button class="btn btn-sm" ${crmProfile.isTest ? `onclick="window.CRFX._setProfileDefault('${esc(address.id)}','billing')"` : 'disabled'}>${address.isBillingDefault ? 'Default Billing' : 'Set Billing'}</button><button class="btn btn-sm" ${crmProfile.isTest ? `onclick="window.CRFX._editAddress('${esc(address.id)}')"` : 'disabled'}>Edit</button><button class="btn btn-sm" ${crmProfile.isTest ? `onclick="window.CRFX._deleteAddress('${esc(address.id)}')"` : 'disabled'}>Delete</button></div>
                          </article>`).join('')}</div>` : '<div class="crm-profile-empty">Addresses API pending · No saved addresses.</div>'}
                      </section>
                    </div>
                  ` : ''}
                  ${ct.profileTab === 'orders' ? `
                    <div class="notice-bar info crm-profile-pending"><span class="dot ${crmProfile.isTest || contactOrders.length ? 'amber' : 'gray'}"></span><span>${crmProfile.isTest || contactOrders.length ? 'Demo / Mock order fixtures · Order sync API pending (#124).' : 'Order data API pending (#124).'}</span></div>
                    <div class="crm-order-toolbar">
                      <div class="crm-profile-toolbar">
                        ${[['all', 'All'], ['shipped', 'Shipped'], ['processing', 'Processing'], ['delivered', 'Delivered'], ['cancelled', 'Cancelled']].map(([key, label]) => `<button class="pill crm-filter-pill ${ct.orderStatusFilter === key ? 'accent' : ''}" onclick="window.CRFX.state.contacts.orderStatusFilter='${key}';window.CRFX.renderScreen()">${label}</button>`).join('')}
                      </div>
                      <input class="search-input" data-profile-order-search placeholder="Search order, SKU, or item..." value="${esc(ct.orderSearch)}" oninput="window.CRFX._setProfileOrderSearch(this.value)" />
                    </div>
                    ${visibleOrders.length ? `<div class="crm-order-list">
                      <div class="crm-orders-table-wrap"><table class="data-table crm-profile-orders-table"><thead><tr><th>Order</th><th>Date</th><th>Items</th><th>Status</th><th>Total</th></tr></thead><tbody>
                      ${visibleOrders.map(order => {
                        const expanded = ct.expandedOrderIds.includes(order.id);
                        const statusClass = ['Delivered', 'Paid'].includes(order.status) ? 'green' : ['Cancelled', 'Refunded'].includes(order.status) ? 'gray' : 'amber';
                        return `<tr class="crm-profile-order-row" onclick="window.CRFX._openProfileOrder('${esc(contact.id)}','${esc(order.id)}')"><td class="mono"><strong>${esc(order.orderId)}</strong></td><td class="num">${esc(new Date(order.placedAt).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}))}</td><td>${order.items.reduce((sum, item) => sum + item.quantity, 0)}</td><td>${dot(statusClass)} ${esc(order.status)}</td><td class="num">${typeof order.total === 'number' ? `${esc(order.currency)} ${Number(order.total).toLocaleString('en-US')}` : '—'}</td></tr>`;
                      }).join('')}
                      </tbody></table></div>
                    </div>` : `<div class="crm-profile-empty">${crmProfile.isTest ? 'No orders match these filters.' : 'Order data API pending.'}</div>`}
                  ` : ''}
                  ${ct.profileTab === 'channels' ? `
                    <div class="crm-profile-panel">
                    <div class="notice-bar info crm-profile-pending"><span class="dot ${crmProfile.isTest ? 'amber' : 'gray'}"></span><span>${crmProfile.isTest ? 'Demo / Mock channel consent fixture; full audit source is API pending.' : 'Channel consent and audit data are API pending.'}</span></div>
                    <div class="crm-channel-card-grid">
                      ${[
                        ['whatsapp', 'WhatsApp', channelByType.whatsapp?.handle || contact.phone, channelByType.whatsapp?.status || (contact.phone ? 'Linked' : 'Not linked')],
                        ['instagram', 'Instagram', channelByType.instagram?.handle || '', channelByType.instagram?.status || (contact.channel === 'Instagram' ? 'API pending' : 'Not linked')],
                        ['facebook', 'Facebook', channelByType.facebook?.handle || '', channelByType.facebook?.status || (contact.channel === 'Facebook' ? 'Linked' : 'Not linked')],
                        ['email', 'Email', channelByType.email?.handle || contact.email, channelByType.email?.status || (contact.email ? 'Linked' : 'Not linked')],
                        ['sms', 'SMS', fixtureChannels.find(channel => channel.channel === 'sms')?.handle || '', fixtureChannels.find(channel => channel.channel === 'sms')?.status || 'API pending'],
                        ['phone', 'Phone', contact.phone || '', fixtureChannels.find(channel => channel.channel === 'phone')?.status || (contact.phone ? 'Linked' : 'Not linked')]
                      ].map(([type, label, handle, status]) => `<article class="crm-channel-card">
                        <div class="crm-channel-card-head"><strong>${label}</strong><span class="${status === 'Linked' ? 'pill accent' : 'integration-pill'}">${esc(status)}</span></div>
                        <div class="muted">${esc(handle || '—')}</div>
                        <small class="muted">Consent: ${fixtureChannels.find(item => item.channel === type)?.marketingConsent?.replace('_', ' ') || 'API pending'}</small>
                      </article>`).join('')}
                    </div>
                    <section class="crm-consent-matrix">
                      <div class="crm-profile-block-head"><h2>Opt-in / Opt-out Matrix</h2><span class="muted">Fixture toggles · 4 channels</span></div>
                      <div class="crm-consent-matrix-grid">
                        ${[['whatsapp', 'WhatsApp'], ['email', 'Email'], ['sms', 'SMS marketing'], ['instagram', 'Instagram DM']].map(([type, label]) => {
                          const channel = fixtureChannels.find(item => item.channel === type);
                          const status = channel?.marketingConsent || 'unknown';
                          return `<div class="crm-consent-matrix-cell"><span>${label}</span><button class="consent-toggle ${status === 'opted_in' ? 'on' : ''}" role="switch" aria-checked="${status === 'opted_in'}" ${crmProfile.isTest && channel ? `onclick="window.CRFX._toggleProfileConsent('${type}')"` : 'disabled'}><span></span></button><small>${status === 'opted_in' ? 'Opted in' : status === 'opted_out' ? 'Opted out' : 'API pending'}</small></div>`;
                        }).join('')}
                      </div>
                    </section>
                    <div class="crm-consent-audit">
                      <h3>Consent audit</h3>
                      ${(crmProfile.consentAudit || []).length ? crmProfile.consentAudit.map(entry => `
                        <div class="crm-consent-audit-row"><span><strong>${esc(entry.channel)}</strong><small>${esc(entry.action)} · ${esc(entry.source)}</small></span><time class="num muted">${esc(new Date(entry.at).toLocaleString('en-US'))}</time></div>
                      `).join('') : '<div class="crm-profile-empty">Consent audit API pending.</div>'}
                    </div>
                    </div>
                  ` : ''}
                  ${ct.profileTab === 'loyalty' ? `
                    <div class="crm-profile-panel crm-loyalty-panel">
                    ${crmProfile.loyalty?.isFixture ? '<div class="notice-bar info"><span class="dot amber"></span><span>Mock / Demo data — Loyalty API pending. No production totals are shown.</span></div>' : '<div class="notice-bar info"><span class="dot gray"></span><span>Loyalty &amp; Points — API pending.</span></div>'}
                    ${crmProfile.loyalty?.isFixture ? `<div class="crm-loyalty-banner"><div><span class="pill accent">${esc(crmProfile.loyalty.tier)}</span><strong>${esc(crmProfile.loyalty.points)} points</strong><small>${esc(crmProfile.loyalty.pointsToNextTier)} points to ${esc(crmProfile.loyalty.nextTier)}</small></div><div class="crm-progress-track"><span style="width:${loyaltyProgress}%;"></span></div></div>` : ''}
                    <div class="crm-kpi-strip">
                      <div class="crm-kpi-card"><div class="crm-kpi-lbl">Available points</div><div class="crm-kpi-val">${esc(crmProfile.loyalty?.points ?? '—')}</div></div>
                      <div class="crm-kpi-card"><div class="crm-kpi-lbl">Tier</div><div class="crm-kpi-val">${esc(crmProfile.loyalty?.tier ?? '—')}</div></div>
                      <div class="crm-kpi-card"><div class="crm-kpi-lbl">Next tier</div><div class="crm-kpi-val">${esc(crmProfile.loyalty?.nextTier ?? '—')}</div></div>
                    </div>
                    <div class="crm-profile-toolbar">${[['all','All'],['Earned','Earned'],['Redeemed','Redeemed'],['Bonus','Bonus'],['Adjustment','Adjustment']].map(([value,label]) => `<button class="pill crm-filter-pill ${(ct.loyaltyTypeFilter || 'all') === value ? 'accent' : ''}" onclick="window.CRFX.state.contacts.loyaltyTypeFilter='${value}';window.CRFX.renderScreen()">${label}</button>`).join('')}</div>
                    <div class="crm-profile-block-head"><h2>Points ledger</h2><button class="btn btn-sm" ${crmProfile.loyalty?.isFixture ? 'onclick="window.CRFX._openAdjustPoints()"' : 'disabled'}>+ Adjust Points</button></div>
                    ${crmProfile.loyalty?.isFixture ? `<div class="table-wrap crm-ledger-table-wrap"><table class="data-table"><thead><tr><th>Date</th><th>Type</th><th>Description</th><th>Points</th></tr></thead><tbody>${(crmProfile.loyalty.ledger || []).filter(row => (ct.loyaltyTypeFilter || 'all') === 'all' || row.type === ct.loyaltyTypeFilter).map(row => `<tr><td>${esc(row.date)}</td><td>${esc(row.type)}</td><td>${esc(row.description)}</td><td class="num">${Number(row.points) > 0 ? '+' : ''}${esc(row.points)}</td></tr>`).join('') || '<tr><td colspan="4">No ledger entries for this type.</td></tr>'}</tbody></table></div>` : '<div class="crm-profile-empty">Points ledger API pending.</div>'}
                    </div>
                  ` : ''}
                  ${ct.profileTab === 'surveys' ? `
                    <div class="crm-profile-panel">
                    ${crmProfile.surveys.length ? `
                      <div class="notice-bar info"><span class="dot amber"></span><span>Fixture / Demo survey responses — not production CSAT data.</span></div>
                      <div class="crm-kpi-strip">
                        <div class="crm-kpi-card"><div class="crm-kpi-lbl">Responses</div><div class="crm-kpi-val">${crmProfile.surveys.length}</div></div>
                        <div class="crm-kpi-card"><div class="crm-kpi-lbl">CSAT</div><div class="crm-kpi-val">${crmProfile.csat?.lastScore ?? '—'}</div></div>
                        <div class="crm-kpi-card"><div class="crm-kpi-lbl">NPS</div><div class="crm-kpi-val">—</div></div>
                      </div>
                      <div class="crm-profile-toolbar">${[['all','All'],['CSAT','CSAT'],['NPS','NPS']].map(([value,label]) => `<button class="pill crm-filter-pill ${(ct.surveyTypeFilter || 'all') === value ? 'accent' : ''}" onclick="window.CRFX.state.contacts.surveyTypeFilter='${value}';window.CRFX.renderScreen()">${label}</button>`).join('')}</div>
                      <div class="crm-survey-list">${crmProfile.surveys.filter(survey => (ct.surveyTypeFilter || 'all') === 'all' || (survey.type || '') === ct.surveyTypeFilter).map(survey => `
                        <div class="crm-survey-card">
                          <button class="crm-survey-hd" onclick="window.CRFX._toggleProfileSurvey('${esc(survey.id)}')">
                            <span><strong>${esc(survey.title)}</strong><small class="muted">${esc(survey.at)} · ${esc(survey.status)}</small></span><span class="muted">›</span>
                          </button>
                          ${C.state.contacts.expandedSurveyIds?.includes(survey.id) ? `<div class="crm-survey-qa">${survey.questions.map(q => `<div><strong>${esc(q.question)}</strong><p>${esc(q.answer)}</p></div>`).join('')}${survey.orderId ? `<button class="link-btn" onclick="window.CRFX._openProfileOrder('${esc(contact.id)}','${esc(survey.orderId)}')">View related order</button>` : ''}</div>` : ''}
                        </div>`).join('')}</div>
                    ` : `
                      <div class="notice-bar info"><span class="dot gray"></span><span>Surveys — API pending.</span></div>
                      <div class="crm-kpi-strip"><div class="crm-kpi-card"><div class="crm-kpi-lbl">Responses</div><div class="crm-kpi-val">—</div></div><div class="crm-kpi-card"><div class="crm-kpi-lbl">CSAT</div><div class="crm-kpi-val">—</div></div><div class="crm-kpi-card"><div class="crm-kpi-lbl">NPS</div><div class="crm-kpi-val">—</div></div></div>
                      <div class="crm-profile-empty">No survey responses available.</div>
                    `}
                    </div>
                  ` : ''}
                </main>
                ${ct.summaryHidden ? '' : `<aside class="crm-profile-summary">
                  <div class="crm-summary-card"><label>Total Spend (LTV)</label><strong class="crm-summary-val">${esc(totalSpend)}</strong><div class="crm-summary-row"><span>YoY</span><strong>—</strong></div><div class="crm-summary-row"><span>AOV</span><strong>${esc(averageOrderValue)}</strong></div><small>${crmProfile.isTest ? 'Demo / Mock order fixtures' : 'Order metrics API pending'}</small></div>
                  <div class="crm-summary-card"><label>Order Counts</label><div class="crm-summary-row"><span>Completed</span><strong>${crmProfile.isTest ? includedOrders.filter(order => order.status === 'Delivered').length : '—'}</strong></div><div class="crm-summary-row"><span>Processing</span><strong>${crmProfile.isTest ? includedOrders.filter(order => order.status !== 'Delivered').length : '—'}</strong></div><div class="crm-summary-row"><span>Cancelled / Refunded</span><strong>${crmProfile.isTest ? excludedOrders.length : '—'}</strong></div><small>${crmProfile.isTest ? 'Demo / Mock' : 'API pending'}</small></div>
                  <div class="crm-summary-card"><label>Loyalty Points</label><strong class="crm-summary-val">${crmProfile.loyalty?.isFixture ? esc(crmProfile.loyalty.points) : '—'}</strong><small>${crmProfile.loyalty?.isFixture ? `${esc(crmProfile.loyalty.tier)} · ${esc(crmProfile.loyalty.pointsToNextTier)} to ${esc(crmProfile.loyalty.nextTier)}` : 'API pending'}</small>${crmProfile.loyalty?.isFixture ? `<div class="crm-progress-track"><span style="width:${loyaltyProgress}%;"></span></div><small>Expires ${esc(crmProfile.loyalty.expiresAt)}</small>` : ''}</div>
                  <div class="crm-summary-card"><label>Last Order Date</label><strong class="crm-summary-val num">${esc(lastOrderDate)}</strong></div>
                  <div class="crm-summary-card"><label>Lifecycle Stage</label><select class="flow-select" ${crmProfile.isTest ? '' : 'disabled'} onchange="window.CRFX._updateProfileField('stage',this.value)">${C.state.contacts.lifecycles.map(stage => `<option ${contact.stage === stage ? 'selected' : ''}>${esc(stage)}</option>`).join('')}</select><small>${crmProfile.isTest ? 'Manual demo transition' : 'API pending'}</small></div>
                  <div class="crm-summary-card"><label>CSAT / NPS</label><strong class="crm-summary-val">${crmProfile.csat?.lastScore != null ? esc(crmProfile.csat.lastScore) : '—'} / —</strong><small>${crmProfile.isTest ? 'No fixture rating' : 'Not connected'}</small></div>
                </aside>`}
              </div>
            </div>
          </div>${profileOrderDrawerHtml}`;
        return;
      }
    }

    root.innerHTML = `
      <div class="page-scroll">
        <div class="page-inner wide">
          <div class="page-head">
            <div>
              <p class="page-kicker">CUSTOMER RELATIONSHIP MANAGEMENT</p>
              <h1 class="page-title">Contacts</h1>
              <p class="page-sub">Manage your directory, customer segments, lifecycle data, and order history in one workspace.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn" onclick="window.CRFX._openMergeModal()">Merge (${ct.selectedIds.length || 2})</button>
              <button class="btn" onclick="window.CRFX._openCsvImportModal()">Import CSV</button>
              <button class="btn" onclick="window.CRFX.downloadCsv('crfx-contacts.csv',['ID','Name','Phone','Email','Stage','Assignee','Tags'],window.CRFX.state.inbox.conversations.map(c=>[c.contactId,c.name,c.phone,c.email,c.stage,c.assignee,c.tags.join('|')]))">${C.ICONS.download} Export</button>
              <button class="btn btn-primary" onclick="window.CRFX.openCreateContactModal()">${C.ICONS.plus} Create Contact</button>
            </div>
          </div>

          <div class="sub-tabs">
            ${[['directory', 'Directory'], ['customers-ordered', 'Customers (Ordered)'], ['order-lookup', 'Order Lookup'], ['segments', 'Segments'], ['fields', 'Custom Fields'], ['lifecycle', 'Lifecycle & Tags'], ['crm', 'CRM Sync']].map(([k, lbl]) => `<button class="sub-tab ${ct.tab === k ? 'active' : ''}" onclick="window.CRFX.state.contacts.tab='${k}';window.CRFX.renderScreen()">${lbl}</button>`).join('')}
          </div>

          ${ct.tab === 'directory' ? `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <input class="search-input" style="width:240px;" placeholder="Search name, phone, email, or tag" value="${esc(ct.search)}" aria-label="Search contacts" oninput="window.CRFX.state.contacts.search=this.value;window.CRFX.renderScreen()" />
                ${['all', 'Hot Lead', 'Payment', 'vip', 'qa-test'].map(seg => `<button class="btn btn-sm ${ct.segmentFilter === seg ? 'btn-primary' : ''}" onclick="window.CRFX.state.contacts.segmentFilter='${seg}';window.CRFX.renderScreen()">${seg === 'all' ? 'All (' + convs.length + ')' : seg}</button>`).join('')}
              </div>
              <span class="muted" style="font-size:11.5px;">Showing ${rows.length} of ${convs.length}</span>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr>
                  <th style="width:32px;"></th><th>Name</th><th>Phone</th><th>Channel</th><th>Lifecycle</th><th>Assignee</th><th>Tags</th><th>CSAT</th><th>Actions</th>
                </tr></thead>
                <tbody>
                  ${rows.map(c => {
                    const blocked = ct.blockedPhones.includes(c.phone);
                    return `<tr>
                      <td><input type="checkbox" ${ct.selectedIds.includes(c.id) ? 'checked' : ''} onchange="window.CRFX._toggleContactSel('${c.id}')" /></td>
                      <td><strong>${esc(c.name)}</strong><div class="muted mono" style="font-size:10.5px;">${esc(c.contactId)}</div></td>
                      <td class="num">${esc(c.phone)}</td>
                      <td>${esc(c.channel)}</td>
                      <td><span class="pill">${esc(c.stage)}</span></td>
                      <td>${esc(c.assignee)}</td>
                      <td><div class="tags">${c.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div></td>
                      <td><span class="integration-pill">Not connected</span></td>
                      <td>
                        <button class="link-btn" style="font-size:11.5px;margin-right:8px;" onclick="window.CRFX.state.inbox.selectedId='${c.id}';window.CRFX.go('inbox')">Chat</button>
                        <button class="link-btn" style="font-size:11.5px;margin-right:8px;" onclick="window.CRFX.openContactProfile('${esc(c.id)}','timeline')">Contact details</button>
                        <button class="link-btn" style="font-size:11.5px;color:${blocked ? 'var(--text-muted)' : 'var(--danger-text)'};" onclick="window.CRFX._toggleBlockPhone('${esc(c.phone)}')">${blocked ? 'Unblock' : 'Block'}</button>
                      </td>
                    </tr>`;
                  }).join('')}
                  ${rows.length ? '' : '<tr><td colspan="9" class="muted" style="text-align:center;padding:24px;">No contacts match your filters.</td></tr>'}
                </tbody>
              </table>
            </div>
          ` : ''}

          ${ct.tab === 'customers-ordered' || ct.tab === 'order-lookup' ? `
            <div class="crm-orders-heading">
              <div><h2>${ct.tab === 'customers-ordered' ? 'Customers with orders' : 'Order Lookup'}</h2><p>${ct.tab === 'customers-ordered' ? 'Review customers with at least one order.' : 'Search and review order details across channels.'}</p></div>
            </div>
            ${orderWorkspaceHtml}
          ` : ''}

          ${ct.tab === 'segments' ? `
            <div class="card">
              <div class="card-head"><h2 class="card-title">Segment Condition Builder</h2><span class="pill">${stLbl('partial')}</span></div>
              <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
                ${ct.segmentRules.map((r, idx) => `
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    <select class="flow-select" style="height:30px;min-width:140px;" onchange="window.CRFX.state.contacts.segmentRules[${idx}].field=this.value">
                      ${['lifecycle', 'tags', 'channel', 'country', 'opt_out_stop'].map(f => `<option value="${f}" ${r.field === f ? 'selected' : ''}>${f}</option>`).join('')}
                    </select>
                    <select class="flow-select" style="height:30px;min-width:110px;" onchange="window.CRFX.state.contacts.segmentRules[${idx}].op=this.value">
                      ${['equals', 'contains', 'is not'].map(o => `<option value="${o}" ${r.op === o ? 'selected' : ''}>${o}</option>`).join('')}
                    </select>
                    <input class="search-input" style="width:180px;height:30px;" value="${esc(r.val)}" oninput="window.CRFX.state.contacts.segmentRules[${idx}].val=this.value" />
                    <button class="btn btn-sm" onclick="window.CRFX.state.contacts.segmentRules.splice(${idx},1);window.CRFX.renderScreen()">Remove</button>
                  </div>`).join('')}
              </div>
              <div style="display:flex;gap:8px;">
                <button class="btn btn-sm" onclick="window.CRFX.state.contacts.segmentRules.push({field:'tags',op:'contains',val:'vip'});window.CRFX.renderScreen()">+ Add Condition</button>
                <button class="btn btn-primary btn-sm" onclick="window.CRFX.toast('Segment saved — matched ' + Math.max(1, window.CRFX.state.inbox.conversations.length - 3) + ' contacts')">Save Segment</button>
              </div>
            </div>
          ` : ''}

          ${ct.tab === 'fields' ? `
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Label</th><th>Field ID</th><th>Type</th><th>Visible</th><th>Kind</th></tr></thead>
                <tbody>${ct.customFields.map(f => `<tr><td><strong>${esc(f.label)}</strong></td><td class="mono">${esc(f.id)}</td><td>${esc(f.type)}</td><td>${f.visible ? dot('green') + ' Shown' : dot('gray') + ' Hidden'}</td><td>${f.core ? 'System Seed' : 'Custom'}</td></tr>`).join('')}</tbody>
              </table>
            </div>
          ` : ''}

          ${ct.tab === 'lifecycle' ? `
            <div class="grid-2">
              <div class="card">
                <div class="card-head"><h2 class="card-title">Lifecycle Stages (7)</h2><span class="pill">${stLbl('partial')}</span></div>
                <div style="display:flex;flex-direction:column;gap:6px;">
                  ${ct.lifecycles.map((st, i) => `<div style="display:flex;align-items:center;justify-content:space-between;padding:7px 10px;border:1px solid var(--border);border-radius:6px;"><span>${i + 1}. <strong>${esc(st)}</strong></span><span class="muted" style="font-size:11px;">Manual transition</span></div>`).join('')}
                </div>
              </div>
              <div class="card">
                <div class="card-head"><h2 class="card-title">Tags (7)</h2><span class="pill">${stLbl('live')}</span></div>
                <div class="tags" style="gap:8px;">${ct.labels.map(l => `<span class="pill">${esc(l)}</span>`).join('')}</div>
              </div>
            </div>
          ` : ''}

          ${ct.tab === 'crm' ? `
            <div class="card crm-sync-card">
              <div class="card-head"><h2 class="card-title">CRM Sync</h2><span class="integration-pill">Integration Pending</span></div>
              <p class="muted">Connect a CRM source to sync customer profiles, order records, and lifecycle updates.</p>
              <button class="btn" disabled>Connect CRM</button>
              <span class="integration-pill">Not connected</span>
            </div>
          ` : ''}
        </div>
      </div>${orderDrawerHtml}`;
  };

  /* ---------------- 4. BROADCASTS (4 VIEWS + TEMPLATES SECTION) ---------------- */
  window.CRFX_SCREENS.broadcasts = function (root) {
    const bc = C.state.broadcasts;
    const statusOpts = ['All', 'Draft', 'Scheduled', 'In Progress', 'Completed', 'Failed'];
    const filtered = bc.records.filter(r => {
      if (bc.statusFilter !== 'All' && r.status !== bc.statusFilter) return false;
      if (bc.search && !`${r.name} ${r.segment} ${r.labels.join(' ')}`.toLowerCase().includes(bc.search.toLowerCase())) return false;
      return true;
    });
    const activeRec = bc.records.find(r => r.id === bc.selectedId) || null;
    const selTpl = C.state.broadcasts.selectedTplId ? (window.CRFX_SEED.templates15.find(t => t.id === bc.selectedTplId) || window.CRFX_SEED.templates15[0]) : window.CRFX_SEED.templates15[0];

    if (bc.view === 'edit') {
      const d = bc.editDraft;
      const tpl = window.CRFX_SEED.templates15.find(t => t.id === d.templateId) || window.CRFX_SEED.templates15[0];
      root.innerHTML = `
        <div class="page-scroll">
          <div class="page-inner wide">
            <div class="page-head">
              <div>
                <p class="page-kicker">BROADCASTS / NEW &amp; EDIT ${fn(66)}</p>
                <h1 class="page-title">${esc(d.name || 'New Broadcast')}</h1>
              </div>
              <div style="display:flex;gap:8px;">
                <button class="btn" onclick="window.CRFX.state.broadcasts.view='list';window.CRFX.renderScreen()">Back to List</button>
                <button class="btn" onclick="window.CRFX.toast('Draft saved')">Save</button>
                <button class="btn btn-primary" onclick="window.CRFX._saveBroadcast()">Save &amp; Schedule</button>
              </div>
            </div>
            <div class="notice-bar info">
              <span>First broadcast: 1) Add yourself as a test contact &rarr; 2) Review template variables and footer (seeded templates may need WABA approval) &rarr; 3) Send a test before scheduling.</span>
              <button class="btn btn-sm" onclick="window.CRFX.toast('Test Broadcast queued to ' + window.CRFX.state.broadcasts.editDraft.testPhone)">Send Test ${fn(69)}</button>
            </div>
            <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:16px;align-items:start;">
              <div style="display:flex;flex-direction:column;gap:12px;">
                <div class="card">
                  <h2 class="card-title" style="margin-bottom:10px;">Configuration</h2>
                  <div class="form-grid-2">
                    <div class="field"><label>Broadcast Name</label><input value="${esc(d.name)}" oninput="window.CRFX.state.broadcasts.editDraft.name=this.value" /></div>
                    <div class="field"><label>Channel</label><select onchange="window.CRFX.state.broadcasts.editDraft.channel=this.value"><option>WhatsApp Cloud API</option></select></div>
                    <div class="field"><label>Audience Segment ${fn(67)}</label><select onchange="window.CRFX.state.broadcasts.editDraft.segment=this.value"><option>VIP · hk-retail (240)</option><option>Payment Stage (86)</option><option>All Opted-in (410)</option><option>Retarget: Clicked w/o reply (54)</option><option>Browse Abandonment (Pending Source)</option></select></div>
                    <div class="field"><label>Broadcast Pace ${fn(70)}</label><select onchange="window.CRFX.state.broadcasts.editDraft.pace=this.value"><option>Gradual (50 msg / min)</option><option>Gradual (30 msg / min)</option><option>Standard (Burst)</option></select></div>
                    <div class="field"><label>Schedule</label><select onchange="window.CRFX.state.broadcasts.editDraft.schedule=this.value"><option>Immediate</option><option>30 Dec 2026 09:30 HKT</option><option>Save as Draft</option></select></div>
                    <div class="field"><label>Test Phone</label><input value="${esc(d.testPhone)}" oninput="window.CRFX.state.broadcasts.editDraft.testPhone=this.value" /></div>
                  </div>
                </div>
                <div class="card">
                  <h2 class="card-title" style="margin-bottom:10px;">Message Content</h2>
                  <div class="form-grid-2">
                    <div class="field"><label>Select Template (15 Seeded)</label>
                      <select onchange="window.CRFX.state.broadcasts.editDraft.templateId=this.value;window.CRFX.renderScreen()">
                        ${window.CRFX_SEED.templates15.map(t => `<option value="${t.id}" ${t.id === d.templateId ? 'selected' : ''}>${t.name} (${t.type})</option>`).join('')}
                      </select>
                    </div>
                    <div class="field"><label>Variable {{1}}</label><input value="${esc(d.var1)}" oninput="window.CRFX.state.broadcasts.editDraft.var1=this.value;window.CRFX.renderScreen()" /></div>
                  </div>
                  <div class="notice-bar" style="margin-top:10px;font-size:11.5px;">
                    <span>Opt-out Guard (live #72): Reply <strong>STOP</strong> automatically sets <code>opt_out_stop=true</code>.</span>
                    <button class="btn btn-sm" onclick="window.CRFX.toast('AI Enhance requires credits (not live #62)')">AI Enhance</button>
                  </div>
                </div>
              </div>
              <div class="card" style="align-items:center;">
                <div class="card-head" style="width:100%;"><h2 class="card-title">Phone Preview ${fn(60)}</h2><span class="pill">${esc(tpl.type)}</span></div>
                <div class="phone-frame">
                  <div class="phone-top"><span>CRFX HK</span><span>WhatsApp</span></div>
                  <div class="phone-screen">
                    <div class="phone-bubble">
                      <div class="phone-bubble-body">
                        ${esc(tpl.body.replace('{{1}}', d.var1 || 'Customer').replace('{{2}}', d.var2 || 'CODE'))}
                        <div class="phone-bubble-foot">${esc(tpl.footer)} &middot; 14:43</div>
                      </div>
                      ${(tpl.buttons || []).map(b => `<button class="phone-bubble-btn">${esc(b)}</button>`).join('')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`;
      return;
    }

    if (bc.view === 'templates') {
      root.innerHTML = `
        <div class="page-scroll">
          <div class="page-inner wide">
            <div class="page-head">
              <div>
                <p class="page-kicker">BROADCASTS / TEMPLATES SECTION ${fn(63)}</p>
                <h1 class="page-title">Message Templates</h1>
                <p class="page-sub">15 template examples are included; submit them for approval in your WABA before use.</p>
              </div>
              <div style="display:flex;gap:8px;">
                <button class="btn" onclick="window.CRFX.state.broadcasts.view='list';window.CRFX.renderScreen()">Back to Broadcasts</button>
                <button class="btn btn-primary" onclick="window.CRFX.state.broadcasts.view='edit';window.CRFX.renderScreen()">Use in Broadcast</button>
              </div>
            </div>
            <div class="grid-4">
              ${[
                ['Standard', 'Header / Body / Footer / Buttons', 'live'],
                ['Catalog', 'Single or multi-product WhatsApp catalog', 'missing'],
                ['Carousel (0/5)', 'Up to 5 scrollable media cards', 'missing'],
                ['Limited Offer', 'Coupon code / expiry / click tracking', 'missing']
              ].map(([t, desc, st]) => `<div class="card card-tight"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><strong>${t}</strong>${stLbl(st)}</div><div class="muted" style="font-size:11.5px;">${desc}</div></div>`).join('')}
            </div>
            <div style="display:grid;grid-template-columns:1.6fr 1fr;gap:14px;align-items:start;">
              <div class="table-wrap">
                <table class="data-table">
                  <thead><tr><th>Name</th><th>Type</th><th>Category</th><th>Lang</th><th>Status</th></tr></thead>
                  <tbody>
                    ${window.CRFX_SEED.templates15.map(t => `<tr class="${t.id === selTpl.id ? 'selected-row' : ''}" style="cursor:pointer;" onclick="window.CRFX.state.broadcasts.selectedTplId='${t.id}';window.CRFX.renderScreen()"><td class="mono"><strong>${esc(t.name)}</strong></td><td>${esc(t.type)}</td><td>${esc(t.cat)}</td><td>${esc(t.lang)}</td><td>${esc(t.status)}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <div class="card" style="align-items:center;">
                <div class="card-head" style="width:100%;"><h2 class="card-title">Preview: ${esc(selTpl.name)}</h2></div>
                <div class="phone-frame">
                  <div class="phone-top"><span>CRFX Business</span><span>WA</span></div>
                  <div class="phone-screen">
                    <div class="phone-bubble">
                      <div class="phone-bubble-body">${esc(selTpl.body)}<div class="phone-bubble-foot">${esc(selTpl.footer)}</div></div>
                      ${(selTpl.buttons || []).map(b => `<button class="phone-bubble-btn">${esc(b)}</button>`).join('')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`;
      return;
    }

    // List & Calendar View + 360px Record Drawer
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    root.innerHTML = `
      <div class="split-shell">
        <aside class="bc-status-rail">
          <div style="padding:4px 8px 8px;font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em;">Status</div>
          ${statusOpts.map(st => {
            const count = st === 'All' ? bc.records.length : bc.records.filter(r => r.status === st).length;
            return `<button class="sub-nav-item ${bc.statusFilter === st ? 'active' : ''}" style="margin:0;width:100%;" onclick="window.CRFX.state.broadcasts.statusFilter='${st}';window.CRFX.renderScreen()">
              <span style="display:flex;align-items:center;gap:6px;">${st === 'All' ? '' : dot(st)}${st}</span>
              <span class="num muted">${count}</span>
            </button>`;
          }).join('')}
          <div style="margin-top:14px;border-top:1px solid var(--border);padding-top:10px;">
            <button class="sub-nav-item" style="margin:0;width:100%;" onclick="window.CRFX.state.broadcasts.view='templates';window.CRFX.renderScreen()"><span>Templates (15)</span><span class="muted">&rarr;</span></button>
          </div>
        </aside>

        <section style="flex:1;min-width:0;display:flex;flex-direction:column;background:var(--bg-canvas);overflow:hidden;">
          <div style="padding:12px 18px;border-bottom:1px solid var(--border);background:var(--bg-surface);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:10px;">
              <h1 class="heading-font" style="margin:0;font-size:18px;font-weight:700;">Broadcasts</h1>
              <input class="search-input" style="width:210px;" placeholder="Search broadcasts..." value="${esc(bc.search)}" oninput="window.CRFX.state.broadcasts.search=this.value;window.CRFX.renderScreen()" />
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <div style="display:inline-flex;border:1px solid var(--border);border-radius:var(--radius-sm);overflow:hidden;">
                <button class="btn btn-sm" style="border:none;border-radius:0;${bc.mode === 'table' ? 'background:var(--accent-soft);color:var(--accent);font-weight:600;' : ''}" onclick="window.CRFX.state.broadcasts.mode='table';window.CRFX.renderScreen()">Table</button>
                <button class="btn btn-sm" style="border:none;border-left:1px solid var(--border);border-radius:0;${bc.mode === 'calendar' ? 'background:var(--accent-soft);color:var(--accent);font-weight:600;' : ''}" onclick="window.CRFX.state.broadcasts.mode='calendar';window.CRFX.renderScreen()">Calendar</button>
              </div>
              <button class="btn btn-primary" onclick="window.CRFX.state.broadcasts.view='edit';window.CRFX.renderScreen()">+ Add Broadcast</button>
            </div>
          </div>

          <div class="crfx-scroll" style="flex:1;overflow:auto;padding:16px 18px;">
            ${bc.mode === 'table' ? `
              <div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Status</th><th>Time</th><th>Name</th><th>Labels</th><th>Channel</th><th>Segment</th><th>Recipients</th><th>Total Messages</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${filtered.map(r => `<tr class="${bc.selectedId === r.id ? 'selected-row' : ''}" style="cursor:pointer;" onclick="window.CRFX.state.broadcasts.selectedId='${r.id}';window.CRFX.renderScreen()">
                      <td><span style="display:inline-flex;align-items:center;gap:6px;">${dot(r.status)} ${esc(r.status)}</span></td>
                      <td class="num muted">${esc(r.time)}</td>
                      <td><strong>${esc(r.name)}</strong></td>
                      <td><div class="tags">${r.labels.map(l => `<span class="tag">${esc(l)}</span>`).join('')}</div></td>
                      <td>${esc(r.channel)}</td>
                      <td>${esc(r.segment)}</td>
                      <td class="num">${r.recipients}</td>
                      <td class="num">${r.totalMsgs}</td>
                      <td><button class="link-btn" style="font-size:11.5px;" onclick="event.stopPropagation();window.CRFX.state.broadcasts.selectedId='${r.id}';window.CRFX.renderScreen()">View</button></td>
                    </tr>`).join('')}
                  </tbody>
                </table>
              </div>
            ` : `
              <div style="font-weight:700;margin-bottom:8px;">December 2026</div>
              <div class="cal-grid">
                ${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => `<div class="cal-dow">${d}</div>`).join('')}
                <div class="cal-cell muted-day">29</div><div class="cal-cell muted-day">30</div>
                ${days.map(d => {
                  const items = bc.records.filter(r => r.day === d);
                  return `<div class="cal-cell">
                    <span class="cal-day-num ${d === 28 ? 'today' : ''}">${d}</span>
                    ${items.map(it => `<button class="cal-chip" onclick="window.CRFX.state.broadcasts.selectedId='${it.id}';window.CRFX.renderScreen()">${dot(it.status)}<span>${esc(it.name)}</span></button>`).join('')}
                  </div>`;
                }).join('')}
              </div>
            `}
          </div>
        </section>

        ${activeRec ? `
          <aside class="bc-drawer">
            <div class="drawer-head">
              <div>
                <div style="font-weight:700;font-size:13px;">${esc(activeRec.name)}</div>
                <div class="muted" style="font-size:11px;display:flex;align-items:center;gap:5px;">${dot(activeRec.status)} ${esc(activeRec.status)}</div>
              </div>
              <button class="icon-btn" aria-label="Close" data-tooltip="Close" onclick="window.CRFX.state.broadcasts.selectedId=null;window.CRFX.renderScreen()">&times;</button>
            </div>
            <div class="drawer-body">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px;">
                <div><div class="muted" style="font-size:10.5px;">Delivery Time</div><strong>${esc(activeRec.time)}</strong></div>
                <div><div class="muted" style="font-size:10.5px;">Segment</div><strong>${esc(activeRec.segment)}</strong></div>
                <div><div class="muted" style="font-size:10.5px;">Channel</div><strong>${esc(activeRec.channel)}</strong></div>
                <div><div class="muted" style="font-size:10.5px;">Recipients</div><strong class="num">${activeRec.recipients}</strong></div>
                <div><div class="muted" style="font-size:10.5px;">Total Messages</div><strong class="num">${activeRec.totalMsgs}</strong></div>
                <div><div class="muted" style="font-size:10.5px;">Broadcast Pace</div><strong>${esc(activeRec.pace)}</strong></div>
                <div><div class="muted" style="font-size:10.5px;">Sent By</div><strong>${esc(activeRec.sentBy)}</strong></div>
              </div>
              <div style="border-top:1px solid var(--border);padding-top:10px;">
                <div style="font-weight:700;font-size:12px;margin-bottom:6px;">Recipient Delivery Rows ${fn(71)}</div>
                ${activeRec.deliveries.length ? activeRec.deliveries.map(dl => `
                  <div style="display:flex;align-items:center;justify-content:space-between;padding:7px 8px;border:1px solid var(--border);border-radius:6px;margin-bottom:5px;font-size:11.5px;">
                    <div><strong>${esc(dl.name)}</strong><div class="muted" style="font-size:10.5px;">${esc(dl.reason)}</div></div>
                    <span style="display:inline-flex;align-items:center;gap:4px;">${dot(dl.status)} ${esc(dl.status)}</span>
                  </div>`).join('') : '<div class="muted" style="font-size:11.5px;">No delivery logs yet.</div>'}
              </div>
            </div>
            <div class="drawer-foot">
              <button class="link-btn" style="color:var(--danger-text);font-weight:600;" onclick="window.CRFX._deleteBroadcast('${activeRec.id}')">Delete</button>
              <button class="btn btn-primary btn-sm" onclick="window.CRFX._continueEditBroadcast('${activeRec.id}')">Continue Editing</button>
            </div>
          </aside>
        ` : ''}
      </div>`;
  };

  /* ---------------- 5. AI CHATBOT / AGENTS (7-STEP FLOW) ---------------- */
  window.CRFX_SCREENS.ai = function (root) {
    const ai = C.state.ai;
    const active = ai.agents.find(a => a.id === ai.activeAgentId) || ai.agents[0];

    if (ai.view === 'template') {
      root.innerHTML = `
        <div class="page-scroll"><div class="page-inner">
          <div class="page-head">
            <div><p class="page-kicker">AI AGENTS / SELECT TEMPLATE</p><h1 class="page-title">Create an AI Agent</h1></div>
            <button class="btn" onclick="window.CRFX.state.ai.view='main';window.CRFX.renderScreen()">Cancel</button>
          </div>
          <div class="grid-4">
            ${[
              ['Receptionist', 'Greets inbound chats, routes FAQs, hands off edge cases.'],
              ['Sales', 'Qualifies leads and collects budget / timeline before handoff.'],
              ['Support', 'Handles shipping, returns, and out-of-hours intake.'],
              ['Start from scratch', 'Blank instructions, KB sources, and custom skills.']
            ].map(([name, desc]) => `
              <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
                <div><h3 style="margin:0 0 6px;font-size:14px;">${name}</h3><p class="muted" style="font-size:12px;margin:0;">${desc}</p></div>
                <button class="btn btn-primary btn-sm" onclick="window.CRFX._createAgentFromTemplate('${name}')">Select ${name}</button>
              </div>`).join('')}
          </div>
        </div></div>`;
      return;
    }

    if (ai.view === 'kb') {
      root.innerHTML = `
        <div class="page-scroll"><div class="page-inner">
          <div class="page-head">
            <div>
              <p class="page-kicker">KNOWLEDGE BASE ${fn(90)}</p>
              <h1 class="page-title">Knowledge Sources</h1>
              <p class="page-sub">File uploads are available (4 MB max). Website crawling, sitemap sync, and resync are pending.</p>
            </div>
            <div style="display:flex;gap:8px;">
              <button class="btn" onclick="window.CRFX.state.ai.view='main';window.CRFX.renderScreen()">Back to Agents</button>
              <button class="btn btn-primary" onclick="window.CRFX._openAddKbModal()">+ Add KB Source</button>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Priority</th><th>Type</th><th>Source</th><th>Size</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${ai.kbSources.map(k => `<tr>
                  <td class="num">${k.priority}</td>
                  <td>${esc(k.type)}</td>
                  <td><strong>${esc(k.name)}</strong></td>
                  <td class="num">${esc(k.size)}</td>
                  <td>${stLbl(k.status === 'Indexed' ? 'live' : 'missing')}</td>
                  <td><button class="link-btn" style="font-size:11.5px;" onclick="window.CRFX.toast('${k.type === 'Website' ? 'Website resync is not connected' : 'File re-indexed'}')">Resync</button></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div></div>`;
      return;
    }

    if (ai.view === 'build') {
      root.innerHTML = `
        <div class="split-shell">
          <div class="crfx-scroll" style="flex:1;min-width:0;display:flex;flex-direction:column;overflow:auto;padding:18px 22px;gap:12px;">
            <div class="page-head">
              <div>
                <p class="page-kicker">AI AGENTS / BUILD DETAILS ${fn(87)}</p>
                <h1 class="page-title">${esc(active.name)}</h1>
                <div style="margin-top:4px;display:flex;align-items:center;gap:8px;">${stLbl(active.status)} <span class="muted" style="font-size:11.5px;">Role: ${esc(active.role)}</span></div>
              </div>
              <div style="display:flex;gap:8px;">
                <button class="btn" onclick="window.CRFX.state.ai.view='main';window.CRFX.renderScreen()">Back</button>
                <button class="btn btn-danger" onclick="window.CRFX._deleteAgent('${active.id}')">Delete</button>
                <button class="btn btn-primary" onclick="window.CRFX._togglePublishAgent('${active.id}')">${active.status === 'Published' ? 'Unpublish' : 'Publish'}</button>
              </div>
            </div>
            <div class="sub-tabs">
              ${[['instructions', 'Instructions'], ['knowledge', 'Knowledge sources'], ['skills', 'AI skills']].map(([k, lbl]) => `<button class="sub-tab ${ai.buildTab === k ? 'active' : ''}" onclick="window.CRFX.state.ai.buildTab='${k}';window.CRFX.renderScreen()">${lbl}</button>`).join('')}
            </div>

            ${ai.buildTab === 'instructions' ? `
              <div class="card">
                <div class="card-head">
                  <h2 class="card-title">Instructions Skeleton</h2>
                  <button class="btn btn-sm" onclick="window.CRFX._openOptimizeModal()">Optimize (Credits) ${fn(89)}</button>
                </div>
                <textarea style="width:100%;min-height:220px;border:1px solid var(--border);border-radius:8px;padding:10px;font-family:ui-monospace,monospace;font-size:12px;" oninput="window.CRFX._updateAgentInstructions(this.value)">${esc(active.instructions)}</textarea>
                <div class="muted" style="font-size:11px;margin-top:6px;">Character limit: ${active.instructions.length} / 4,000 &middot; AI prompt templates are not connected.</div>
              </div>
            ` : ''}

            ${ai.buildTab === 'knowledge' ? `
              <div class="card">
                <div class="card-head"><h2 class="card-title">Linked KB Sources &amp; Fallback ${fn(91)}</h2><button class="btn btn-sm btn-primary" onclick="window.CRFX._openAddKbModal()">+ Add KB Source</button></div>
                ${ai.kbSources.map(k => `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;"><span><strong>P${k.priority}</strong> &middot; ${esc(k.name)} (${esc(k.type)})</span>${stLbl(k.status === 'Indexed' ? 'live' : 'missing')}</div>`).join('')}
              </div>
            ` : ''}

            ${ai.buildTab === 'skills' ? `
              <div class="card">
                <div class="card-head"><h2 class="card-title">AI Skills &amp; Suggested Skills ${fn(92)}</h2><span class="pill">${stLbl('missing')}</span></div>
                ${ai.skills.map((sk, idx) => `
                  <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;border:1px solid var(--border);border-radius:8px;margin-bottom:8px;">
                    <div><strong>${esc(sk.name)}</strong><div class="muted" style="font-size:11.5px;">${esc(sk.rule)}</div></div>
                    <label class="switch"><input type="checkbox" ${sk.on ? 'checked' : ''} onchange="window.CRFX.state.ai.skills[${idx}].on=this.checked;window.CRFX.toast('Skill updated')"><span class="switch-track"></span></label>
                  </div>`).join('')}
              </div>
            ` : ''}
          </div>

          <aside style="width:340px;flex-shrink:0;border-left:1px solid var(--border);background:var(--bg-surface);display:flex;flex-direction:column;">
            <div style="display:flex;border-bottom:1px solid var(--border);padding:0 14px;gap:14px;">
              <button class="sub-tab ${ai.rightTab === 'test' ? 'active' : ''}" onclick="window.CRFX.state.ai.rightTab='test';window.CRFX.renderScreen()">Test ${fn(94)}</button>
              <button class="sub-tab ${ai.rightTab === 'review' ? 'active' : ''}" onclick="window.CRFX.state.ai.rightTab='review';window.CRFX.renderScreen()">Review ${fn(95)}</button>
            </div>
            ${ai.rightTab === 'test' ? `
              <div class="crfx-scroll" style="flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px;background:var(--bg-subtle);">
                ${ai.testMessages.map(m => `<div class="msg-bubble" style="${m.from === 'user' ? 'align-self:flex-end;background:var(--accent-soft);border-color:var(--accent-border);' : 'align-self:flex-start;'}">${esc(m.text)}${m.src ? `<div class="muted" style="font-size:10px;margin-top:4px;">Source: ${esc(m.src)}</div>` : ''}</div>`).join('')}
              </div>
              <div style="padding:10px;border-top:1px solid var(--border);display:flex;gap:6px;">
                <input id="aiTestInput" class="search-input" style="flex:1;" placeholder="Ask test question..." onkeydown="if(event.key==='Enter')window.CRFX._sendAiTest()" />
                <button class="btn btn-primary btn-sm" onclick="window.CRFX._sendAiTest()">Send</button>
                <button class="btn btn-sm" onclick="window.CRFX.state.ai.testMessages=[];window.CRFX.renderScreen()">Reset</button>
              </div>
            ` : `
              <div style="padding:14px;display:flex;flex-direction:column;gap:10px;font-size:12px;">
                <div class="notice-bar"><div><strong>Check 1: Coexistence Boundary</strong><div class="muted">Passed — instructs not to promise coexistence.</div></div></div>
                <div class="notice-bar"><div><strong>Check 2: Handoff Trigger</strong><div class="muted">Suggestion: add explicit fallback for refund requests.</div></div><button class="btn btn-sm" onclick="window.CRFX.toast('Applied fix to instructions')">Apply</button></div>
              </div>
            `}
          </aside>
        </div>`;
      return;
    }

    // Main AI Agents View
    root.innerHTML = `
      <div class="page-scroll">
        <div class="page-inner wide">
          <div class="page-head">
            <div>
              <p class="page-kicker">AI CHATBOT &amp; AGENTS ${fn(86)}</p>
              <h1 class="page-title">AI Agents</h1>
              <p class="page-sub">Agent structure and built-in skills are available; live LLM integration is pending.</p>
            </div>
            <div style="display:flex;gap:8px;">
              <button class="btn" onclick="window.CRFX.state.ai.view='kb';window.CRFX.renderScreen()">Manage knowledge sources</button>
              <button class="btn btn-primary" onclick="window.CRFX.state.ai.view='template';window.CRFX.renderScreen()">+ Create AI Agent</button>
            </div>
          </div>

          <div class="notice-bar info">
            <div>
              <strong>Default Agent:</strong> ${esc((ai.agents.find(a => a.id === ai.defaultAgentId) || ai.agents[0]).name)} &middot; <span class="muted">Assign to: <strong>All Contacts</strong> ${fn(97)}</span>
              <div class="muted" style="font-size:11px;">Collision warning: When active, check overlap with Follow-up Engine &amp; Workflow routing.</div>
            </div>
            <button class="btn btn-sm" onclick="window.CRFX.state.ai.view='build';window.CRFX.renderScreen()">Configure</button>
          </div>

          <div style="display:grid;grid-template-columns:1.8fr 1fr;gap:14px;align-items:start;">
            <div class="grid-2">
              ${ai.agents.map(a => `
                <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
                  <div>
                    <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">
                      <div>
                        <strong style="font-size:13.5px;">${esc(a.name)}</strong>
                        <div class="muted" style="font-size:11px;margin-top:2px;">${esc(a.role)} &middot; ${stLbl(a.status)}</div>
                      </div>
                      <label class="switch"><input type="checkbox" ${a.enabled ? 'checked' : ''} onchange="window.CRFX._toggleAgentEnable('${a.id}',this.checked)"><span class="switch-track"></span></label>
                    </div>
                    <p class="sec" style="font-size:12px;margin:8px 0 0;">${esc(a.desc)}</p>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border);padding-top:10px;">
                    <button class="link-btn" onclick="window.CRFX.state.ai.activeAgentId='${a.id}';window.CRFX.state.ai.view='build';window.CRFX.renderScreen()">Build Details &rarr;</button>
                    <div style="display:flex;gap:8px;">
                      <button class="link-btn" style="font-size:11.5px;" onclick="window.CRFX._togglePublishAgent('${a.id}')">${a.status === 'Published' ? 'Unpublish' : 'Publish'}</button>
                      <button class="link-btn" style="font-size:11.5px;color:var(--danger-text);" onclick="window.CRFX._deleteAgent('${a.id}')">Delete</button>
                    </div>
                  </div>
                </div>`).join('')}
            </div>

            <div class="card" style="display:flex;flex-direction:column;gap:10px;">
              <h2 class="card-title">Capability Summary</h2>
              <div style="display:flex;justify-content:space-between;font-size:12px;"><span>AI Credits Ledger ${fn(107)}</span>${stLbl('partial')}</div>
              <div style="display:flex;justify-content:space-between;font-size:12px;"><span>Per-action Cost Badge ${fn(108)}</span>${stLbl('missing')}</div>
              <div style="display:flex;justify-content:space-between;font-size:12px;"><span>Wait before reply ${fn(98)}</span><span class="num">${ai.waitBeforeReplySec}s</span></div>
              <div style="display:flex;justify-content:space-between;font-size:12px;"><span>AI Prompts / Translate ${fn(100)}</span>${stLbl('missing')}</div>
              <div style="display:flex;justify-content:space-between;font-size:12px;"><span>CX Score &amp; Sentiment ${fn(103)}</span>${stLbl('missing')}</div>
              <div style="display:flex;justify-content:space-between;font-size:12px;"><span>BYOK / Self-hosted AI ${fn(109)}</span>${stLbl('missing')}</div>
              <div style="display:flex;justify-content:space-between;font-size:12px;"><span>MCP Connector ${fn(110)}</span>${stLbl('missing')}</div>
            </div>
          </div>
        </div>
      </div>`;
  };

  /* ---------------- 6. FLOW BUILDER & AUTOMATION ---------------- */
  window.CRFX_SCREENS.workflows = function (root) {
    const wf = C.state.workflows;
    const wf1Rows = [
      ...Array.from({ length: 6 }, (_, i) => ({ kind: 'Message rule', label: `Message rule ${i + 1}` })),
      ...Array.from({ length: 5 }, (_, i) => ({ kind: 'Behavior toggle', label: `Behavior toggle ${i + 1}` }))
    ];
        if (!window.WFED) {
      const W = () => window.CRFX.state.workflows;
      const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h.toString(16).slice(0, 8); };
      const KIND = lbl => { const s = lbl.toLowerCase();
        if (s.includes('assign')) return 'assign'; if (s.includes('http') || s.includes('webhook')) return 'http';
        if (s.includes('send template')) return 'send_template'; if (s.includes('send message') || s.includes('send a message')) return 'send_message';
        if (s.includes('wait')) return 'wait'; if (s.includes('ask')) return 'ask'; if (s.includes('open conversation')) return 'open_conv';
        if (s.includes('close conversation')) return 'close_conv'; if (s.includes('comment')) return 'comment'; if (s.includes('tag') || s.includes('label')) return 'tag';
        if (s.includes('branch')) return 'branch'; return 'generic'; };
      const PILL = { trigger: 'Trigger', assign: 'Action', send_message: 'Action', send_template: 'Action', wait: 'Logic', branch: 'Logic', ask: 'Action', http: 'Developer', open_conv: 'Action', close_conv: 'Action', comment: 'Action', tag: 'Action', generic: 'Action' };
      window.WFED = {
        meta(name) { const M = window.__TPLMETA || {}; const d = M[name] || {};
          const CATS = { 'Round-Robin HK Sales': 'Assignment & Routing', 'VIP Fast-track Routing': 'Assignment & Routing', 'Missed Call Follow-up': 'Assignment & Routing', 'Multi-language Route': 'Assignment & Routing', 'SLA Escalation 15m': 'Assignment & Routing', 'Weekly Internal Escalation': 'Assignment & Routing', 'Welcome New Lead': 'Welcome & Follow-up', 'Button Follow-up (Idle 2h)': 'Welcome & Follow-up', 'Out-of-Hours Auto Reply': 'Welcome & Follow-up', 'Reopen Dormant Lead': 'Welcome & Follow-up', 'Post-Delivery Check-in': 'Welcome & Follow-up', 'No-show Re-engagement': 'Welcome & Follow-up', 'Birthday Greeting': 'Welcome & Follow-up', 'STOP Unsubscribe Guard': 'Support & Service', 'Warranty Registration': 'Support & Service', 'Return & Exchange Intake': 'Support & Service', 'Branch Locator Flow': 'Support & Service', 'Negative Sentiment Alert': 'Support & Service', 'FPS Payment Check': 'E-commerce & Orders', 'Delivery ETA Inquiry': 'E-commerce & Orders', 'Order Status Webhook': 'E-commerce & Orders', 'Catalog Inquiry Handoff': 'E-commerce & Orders', 'Wholesale Quote Intake': 'E-commerce & Orders', 'Invoice Reminder 3d': 'E-commerce & Orders', 'Store Pickup Ready': 'E-commerce & Orders', 'Stock Back-in Alert': 'E-commerce & Orders', 'Cart Event (Pending Source)': 'E-commerce & Orders', 'Browse Abandonment (Pending)': 'E-commerce & Orders', 'Promo Code Redemption': 'E-commerce & Orders', 'Booking Reminder 24h': 'Bookings & Events', 'Booking Confirmation': 'Bookings & Events', 'Event Registration': 'Bookings & Events', 'Seminar Countdown': 'Bookings & Events', 'Lead Qualification 3-Q': 'Marketing & Retention', 'Referral Reward Intake': 'Marketing & Retention', 'Survey Follow-up': 'Marketing & Retention', 'AI Receptionist Handoff': 'AI & Automation' };
          return { cat: d.cat || CATS[name] || 'Welcome & Follow-up', tier: d.tier || 'GA', trigger: d.trigger || 'Conversation Opened',
            steps: d.steps || ['Send Message', 'Assign To'], desc: d.desc || ('Automation template: ' + name + '.'),
            benefits: d.benefits || ['Save agent time with an automatic first response.', 'Keep every conversation owned and tracked.'],
            how: d.how || null, requires: d.requires || null }; },
        nodesFor(flow) { const N = (kind, label, sub, tier, config) => ({ id: 'n' + Math.random().toString(36).slice(2, 7), kind, pill: PILL[kind] || 'Action', label, sub: sub || '', tier: tier || 'GA', removed: false, config: config || {} });
          if (flow.id === 'f1') return [
            N('trigger', 'Button Reply (Quick Reply)', '', 'GA', { event: 'button_reply', filters: [{ category: '', operator: 'is_equal_to', value: '' }], triggerOnce: false }),
            N('wait', 'Wait 2 Hours → Check Idle', '', 'GA', { hours: 2 }),
            N('send_template', 'Send Template #t7', '', 'GA', { fb: false, channel: 'Last Interacted Channel', msgType: 'Template', text: 'Template #t7 — 跟進你剛才嘅查詢，我哋仲喺度幫你跟進緊。', channelResponses: [] }),
            N('http', 'HTTP Request', '', 'GATED', {}) ];
          if (flow.id === 'f2') return [
            N('trigger', 'Conversation Opened', '', 'GA', { event: 'conversation_opened', filters: [{ category: '', operator: 'is_equal_to', value: '' }], triggerOnce: false }),
            N('send_message', 'Send Message', 'Message: Hello $contact.name, I am looking for a team member to assign you to.', 'GA', { fb: false, channel: 'Last Interacted Channel', msgType: 'Text', text: 'Hello $contact.name, I am looking for a team member to assign you to.', channelResponses: [] }),
            N('assign', 'Assign To (Round Robin)', 'Select team', 'GA', { team: '', strategy: 'round_robin' }) ];
          if (flow.tpl) { const m = this.meta(flow.tpl); const EV = { 'Call Ended': 'call_ended', 'Conversation Opened': 'conversation_opened', 'Conversation Closed': 'conversation_closed', 'Shortcut': 'shortcut', 'Manual Trigger': 'manual_trigger', 'Button Reply': 'button_reply', 'Lifecycle Updated': 'lifecycle_updated', 'Incoming Webhook': 'incoming_webhook', 'Click-to-Chat Ads': 'click_to_chat_ads', 'TikTok Messaging Ads': 'tiktok_messaging_ads' }; const ev = EV[m.trigger] || 'conversation_opened'; const nodes = [N('trigger', m.trigger, '', this.trigMeta(ev).tier, { event: ev, filters: [{ category: '', operator: 'is_equal_to', value: '' }], triggerOnce: false })];
            m.steps.forEach(s => { const k = KIND(s); nodes.push(N(k, s, k === 'assign' ? 'Select team' : '', (k === 'http' || s.includes('Sheets') || s.includes('CAPI') || s.includes('TikTok Event')) ? (s.includes('HTTP') || s.includes('Webhook') ? 'GATED' : 'PLANNED') : 'GA', k === 'assign' ? { team: '', strategy: 'round_robin' } : (k === 'send_message' || k === 'send_template') ? { fb: false, channel: 'Last Interacted Channel', msgType: k === 'send_template' ? 'Template' : 'Text', text: '', channelResponses: [] } : k === 'wait' ? { hours: 2 } : {})); });
            return nodes; }
          return [N('trigger', 'Conversation Opened', '', 'GA', { event: 'conversation_opened', filters: [{ category: '', operator: 'is_equal_to', value: '' }], triggerOnce: false }), N('send_message', 'Send Message', '', 'GA', { fb: false, channel: 'Last Interacted Channel', msgType: 'Text', text: '', channelResponses: [] })]; },
        validate(w) { const items = [];
          (w.ed.nodes || []).forEach(n => { if (n.removed) return;
            if (n.kind === 'trigger' && n.config.event) { const t = this.trigMeta(n.config.event); if (t.tier !== 'GA') items.push({ id: n.id, level: 'err', msg: 'Trigger（' + t.label + '）係 ' + t.tier + (t.tier === 'GATED' ? ' — 執行未開' : ' — 需接通渠道/帳戶') + '，擋 Publish' }); }
            if (n.kind === 'assign' && !n.config.team) items.push({ id: n.id, level: 'err', msg: '「' + n.label + '」未綁定 team（Select team）— 必填未填' });
            if (n.tier === 'GATED' && !(n.kind === 'trigger' && n.config.event)) items.push({ id: n.id, level: 'err', msg: '「' + n.label + '」係 GATED 節點 — 安全合約已定版，但執行未開（Phase 2），擋 Publish' });
            if (n.tier === 'PLANNED' && !(n.kind === 'trigger' && n.config.event)) items.push({ id: n.id, level: 'err', msg: '「' + n.label + '」係 PLANNED 節點 — integration 未接通，擋 Publish' });
            if (n.kind === 'wait' && !(Number(n.config.hours) > 0)) items.push({ id: n.id, level: 'err', msg: '「' + n.label + '」未設定等候時間 — 必填未填' });
            if ((n.kind === 'send_message' || n.kind === 'send_template') && !n.config.fb) items.push({ id: n.id, level: 'warn', msg: '「' + n.label + '」冇開 failure branch — 失敗嗰陣個 contact 會直接 exit workflow' }); });
          items.push({ id: null, level: 'warn', msg: 'Trigger 未排除 source = workflow — 有自觸風險（建議加 filter）' });
          return { errs: items.filter(i => i.level === 'err'), warns: items.filter(i => i.level === 'warn'), items }; },
        nodeErr(w, n) { if (!n || n.removed) return [];
          const out = [];
          if (n.kind === 'trigger' && n.config.event) { const t = this.trigMeta(n.config.event); if (t.tier !== 'GA') out.push(t.tier + ' — 未就緒'); }
          if (n.kind === 'assign' && !n.config.team) out.push('未綁定 team');
          if (n.tier === 'GATED' && !(n.kind === 'trigger' && n.config.event)) out.push('GATED — 執行未開');
          if (n.tier === 'PLANNED' && !(n.kind === 'trigger' && n.config.event)) out.push('PLANNED — 未接通');
          if (n.kind === 'wait' && !(Number(n.config.hours) > 0)) out.push('未設定時間');
          return out; },
        freshEd(flow) { return { flowId: flow.id, flowName: flow.name, version: flow.version, base: flow.version, server: flow.version, status: flow.status, saveState: 'CLEAN_SAVED', dirty: false, nodes: this.nodesFor(flow), modal: null, pendingTab: null, pendingFn: null, reason: '', audit: [], lastUpd: '—', dry: null, debug: false, zoom: 1, pickerFor: null, valOpen: false, pickQ: '', advOpen: false, acc: { cond: true, vars: true, msg: true } }; },
        openFlow(id) { const w = W(); const f = w.flows.find(x => x.id === id); if (!f) return;
          const go = () => { w.ed = this.freshEd(f); w.selectedNode = ''; w.view = 'editor'; window.CRFX.renderScreen(); };
          if (w.view === 'editor' && w.ed.dirty) { this.requestLeave(go); } else go(); },
        toList() { const w = W(); const go = () => { w.view = 'list'; window.CRFX.renderScreen(); };
          if (w.view === 'editor' && w.ed.dirty) { this.requestLeave(go); } else go(); },
        toTemplates() { const w = W(); const go = () => { w.view = 'templates'; window.CRFX.renderScreen(); };
          if (w.view === 'editor' && w.ed.dirty) { this.requestLeave(go); } else go(); },
        setCat(c) { W().tplCat = c; window.CRFX.renderScreen(); },
        setSearch(v) { W().tplSearch = v; const el = document.getElementById('wfTplGrid'); if (el) el.innerHTML = this.gridHtml(W()); const inp = document.getElementById('wfTplSearch'); if (inp) { inp.focus(); } },
        gridHtml(w) { const list = window.CRFX_SEED.workflowTemplates37.filter(n => { const m = this.meta(n); return (w.tplCat === 'All Templates' || m.cat === w.tplCat) && (!w.tplSearch || n.toLowerCase().includes(w.tplSearch.toLowerCase())); });
          if (!list.length) return '<div class="muted" style="padding:16px;">冇符合嘅範本。</div>';
          return list.map(n => { const m = this.meta(n); return '<div style="padding:10px;border:1px solid var(--border);border-radius:10px;cursor:pointer;background:var(--bg-surface);" onclick="window.WFED.openDetail(\'' + n.replace(/'/g, "\\'") + '\')"><div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;"><strong style="font-size:13px;">' + n + '</strong><span class="pill" style="' + (m.tier === 'GA' ? 'background:#e7f6ee;color:#14663f;' : m.tier === 'GATED' ? 'background:#fdf3e0;color:#7a5410;' : 'background:#fdeeee;color:#8f2b2b;') + '">' + m.tier + '</span></div><div class="muted" style="font-size:11.5px;margin-top:4px;">' + m.cat + ' · Trigger: ' + m.trigger + '</div><div class="muted" style="font-size:11.5px;">' + m.steps.length + ' 步：' + m.steps.join('、') + '</div></div>'; }).join(''); },
        openDetail(name) { const w = W(); w.tplSel = name; w.view = 'detail'; window.CRFX.renderScreen(); },
        useTemplate(name) { const w = W(); const f = { id: 'f' + Date.now(), name, tpl: name, status: 'draft', version: 1, enabled: false, lastPubBy: '—', lastPub: '—', createdBy: 'Samuel Lai', created: 'Dec 31, 2026' };
          w.flows.unshift(f); w.ed = this.freshEd(f); w.selectedNode = ''; w.view = 'editor'; window.CRFX.toast('Template added as draft — enabled: false，未綁定項已喺 Validator 列出'); window.CRFX.renderScreen(); },
        scratch() { const w = W(); const f = { id: 'f' + Date.now(), name: 'Untitled Workflow', status: 'draft', version: 1, enabled: false, lastPubBy: '—', lastPub: '—', createdBy: 'Samuel Lai', created: 'Dec 31, 2026' };
          w.flows.unshift(f); w.ed = this.freshEd(f); w.selectedNode = ''; w.view = 'editor'; w.addMenu = false; window.CRFX.renderScreen(); },
        duplicate(id) { const w = W(); const f = w.flows.find(x => x.id === id); if (!f) return; const c = Object.assign({}, f, { id: 'f' + Date.now(), name: f.name + ' (Copy)', status: 'draft', version: 1, enabled: false, lastPubBy: '—', lastPub: '—', created: 'Dec 31, 2026' }); w.flows.unshift(c); window.CRFX.toast('Duplicated as draft'); window.CRFX.renderScreen(); },
        archive(id) { const w = W(); w.flows = w.flows.filter(x => x.id !== id); window.CRFX.toast('Archived'); window.CRFX.renderScreen(); },
        toggleFlow(id, on) { const f = W().flows.find(x => x.id === id); if (f) { f.enabled = on; window.CRFX.toast(on ? 'Enabled' : 'Disabled'); } window.CRFX.renderScreen(); },
        dirty(render) { const e = W().ed; e.dirty = true; e.saveState = 'DIRTY_UNSAVED'; window.__WF_DIRTY = true; if (render) window.CRFX.renderScreen(); },
        save() { const e = W().ed;
          if (e.base !== e.server) { e.saveState = 'SAVE_ERROR'; window.CRFX.renderScreen(); return; }
          e.dirty = false; window.__WF_DIRTY = false; e.saveState = 'CLEAN_SAVED'; e.lastUpd = new Date().toLocaleTimeString('zh-HK'); window.CRFX.toast('Saved'); window.CRFX.renderScreen(); },
        reload() { const e = W().ed; e.base = e.server; e.version = e.server; e.dirty = false; window.__WF_DIRTY = false; e.saveState = 'CLEAN_SAVED'; e.lastUpd = '已同步 server v' + e.server; window.CRFX.renderScreen(); },
        nav(k) { const w = W(); if (k === w.tab) return; if (w.view === 'editor' && w.ed.dirty) { w.ed.modal = 'leave'; w.ed.pendingTab = k; window.CRFX.renderScreen(); } else { w.tab = k; window.CRFX.renderScreen(); } },
        requestLeave(fn) { const w = W(); w.ed.modal = 'leave'; w.ed.pendingFn = fn; window.CRFX.renderScreen(); },
        proceed() { const w = W(), e = w.ed, pt = e.pendingTab, pf = e.pendingFn; e.modal = null; e.pendingTab = null; e.pendingFn = null; if (pt) { w.tab = pt; window.CRFX.renderScreen(); } else if (pf) { pf(); } },
        leaveSave() { const e = W().ed; if (e.base !== e.server) { e.modal = null; e.saveState = 'SAVE_ERROR'; window.CRFX.renderScreen(); return; } e.dirty = false; window.__WF_DIRTY = false; e.saveState = 'CLEAN_SAVED'; e.lastUpd = new Date().toLocaleTimeString('zh-HK'); this.proceed(); },
        leaveDiscard() { const e = W().ed; e.dirty = false; window.__WF_DIRTY = false; e.saveState = 'CLEAN_SAVED'; this.proceed(); },
        close() { W().ed.modal = null; window.CRFX.renderScreen(); },
        openPublish() { const w = W(); if (this.validate(w).errs.length) return; w.ed.modal = 'publish'; window.CRFX.renderScreen(); },
        reason(v) { W().ed.reason = v; const b = document.getElementById('wfPubConfirm'); if (b) b.disabled = !v.trim(); },
        confirmPublish() { const w = W(), e = w.ed, v = this.validate(w);
          const snap = JSON.stringify(e.nodes.map(n => [n.kind, n.config, n.removed]));
          const before = hash(snap + e.version);
          e.version++; e.base = e.version; e.server = e.version; e.status = 'published'; e.dirty = false; window.__WF_DIRTY = false; e.saveState = 'CLEAN_SAVED';
          const after = hash(snap + e.version);
          e.audit.unshift({ when: new Date().toLocaleTimeString('zh-HK'), actor: 'SML', from: e.version - 1, to: e.version, reason: e.reason, bh: before, ah: after, val: 'PASS（warning ' + v.warns.length + '）' });
          const f = w.flows.find(x => x.id === e.flowId); if (f) { f.name = e.flowName; f.status = 'published'; f.version = e.version; f.lastPubBy = 'Samuel Lai'; f.lastPub = 'Dec 31, 2026'; }
          e.reason = ''; e.modal = null; e.lastUpd = '剛 Publish v' + e.version; window.CRFX.toast('Published v' + e.version); window.CRFX.renderScreen(); },
        test() { const e = W().ed; const lines = []; let blockedSeen = false;
          e.nodes.forEach(n => { if (n.removed) { lines.push([n.label, '已喺畫布移除，唔入 run', 'SKIP']); return; }
            let line;
            if (n.kind === 'trigger') line = [n.label, '觸發收到 — $message.button_id = "followup_yes"', 'OK'];
            else if (n.kind === 'wait') line = [n.label, '等候 ' + (n.config.hours || '—') + ' 小時 → Check Idle（Dry-Run 即時模擬，唔真等）', 'OK'];
            else if (n.kind === 'assign') line = [n.label, n.config.team ? '會派俾 ' + n.config.team + '（' + (n.config.strategy === 'least_open' ? 'Least Open' : 'Round Robin') + '）' : '未綁定 team — 真行會失敗', n.config.team ? 'OK' : 'BLOCKED'];
            else if (n.kind === 'send_template' || n.kind === 'send_message') line = [n.label, '會向 $contact.phone（+852 911* **11）發出' + (n.config.fb ? '；失敗行 failure branch' : '；冇 failure branch，失敗即 exit'), n.config.fb ? 'OK' : 'WARN'];
            else if (n.tier !== 'GA') line = [n.label, n.tier + ' — 執行未開，Dry-Run 跳過（Publish 亦會俾 validator 擋）', 'BLOCKED'];
            else line = [n.label, '模擬行過', 'OK'];
            if (blockedSeen && line[2] !== 'SKIP') line = [n.label, '前置節點 BLOCKED — 未執行', 'SKIP'];
            if (line[2] === 'BLOCKED') blockedSeen = true;
            lines.push(line); });
          e.dry = { lines, vars: [['$contact.name', 'Chan Tai Man'], ['$contact.phone', '+852 911* **11'], ['$message.button_id', 'followup_yes'], ['$conversation.id', 'conv_8841'], ['$workflow.version', 'v' + e.version]] };
          e.modal = 'dry'; window.CRFX.renderScreen(); },
        PAGE: 5,
        rowHtml(f) { return `<tr>
                <td><span class="pill" style="${f.status === 'published' ? 'background:#e7f6ee;color:#14663f;' : f.status === 'disabled' ? 'background:#eef1f5;color:#68707d;' : 'background:#fdf3e0;color:#7a5410;'}">${f.status}</span></td>
                <td><a href="javascript:void(0)" onclick="window.WFED.openFlow('${f.id}')" style="color:var(--accent, #2f72f6);font-weight:600;">${f.name}</a></td>
                <td>v${f.version}</td><td>${f.lastPubBy}</td><td>${f.lastPub}</td><td>${f.createdBy}</td><td>${f.created}</td>
                <td><label class="switch"><input type="checkbox" ${f.enabled ? 'checked' : ''} ${f.status !== 'published' ? 'disabled' : ''} onchange="window.WFED.toggleFlow('${f.id}', this.checked)"><span class="switch-track"></span></label></td>
                <td style="white-space:nowrap;"><button class="btn btn-sm" onclick="window.WFED.openFlow('${f.id}')">Edit</button> <button class="btn btn-sm" onclick="window.WFED.duplicate('${f.id}')">Duplicate</button> <button class="btn btn-sm" onclick="window.WFED.archive('${f.id}')">Archive</button></td>
              </tr>`; },
        listFiltered(w) { const q = (w.listQ || '').toLowerCase(); const st = w.listStatus || 'All'; return (w.flows || []).filter(f => (!q || f.name.toLowerCase().includes(q)) && (st === 'All' || f.status === st)); },
        listRows(w) { const all = this.listFiltered(w); const pages = Math.max(1, Math.ceil(all.length / this.PAGE)); if ((w.listPage || 1) > pages) w.listPage = pages; const pg = w.listPage || 1; return all.slice((pg - 1) * this.PAGE, pg * this.PAGE); },
        listPageInfo(w) { const all = this.listFiltered(w); const pages = Math.max(1, Math.ceil(all.length / this.PAGE)); return '第 ' + (w.listPage || 1) + ' / ' + pages + ' 頁'; },
        listRowsHtml(w) { const rows = this.listRows(w); return rows.length ? rows.map(f => this.rowHtml(f)).join('') : '<tr><td colspan="9" class="muted" style="text-align:center;padding:18px;">冇符合嘅 workflow — 清除搜尋／篩選再試。</td></tr>'; },
        listPatch() { const w = W(); const b = document.getElementById('wfListBody'); if (b) b.innerHTML = this.listRowsHtml(w); const c = document.getElementById('wfListCount'); if (c) c.textContent = '顯示 ' + this.listFiltered(w).length + ' / ' + (w.flows || []).length; const pi = document.getElementById('wfPgInfo'); if (pi) pi.textContent = this.listPageInfo(w); },
        listSearch(v) { const w = W(); w.listQ = v; w.listPage = 1; this.listPatch(); },
        listStatus(v) { const w = W(); w.listStatus = v; w.listPage = 1; this.listPatch(); },
        listPage(d) { const w = W(); const pages = Math.max(1, Math.ceil(this.listFiltered(w).length / this.PAGE)); w.listPage = Math.min(pages, Math.max(1, (w.listPage || 1) + d)); this.listPatch(); },
        node(id) { return W().ed.nodes.find(n => n.id === id); },
        setWait(id, v) { const w = W(), n = this.node(id); if (!n) return; n.config.hours = v; n.label = 'Wait ' + (v === '' ? '—' : v) + ' Hours → Check Idle'; w.ed.dirty = true; w.ed.saveState = 'DIRTY_UNSAVED'; window.__WF_DIRTY = true;
          const c = document.getElementById('wfSaveChip'); if (c) { c.textContent = 'DIRTY_UNSAVED'; c.style.background = '#fdf3e0'; c.style.color = '#7a5410'; }
          const errs = this.validate(w).errs; const pb = document.getElementById('wfPubBtn');
          if (pb) { pb.disabled = errs.length > 0; pb.innerHTML = 'Publish' + (errs.length ? ' <span style="display:inline-block;background:#d64545;color:#fff;border-radius:50%;width:16px;height:16px;line-height:16px;font-size:11px;text-align:center;font-weight:700;">!' + errs.length + '</span>' : ''); }
          const ne2 = this.nodeErr(w, n); const nd = document.getElementById('wfn-' + id); if (nd) nd.style.border = ne2.length ? '1.5px solid #d64545' : '';
          const ns = document.getElementById('wfns-' + id); if (ns) ns.textContent = '等候 ' + (v === '' ? '—' : v) + ' 小時';
          const nel = document.getElementById('wfne-' + id); if (nel) { nel.style.display = ne2.length ? 'block' : 'none'; nel.textContent = ne2.length ? '⚠ ' + ne2.join('、') : ''; }
          const vb = document.getElementById('wfValBtn'); if (vb) vb.innerHTML = 'Validator ' + (errs.length ? '<span style="display:inline-block;background:#d64545;color:#fff;border-radius:50%;min-width:16px;height:16px;line-height:16px;font-size:11px;text-align:center;font-weight:700;padding:0 3px;">!' + errs.length + '</span>' : '<span style="color:#14663f;font-weight:700;">✓</span>'); },
        setFb(id, chk) { const n = this.node(id); if (n) n.config.fb = chk; this.dirty(true); },
        setTeam(id, v) { const n = this.node(id); if (n) { n.config.team = v; n.sub = v || 'Select team'; } this.dirty(true); },
        setStrat(id, v) { const n = this.node(id); if (n) n.config.strategy = v; this.dirty(true); },
        removeNode(id) { const n = this.node(id); if (n) n.removed = true; this.dirty(true); },
        undoNode(id) { const n = this.node(id); if (n) n.removed = false; this.dirty(true); },
        sim() { const e = W().ed; e.server++; window.CRFX.toast('已模擬另一邊存檔：server 而家 v' + e.server + '，再 Save 會出 409'); },
        debug() { W().ed.debug = !W().ed.debug; window.CRFX.renderScreen(); },
        makeNode(kind, label, sub, tier, config) { return { id: 'n' + Math.random().toString(36).slice(2, 7), kind, pill: { trigger: 'Trigger', assign: 'Action', send_message: 'Action', send_template: 'Action', wait: 'Logic', branch: 'Logic', ask: 'Action', http: 'Developer', open_conv: 'Action', close_conv: 'Action', comment: 'Action', tag: 'Action', generic: 'Action' }[kind] || 'Action', label, sub: sub || '', tier: tier || 'GA', removed: false, config: config || {} }; },
        openPicker(i) { const e = W().ed; e.pickerFor = i; e.pickQ = ''; window.CRFX.renderScreen(); },
        closePicker() { W().ed.pickerFor = null; window.CRFX.renderScreen(); },
        insertStep(name) { const w = W(), e = w.ed; const MAP = { 'Assign Agent / Team': ['assign', '', 'GA', { team: '', strategy: 'round_robin' }], 'Wait / Delay': ['wait', '', 'GA', { hours: 2 }], 'Send Message': ['send_message', '', 'GA', { fb: false, channel: 'Last Interacted Channel', msgType: 'Text', text: '收到你嘅查詢，我哋會盡快回覆。', channelResponses: [] }], 'Send Template': ['send_template', '', 'GA', { fb: false, channel: 'Last Interacted Channel', msgType: 'Template', text: '', channelResponses: [] }], 'HTTP Request': ['http', '', 'GATED', {}], 'Incoming Webhook': ['generic', '', 'GATED', {}], 'Scheduled Time': ['generic', '', 'GATED', {}], 'Branch / Condition': ['branch', '', 'GA', {}], 'Add Internal Note': ['comment', '', 'GA', {}], 'Add / Remove Label': ['tag', '', 'GA', {}], 'Close Conversation': ['close_conv', '', 'GA', {}] };
          const d = MAP[name] || ['generic', '', 'GA', {}];
          const node = this.makeNode(d[0], name, d[1], d[2], d[3]);
          const at = (e.pickerFor === null ? e.nodes.length - 1 : e.pickerFor) + 1;
          e.nodes.splice(at, 0, node); e.pickerFor = null; w.selectedNode = node.id; this.dirty(true); },
        TRIG: { conversation_opened: { label: 'Conversation Opened', tier: 'GA', badge: '', desc: 'Triggers for a contact when a conversation is opened.' }, conversation_closed: { label: 'Conversation Closed', tier: 'GA', badge: '', desc: 'Triggers for a contact when a conversation is closed.' }, contact_field_updated: { label: 'Contact Field Updated', tier: 'GA', badge: '', desc: 'Triggers when a contact field value changes.' }, contact_tag_updated: { label: 'Contact Tag Updated', tier: 'GA', badge: '', desc: 'Triggers when a contact tag is added or removed.' }, shortcut: { label: 'Shortcut', tier: 'GA', badge: '', desc: 'Triggers manually from Inbox or API.' }, manual_trigger: { label: 'Manual Trigger', tier: 'GA', badge: '', desc: 'Triggers manually from the workflow list.' }, button_reply: { label: 'Button Reply (Quick Reply)', tier: 'GA', badge: '', desc: 'Triggers when a contact taps a template quick-reply button.' }, lifecycle_updated: { label: 'Lifecycle Updated', tier: 'GA', badge: '', desc: 'Triggers when a contact lifecycle stage changes.' }, call_ended: { label: 'Call Ended', tier: 'PLANNED', badge: 'No Call channel', desc: 'Triggers for a Contact when a call ends.' }, incoming_webhook: { label: 'Incoming Webhook', tier: 'GATED', badge: 'Upgrade', desc: 'Starts when an external webhook payload arrives.' }, click_to_chat_ads: { label: 'Click-to-Chat Ads', tier: 'PLANNED', badge: 'Meta Ads', desc: 'Triggers when a contact messages from Meta Ads.' }, tiktok_messaging_ads: { label: 'TikTok Messaging Ads', tier: 'PLANNED', badge: 'TikTok Ads', desc: 'Triggers when a contact messages from TikTok Ads.' } },
        TRIGVARS: { conversation_opened: ['$conversation.opened_timestamp', '$conversation.opened_by_source', '$conversation.opened_by_channel', '$conversation.opened_by_widget_name', '$conversation.opened_by_widget_website', '$conversation.opened_by_widget_page_url', '$conversation.contact_type', '$conversation.first_incoming_message', '$conversation.first_incoming_message_channel_id', '$conversation.first_incoming_message_type'], call_ended: ['$call.id', '$call.duration_seconds', '$call.status', '$contact.phone'], conversation_closed: ['$conversation.closed_timestamp', '$conversation.resolution_time', '$conversation.sentiment_reason'], default: ['$contact.firstname', '$contact.phone', '$conversation.id'] },
        trigMeta(v) { return this.TRIG[v] || this.TRIG.conversation_opened; },
        trigVars(v) { return this.TRIGVARS[v] || this.TRIGVARS.default; },
        trigOptions() { return Object.keys(this.TRIG).map(k => Object.assign({ value: k }, this.TRIG[k])); },
        nodeDesc(n) { const D = { trigger: 'Choose the Trigger that will start this Workflow for your contacts.', send_message: 'Allows a message with the specified content to be sent to the contact.', send_template: 'Sends an approved WhatsApp template message to the contact.', assign: 'Assign the conversation to a user, team or AI Agent.', wait: 'Pause the workflow for a set time before continuing.', http: 'Call an external API endpoint (security contract applies).', ask: 'Ask a question and collect the reply (timeout 24h / retries 2).', branch: 'Branch on conditions, with an Else fallback.', open_conv: 'Opens a conversation for the contact.', close_conv: 'Close the conversation with a resolution category.', comment: 'Add an internal comment for the team.', tag: 'Add or remove a contact tag.', generic: 'Workflow step.' }; return D[n.kind] || D.generic; },
        touch() { const w = W(), e = w.ed; e.dirty = true; e.saveState = 'DIRTY_UNSAVED'; window.__WF_DIRTY = true;
          const c = document.getElementById('wfSaveChip'); if (c) { c.textContent = 'DIRTY_UNSAVED'; c.style.background = '#fdf3e0'; c.style.color = '#7a5410'; }
          const errs = this.validate(w).errs; const pb = document.getElementById('wfPubBtn');
          if (pb) { pb.disabled = errs.length > 0; pb.innerHTML = 'Publish' + (errs.length ? ' <span style="display:inline-block;background:#d64545;color:#fff;border-radius:50%;width:16px;height:16px;line-height:16px;font-size:11px;text-align:center;font-weight:700;">!' + errs.length + '</span>' : ''); }
          const vb = document.getElementById('wfValBtn'); if (vb) vb.innerHTML = 'Validator ' + (errs.length ? '<span style="display:inline-block;background:#d64545;color:#fff;border-radius:50%;min-width:14px;height:14px;line-height:14px;font-size:10px;text-align:center;font-weight:700;padding:0 2px;">!' + errs.length + '</span>' : '<span style="color:#14663f;font-weight:700;">✓</span>'); },
        toggleAcc(k) { const e = W().ed; e.acc[k] = !e.acc[k]; window.CRFX.renderScreen(); },
        setTrigEvent(id, v) { const n = this.node(id); if (!n) return; const t = this.trigMeta(v); n.config.event = v; n.label = t.label; n.tier = t.tier; this.dirty(true); },
        addFilter(id) { const n = this.node(id); if (!n) return; n.config.filters = n.config.filters || []; n.config.filters.push({ category: '', operator: 'is_equal_to', value: '' }); this.dirty(true); },
        delFilter(id, i) { const n = this.node(id); if (!n) return; n.config.filters.splice(i, 1); this.dirty(true); },
        setFilter(id, i, f, v) { const n = this.node(id); if (!n) return; n.config.filters[i][f] = v; this.dirty(true); },
        setOnce(id, chk) { const n = this.node(id); if (n) n.config.triggerOnce = chk; this.dirty(true); },
        setChannel(id, v) { const n = this.node(id); if (n) n.config.channel = v; this.dirty(true); },
        setMsgType(id, v) { const n = this.node(id); if (n) n.config.msgType = v; this.dirty(true); },
        setText(id, v) { const n = this.node(id); if (!n) return; n.config.text = v; n.sub = v ? 'Message: ' + (v.length > 42 ? v.slice(0, 42) + '…' : v) : ''; this.touch(); const ns = document.getElementById('wfns-' + id); if (ns) ns.textContent = n.sub; },
        insertVar(id, v) { const n = this.node(id); if (!n) return; n.config.text = (n.config.text || '') + ' ' + v; this.dirty(true); },
        addChanResp(id) { const n = this.node(id); if (!n) return; n.config.channelResponses = n.config.channelResponses || []; const ch = n.config.channelResponses.length % 2 === 0 ? 'WhatsApp' : 'Facebook'; n.config.channelResponses.push({ channel: ch, text: '[' + ch + '] Hi $contact.firstname, we missed your call.' }); this.dirty(true); },
        delChanResp(id, i) { const n = this.node(id); if (!n) return; n.config.channelResponses.splice(i, 1); this.dirty(true); },
        setChanText(id, i, v) { const n = this.node(id); if (!n) return; n.config.channelResponses[i].text = v; this.touch(); },
        connHtml(w, prev, idx) { const e = w.ed; let color = '#c4ccd8', dashed = false, pills = '';
          if (prev) { if (this.nodeErr(w, prev).length) color = '#e0a0a0';
            else if (prev.kind === 'assign') { color = '#7fc79b'; pills = '<span style="font-size:9.5px;background:#e7f6ee;color:#14663f;border:1px solid #bfe6cf;border-radius:20px;padding:0 7px;line-height:16px;">Success</span>'; }
            else if (prev.kind === 'send_message' || prev.kind === 'send_template') { color = '#7fc79b'; if (prev.config.fb) pills = '<span style="font-size:9.5px;background:#e7f6ee;color:#14663f;border:1px solid #bfe6cf;border-radius:20px;padding:0 7px;line-height:16px;">Sent</span><span style="font-size:9.5px;background:#fdeeee;color:#8f2b2b;border:1px solid #f2c1c1;border-radius:20px;padding:0 7px;line-height:16px;">Failure</span>'; }
            else if (prev.kind === 'wait') { dashed = true; color = '#d9a441'; } }
          const line = h => dashed ? '<div style="width:0;height:' + h + 'px;border-left:2px dashed ' + color + ';"></div>' : '<div style="width:2px;height:' + h + 'px;background:' + color + ';"></div>';
          let h = '<div style="position:relative;display:flex;flex-direction:column;align-items:center;">' + line(8) + (pills ? '<div style="display:flex;gap:6px;margin:1px 0;">' + pills + '</div>' : '') + '<button onclick="window.WFED.openPicker(' + idx + ')" title="加 Step" style="width:19px;height:19px;border-radius:50%;border:1px solid var(--border);background:#fff;color:#2f72f6;font-weight:700;line-height:1;cursor:pointer;padding:0;font-size:12px;">+</button>' + line(8);
          if (e.pickerFor === idx) h += '<div style="position:absolute;top:32px;left:50%;transform:translateX(-50%);width:340px;max-height:360px;overflow:auto;background:var(--bg-surface);border:1px solid var(--border);border-radius:12px;box-shadow:var(--shadow-modal);z-index:70;padding:10px;text-align:left;"><input class="search-input" style="width:100%;" placeholder="Search steps..." value="' + (e.pickQ || '') + '" oninput="window.WFED.setPickQ(this.value)"><div id="wfPickList">' + this.pickHtml(w) + '</div><div style="text-align:right;margin-top:6px;"><button class="btn btn-sm" onclick="window.WFED.closePicker()">關閉</button></div></div>';
          return h + '</div>'; },
        toggleAdv() { W().ed.advOpen = !W().ed.advOpen; window.CRFX.renderScreen(); },
        duplicateNode(id) { const w = W(), e = w.ed; const i = e.nodes.findIndex(n => n.id === id); if (i < 0) return; const c = JSON.parse(JSON.stringify(e.nodes[i])); c.id = 'n' + Math.random().toString(36).slice(2, 7); c.label = c.label + ' (Copy)'; e.nodes.splice(i + 1, 0, c); w.selectedNode = c.id; this.dirty(true); },
        pickHtml(w) { const q = (w.ed.pickQ || '').toLowerCase();
          return ['Triggers', 'Actions', 'Logic', 'Developer'].map(cat => { const items = window.CRFX_SEED.workflowSteps19.filter(x => x.cat === cat && (!q || x.name.toLowerCase().includes(q)));
            if (!items.length) return '';
            return '<h4 style="margin:10px 0 5px;font-size:11px;color:var(--text-muted);">' + cat + '</h4>' + items.map(x => { const gated = (x.name === 'HTTP Request' || x.name === 'Incoming Webhook' || x.name === 'Scheduled Time');
              return '<button class="btn" style="display:flex;width:100%;justify-content:space-between;align-items:center;margin-bottom:4px;padding:5px 9px;" onclick="window.WFED.insertStep(\'' + x.name + '\')"><span style="text-align:left;font-size:12px;"><strong>' + x.name + '</strong> <span class="muted" style="font-size:10.5px;">' + x.desc + '</span></span><span class="pill" style="' + (gated ? 'background:#fdf3e0;color:#7a5410;' : 'background:#e7f6ee;color:#14663f;') + 'font-size:10px;padding:1px 7px;">' + (gated ? 'GATED' : 'GA') + '</span></button>'; }).join(''); }).join('') || '<div class="muted" style="padding:8px;font-size:12px;">冇符合嘅 step。</div>'; },
        setPickQ(v) { W().ed.pickQ = v; const el = document.getElementById('wfPickList'); if (el) el.innerHTML = this.pickHtml(W()); },
        deleteNode(id) { const w = W(), e = w.ed; e.nodes = e.nodes.filter(n => n.id !== id); w.selectedNode = ''; this.dirty(true); },
        focusNode(id) { const w = W(); if (id) w.selectedNode = id; w.ed.valOpen = false; window.CRFX.renderScreen(); },
        toggleVal() { W().ed.valOpen = !W().ed.valOpen; window.CRFX.renderScreen(); },
        zoomBy(d) { const e = W().ed; e.zoom = Math.min(1.4, Math.max(0.6, Math.round((e.zoom + d) * 10) / 10)); window.CRFX.renderScreen(); },
        zoomFit() { W().ed.zoom = 1; window.CRFX.renderScreen(); },
        rename(v) { const w = W(), e = w.ed; e.flowName = v; e.dirty = true; e.saveState = 'DIRTY_UNSAVED'; window.__WF_DIRTY = true; const c = document.getElementById('wfSaveChip'); if (c) { c.textContent = 'DIRTY_UNSAVED'; c.style.background = '#fdf3e0'; c.style.color = '#7a5410'; } },
        reset() { const w = W(); const f = w.flows.find(x => x.id === w.ed.flowId) || w.flows[0]; w.ed = this.freshEd(f); w.ed.debug = true; window.__WF_DIRTY = false; window.CRFX.renderScreen(); }
      };
      const origGo = window.CRFX.go.bind(window.CRFX);
      window.CRFX.go = function (...a) { const w = window.CRFX.state.workflows; if (w && w.ed && w.ed.dirty && w.view === 'editor' && a[0] !== 'workflows' && location.hash.includes('workflows')) { window.WFED.requestLeave(() => origGo(...a)); return; } return origGo(...a); };
    }
    if (!window.__TPLMETA) { window.__TPLMETA = {
      'Missed Call Follow-up': { cat: 'Assignment & Routing', tier: 'GA', trigger: 'Call Ended', steps: ['Open Conversation', 'Assign To', 'Send Message'], desc: 'Automatically send a follow-up message to Contacts who called but reached no one, and assign the conversation to the right agent. Every missed call gets a response — without manual effort.', benefits: ['Re-engage Contacts before they reach out to a competitor.', 'Automatically assign every missed call to an agent for timely follow-up.', 'Stop tracking missed calls manually.'], how: ['A contact\u2019s incoming call goes unanswered.', 'A new conversation is opened.', 'The conversation is assigned to the relevant agent or team.', 'A follow-up message is sent to the contact.'], requires: '需要 Call 渠道 — 未接通 Call Channel 嗰陣，呢個 trigger 會出提示（對照 respond.io 原版行為）。' },
      'Round-Robin HK Sales': { cat: 'Assignment & Routing', tier: 'GA', trigger: 'Conversation Opened', steps: ['Send Message', 'Assign To'], desc: 'Greet new conversations and assign them to the HK sales team in round-robin order.', benefits: ['Even workload across the sales team.', 'No new lead waits unassigned.'] },
      'Welcome New Lead': { cat: 'Welcome & Follow-up', tier: 'GA', trigger: 'Conversation Opened', steps: ['Send Message'], desc: 'Send a welcome message the moment a new lead opens a conversation.', benefits: ['First response in seconds, day or night.', 'Consistent greeting for every new lead.'] },
      'Button Follow-up (Idle 2h)': { cat: 'Welcome & Follow-up', tier: 'GA', trigger: 'Button Reply', steps: ['Wait', 'Send Template'], desc: 'When a contact taps a quick-reply button and then goes idle for 2 hours, send a template follow-up.', benefits: ['Recover stalled conversations automatically.', 'Uses an approved template, safe outside the 24h window.'] },
      'Out-of-Hours Auto Reply': { cat: 'Welcome & Follow-up', tier: 'GA', trigger: 'Conversation Opened', steps: ['Business Hours Gate', 'Send Message'], desc: 'Reply instantly outside business hours and set expectations for the next working day.', benefits: ['No message goes unanswered overnight.', 'Expectations set before the team is back.'] },
      'STOP Unsubscribe Guard': { cat: 'Support & Service', tier: 'GA', trigger: 'Conversation Opened', steps: ['Branch', 'Send Message', 'Add / Remove Label'], desc: 'Detect STOP-style opt-out messages, confirm the unsubscribe and label the contact so broadcasts exclude them.', benefits: ['Compliance-safe opt-out handling.', 'Broadcast lists stay clean automatically.'] },
      'Order Status Webhook': { cat: 'E-commerce & Orders', tier: 'GATED', trigger: 'Incoming Webhook', steps: ['HTTP Request', 'Send Message'], desc: 'Receive an order-status webhook from your store system and message the customer.', benefits: ['Customers stop asking where their order is.'], requires: '需要 HTTP Request（GATED）— 安全合約已定版，執行 Phase 2 先開。' },
      'VIP Fast-track Routing': { cat: 'Assignment & Routing', tier: 'GATED', trigger: 'Conversation Opened', steps: ['Branch', 'HTTP Request', 'Ask a Question', 'Send Message'], desc: 'Check the CRM over HTTP and fast-track VIP contacts to senior agents.', benefits: ['VIPs skip the general queue.'], requires: '需要 HTTP Request（GATED）— 安全合約已定版，執行 Phase 2 先開。' },
      'Cart Event (Pending Source)': { cat: 'E-commerce & Orders', tier: 'PLANNED', trigger: 'Lifecycle Updated', steps: ['Send Conversions API Event'], desc: 'Send a Conversions API event when a cart converts.', benefits: ['Ad attribution stays accurate.'], requires: '需要 Meta CAPI（PLANNED）— integration 未接通。' },
      'Browse Abandonment (Pending)': { cat: 'E-commerce & Orders', tier: 'PLANNED', trigger: 'Lifecycle Updated', steps: ['Send Message', 'Send Conversions API Event'], desc: 'Follow up contacts who browsed but did not buy.', benefits: ['Recover browsing intent while it is warm.'], requires: '需要 Meta CAPI（PLANNED）— integration 未接通。' }
    }; }
    if (!wf.flows) { wf.flows = [
      { id: 'f1', name: 'Button Follow-up (Idle 2h)', status: 'draft', version: 3, enabled: false, lastPubBy: '—', lastPub: '—', createdBy: 'Samuel Lai', created: 'Dec 28, 2026' },
      { id: 'f2', name: 'Assignment: Round Robin', status: 'draft', version: 1, enabled: false, lastPubBy: '—', lastPub: '—', createdBy: 'Samuel Lai', created: 'Dec 31, 2026' },
      { id: 'f3', name: 'SML testing flow', status: 'draft', version: 1, enabled: false, lastPubBy: '—', lastPub: '—', createdBy: 'Samuel Lai', created: 'Dec 31, 2026' },
      { id: 'f4', name: 'Welcome New Lead', status: 'published', version: 5, enabled: true, lastPubBy: 'Samuel Lai', lastPub: 'Dec 30, 2026', createdBy: 'Samuel Lai', created: 'Dec 27, 2026' },
      { id: 'f5', name: 'STOP Unsubscribe Guard', status: 'published', version: 2, enabled: true, lastPubBy: 'Samuel Lai', lastPub: 'Dec 29, 2026', createdBy: 'Samuel Lai', created: 'Dec 27, 2026' },
      { id: 'f6', name: 'Out-of-Hours Auto Reply', status: 'disabled', version: 4, enabled: false, lastPubBy: 'Samuel Lai', lastPub: 'Dec 28, 2026', createdBy: 'Samuel Lai', created: 'Dec 27, 2026' } ]; }
    if (!wf.view) wf.view = 'list';
    if (!wf.tplCat) wf.tplCat = 'All Templates';
    if (wf.tplSearch === undefined) wf.tplSearch = '';
    if (!wf.ed) { wf.ed = window.WFED.freshEd(wf.flows[0]); }
    const ed = wf.ed;
    const wfV = window.WFED.validate(wf); const wfErrs = wfV.errs; const wfWarns = wfV.warns;
    const TPLCATS = ['All Templates', 'Assignment & Routing', 'Welcome & Follow-up', 'Support & Service', 'E-commerce & Orders', 'Bookings & Events', 'Marketing & Retention', 'AI & Automation'];
    const tplMeta = n => window.WFED.meta(n);
    root.innerHTML = `
      <div class="page-scroll">
        <div class="page-inner wide">
          <div class="page-head">
            <div>
              <p class="page-kicker">FLOW BUILDER &amp; AUTOMATION</p>
              <h1 class="page-title">Automation &amp; Workflows</h1>
            </div>
            <span class="pill">Capacity: 6 / 200 steps</span>
          </div>

          <div class="sub-tabs">
            ${[['rules', 'Automation Rules'], ['builder', 'Visual Workflow (19 Steps)'], ['chatbot', 'Chatbot Builder'], ['hours', 'Business Hours'], ['log', 'Execution Log']].map(([k, lbl]) => `<button class="sub-tab ${wf.tab === k ? 'active' : ''}" onclick="window.WFED.nav('${k}')">${lbl}</button>`).join('')}
          </div>

          ${wf.tab === 'rules' ? `
            <div class="notice-bar info" style="margin-bottom:10px;">
              <span>WF-1 row definitions and backing are not connected. These rows are structural placeholders.</span>
              <span class="integration-pill">Integration Pending</span>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>#</th><th>Type</th><th>Rule / Toggle</th><th>Backing</th></tr></thead>
                <tbody>
                  ${wf1Rows.map((r, i) => `<tr>
                    <td class="num">${i + 1}</td>
                    <td>${r.kind}</td>
                    <td><strong>${r.label}</strong><div class="muted" style="font-size:10.5px;">Row definition pending.</div></td>
                    <td><span class="integration-pill">Not connected</span></td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>
            <div class="card" style="margin-top:12px;">
              <h2 class="card-title">Existing demo rules (not mapped to WF-1)</h2>
              <p class="muted" style="font-size:11.5px;">Original demo rules are shown separately; they are not included in the 11 placeholder rows.</p>
              <div class="table-wrap" style="margin-top:8px;">
                <table class="data-table">
                  <thead><tr><th>Priority</th><th>Rule Name</th><th>Type</th><th>Match Criteria</th><th>Status</th><th>Notes</th></tr></thead>
                  <tbody>
                    ${wf.rules.map((r, i) => `<tr>
                      <td class="num">${r.pri}</td>
                      <td><strong>${esc(r.name)}</strong></td>
                      <td>${esc(r.type)}</td>
                      <td class="mono">${esc(r.match)}</td>
                      <td><label class="switch"><input type="checkbox" ${r.on ? 'checked' : ''} onchange="window.CRFX.state.workflows.rules[${i}].on=this.checked;window.CRFX.toast('Updated rule')"><span class="switch-track"></span></label></td>
                      <td class="muted">${esc(r.note)}</td>
                    </tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          ` : ''}

                              ${wf.tab === 'builder' ? `
            ${wf.view === 'list' ? `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <div class="muted" style="font-size:12.5px;">共 ${wf.flows.length} 條 workflow — 㩒 Edit 入 Editor；draft 要 Publish 先會行，published 先開得啟停。</div>
              <div style="display:flex;gap:8px;">
                <button class="btn" onclick="window.CRFX.state.workflows.view='templates';window.CRFX.renderScreen()">Browse Templates</button>
                <button class="btn btn-primary" onclick="window.CRFX.state.workflows.addMenu=true;window.CRFX.renderScreen()">+ Add Workflow</button>
              </div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;">
              <input class="search-input" style="width:260px;" placeholder="搜尋 workflow 名…" value="${wf.listQ || ''}" oninput="window.WFED.listSearch(this.value)">
              <select class="search-input" style="width:150px;" onchange="window.WFED.listStatus(this.value)">${['All', 'draft', 'published', 'disabled'].map(o => `<option value="${o}" ${(wf.listStatus || 'All') === o ? 'selected' : ''}>${o === 'All' ? '全部狀態' : o}</option>`).join('')}</select>
              <span class="muted" id="wfListCount" style="font-size:12px;">顯示 ${window.WFED.listFiltered(wf).length} / ${wf.flows.length}</span>
              <span style="flex:1"></span>
              <button class="btn btn-sm" onclick="window.WFED.listPage(-1)">← 上一頁</button>
              <span class="muted" id="wfPgInfo" style="font-size:12px;">${window.WFED.listPageInfo(wf)}</span>
              <button class="btn btn-sm" onclick="window.WFED.listPage(1)">下一頁 →</button>
            </div>
            <div class="table-wrap"><table class="data-table wf-list">
              <thead><tr><th>Status</th><th>Name</th><th>Version</th><th>Last Published By</th><th>Last Published</th><th>Created By</th><th>Date Created</th><th>Enabled</th><th>Actions</th></tr></thead>
              <tbody id="wfListBody">${window.WFED.listRowsHtml(wf)}</tbody>
            </table></div>` : ''}
            ${wf.view === 'templates' ? `
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
              <button class="btn btn-sm" onclick="window.WFED.toList()">← Workflow Listing</button>
              <strong style="font-size:14px;">Browse Workflow Templates</strong><span class="muted" style="font-size:12px;">37 條範本 · 㩒卡入詳情</span>
              <span style="flex:1"></span>
              <input class="search-input" id="wfTplSearch" style="width:260px;" placeholder="Search templates..." value="${wf.tplSearch}" oninput="window.WFED.setSearch(this.value)">
            </div>
            <div style="display:grid;grid-template-columns:200px 1fr;gap:12px;align-items:start;">
              <div class="card" style="padding:10px;">
                ${TPLCATS.map(c => `<div style="padding:7px 9px;border-radius:8px;cursor:pointer;font-size:12.5px;${wf.tplCat === c ? 'background:#eef2fb;font-weight:700;' : ''}" onclick="window.WFED.setCat('${c}')">${c}</div>`).join('')}
              </div>
              <div id="wfTplGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;">${window.WFED.gridHtml(wf)}</div>
            </div>` : ''}
            ${wf.view === 'detail' && wf.tplSel ? `
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
              <button class="btn btn-sm" onclick="window.CRFX.state.workflows.view='templates';window.CRFX.renderScreen()">← Templates</button>
              <strong style="font-size:14px;">${wf.tplSel}</strong>
              <span class="pill" style="${tplMeta(wf.tplSel).tier === 'GA' ? 'background:#e7f6ee;color:#14663f;' : tplMeta(wf.tplSel).tier === 'GATED' ? 'background:#fdf3e0;color:#7a5410;' : 'background:#fdeeee;color:#8f2b2b;'}">${tplMeta(wf.tplSel).tier}</span>
              <span style="flex:1"></span>
              <button class="btn btn-primary" onclick="window.WFED.useTemplate('${wf.tplSel.replace(/'/g, "\\'")}')">Use Template</button>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1.1fr;gap:12px;align-items:start;">
              <div class="card">
                <p style="margin-top:0;font-size:13px;">${tplMeta(wf.tplSel).desc}</p>
                <h2 class="card-title" style="margin:12px 0 6px;">Benefits</h2>
                <ul style="margin:0;padding-left:18px;font-size:12.5px;">${tplMeta(wf.tplSel).benefits.map(b => `<li style="margin-bottom:4px;">${b}</li>`).join('')}</ul>
                <h2 class="card-title" style="margin:12px 0 6px;">How It Works</h2>
                <ol style="margin:0;padding-left:18px;font-size:12.5px;">${(tplMeta(wf.tplSel).how || ['Workflow starts on: ' + tplMeta(wf.tplSel).trigger + '.'].concat(tplMeta(wf.tplSel).steps.map(s => 'Step: ' + s + '.'))).map(h => `<li style="margin-bottom:4px;">${h}</li>`).join('')}</ol>
                ${tplMeta(wf.tplSel).requires ? `<div class="notice-bar" style="background:#fdf3e0;color:#7a5410;margin-top:12px;">⚠️ ${tplMeta(wf.tplSel).requires}</div>` : ''}
                <div class="muted" style="font-size:11.5px;margin-top:10px;">Category: ${tplMeta(wf.tplSel).cat} · Trigger: ${tplMeta(wf.tplSel).trigger}</div>
              </div>
              <div class="card">
                <h2 class="card-title" style="margin-bottom:8px;">Fixed Flow Preview（唯讀）</h2>
                <div class="canvas-bg" style="padding:14px;border-radius:8px;">
                  ${[tplMeta(wf.tplSel).trigger].concat(tplMeta(wf.tplSel).steps).map((s, i) => `${i ? '<div class="wf-connector"></div>' : ''}<div class="wf-node" style="pointer-events:none;"><span class="pill">${i === 0 ? 'Trigger' : 'Step'}</span><div style="font-weight:700;margin-top:4px;">${s}</div></div>`).join('')}
                </div>
                <div class="muted" style="font-size:11.5px;margin-top:8px;">Steps: ${tplMeta(wf.tplSel).steps.length} / 100 · 預覽唯讀 — Use Template 之後先可以改</div>
              </div>
            </div>` : ''}
                        ${wf.view === 'editor' ? `
            <div style="display:flex;flex-direction:column;height:calc(100vh - 235px);min-height:560px;border:1px solid var(--border);border-radius:12px;overflow:hidden;background:var(--bg-surface);position:relative;">
              <div style="height:56px;flex:none;display:flex;align-items:center;gap:10px;padding:0 14px;border-bottom:1px solid var(--border);background:var(--bg-surface);">
                <button class="btn btn-sm" onclick="window.WFED.toList()">← Workflow Listing</button>
                <input value="${ed.flowName}" oninput="window.WFED.rename(this.value)" style="border:none;background:transparent;font-weight:700;font-size:14px;width:230px;outline:none;color:var(--text);">
                <span class="pill">${ed.status} · v${ed.version}</span>
                <span class="pill" id="wfSaveChip" style="${ed.saveState === 'CLEAN_SAVED' ? 'background:#e7f6ee;color:#14663f;' : ed.saveState === 'SAVE_ERROR' ? 'background:#fdeeee;color:#8f2b2b;' : 'background:#fdf3e0;color:#7a5410;'}">${ed.saveState}</span>
                <span style="flex:1"></span>
                <span class="muted" style="font-size:10.5px;opacity:.7;">Last updated: ${ed.lastUpd}</span>
                <button class="btn btn-sm" id="wfValBtn" style="border-color:transparent;background:transparent;color:var(--text-muted);font-weight:400;" onclick="window.WFED.toggleVal()">Validator ${wfErrs.length ? `<span style="display:inline-block;background:#d64545;color:#fff;border-radius:50%;min-width:14px;height:14px;line-height:14px;font-size:10px;text-align:center;font-weight:700;padding:0 2px;">!${wfErrs.length}</span>` : '<span style="color:#14663f;font-weight:700;">✓</span>'}</button>
                <button class="btn" onclick="window.WFED.save()">Save</button>
                <button class="btn" onclick="window.WFED.test()">Test</button>
                <button class="btn btn-primary" id="wfPubBtn" ${wfErrs.length ? 'disabled' : ''} onclick="window.WFED.openPublish()">Publish${wfErrs.length ? ` <span style="display:inline-block;background:#d64545;color:#fff;border-radius:50%;width:16px;height:16px;line-height:16px;font-size:11px;text-align:center;font-weight:700;">!${wfErrs.length}</span>` : ''}</button>
              </div>
              ${ed.saveState === 'SAVE_ERROR' ? `<div class="notice-bar" style="flex:none;background:#fdeeee;border-bottom:1px solid #f2c1c1;color:#8f2b2b;border-radius:0;"><span>⛔ <strong>409 Conflict</strong> — server 已係 v${ed.server}，你手上 base_version = v${ed.base}。唔會靜默覆寫。</span><button class="btn btn-sm" onclick="window.WFED.reload()">載入最新版（放棄本地未存改動）</button></div>` : ''}
              <div style="flex:1;display:flex;min-height:0;">
                <div class="canvas-bg" style="flex:1;overflow:auto;position:relative;">
                  <div style="position:sticky;top:8px;margin-left:8px;z-index:5;display:inline-flex;gap:0;align-items:center;background:var(--bg-surface);border:1px solid var(--border);border-radius:20px;padding:1px 4px;box-shadow:0 1px 3px rgba(16,24,40,.06);">
                    <button class="btn btn-sm" style="border:none;background:transparent;height:20px;padding:0 6px;" onclick="window.WFED.zoomBy(0.1)">+</button>
                    <button class="btn btn-sm" style="border:none;background:transparent;height:20px;padding:0 6px;" onclick="window.WFED.zoomBy(-0.1)">−</button>
                    <button class="btn btn-sm" style="border:none;background:transparent;height:20px;padding:0 6px;font-size:10.5px;" onclick="window.WFED.zoomFit()">Fit</button>
                    <span class="muted" style="font-size:10.5px;padding:0 3px;">${Math.round(ed.zoom * 100)}%</span>
                  </div>
                  <div style="width:330px;margin:8px auto 34px;transform:scale(${ed.zoom});transform-origin:top center;">
                    ${ed.nodes.map((n, i) => `${i ? window.WFED.connHtml(wf, ed.nodes[i - 1], i - 1) : ''}<div class="wf-node-wrap">${n.kind !== 'trigger' ? `<div class="wf-node-tools"><button title="Duplicate" onclick="event.stopPropagation();window.WFED.duplicateNode('${n.id}')">❐</button><button class="danger" title="Delete" onclick="event.stopPropagation();window.WFED.deleteNode('${n.id}')">🗑</button></div>` : ''}<div id="wfn-${n.id}" class="wf-node ${wf.selectedNode === n.id ? 'active' : ''}" style="padding:10px 12px;${n.removed ? 'opacity:.45;' : ''}${window.WFED.nodeErr(wf, n).length ? 'border:1.5px solid #d64545;' : ''}" onclick="window.CRFX.state.workflows.selectedNode='${n.id}';window.CRFX.renderScreen()"><div style="display:flex;justify-content:space-between;align-items:center;"><span class="pill" style="font-size:10px;padding:1px 7px;">${n.pill}</span><span class="pill" style="font-size:10px;padding:1px 7px;${n.tier === 'GA' ? 'background:#e7f6ee;color:#14663f;' : n.tier === 'GATED' ? 'background:#fdf3e0;color:#7a5410;' : 'background:#fdeeee;color:#8f2b2b;'}">${n.tier}</span></div><div style="font-weight:700;font-size:13.5px;margin-top:4px;">${n.label} <span title="${window.WFED.nodeDesc(n)}" style="cursor:help;color:var(--text-muted);font-weight:400;font-size:12px;">?</span>${n.removed ? '（已移除）' : ''}</div><div class="muted" id="wfns-${n.id}" style="font-size:11.5px;">${n.kind === 'assign' ? (n.config.team ? '→ ' + n.config.team + '（' + (n.config.strategy === 'least_open' ? 'Least Open' : 'Round Robin') + '）' : 'Select team（未綁定）') : n.kind === 'wait' ? '等候 ' + (n.config.hours === '' ? '—' : n.config.hours) + ' 小時' : n.kind === 'http' ? 'GATED — 執行未開' : (n.sub || '')}</div><div id="wfne-${n.id}" style="color:#d64545;font-size:11px;margin-top:3px;${window.WFED.nodeErr(wf, n).length ? '' : 'display:none;'}">${window.WFED.nodeErr(wf, n).length ? '⚠ ' + window.WFED.nodeErr(wf, n).join('、') : ''}</div></div></div>`).join('')}
                    ${window.WFED.connHtml(wf, ed.nodes[ed.nodes.length - 1], ed.nodes.length - 1)}
                  </div>
                  <div style="position:sticky;bottom:8px;margin-left:8px;z-index:5;display:inline-block;background:var(--bg-surface);border:1px solid var(--border);border-radius:20px;padding:2px 10px;font-size:11px;" class="muted">Steps: ${Math.max(0, ed.nodes.length - 1)} / 200</div>
                </div>
                <div style="width:360px;flex:none;border-left:1px solid var(--border);background:var(--bg-surface);overflow:auto;padding:14px;">
                  ${(() => { const n = ed.nodes.find(x => x.id === wf.selectedNode);
                    if (!n) return `<h2 class="card-title" style="margin-bottom:8px;">Workflow 概覽</h2>
                      <div style="font-size:12.5px;display:flex;flex-direction:column;gap:5px;">
                        <div style="display:flex;justify-content:space-between;"><span class="muted">名稱</span><strong>${ed.flowName}</strong></div>
                        <div style="display:flex;justify-content:space-between;"><span class="muted">狀態</span><strong>${ed.status} · v${ed.version}</strong></div>
                        <div style="display:flex;justify-content:space-between;"><span class="muted">節點數</span><strong>${ed.nodes.length} 步（上限 200）</strong></div>
                        <div style="display:flex;justify-content:space-between;"><span class="muted">Trigger</span><strong>${(ed.nodes[0] || {}).label || '—'}</strong></div>
                      </div>
                      <h2 class="card-title" style="margin:14px 0 6px;">Validator 摘要</h2>
                      ${wfV.items.map(it => `<div class="notice-bar" style="${it.level === 'err' ? 'background:#fdeeee;color:#8f2b2b;' : 'background:#fdf3e0;color:#7a5410;'}margin-bottom:6px;${it.id ? 'cursor:pointer;' : ''}" ${it.id ? `onclick="window.WFED.focusNode('${it.id}')"` : ''}>${it.level === 'err' ? '⛔' : '⚠️'} ${it.msg}</div>`).join('')}
                      ${ed.audit.length ? `<h2 class="card-title" style="margin:12px 0 6px;">Publish 審計紀錄</h2>` + ed.audit.map(a => `<div style="font-size:12px;border-bottom:1px solid var(--border);padding:5px 0;"><strong>v${a.from} → v${a.to}</strong> · ${a.when} · ${a.actor}<div class="muted" style="font-size:11px;">reason：${a.reason}｜before ${a.bh} → after ${a.ah}｜validation：${a.val}</div></div>`).join('') : ''}
                      <p class="muted" style="font-size:11.5px;">㩒畫布上任何節點，喺呢度即時改設定；㩒連線上嘅 + 加新節點。</p>`;
                    const ICON = { trigger: 'T', assign: 'A', send_message: 'M', send_template: 'M', wait: 'W', http: 'H', ask: 'Q', branch: 'B', open_conv: 'O', close_conv: 'C', comment: 'N', tag: 'L', generic: 'S' };
                    const D = window.WFED.nodeDesc(n);
                    const effTier = n.kind === 'trigger' && n.config.event ? window.WFED.trigMeta(n.config.event).tier : n.tier;
                    const sec = t => `<label style="font-size:12px;color:var(--text-muted);display:block;">${t}</label>`;
                    let form = ''; let adv = '';
                    if (n.removed) form = `<div style="font-size:12.5px;">呢個節點 <strong>已移除</strong> — 唔入 Publish／Dry-Run。</div>`;
                    else if (n.kind === 'trigger') { const T = window.WFED.trigMeta(n.config.event || 'conversation_opened'); const vars = window.WFED.trigVars(n.config.event || 'conversation_opened');
                      form = `${sec('Trigger Event')}<select class="search-input" style="width:100%;margin:4px 0 6px;" onchange="window.WFED.setTrigEvent('${n.id}', this.value)">${window.WFED.trigOptions().map(o => `<option value="${o.value}" ${n.config.event === o.value ? 'selected' : ''}>${o.label}${o.badge ? ' · ' + o.badge : ''}</option>`).join('')}</select>
                      <div class="muted" style="font-size:11.5px;">${T.desc}</div>
                      <div style="border:1px solid var(--border);border-radius:10px;margin-top:12px;">
                        <div style="display:flex;justify-content:space-between;padding:8px 10px;cursor:pointer;font-weight:600;font-size:12.5px;" onclick="window.WFED.toggleAcc('cond')"><span>Trigger Conditions</span><span>${ed.acc.cond ? '⌃' : '⌄'}</span></div>
                        ${ed.acc.cond ? `<div style="padding:0 10px 10px;">${(n.config.filters || []).map((f, i) => `<div style="display:flex;gap:5px;margin-bottom:5px;"><select class="search-input" style="flex:1;min-width:0;" onchange="window.WFED.setFilter('${n.id}', ${i}, 'category', this.value)"><option value="">Select category</option><option value="source" ${f.category === 'source' ? 'selected' : ''}>Source</option><option value="channel" ${f.category === 'channel' ? 'selected' : ''}>Channel</option></select><select class="search-input" style="flex:1;min-width:0;" onchange="window.WFED.setFilter('${n.id}', ${i}, 'operator', this.value)"><option value="is_equal_to" ${f.operator === 'is_equal_to' ? 'selected' : ''}>is equal to</option><option value="is_not_equal_to" ${f.operator === 'is_not_equal_to' ? 'selected' : ''}>is not equal to</option></select><button class="btn btn-sm" onclick="window.WFED.delFilter('${n.id}', ${i})">✕</button></div>`).join('')}<button class="btn btn-sm" onclick="window.WFED.addFilter('${n.id}')">+ Add filter</button></div>` : ''}
                      </div>
                      <div style="border:1px solid var(--border);border-radius:10px;margin-top:10px;">
                        <div style="display:flex;justify-content:space-between;padding:8px 10px;cursor:pointer;font-weight:600;font-size:12.5px;" onclick="window.WFED.toggleAcc('vars')"><span>Trigger Variables (${vars.length})</span><span>${ed.acc.vars ? '⌃' : '⌄'}</span></div>
                        ${ed.acc.vars ? `<div style="padding:0 10px 10px;"><div class="muted" style="font-size:11.5px;margin-bottom:6px;">Use data about the trigger event in the workflow:</div><div style="display:flex;flex-direction:column;gap:3px;">${vars.map(v => `<span class="mono" style="font-size:11.5px;">${v}</span>`).join('')}</div></div>` : ''}
                      </div>
                      <label style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;font-size:12.5px;"><span>Trigger once per contact</span><input type="checkbox" ${n.config.triggerOnce ? 'checked' : ''} onchange="window.WFED.setOnce('${n.id}', this.checked)"></label>`; }
                    else if (n.kind === 'wait') { form = `${sec('等候時間（小時，必填）')}<input class="search-input" style="width:120px;margin-top:4px;" type="number" min="0" value="${n.config.hours}" oninput="window.WFED.setWait('${n.id}', this.value)"><div class="muted" style="font-size:11.5px;margin-top:6px;">到時行 state.idle 檢查。清空即刻標紅 + 擋 Publish。</div>`;
                      adv = `<label style="display:flex;gap:6px;align-items:center;font-size:12.5px;"><input type="checkbox" checked> 期間有新訊息 → 取消等候</label>`; }
                    else if (n.kind === 'assign') { form = `${sec('Team（必填）')}<select class="search-input" style="width:100%;margin:4px 0 10px;" onchange="window.WFED.setTeam('${n.id}', this.value)"><option value="">Select team</option>${['Support Team', 'Sales Team', 'HK Sales Team'].map(t => `<option value="${t}" ${n.config.team === t ? 'selected' : ''}>${t}</option>`).join('')}</select>${sec('Assignment Strategy')}<select class="search-input" style="width:100%;margin-top:4px;" onchange="window.WFED.setStrat('${n.id}', this.value)"><option value="round_robin" ${n.config.strategy === 'round_robin' ? 'selected' : ''}>Round Robin</option><option value="least_open" ${n.config.strategy === 'least_open' ? 'selected' : ''}>Least Open Contacts</option></select>`;
                      adv = `<label style="display:flex;gap:6px;align-items:center;font-size:12.5px;"><input type="checkbox"> Only assign to online users</label><label style="display:flex;gap:6px;align-items:center;font-size:12.5px;margin-top:6px;"><input type="checkbox"> Only assign to users with fewer than 20 open contacts</label>`; }
                    else if (n.kind === 'send_template' || n.kind === 'send_message') { form = `${sec('Channel')}<select class="search-input" style="width:100%;margin:4px 0 10px;" onchange="window.WFED.setChannel('${n.id}', this.value)">${['Last Interacted Channel', 'WhatsApp', 'Facebook'].map(c => `<option ${n.config.channel === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
                      <div style="border:1px solid var(--border);border-radius:10px;">
                        <div style="display:flex;justify-content:space-between;padding:8px 10px;cursor:pointer;font-weight:600;font-size:12.5px;" onclick="window.WFED.toggleAcc('msg')"><span>Message Content · Default</span><span>${ed.acc.msg ? '⌃' : '⌄'}</span></div>
                        ${ed.acc.msg ? `<div style="padding:0 10px 10px;">${sec('Message Type')}<select class="search-input" style="width:100%;margin:4px 0 8px;" onchange="window.WFED.setMsgType('${n.id}', this.value)"><option ${n.config.msgType === 'Text' ? 'selected' : ''}>Text</option><option ${n.config.msgType === 'Template' ? 'selected' : ''}>Template</option></select><textarea rows="4" style="width:100%;border:1px solid var(--border);border-radius:8px;padding:8px;font-size:12.5px;" placeholder="輸入訊息內容…" oninput="window.WFED.setText('${n.id}', this.value)">${n.config.text || ''}</textarea><div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;">${['$contact.firstname', '$contact.phone', '$conversation.id', '$assignee.firstname'].map(v => `<button class="btn btn-sm" style="font-size:10.5px;" onclick="window.WFED.insertVar('${n.id}', '${v}')">${v === '$contact.firstname' ? '$First Name' : v}</button>`).join('')}</div></div>` : ''}
                      </div>
                      ${(n.config.channelResponses || []).map((cr, i) => `<div style="border:1px solid var(--border);border-radius:10px;padding:10px;margin-top:10px;"><div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:12.5px;">Channel Override: ${cr.channel}</strong><button class="btn btn-sm" onclick="window.WFED.delChanResp('${n.id}', ${i})">移除</button></div><textarea rows="2" style="width:100%;border:1px solid var(--border);border-radius:8px;padding:6px;font-size:12.5px;margin-top:6px;" oninput="window.WFED.setChanText('${n.id}', ${i}, this.value)">${cr.text}</textarea></div>`).join('')}
                      <button class="btn btn-primary" style="margin-top:10px;" onclick="window.WFED.addChanResp('${n.id}')">+ Add Channel Response</button>
                      <label style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;font-size:12.5px;"><span>Add Message Failure Branch</span><input type="checkbox" ${n.config.fb ? 'checked' : ''} onchange="window.WFED.setFb('${n.id}', this.checked)"></label>`; }
                    else if (n.kind === 'http') form = `<div style="font-size:12.5px;display:flex;flex-direction:column;gap:8px;"><div class="notice-bar" style="background:#fdf3e0;color:#7a5410;">GATED — 安全合約已定版（白名單／SSRF／timeout 照凍結版 §7），但執行未開，validator 會擋 Publish。</div>${sec('URL')}<input class="search-input" style="width:100%;" value="${n.config.url || 'https://api.example.com/webhook'}" oninput="window.WFED.setUrl('${n.id}', this.value)"></div>`;
                    else form = `<div style="font-size:12.5px;display:flex;flex-direction:column;gap:8px;"><div class="muted">類型：${n.kind}（${n.tier}）</div>${n.tier !== 'GA' ? `<div class="notice-bar" style="background:#fdf3e0;color:#7a5410;">${n.tier} — 執行／integration 未開，validator 會擋 Publish。</div>` : ''}</div>`;
                    const advHtml = adv ? `<div style="border-top:1px solid var(--border);margin-top:14px;padding-top:10px;"><div style="display:flex;justify-content:space-between;cursor:pointer;font-size:12.5px;font-weight:600;" onclick="window.WFED.toggleAdv()"><span>Advanced Settings</span><span>${ed.advOpen ? '▾' : '▸'}</span></div>${ed.advOpen ? `<div style="margin-top:8px;">${adv}</div>` : ''}</div>` : '';
                    return `<div style="display:flex;gap:10px;align-items:flex-start;">
                      <div style="width:34px;height:34px;flex:none;border-radius:9px;background:#eef2fb;color:#2f72f6;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;">${ICON[n.kind] || 'S'}</div>
                      <div style="flex:1;"><div style="font-weight:700;font-size:13.5px;">${n.label} <span title="${D}" style="cursor:help;color:var(--text-muted);font-weight:400;">?</span></div><div class="muted" style="font-size:11.5px;">${D}</div></div>
                      <span class="pill" style="font-size:10px;padding:1px 7px;${effTier === 'GA' ? 'background:#e7f6ee;color:#14663f;' : effTier === 'GATED' ? 'background:#fdf3e0;color:#7a5410;' : 'background:#fdeeee;color:#8f2b2b;'}">${effTier}</span></div>
                    ${effTier !== 'GA' && n.kind !== 'http' ? `<div class="notice-bar" style="background:#fdf3e0;color:#7a5410;margin-top:10px;">${effTier} — 未就緒，validator 會擋 Publish。</div>` : ''}
                    <div style="margin-top:12px;">${form}</div>
                    ${advHtml}
                    <div style="border-top:1px solid var(--border);margin-top:14px;padding-top:12px;"><div class="muted" style="font-size:11px;margin-bottom:6px;">危險操作</div>${n.kind !== 'trigger' ? `<button class="btn" style="color:#b02a2a;border-color:#e5b4b4;" onclick="window.WFED.deleteNode('${n.id}')">刪除節點</button>` : '<span class="muted" style="font-size:11.5px;">Trigger 唔可以刪</span>'}</div>`; })()}
                </div>
              </div>
              ${ed.valOpen ? `<div style="position:absolute;top:64px;right:14px;width:440px;max-height:62%;overflow:auto;background:var(--bg-surface);border:1px solid var(--border);border-radius:12px;box-shadow:var(--shadow-modal);z-index:60;padding:12px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><strong>Validator — ${wfErrs.length} 個 blocking error · ${wfWarns.length} 個 warning</strong><button class="btn btn-sm" onclick="window.WFED.toggleVal()">✕</button></div>
                ${wfV.items.map(it => `<div class="notice-bar" style="${it.level === 'err' ? 'background:#fdeeee;color:#8f2b2b;' : 'background:#fdf3e0;color:#7a5410;'}margin-bottom:6px;${it.id ? 'cursor:pointer;' : ''}" ${it.id ? `onclick="window.WFED.focusNode('${it.id}')"` : ''}>${it.level === 'err' ? '⛔' : '⚠️'} ${it.msg}${it.id ? ' <span style="text-decoration:underline;">去節點 →</span>' : ''}</div>`).join('')}
              </div>` : ''}
              
            </div>
            <div style="position:fixed;right:14px;bottom:14px;z-index:85;text-align:right;">
              ${ed.debug ? `<div class="card" style="margin-bottom:8px;text-align:left;box-shadow:var(--shadow-modal);"><div style="font-weight:700;font-size:12px;margin-bottom:6px;">Debug（驗收用，平時收起）</div><button class="btn btn-sm" onclick="window.WFED.sim()">模擬：另一邊已存檔（server +1）</button> <button class="btn btn-sm" onclick="window.WFED.reset()">重設編輯器狀態</button></div>` : ''}
              <button class="btn btn-sm" onclick="window.WFED.debug()">${ed.debug ? '收起 Debug' : 'Debug'}</button>
            </div>` : ''}
            ${wf.addMenu ? `<div class="modal-bg open"><div class="modal-card"><div class="modal-hd"><h3>Add Workflow</h3></div><div class="modal-bd">
              <button class="btn" style="text-align:left;" onclick="window.WFED.scratch()"><strong>Start From Scratch</strong><div class="muted" style="font-size:11.5px;">空白 draft，直接入 Editor</div></button>
              <button class="btn" style="text-align:left;" onclick="window.CRFX.state.workflows.addMenu=false;window.WFED.toTemplates()"><strong>Start With A Template</strong><div class="muted" style="font-size:11.5px;">去範本庫揀（37 條）</div></button>
              </div><div class="modal-ft"><button class="btn" onclick="window.CRFX.state.workflows.addMenu=false;window.CRFX.renderScreen()">取消</button></div></div></div>` : ''}
            ${ed.modal === 'publish' ? `<div class="modal-bg open"><div class="modal-card"><div class="modal-hd"><h3>Publish Workflow</h3></div><div class="modal-bd">
              <p class="muted" style="margin:0;">Publish 會即時出新版，舊版唔會俾覆寫。</p>
              <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--border);padding:5px 0;"><span>Workflow</span><strong>${ed.flowName}</strong></div>
              <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--border);padding:5px 0;"><span>版本</span><strong>v${ed.version} → v${ed.version + 1}</strong></div>
              <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--border);padding:5px 0;"><span>節點數</span><strong>${ed.nodes.filter(n => !n.removed).length} 步（上限 200）</strong></div>
              <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--border);padding:5px 0;"><span>Validator</span><strong>PASS（warning ${wfWarns.length} 項，唔擋）</strong></div>
              <label style="font-size:12px;color:var(--text-muted);">更改原因 reason（必填）</label>
              <textarea id="wfReason" rows="3" style="width:100%;border:1px solid var(--border);border-radius:8px;padding:8px;" placeholder="例：首次發佈 Idle follow-up flow" oninput="window.WFED.reason(this.value)">${ed.reason}</textarea>
              <div class="notice-bar" style="background:#fdf3e0;color:#7a5410;">⚠️ 副作用聲明：Rollback 只可以還原 workflow 定義；已經發出嘅訊息、已改嘅聯絡人資料等外部副作用還原唔到。</div>
              </div><div class="modal-ft"><button class="btn" onclick="window.WFED.close()">取消</button><button class="btn btn-primary" id="wfPubConfirm" ${ed.reason.trim() ? '' : 'disabled'} onclick="window.WFED.confirmPublish()">確認 Publish</button></div></div></div>` : ''}
            ${ed.modal === 'leave' ? `<div class="modal-bg open"><div class="modal-card"><div class="modal-hd"><h3>未儲存嘅改動</h3></div><div class="modal-bd"><p style="margin:0;">你有未 Save 嘅改動（DIRTY_UNSAVED）。離開嘅話會冇咗。</p></div><div class="modal-ft"><button class="btn" onclick="window.WFED.close()">留低繼續編輯</button><button class="btn" onclick="window.WFED.leaveDiscard()">唔 Save 直接離開</button><button class="btn btn-primary" onclick="window.WFED.leaveSave()">Save 後離開</button></div></div></div>` : ''}
            ${ed.modal === 'dry' && ed.dry ? `<div class="modal-bg open"><div class="modal-card wide"><div class="modal-hd"><h3>Dry-Run Test — ${ed.flowName}</h3></div><div class="modal-bd">
              ${ed.dry.lines.map(l => `<div style="display:flex;gap:8px;font-size:12.5px;border-bottom:1px solid var(--border);padding:5px 0;"><strong style="min-width:130px;">${l[0]}</strong><span style="flex:1">${l[1]}</span><span class="pill" style="${l[2] === 'OK' ? 'background:#e7f6ee;color:#14663f;' : l[2] === 'WARN' ? 'background:#fdf3e0;color:#7a5410;' : 'background:#fdeeee;color:#8f2b2b;'}">${l[2]}</span></div>`).join('')}
              <h2 class="card-title" style="margin-top:6px;">變數（模擬值）</h2>
              ${ed.dry.vars.map(v => `<div style="display:flex;justify-content:space-between;font-size:12.5px;border-bottom:1px solid var(--border);padding:4px 0;"><span class="mono">${v[0]}</span><strong>${v[1]}</strong></div>`).join('')}
              <p class="muted" style="margin:0;font-size:11.5px;">Dry-Run 唔會真發訊息、唔會真呼叫 HTTP；Wait 係即時模擬。</p>
              </div><div class="modal-ft"><button class="btn btn-primary" onclick="window.WFED.close()">完成</button></div></div></div>` : ''}
          ` : ''}
          ${wf.tab === 'chatbot' ? `
            <div class="grid-2">
              <div class="card">
                <div class="card-head"><h2 class="card-title">Chatbot Node Tree ${fn(82)}</h2><span class="pill">${stLbl('missing')}</span></div>
                <div style="font-size:12px;display:flex;flex-direction:column;gap:6px;">
                  <div style="padding:8px;border:1px solid var(--border);border-radius:6px;"><strong>Root:</strong> Greeting Menu (zh_HK / en)</div>
                  <div style="padding:8px;border:1px solid var(--border);border-radius:6px;margin-left:18px;">&#8627; <strong>Node 1:</strong> Shipping &amp; Pickup FAQ</div>
                  <div style="padding:8px;border:1px solid var(--border);border-radius:6px;margin-left:18px;">&#8627; <strong>Node 2:</strong> FPS Payment Handoff</div>
                  <div style="padding:8px;border:1px solid var(--border);border-radius:6px;margin-left:18px;">&#8627; <strong>Node 3:</strong> Fallback to Agent</div>
                </div>
              </div>
              <div class="card">
                <h2 class="card-title" style="margin-bottom:8px;">Version History</h2>
                <div style="display:flex;flex-direction:column;gap:6px;font-size:12px;">
                  <div class="notice-bar"><strong>v1.4 (Current)</strong><span class="muted">28 Dec 2026 &middot; Samuel Lai</span></div>
                  <div class="notice-bar"><strong>v1.3</strong><span class="muted">21 Dec 2026 &middot; John Lai</span></div>
                  <div class="notice-bar"><strong>v1.2</strong><span class="muted">14 Dec 2026 &middot; Mia Chan</span></div>
                </div>
              </div>
            </div>
          ` : ''}

          ${wf.tab === 'hours' ? `
            <div class="card">
              <div class="card-head">
                <h2 class="card-title">Business Hours Editor ${fn(85)}</h2>
                <label class="switch"><input type="checkbox" ${wf.holidayMode ? 'checked' : ''} onchange="window.CRFX.state.workflows.holidayMode=this.checked;window.CRFX.toast('Holiday mode updated')"><span class="switch-track"></span><span>Holiday Mode</span></label>
              </div>
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${wf.hours.map((h, i) => `
                  <div style="display:grid;grid-template-columns:130px 70px 1fr;align-items:center;gap:10px;padding:8px 10px;border:1px solid var(--border);border-radius:8px;">
                    <strong>${h.day}</strong>
                    <label class="switch"><input type="checkbox" ${h.on ? 'checked' : ''} onchange="window.CRFX.state.workflows.hours[${i}].on=this.checked;window.CRFX.renderScreen()"><span class="switch-track"></span></label>
                    <input class="search-input" style="width:100%;" value="${esc(h.slots)}" oninput="window.CRFX.state.workflows.hours[${i}].slots=this.value" />
                  </div>`).join('')}
              </div>
            </div>
          ` : ''}

          ${wf.tab === 'log' ? `
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr>${window.CRFX_SEED.analyticsReports11[5].cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
                <tbody>${window.CRFX_SEED.analyticsReports11[5].rows.map(r => `<tr>${r.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody>
              </table>
            </div>
          ` : ''}
        </div>
      </div>`;
  };

  /* ---------------- 7. ANALYTICS (11 DISTINCT REPORTS) ---------------- */
  window.CRFX_SCREENS.analytics = function (root) {
    const an = C.state.analytics;
    const reports = window.CRFX_SEED.analyticsReports11;
    const cur = reports.find(r => r.key === an.reportKey) || reports[0];

    root.innerHTML = `
      <div class="split-shell">
        <aside class="bc-status-rail crfx-scroll" style="width:236px;overflow-y:auto;">
          <div style="padding:4px 8px 8px;font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em;">11 Reports</div>
          ${reports.map(r => `<button class="sub-nav-item ${r.key === cur.key ? 'active' : ''}" style="margin:0;width:100%;" onclick="window.CRFX.state.analytics.reportKey='${r.key}';window.CRFX.renderScreen()">
            <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(r.title)}</span>
            ${dot(r.status)}
          </button>`).join('')}
        </aside>

        <section class="page-scroll" style="flex:1;">
          <div class="page-inner wide">
            <div class="page-head">
              <div>
                <p class="page-kicker">ANALYTICS &amp; REPORTS &middot; ${esc(cur.idRef)}</p>
                <h1 class="page-title">${esc(cur.title)}</h1>
                <p class="page-sub">${esc(cur.desc)}</p>
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <label class="switch"><input type="checkbox" ${an.comparePrev ? 'checked' : ''} onchange="window.CRFX.state.analytics.comparePrev=this.checked;window.CRFX.toast('Period comparison toggled')"><span class="switch-track"></span><span>Compare Prev</span></label>
                <button class="btn btn-sm" onclick="window.CRFX.openModal({title:'Weekly Recap Email',bodyHtml:'<div class=notice-bar>Merchant-facing weekly digest email. Status: Not connected (Phase 2).</div>'})">Weekly Recap</button>
                <button class="btn btn-sm btn-primary" onclick="window.CRFX._downloadCurrentReport()">${C.ICONS.download} Download CSV</button>
              </div>
            </div>

            <div class="notice-bar">
              <div style="display:flex;align-items:center;gap:8px;flex:1;">
                <span class="pill">Ask AI</span>
                <input class="search-input" style="flex:1;max-width:400px;" placeholder="Ask about your metrics (e.g. compare last week's replies)..." onkeydown="if(event.key==='Enter')window.CRFX.toast('AI analytics is not connected')" />
              </div>
              <span class="muted" style="font-size:11.5px;">Status: ${stLbl(cur.status)}</span>
            </div>

            <div class="card">
              <div class="card-head">
                <h2 class="card-title">${esc(cur.title)} Table</h2>
                <button class="btn btn-sm" onclick="window.CRFX._downloadCurrentReport()">${C.ICONS.download} Download</button>
              </div>
              <div class="table-wrap" style="border:none;">
                <table class="data-table">
                  <thead><tr>${cur.cols.map(col => `<th>${esc(col)}</th>`).join('')}</tr></thead>
                  <tbody>${cur.rows.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </div>`;
  };

  /* ---- Shared Core Action Helpers ---- */
  Object.assign(C, {
    _applyInboxDrawer: applyInboxDrawerLayout,
    _setCrmOrderFilter(key, value) {
      const active = document.activeElement;
      const keepFocus = active && active.getAttribute('data-order-filter') === key;
      const cursor = keepFocus ? active.selectionStart : null;
      C.state.contacts.orderFilters[key] = value;
      C.renderScreen();
      if (keepFocus) {
        const input = document.querySelector(`[data-order-filter="${key}"]`);
        if (input) {
          input.focus();
          if (cursor !== null) input.setSelectionRange(cursor, cursor);
        }
      }
    },
    _resetCrmOrderFilters() {
      C.state.contacts.orderFilters = { orderId: '', customer: '', phone: '', channel: 'all', status: 'all' };
      C.renderScreen();
    },
    _sortCrmOrders(key) {
      const sort = C.state.contacts.orderSort;
      if (sort.key === key) sort.direction = sort.direction === 'asc' ? 'desc' : 'asc';
      else { sort.key = key; sort.direction = key === 'placedAt' ? 'desc' : 'asc'; }
      C.renderScreen();
    },
    _toggleProfileSummary() {
      C.state.contacts.summaryHidden = !C.state.contacts.summaryHidden;
      try { localStorage.setItem('crfx.crm.summaryHidden', String(C.state.contacts.summaryHidden)); }
      catch (error) { C.toast('Could not save Summary Rail preference'); }
      C.renderScreen();
    },
    _setProfileOrderSearch(value) {
      const input = document.activeElement;
      const cursor = input && input.selectionStart;
      C.state.contacts.orderSearch = value;
      C.renderScreen();
      const next = document.querySelector('[data-profile-order-search]');
      if (next) {
        next.focus();
        if (cursor !== null) next.setSelectionRange(cursor, cursor);
      }
    },
    _openEditProfile() {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      if (!contact?.crmProfile?.isTest) return C.toast('Profile editing API pending');
      C.state.contacts.profileTab = 'profile';
      C.renderScreen();
      C.toast('Edit the demo profile fields and save your changes');
    },
    _openAddProfileNote() {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      if (!contact?.crmProfile?.isTest) return C.toast('Internal notes API pending');
      C.state.contacts.profileTab = 'timeline';
      C.renderScreen();
      window.requestAnimationFrame(() => document.querySelector('.crm-timeline-composer textarea')?.focus());
    },
    _saveProfileNote() {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      const note = (C.state.contacts.timelineNoteDraft || '').trim();
      if (!contact?.crmProfile?.isTest) return C.toast('Internal notes API pending');
      if (!note) return C.toast('Enter a note before saving');
      contact.messages.push({ type: 'note', author: 'Sample Agent 1', text: note, time: new Date().toISOString() });
      C.state.contacts.timelineNoteDraft = '';
      C.renderScreen();
      C.toast('Demo note added to timeline');
    },
    _updateProfileField(field, value) {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      if (!contact?.crmProfile?.isTest) return C.toast('Profile update API pending');
      const profile = contact.crmProfile;
      const fieldMap = {
        'Display name': ['contact', 'name'], 'Chinese name': ['profile', 'chineseName'],
        Phone: ['contact', 'phone'], Email: ['contact', 'email'], Country: ['contact', 'country'],
        Language: ['contact', 'language'], Birthday: ['profile', 'birthday'], Gender: ['profile', 'gender'],
        Lifecycle: ['contact', 'stage'], Owner: ['contact', 'assignee'], Store: ['profile', 'storeName'],
        Joined: ['profile', 'joinedAt'], stage: ['contact', 'stage'], assignee: ['contact', 'assignee']
      };
      const mapping = fieldMap[field];
      if (!mapping) return C.toast('Unsupported profile field');
      if (mapping[0] === 'contact') contact[mapping[1]] = value;
      else profile[mapping[1]] = value;
      if (field === 'assignee' || field === 'Owner') profile.owner = value;
      if (field === 'Display name') contact.initials = value.trim().split(/\s+/).slice(0, 2).map(part => part[0] || '').join('').toUpperCase();
      C.renderScreen();
      C.toast('Demo profile updated locally');
    },
    _saveProfileFields() {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      if (!contact?.crmProfile?.isTest) return C.toast('Profile update API pending');
      const fieldMap = {
        'Display name': ['contact', 'name'], 'Chinese name': ['profile', 'chineseName'],
        Phone: ['contact', 'phone'], Email: ['contact', 'email'], Country: ['contact', 'country'],
        Language: ['contact', 'language'], Birthday: ['profile', 'birthday'], Gender: ['profile', 'gender'],
        Lifecycle: ['contact', 'stage'], Owner: ['contact', 'assignee'], Store: ['profile', 'storeName'],
        Joined: ['profile', 'joinedAt']
      };
      document.querySelectorAll('[data-profile-field]').forEach(input => {
        const mapping = fieldMap[input.getAttribute('data-profile-field')];
        if (!mapping) return;
        if (mapping[0] === 'contact') contact[mapping[1]] = input.value;
        else contact.crmProfile[mapping[1]] = input.value;
        if (mapping[1] === 'assignee') contact.crmProfile.owner = input.value;
      });
      contact.initials = contact.name.trim().split(/\s+/).slice(0, 2).map(part => part[0] || '').join('').toUpperCase();
      C.renderScreen();
      C.toast('Demo profile fields saved locally');
    },
    _copyProfileFields() {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      if (!contact) return C.toast('Contact is not available');
      const fields = contact.crmProfile?.customFields || [];
      if (!fields.length) return C.toast('Custom fields are API pending');
      const text = fields.map(field => `${field.label}: ${field.value == null ? '—' : field.value}`).join('\n');
      if (!navigator.clipboard?.writeText) return C.toast('Clipboard is not available');
      navigator.clipboard.writeText(text).then(() => C.toast('Custom fields copied')).catch(() => C.toast('Could not copy custom fields'));
    },
    _removeProfileTag(tag) {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      if (!contact?.crmProfile?.isTest) return C.toast('Tag editing API pending');
      contact.tags = contact.tags.filter(item => item !== tag);
      C.renderScreen();
    },
    _addProfileTag() {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      const tag = (C.state.contacts.profileTagDraft || '').trim();
      if (!contact?.crmProfile?.isTest) return C.toast('Tag editing API pending');
      if (!tag) return C.toast('Enter a tag');
      if (!contact.tags.includes(tag)) contact.tags.push(tag);
      C.state.contacts.profileTagDraft = '';
      C.renderScreen();
    },
    _openAdjustPoints() {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      if (!contact?.crmProfile?.loyalty?.isFixture) return C.toast('Points adjustment API pending');
      C.openModal({
        title: 'Adjust Demo Points',
        bodyHtml: '<div class="notice-bar info">Demo / Mock fixture only. This does not change production points.</div><div class="field"><label>Type</label><select id="profilePointsType"><option>Adjustment</option><option>Earned</option><option>Redeemed</option><option>Bonus</option></select></div><div class="field"><label>Direction</label><select id="profilePointsDirection"><option value="add">Add</option><option value="deduct">Deduct</option></select></div><div class="field"><label>Points</label><input id="profilePointsAmount" type="number" min="1" step="1" placeholder="e.g. 50" /></div><div class="field"><label>Reason</label><input id="profilePointsReason" placeholder="Reason for this adjustment" /></div>',
        footHtml: '<button class="btn" onclick="window.CRFX.closeModal()">Cancel</button><button class="btn btn-primary" onclick="window.CRFX._applyPointsAdjustment()">Apply</button>'
      });
    },
    _applyPointsAdjustment() {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      const loyalty = contact?.crmProfile?.loyalty;
      if (!loyalty?.isFixture) return C.toast('Points adjustment API pending');
      const amount = Number(document.getElementById('profilePointsAmount')?.value);
      const type = document.getElementById('profilePointsType')?.value || 'Adjustment';
      const reason = (document.getElementById('profilePointsReason')?.value || '').trim();
      if (!Number.isInteger(amount) || amount <= 0) return C.toast('Enter a positive whole number of points');
      const direction = document.getElementById('profilePointsDirection')?.value || 'add';
      const delta = type === 'Redeemed' || direction === 'deduct' ? -amount : amount;
      if (loyalty.points + delta < 0) return C.toast('Points balance cannot be negative');
      loyalty.points += delta;
      loyalty.pointsToNextTier = Math.max(0, 1000 - loyalty.points);
      loyalty.ledger.unshift({ id: `lp-${Date.now()}`, date: new Date().toISOString().slice(0, 10), type, description: reason || 'Manual demo adjustment', points: delta });
      C.closeModal();
      C.renderScreen();
      C.toast('Demo points balance updated');
    },
    _toggleProfileOrder(orderId) {
      const ids = C.state.contacts.expandedOrderIds;
      C.state.contacts.expandedOrderIds = ids.includes(orderId)
        ? ids.filter(id => id !== orderId)
        : ids.concat(orderId);
      C.renderScreen();
    },
    _toggleProfileSurvey(surveyId) {
      const ids = C.state.contacts.expandedSurveyIds || [];
      C.state.contacts.expandedSurveyIds = ids.includes(surveyId)
        ? ids.filter(id => id !== surveyId)
        : ids.concat(surveyId);
      C.renderScreen();
    },
    _setProfileConsent(channelType, value) {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      const channel = contact?.crmProfile?.channels?.find(item => item.channel === channelType);
      if (!contact?.crmProfile?.isTest || !channel) return C.toast('Consent update API pending');
      if (!['opted_in', 'opted_out'].includes(value)) return C.toast('Invalid consent value');
      channel.marketingConsent = value;
      channel.consentUpdatedAt = new Date().toISOString();
      if (!Array.isArray(contact.crmProfile.consentAudit)) contact.crmProfile.consentAudit = [];
      const label = { whatsapp: 'WhatsApp', instagram: 'Instagram', facebook: 'Facebook', email: 'Email', sms: 'SMS', phone: 'Phone' }[channelType] || channelType;
      contact.crmProfile.consentAudit.unshift({ at: channel.consentUpdatedAt, channel: label, action: value === 'opted_in' ? 'Opted in' : 'Opted out', source: 'Local demo fixture' });
      C.renderScreen();
      C.toast(`${label} consent updated locally`);
    },
    _toggleProfileConsent(channelType) {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      if (!contact?.crmProfile?.isTest || !contact?.crmProfile?.channels) return C.toast('Consent fixture is not available');
      const channel = contact.crmProfile.channels.find(item => item.channel === channelType);
      if (!channel) return C.toast('Consent fixture is not available');
      C._setProfileConsent(channelType, channel.marketingConsent === 'opted_in' ? 'opted_out' : 'opted_in');
    },
    _setProfileDefault(addressId, kind) {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      if (!contact?.crmProfile?.isTest || !Array.isArray(contact.crmProfile.addresses)) return C.toast('Address update API pending');
      contact.crmProfile.addresses.forEach(address => {
        if (kind === 'billing') address.isBillingDefault = address.id === addressId;
        else address.isDefault = address.id === addressId;
      });
      C.renderScreen();
      C.toast('Default address updated locally');
    },
    _editAddress(addressId) { C._openAddAddress(addressId); },
    _openAddAddress(addressId) {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      if (!contact?.crmProfile?.isTest) return C.toast('Address editing API pending');
      const address = contact.crmProfile.addresses.find(item => item.id === addressId) || {};
      C.openModal({
        title: addressId ? 'Edit Saved Address' : 'Add Saved Address',
        bodyHtml: `<div class="crm-address-form-grid">
          ${[['label','Label'],['recipientName','Recipient'],['phone','Phone'],['line1','Address line 1'],['line2','Address line 2'],['district','District'],['city','City'],['region','Region'],['postalCode','Postal code'],['country','Country']].map(([key,label]) => `<div class="field"><label>${label}</label><input id="crmAddress_${key}" value="${esc(address[key] || '')}" /></div>`).join('')}
        </div><div class="field"><label>Type</label><select id="crmAddress_addressType">${['Shipping','Billing','Pickup'].map(value => `<option ${address.addressType === value ? 'selected' : ''}>${value}</option>`).join('')}</select></div>`,
        footHtml: `<button class="btn" onclick="window.CRFX.closeModal()">Cancel</button><button class="btn btn-primary" onclick="window.CRFX._saveProfileAddress('${esc(addressId || '')}')">Save Address</button>`
      });
    },
    _saveProfileAddress(addressId) {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      if (!contact?.crmProfile?.isTest) return C.toast('Address editing API pending');
      const keys = ['label','recipientName','phone','line1','line2','district','city','region','postalCode','country'];
      const values = {};
      keys.forEach(key => { values[key] = (document.getElementById(`crmAddress_${key}`)?.value || '').trim(); });
      values.addressType = document.getElementById('crmAddress_addressType')?.value || 'Shipping';
      if (!values.line1) return C.toast('Address line 1 is required');
      if (addressId) {
        const address = contact.crmProfile.addresses.find(item => item.id === addressId);
        if (!address) return C.toast('Address is no longer available');
        Object.assign(address, values);
      } else {
        contact.crmProfile.addresses.push({ id: `addr-${Date.now()}`, ...values, isDefault: false, isBillingDefault: false });
      }
      C.closeModal();
      C.renderScreen();
      C.toast('Demo address saved locally');
    },
    _deleteAddress(addressId) {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      if (!contact?.crmProfile?.isTest) return C.toast('Address deletion API pending');
      contact.crmProfile.addresses = contact.crmProfile.addresses.filter(address => address.id !== addressId);
      C.renderScreen();
      C.toast('Demo address deleted locally');
    },
    _copyProfileAddress(addressId) {
      const contact = C.getContactById(C.state.contacts.selectedContactId);
      const address = contact?.crmProfile?.addresses?.find(item => item.id === addressId);
      if (!address) return C.toast('Address is not available');
      const text = [address.recipientName || contact.name, address.phone || contact.phone, address.line1, address.line2, address.district, address.city, address.region, address.postalCode, address.country].filter(Boolean).join(', ');
      if (!navigator.clipboard?.writeText) return C.toast('Clipboard is not available');
      navigator.clipboard.writeText(text).then(() => C.toast('Address copied')).catch(() => C.toast('Could not copy address'));
    },
    _copyProfileTracking(trackingNumber) {
      if (!trackingNumber) return C.toast('Tracking number is not available');
      if (!navigator.clipboard?.writeText) return C.toast('Clipboard is not available');
      navigator.clipboard.writeText(trackingNumber).then(() => C.toast('Tracking number copied')).catch(() => C.toast('Could not copy tracking number'));
    },
    _openProfileOrder(contactId, orderId) {
      C.openContactProfile(contactId, 'orders');
      C.state.contacts.expandedOrderIds = [orderId];
      C.state.contacts.selectedOrderId = orderId;
      C.state.contacts.orderDrawerOpen = true;
      C.renderScreen();
    },
    _openCrmOrders(tab, contactId) {
      const contacts = C.state.inbox.conversations;
      const contact = contacts.find(item => item.contactId === contactId);
      C.state.contacts.tab = tab;
      C.state.contacts.orderFilters.customer = contact ? contact.name : '';
      C.state.contacts.orderFilters.orderId = '';
      C.state.contacts.orderFilters.phone = '';
      C.state.contacts.orderFilters.channel = 'all';
      C.state.contacts.orderFilters.status = 'all';
      C.state.contacts.orderDrawerOpen = false;
      C.go('contacts');
    },
    _openCrmOrder(orderId, tab) {
      C.state.contacts.tab = tab === 'order-lookup' ? 'order-lookup' : 'customers-ordered';
      C.state.contacts.selectedOrderId = orderId;
      C.state.contacts.orderDrawerOpen = true;
      C.go('contacts');
    },
    _closeCrmOrder() {
      C.state.contacts.orderDrawerOpen = false;
      C.state.contacts.selectedOrderId = '';
      C.renderScreen();
    },
    _openOrderContact(contactId) {
      const contact = C.state.inbox.conversations.find(item => item.contactId === contactId);
      if (!contact) return C.toast('Contact is not available');
      C.state.inbox.selectedId = contact.id;
      C.state.inbox.listTab = 'chats';
      C.state.inbox.drawerOpen = true;
      C.state.inbox.drawerTab = 'contact';
      applyInboxDrawerLayout();
      C.go('inbox');
    },
    _setIbFilter(t, v) { C.state.inbox.filterType = t; C.state.inbox.filterValue = v; C.renderScreen(); },
    _selectConv(id) {
      C.state.inbox.selectedId = id;
      const c = C.state.inbox.conversations.find(x => x.id === id);
      if (c) c.unread = 0;
      C.renderLeftRail();
      C.renderScreen();
    },
    _toggleIbDrawer(tab) {
      const ib = C.state.inbox;
      if (ib.drawerOpen && ib.drawerTab === tab) { ib.drawerOpen = false; ib.drawerTab = null; }
      else { ib.drawerOpen = true; ib.drawerTab = tab; }
      applyInboxDrawerLayout();
      C.renderScreen();
    },
    _setDrawerMode(m) {
      C.state.inbox.drawerMode = m;
      applyInboxDrawerLayout();
      C.renderScreen();
      C.toast(`Drawer mode -> ${m}`);
    },
    _openInboxNewContact() {
      C.state.inbox.drawerOpen = true;
      C.state.inbox.drawerTab = 'new-contact';
      applyInboxDrawerLayout();
      C.renderScreen();
    },
    _updateConvField(field, val) {
      const c = C.state.inbox.conversations.find(x => x.id === C.state.inbox.selectedId);
      if (!c) return;
      c[field] = val;
      if (field === 'stage' || field === 'assignee') {
        c.messages.push({ type: 'sys', text: `${field === 'stage' ? 'Lifecycle' : 'Assigned'} updated to <strong>${esc(val)}</strong>` });
        c.activities.unshift({ group: field === 'stage' ? 'Lifecycle' : 'Assignment', text: `Updated to ${val}`, time: 'Just now' });
      }
      C.renderScreen();
      C.toast(`Updated ${field} -> ${val}`);
    },
    _addConvTag() {
      const v = (document.getElementById('ibNewTag')?.value || '').trim();
      const c = C.state.inbox.conversations.find(x => x.id === C.state.inbox.selectedId);
      if (v && c && !c.tags.includes(v)) { c.tags.push(v); C.renderScreen(); }
    },
    _removeConvTag(t) {
      const c = C.state.inbox.conversations.find(x => x.id === C.state.inbox.selectedId);
      if (c) { c.tags = c.tags.filter(x => x !== t); C.renderScreen(); }
    },
    _setAssignMode(m) {
      C.state.inbox.assignMode = m;
      C.toast(`Assignment mode -> ${m}`);
    },
    _insertSnippet() {
      const inp = document.getElementById('ibComposer');
      if (inp) inp.value = window.CRFX_SEED.savedReplies[0].text;
    },
    _sendInboxMsg() {
      const inp = document.getElementById('ibComposer');
      const txt = (inp?.value || '').trim();
      if (!txt) return C.toast('Enter a message first');
      const c = C.state.inbox.conversations.find(x => x.id === C.state.inbox.selectedId);
      if (!c) return;
      if (C.state.inbox.noteMode) {
        c.messages.push({ type: 'note', author: 'Samuel Lai', text: txt, time: 'Just now' });
        C.toast('Internal note saved');
      } else {
        c.messages.push({ type: 'out', text: txt, time: 'Just now', status: 'Sent' });
        c.replied = true;
        C.toast('Reply sent');
      }
      C.renderScreen();
    },
    _openAddCustomInbox() {
      C.openModal({
        title: 'Create Custom Inbox',
        bodyHtml: `
          <div class="field"><label>Name</label><input id="ciName" placeholder="e.g. Hot Leads HK" /></div>
          <div class="field"><label>Tag / Keyword Filter</label><input id="ciFilter" placeholder="e.g. vip" /></div>
          <div class="field"><label>Visibility</label><select id="ciVis"><option>Private</option><option>Team</option><option>Public</option></select></div>`,
        footHtml: `<button class="btn" onclick="window.CRFX.closeModal()">Cancel</button><button class="btn btn-primary" onclick="window.CRFX._saveCustomInbox()">Create</button>`
      });
    },
    _saveCustomInbox() {
      const name = (document.getElementById('ciName')?.value || '').trim();
      if (!name) return C.toast('Enter inbox name');
      C.state.inbox.customInboxes.push({ id: 'ci_' + Date.now(), name, filter: (document.getElementById('ciFilter')?.value || '').trim() || 'vip', visibility: document.getElementById('ciVis')?.value || 'Team', unread: 0 });
      C.closeModal(); C.renderScreen(); C.toast(`Created custom inbox "${name}"`);
    },
    _openCloseConvModal() {
      const c = C.state.inbox.conversations.find(x => x.id === C.state.inbox.selectedId);
      if (!c) return;
      if (c.status === 'closed') { c.status = 'open'; C.renderScreen(); return C.toast('Reopened conversation'); }
      C.openModal({
        title: 'Close Conversation',
        bodyHtml: `
          <div class="field"><label>Category</label><select><option>Resolved</option><option>Payment Verified</option><option>Follow-up Later</option></select></div>
          <div class="field"><label>Closing Note</label><textarea placeholder="Summary of resolution..."></textarea></div>
          <div class="notice-bar" style="font-size:11.5px;">AI sentiment is not connected.</div>`,
        footHtml: `<button class="btn" onclick="window.CRFX.closeModal()">Cancel</button><button class="btn btn-primary" onclick="window.CRFX.state.inbox.conversations.find(x=>x.id===window.CRFX.state.inbox.selectedId).status='closed';window.CRFX.closeModal();window.CRFX.renderScreen();window.CRFX.toast('Conversation closed')">Close</button>`
      });
    },
    _openAiAssist() {
      C.openModal({
        title: 'AI Assist Draft',
        bodyHtml: `<div class="notice-bar info">Hi there! Yes, weekend pickup is available Sat–Sun 11:00–20:00 at our Tsim Sha Tsui studio.</div>`,
        footHtml: `<button class="btn" onclick="window.CRFX.closeModal()">Close</button><button class="btn btn-primary" onclick="const i=document.getElementById('ibComposer');if(i)i.value='Hi there! Yes, weekend pickup is available Sat–Sun 11:00–20:00 at our Tsim Sha Tsui studio.';window.CRFX.closeModal()">Insert</button>`
      });
    },
    _openSummarize() {
      C.openModal({
        title: 'Conversation Summary',
        bodyHtml: `<div class="notice-bar">Customer inquired about shipping/pickup &amp; FPS payment verification. Handed off to HK team for dispatch check.</div>`
      });
    },
    _toggleContactSel(id) {
      const arr = C.state.contacts.selectedIds;
      const i = arr.indexOf(id);
      if (i >= 0) arr.splice(i, 1); else arr.push(id);
      C.renderScreen();
    },
    _toggleBlockPhone(p) {
      const arr = C.state.contacts.blockedPhones;
      const i = arr.indexOf(p);
      if (i >= 0) { arr.splice(i, 1); C.toast(`Unblocked ${p}`); }
      else { arr.push(p); C.toast(`Blocked ${p}`); }
      C.renderScreen();
    },
    _openMergeModal() {
      const selected = C.state.contacts.view === 'profile'
        ? C.getContactById(C.state.contacts.selectedContactId)
        : null;
      const c1 = selected || C.state.inbox.conversations[0];
      const c2 = C.state.inbox.conversations.find(contact => contact.id !== c1.id) || C.state.inbox.conversations[1];
      if (!c1 || !c2) return C.toast('Two contacts are required to merge');
      C.openModal({
        title: 'Merge Contacts',
        wide: true,
        bodyHtml: `
          <div class="grid-2">
            <div class="card card-tight"><strong>Primary: ${esc(c1.name)}</strong><div class="muted">${esc(c1.phone)}</div></div>
            <div class="card card-tight"><strong>Duplicate: ${esc(c2.name)}</strong><div class="muted">${esc(c2.phone)}</div></div>
          </div>
          <div class="notice-bar">Keep Primary ID, combine tags &amp; conversation history, archive duplicate record.</div>`,
        footHtml: `<button class="btn" onclick="window.CRFX.closeModal()">Cancel</button><button class="btn btn-primary" onclick="window.CRFX.closeModal();window.CRFX.toast('Contacts merged (demo)')">Confirm Merge</button>`
      });
    },
    _openCsvImportModal() {
      C.openModal({
        title: 'Import Contacts CSV',
        wide: true,
        bodyHtml: `
          <div class="notice-bar">Max 20MB / 200,000 rows. Map CSV columns to contact attributes before import.</div>
          <div class="form-grid-2">
            <div class="field"><label>CSV Column: phone_no</label><select><option>Phone Number</option></select></div>
            <div class="field"><label>CSV Column: full_name</label><select><option>First Name</option></select></div>
          </div>
          <div class="notice-bar" style="justify-content:space-between;">
            <span>Validation preview: 198 valid · 2 invalid phone rows</span>
            <button class="btn btn-sm" onclick="window.CRFX.downloadCsv('import-errors.csv',['Row','Phone','Error'],[['42','12345','Missing dial code'],['109','invalid','Non-numeric']])">${C.ICONS.download} Download errors</button>
          </div>`,
        footHtml: `<button class="btn" onclick="window.CRFX.confirmAction({title:'Discard CSV import?',message:'Mapping changes will be lost.',confirmText:'Discard',danger:true,onConfirm:()=>window.CRFX.closeModal()})">Cancel</button><button class="btn btn-primary" onclick="window.CRFX.closeModal();window.CRFX.toast('CSV import queued (198 rows)')">Start Import</button>`
      });
    },
    _saveBroadcast() {
      const d = C.state.broadcasts.editDraft;
      const id = 'b_' + Date.now();
      C.state.broadcasts.records.unshift({
        id, status: d.schedule === 'Save as Draft' ? 'Draft' : 'Scheduled',
        time: d.schedule === 'Immediate' ? '28 Dec 2026 Now' : d.schedule, day: 28,
        name: d.name || 'Untitled Broadcast', labels: ['promo-dec'], channel: 'WhatsApp',
        segment: d.segment, recipients: 240, totalMsgs: 240, pace: d.pace, sentBy: 'Samuel Lai', deliveries: []
      });
      C.state.broadcasts.view = 'list';
      C.state.broadcasts.selectedId = id;
      C.renderScreen();
      C.toast('Broadcast saved');
    },
    _continueEditBroadcast(id) {
      const r = C.state.broadcasts.records.find(x => x.id === id);
      if (r) {
        C.state.broadcasts.editDraft.name = r.name;
        C.state.broadcasts.editDraft.segment = r.segment;
        C.state.broadcasts.editDraft.pace = r.pace;
      }
      C.state.broadcasts.view = 'edit';
      C.renderScreen();
    },
    _deleteBroadcast(id) {
      C.confirmAction({
        title: 'Delete broadcast?',
        message: 'This broadcast record will be permanently removed.',
        confirmText: 'Delete', danger: true,
        onConfirm: () => {
          C.state.broadcasts.records = C.state.broadcasts.records.filter(r => r.id !== id);
          C.state.broadcasts.selectedId = null;
          C.renderScreen();
          C.toast('Broadcast deleted');
        }
      });
    },
    _createAgentFromTemplate(role) {
      const id = 'a_' + Date.now();
      C.state.ai.agents.unshift({
        id, name: `${role === 'Start from scratch' ? 'Custom' : role} Agent`, role,
        status: 'Draft', enabled: false, desc: `Created from ${role} template.`,
        instructions: `# Role\nYou are the ${role} assistant for CRFX WP Console.`
      });
      C.state.ai.activeAgentId = id;
      C.state.ai.view = 'build';
      C.renderScreen();
      C.toast(`Created ${role} agent draft`);
    },
    _toggleAgentEnable(id, on) {
      const a = C.state.ai.agents.find(x => x.id === id);
      if (a) { a.enabled = on; C.toast(`${a.name} ${on ? 'enabled' : 'disabled'}`); }
    },
    _togglePublishAgent(id) {
      const a = C.state.ai.agents.find(x => x.id === id);
      if (!a) return;
      const pub = a.status !== 'Published';
      C.confirmAction({
        title: pub ? 'Publish AI Agent?' : 'Unpublish AI Agent?',
        message: pub ? `"${a.name}" will become active (live LLM pending #86).` : `"${a.name}" will move back to Draft.`,
        confirmText: pub ? 'Publish' : 'Unpublish',
        onConfirm: () => { a.status = pub ? 'Published' : 'Draft'; a.enabled = pub; C.renderScreen(); C.toast(`${a.name} -> ${a.status}`); }
      });
    },
    _deleteAgent(id) {
      const a = C.state.ai.agents.find(x => x.id === id);
      if (!a) return;
      C.confirmAction({
        title: 'Delete AI Agent?',
        message: `Remove "${a.name}" permanently from this workspace?`,
        confirmText: 'Delete', danger: true,
        onConfirm: () => {
          C.state.ai.agents = C.state.ai.agents.filter(x => x.id !== id);
          C.state.ai.view = 'main';
          C.renderScreen();
          C.toast(`Deleted "${a.name}"`);
        }
      });
    },
    _updateAgentInstructions(v) {
      const a = C.state.ai.agents.find(x => x.id === C.state.ai.activeAgentId);
      if (a) a.instructions = v;
    },
    _openAddKbModal() {
      C.openModal({
        title: 'Add Knowledge Source',
        bodyHtml: `
          <div class="card card-tight">
            <div style="display:flex;justify-content:space-between;align-items:center;"><strong>Upload File (PDF / DOCX / TXT)</strong>${stLbl('live')}</div>
            <div class="muted" style="font-size:11.5px;margin:4px 0 8px;">Max 4.0MB per file.</div>
            <button class="btn btn-sm btn-primary" onclick="window.CRFX.state.ai.kbSources.push({id:'k_'+Date.now(),type:'File',name:'product_prices_2026.pdf',size:'0.9 MB',status:'Indexed',priority:window.CRFX.state.ai.kbSources.length+1});window.CRFX.closeModal();window.CRFX.renderScreen();window.CRFX.toast('Uploaded product_prices_2026.pdf')">Simulate Upload</button>
          </div>
          <div class="card card-tight">
            <div style="display:flex;justify-content:space-between;align-items:center;"><strong>Add Website / Sitemap</strong>${stLbl('missing')}</div>
            <div class="muted" style="font-size:11.5px;margin:4px 0 8px;">Website crawling, sitemap sync, and auto-resync are not connected.</div>
            <div style="display:flex;gap:6px;"><input id="kbUrl" class="search-input" style="flex:1;" placeholder="https://example.com/faq" /><button class="btn btn-sm" onclick="window.CRFX.state.ai.kbSources.push({id:'k_'+Date.now(),type:'Website',name:document.getElementById('kbUrl').value||'https://example.com',size:'—',status:'Not live',priority:window.CRFX.state.ai.kbSources.length+1});window.CRFX.closeModal();window.CRFX.renderScreen();window.CRFX.toast('Added website target (not connected)')">Add Target</button></div>
          </div>`
      });
    },
    _openOptimizeModal() {
      C.openModal({
        title: 'Optimize Instructions',
        wide: true,
        bodyHtml: `<div class="grid-2"><div class="card card-tight"><strong>Before</strong><div class="muted mono" style="margin-top:6px;">Be polite and help customers.</div></div><div class="card card-tight"><strong>After (AI Suggestion)</strong><div class="mono" style="margin-top:6px;">Respond concisely in Traditional Chinese or English. Escalate FPS payment checks to human ops.</div></div></div>`,
        footHtml: `<button class="btn" onclick="window.CRFX.closeModal()">Close</button><button class="btn btn-primary" onclick="window.CRFX.closeModal();window.CRFX.toast('Optimized instructions applied')">Apply</button>`
      });
    },
    _sendAiTest() {
      const inp = document.getElementById('aiTestInput');
      const t = (inp?.value || '').trim();
      if (!t) return;
      C.state.ai.testMessages.push({ from: 'user', text: t });
      C.state.ai.testMessages.push({ from: 'ai', text: 'Thanks for reaching out. This is a demo response; live AI is not connected.', src: 'KB: shipping_policy_hk.pdf' });
      C.renderScreen();
    },
    _downloadCurrentReport() {
      const r = window.CRFX_SEED.analyticsReports11.find(x => x.key === C.state.analytics.reportKey);
      if (r) C.downloadCsv(`crfx-${r.key}.csv`, r.cols, r.rows);
    }
  });
})();
