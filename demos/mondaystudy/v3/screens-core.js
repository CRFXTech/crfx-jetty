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
            <button class="icon-btn" onclick="window.CRFX.requestCloseCreateContact(()=>{window.CRFX.state.inbox.drawerOpen=false;window.CRFX.state.inbox.drawerTab=null;window.CRFX._applyInboxDrawer();window.CRFX.renderScreen();})">&times;</button>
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
            <span class="integration-pill" title="Spec Ref: #155">Not connected</span>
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
      const recentOrders = (window.CRFX_SEED.crmOrders || [])
        .filter(order => order.contactId === activeConv.contactId)
        .sort((a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime())
        .slice(0, 3);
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
              <span class="integration-pill" title="Spec Ref: #124, #181–#183">Demo / Mock data (API pending)</span>
            </div>
            ${recentOrders.length ? recentOrders.map(order => `
              <button class="recent-order-row" onclick="window.CRFX._openCrmOrder('${esc(order.id)}','customers-ordered')">
                <span><strong>${esc(order.orderId)}</strong><small>${esc(new Date(order.placedAt).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}))} · ${esc(order.status)}</small></span>
                <span class="num">${esc(order.currency)} ${Number(order.total).toLocaleString('en-US')}</span>
              </button>`).join('') : '<div class="muted recent-orders-empty">No orders for this contact yet.</div>'}
            <div class="recent-orders-actions">
              <button class="link-btn" onclick="window.CRFX._openCrmOrders('customers-ordered','${esc(activeConv.contactId)}')">View all in CRM</button>
              <button class="link-btn" onclick="window.CRFX._openCrmOrders('order-lookup','${esc(activeConv.contactId)}')">Search orders</button>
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
            <button class="icon-btn" title="Expand queues" onclick="window.CRFX.state.inbox.subCollapsed=false;window.CRFX.renderScreen()">${C.ICONS.chevRight}</button>
            <button class="icon-btn ${ib.filterValue === 'all' ? 'active' : ''}" title="All (${cnt.all})" onclick="window.CRFX._setIbFilter('queue','all')">${C.ICONS.inbox}</button>
            <button class="icon-btn ${ib.filterValue === 'unassigned' ? 'active' : ''}" title="Unassigned (${cnt.unassigned})" onclick="window.CRFX._setIbFilter('queue','unassigned')">${C.ICONS.user}</button>
          </div>
          <div class="inbox-sub-head-full">
            <div style="display:flex;align-items:center;gap:6px;">
              <strong style="font-size:14px;">Inbox</strong>
              <span class="nav-badge">${cnt.all}</span>
            </div>
            <button class="icon-btn" title="Collapse" onclick="window.CRFX.state.inbox.subCollapsed=true;window.CRFX.renderScreen()">${C.ICONS.chevLeft}</button>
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

            <div class="sub-group-title"><span>Team Inbox</span><button class="icon-btn" style="width:18px;height:18px;" onclick="window.CRFX.toast('Team Inbox management in Settings → Teams')">+</button></div>
            <div class="muted" style="padding:2px 12px 6px;font-size:11px;">Coming in a later phase.</div>

            <div class="sub-group-title"><span>Custom Inbox</span><button class="icon-btn" style="width:18px;height:18px;" onclick="window.CRFX._openAddCustomInbox()">+</button></div>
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
              <button class="icon-btn bordered" title="Create Contact" onclick="window.CRFX._openInboxNewContact()">${C.ICONS.userPlus}</button>
              <button class="icon-btn" title="Refresh" onclick="window.CRFX.toast('Inbox synced')">${C.ICONS.refresh}</button>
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
                <button class="icon-btn ${ib.filterDrawerOpen ? 'active' : ''}" title="Advanced filters" onclick="window.CRFX.state.inbox.filterDrawerOpen=!window.CRFX.state.inbox.filterDrawerOpen;window.CRFX.renderScreen()">${C.ICONS.filter}</button>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label class="switch"><input type="checkbox" ${ib.unrepliedOnly ? 'checked' : ''} onchange="window.CRFX.state.inbox.unrepliedOnly=this.checked;window.CRFX.renderScreen()"><span class="switch-track"></span>                <span style="font-size:11px;">Unreplied</span></label>
                <select class="flow-select" style="min-width:0;width:116px;height:24px;" title="Auto/Round-Robin Assign" onchange="window.CRFX._setAssignMode(this.value)">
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
                <button class="icon-btn thread-catalog-trigger" title="Open catalog" aria-label="Open catalog" onclick="window.CRFX.state.catalog.tab='products';window.CRFX.go('catalog')">${C.ICONS.bag}</button>
              </div>
              <div class="thread-actions" role="group" aria-label="Conversation actions">
                <select class="flow-select thread-action-drawer" title="Drawer mode" aria-label="Drawer mode" onchange="window.CRFX._setDrawerMode(this.value)">
                  <option value="auto-collapse-left" ${ib.drawerMode === 'auto-collapse-left' ? 'selected' : ''}>Drawer: auto-collapse-left</option>
                  <option value="overlay" ${ib.drawerMode === 'overlay' ? 'selected' : ''}>Drawer: overlay</option>
                  <option value="push" ${ib.drawerMode === 'push' ? 'selected' : ''}>Drawer: push</option>
                </select>
                <select class="flow-select thread-action-lifecycle" title="Lifecycle" aria-label="Lifecycle" onchange="window.CRFX._updateConvField('stage',this.value)">
                  ${C.state.contacts.lifecycles.map(st => `<option value="${st}" ${activeConv.stage === st ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
                <span class="thread-action-assignee-label">Assign to</span>
                <select class="flow-select thread-action-assignee" title="Assign to" aria-label="Assign to" onchange="window.CRFX._updateConvField('assignee',this.value)">
                  ${['Unassigned', 'Samuel Lai', 'John Lai', 'Mia Chan', 'Jizo Test Agent'].map(a => `<option value="${a}" ${activeConv.assignee === a ? 'selected' : ''}>${a === 'Jizo Test Agent' ? 'Jizo Test' : a}</option>`).join('')}
                </select>
                <button class="btn btn-sm" title="Snooze for 2 hours" onclick="window.CRFX.toast('Snoozed for 2 hours')">Snooze</button>
                <button class="btn btn-sm" title="${activeConv.status === 'closed' ? 'Reopen conversation' : 'Close conversation'}" onclick="window.CRFX._openCloseConvModal()">${activeConv.status === 'closed' ? 'Reopen' : 'Close'}</button>
              </div>
            </div>

            <div class="timeline">
              ${activeConv.messages.map(m => {
                if (m.type === 'date') return `<div class="date-div">${esc(m.text)}</div>`;
                if (m.type === 'sys') return `<div class="sys-event">${m.text}</div>`;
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
                <div style="padding:6px 10px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;">
                  <div style="display:flex;gap:4px;">
                    <button class="icon-btn" title="Snippets (/)" onclick="window.CRFX._insertSnippet()">/</button>
                    <button class="icon-btn" title="Emoji" onclick="document.getElementById('ibComposer').value+=' :)'">${C.ICONS.smile}</button>
                    <button class="icon-btn" title="Voice note — not connected" onclick="window.CRFX.toast('Voice notes are not connected')">${C.ICONS.mic}</button>
                    <button class="icon-btn" title="Attachment" onclick="window.CRFX.toast('Attach file from Files Library')">${C.ICONS.paperclip}</button>
                  </div>
                  <button class="btn btn-primary btn-sm" onclick="window.CRFX._sendInboxMsg()">${ib.noteMode ? 'Save Note' : 'Send'}</button>
                </div>
              </div>
            </div>
          ` : ''}
        </section>

        <!-- 4. Right Drawer -->
        <aside class="right-drawer ${ib.drawerOpen ? '' : 'closed'}">${drawerHtml()}</aside>

        <!-- Pure Icon Right Rail -->
        <div class="drawer-rail" aria-label="Right Drawer Tabs">
          <button class="icon-btn ${ib.drawerOpen && ib.drawerTab === 'contact' ? 'active' : ''}" title="Contact details" onclick="window.CRFX._toggleIbDrawer('contact')">${C.ICONS.user}</button>
          <button class="icon-btn ${ib.drawerOpen && ib.drawerTab === 'calls' ? 'active' : ''}" title="Calls" onclick="window.CRFX._toggleIbDrawer('calls')">${C.ICONS.phone}</button>
          <button class="icon-btn ${ib.drawerOpen && ib.drawerTab === 'history' ? 'active' : ''}" title="History" onclick="window.CRFX._toggleIbDrawer('history')">${C.ICONS.clock}</button>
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
          <span class="integration-pill" title="Spec Ref: #124, #181–#183">Demo / Mock data (API pending)</span>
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
          <button class="icon-btn" aria-label="Close order details" onclick="window.CRFX._closeCrmOrder()">&times;</button>
        </div>
        <div class="order-detail-body">
          <div class="order-detail-badges"><span class="pill">${esc(selectedOrder.status)}</span><span class="integration-pill" title="Spec Ref: #124, #181–#183">Demo / Mock data (API pending)</span></div>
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
                      <td><span class="integration-pill" title="Spec Ref: #103">Not connected</span></td>
                      <td>
                        <button class="link-btn" style="font-size:11.5px;margin-right:8px;" onclick="window.CRFX.state.inbox.selectedId='${c.id}';window.CRFX.go('inbox')">Chat</button>
                        <button class="link-btn" style="font-size:11.5px;margin-right:8px;" onclick="window.CRFX.state.inbox.selectedId='${c.id}';window.CRFX.state.inbox.listTab='chats';window.CRFX.state.inbox.drawerOpen=true;window.CRFX.state.inbox.drawerTab='contact';window.CRFX._applyInboxDrawer();window.CRFX.go('inbox')">Contact details</button>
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
              <span class="integration-pill" title="Spec Ref: #181–#183">Not connected</span>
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

          <div style="flex:1;overflow:auto;padding:16px 18px;">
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
              <button class="icon-btn" onclick="window.CRFX.state.broadcasts.selectedId=null;window.CRFX.renderScreen()">&times;</button>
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
          <div style="flex:1;min-width:0;display:flex;flex-direction:column;overflow:auto;padding:18px 22px;gap:12px;">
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
              <div style="flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px;background:var(--bg-subtle);">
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
            ${[['rules', 'Automation Rules'], ['builder', 'Visual Workflow (19 Steps)'], ['chatbot', 'Chatbot Builder'], ['hours', 'Business Hours'], ['log', 'Execution Log']].map(([k, lbl]) => `<button class="sub-tab ${wf.tab === k ? 'active' : ''}" onclick="window.CRFX.state.workflows.tab='${k}';window.CRFX.renderScreen()">${lbl}</button>`).join('')}
          </div>

          ${wf.tab === 'rules' ? `
            <div class="notice-bar info" style="margin-bottom:10px;">
              <span>WF-1 row definitions and backing are not connected. These rows are structural placeholders.</span>
              <span class="integration-pill" title="Spec Ref: WF-1 row definitions and backing">Integration Pending</span>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>#</th><th>Type</th><th>Rule / Toggle</th><th>Backing</th></tr></thead>
                <tbody>
                  ${wf1Rows.map((r, i) => `<tr>
                    <td class="num">${i + 1}</td>
                    <td>${r.kind}</td>
                    <td><strong>${r.label}</strong><div class="muted" style="font-size:10.5px;">Row definition pending.</div></td>
                    <td><span class="integration-pill" title="Spec Ref: WF-1 row backing">Not connected</span></td>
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
            <div style="display:grid;grid-template-columns:250px 1fr 270px;border:1px solid var(--border);border-radius:12px;overflow:hidden;min-height:460px;background:var(--bg-surface);">
              <div style="border-right:1px solid var(--border);padding:12px;overflow:auto;">
                <div style="font-weight:700;font-size:12px;margin-bottom:8px;">Step Catalog (19 Steps) ${fn(80)}</div>
                ${window.CRFX_SEED.workflowSteps19.map(st => `<div style="padding:6px 8px;border:1px solid var(--border);border-radius:6px;margin-bottom:5px;font-size:11.5px;cursor:pointer;" onclick="window.CRFX.toast('Added step: ${esc(st.name)}')"><strong>${esc(st.name)}</strong><div class="muted" style="font-size:10px;">${esc(st.cat)} &middot; ${esc(st.desc)}</div></div>`).join('')}
              </div>
              <div class="canvas-bg">
                <div class="wf-node ${wf.selectedNode === 'n1' ? 'active' : ''}" onclick="window.CRFX.state.workflows.selectedNode='n1';window.CRFX.renderScreen()"><span class="pill">Trigger</span><div style="font-weight:700;margin-top:4px;">Button Reply (Quick Reply)</div></div>
                <div class="wf-connector"></div>
                <div class="wf-node ${wf.selectedNode === 'n2' ? 'active' : ''}" onclick="window.CRFX.state.workflows.selectedNode='n2';window.CRFX.renderScreen()"><span class="pill">Logic</span><div style="font-weight:700;margin-top:4px;">Wait 2 Hours &rarr; Check Idle</div></div>
                <div class="wf-connector"></div>
                <div class="wf-node ${wf.selectedNode === 'n3' ? 'active' : ''}" onclick="window.CRFX.state.workflows.selectedNode='n3';window.CRFX.renderScreen()"><span class="pill">Action</span><div style="font-weight:700;margin-top:4px;">Send Template #t7</div></div>
                <div class="wf-connector"></div>
                <div class="wf-node ${wf.selectedNode === 'n4' ? 'active' : ''}" onclick="window.CRFX.state.workflows.selectedNode='n4';window.CRFX.renderScreen()"><span class="pill">Developer</span><div style="font-weight:700;margin-top:4px;">HTTP Request ${fn(83)}</div></div>
              </div>
              <div style="border-left:1px solid var(--border);padding:12px;overflow:auto;">
                <div style="font-weight:700;font-size:12px;margin-bottom:8px;">Template Library (37) ${fn(81)}</div>
                ${window.CRFX_SEED.workflowTemplates37.slice(0, 12).map(t => `<div style="padding:6px 8px;border:1px solid var(--border);border-radius:6px;margin-bottom:5px;font-size:11.5px;">${esc(t)}</div>`).join('')}
                <div class="muted" style="font-size:11px;">+ ${window.CRFX_SEED.workflowTemplates37.length - 12} more templates seeded in registry</div>
              </div>
            </div>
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
        <aside class="bc-status-rail" style="width:236px;overflow-y:auto;">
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
                <button class="btn btn-sm" title="Spec Ref: #165" onclick="window.CRFX.openModal({title:'Weekly Recap Email',bodyHtml:'<div class=notice-bar>Merchant-facing weekly digest email. Status: Not connected (Phase 2).</div>'})">Weekly Recap</button>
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
      const c1 = C.state.inbox.conversations[0];
      const c2 = C.state.inbox.conversations[1];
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
