window.WFE = (() => {
  'use strict';

  /* ================================================================
   * 1. Constants & Icons (Inline SVG — zero external dependencies)
   * ================================================================ */
  const MAX_NODES = 200; // Canonical Schema v1 §1/§5: 200 (never hardcode 100)
  const NODE_W = 268;
  const STORAGE_KEY = 'crfx_wf_editor_v1_state';
  const SKELETON_HTML = `<div class="app-shell">
  <!-- Fixed 56px Top Bar -->
  <header class="topbar" id="topbar">
    <div class="topbar-left">
      <button class="btn btn-ghost btn-sm" id="btn-back" title="Back to Workflows">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        <span>Back</span>
      </button>
      <div class="topbar-divider"></div>
      <div class="wf-title-wrap" id="wf-title-wrap"></div>
      <span class="meta-inline mono" id="wf-meta-badge">draft · v2</span>
      <span class="save-chip clean" id="save-chip">Saved</span>
    </div>
    <div class="topbar-right">
      <button class="btn btn-ghost btn-icon" id="btn-undo" title="Undo (Ctrl/Cmd+Z)" aria-label="Undo">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>
      </button>
      <button class="btn btn-ghost btn-icon" id="btn-redo" title="Redo (Ctrl/Cmd+Shift+Z)" aria-label="Redo">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"/></svg>
      </button>
      <span class="meta-inline hide-md tabular" id="last-updated-label">Updated 19:25</span>
      <div class="topbar-divider"></div>
      <button class="btn btn-sm validator-btn is-clean" id="btn-validator" title="Workflow Validator">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <span id="validator-count" class="tabular">OK</span>
      </button>
      <button class="btn btn-sm" id="btn-save">Save</button>
      <button class="btn btn-sm" id="btn-test">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>
        <span>Test</span>
      </button>
      <button class="btn btn-sm btn-primary" id="btn-publish">Publish</button>
    </div>
  </header>

  <!-- 409 Conflict / Save Error Banner -->
  <div class="conflict-banner hidden" id="conflict-banner" role="alert">
    <div class="conflict-banner-msg">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      <span id="conflict-banner-text"></span>
    </div>
    <div class="conflict-banner-actions">
      <button class="btn btn-sm btn-danger" id="btn-sync-latest">載入最新版並同步版本</button>
      <button class="btn btn-sm btn-danger-outline" id="btn-dismiss-error">關閉</button>
    </div>
  </div>

  <!-- Main Area -->
  <div class="workspace">
    <!-- Left Full-Width Canvas -->
    <main class="canvas-stage" id="canvas-stage" aria-label="Workflow Canvas">
      <div class="canvas-world" id="canvas-world">
        <svg class="edge-svg" id="edge-svg" aria-hidden="true">
          <defs>
            <marker id="arrow-default" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#94a3b8"/></marker>
            <marker id="arrow-selected" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#2f72f6"/></marker>
            <marker id="arrow-failure" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#ef4444"/></marker>
            <marker id="arrow-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#15803d"/></marker>
            <marker id="arrow-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#d97706"/></marker>
            <marker id="arrow-blocked" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#dc2626"/></marker>
          </defs>
          <g id="edge-paths-group"></g>
          <path id="connect-preview" class="edge-path preview hidden" d=""></path>
        </svg>
        <div class="node-layer" id="node-layer"></div>
        <div class="edge-overlays" id="edge-overlays"></div>
      </div>

      <!-- Mini-map -->
      <div class="minimap hidden" id="minimap">
        <div class="minimap-head">
          <span>Mini-map</span>
          <span class="mono" id="minimap-count">0/200</span>
        </div>
        <svg class="minimap-svg" id="minimap-svg" viewBox="0 0 196 106"></svg>
      </div>

      <!-- Dry-Run Dock -->
      <div class="dryrun-dock hidden" id="dryrun-dock">
        <div class="dryrun-head">
          <div class="dryrun-title">
            <span>Test Dry-Run Simulator</span>
            <span class="meta-inline mono" id="dryrun-summary"></span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <label style="display:inline-flex;align-items:center;gap:4px;font-size:11px;color:var(--text-muted);cursor:pointer;">
              <input type="checkbox" id="dryrun-fail-toggle" />
              <span>模擬發送失敗</span>
            </label>
            <button class="btn btn-sm" id="dryrun-rerun">Re-run</button>
            <button class="btn btn-sm btn-ghost" id="dryrun-mini" aria-label="Minimize dry-run" title="收細／展開">—</button>
            <button class="btn btn-sm btn-ghost" id="dryrun-close" aria-label="Close dry-run">✕</button>
          </div>
        </div>
        <div class="dryrun-meta">
          <span>聯絡人: <strong>Chan Tai Man</strong></span>
          <span>電話: <span class="mono">+852 911* **11</span></span>
          <span>渠道: <span class="mono">whatsapp</span></span>
          <span class="todo-tag" title="automation_executions retention & PII redaction pending SML">PII/留存: TODO(SML)</span>
        </div>
        <div class="dryrun-list" id="dryrun-list"></div>
        <div id="dryrun-vars"></div>
        <div class="dryrun-foot" style="padding:6px 12px;font-size:11px;color:var(--text-muted);border-top:1px dashed var(--border);">Dry-Run 唔會真發訊息、唔會真呼叫外部 API；Wait 係即時模擬。</div>
      </div>

      <!-- Bottom-left Floating Controls -->
      <div class="canvas-controls" id="canvas-controls">
        <button class="ctrl-btn" id="btn-zoom-out" title="Zoom Out (-)" aria-label="Zoom Out">−</button>
        <span class="zoom-readout" id="zoom-readout">100%</span>
        <button class="ctrl-btn" id="btn-zoom-in" title="Zoom In (+)" aria-label="Zoom In">+</button>
        <div class="ctrl-sep"></div>
        <button class="ctrl-btn" id="btn-fit" title="Fit to View">Fit</button>
        <button class="ctrl-btn" id="btn-layout" title="Auto Arrange Nodes">Layout</button>
        <button class="ctrl-btn" id="btn-wire-style" title="Toggle Curve / Orthogonal wires">Curve</button>
        <button class="ctrl-btn" id="btn-minimap" title="Toggle Mini-map">Map</button>
      </div>
    </main>

    <!-- Right Fixed 380px Inspector Drawer -->
    <aside class="inspector" id="inspector" aria-label="Node Inspector"></aside>
  </div>
</div>

<!-- Collapsed Corner Debug Toggle -->
<button class="btn btn-sm debug-fab" id="btn-debug-toggle" title="Debug & Export Tools">
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/></svg>
  <span>Debug</span>
</button>
<div class="debug-panel hidden" id="debug-panel">
  <div class="fp-head">
    <span>Debug &amp; Schema Tools</span>
    <button class="btn btn-ghost btn-sm" id="btn-debug-close" style="height:22px;padding:0 6px;">✕</button>
  </div>
  <div class="fp-body">
    <div style="display:flex;justify-content:space-between;font-size:11.5px;">
      <span style="color:var(--text-muted);">Capacity Limit</span>
      <span class="mono" id="debug-capacity">0 / 200 nodes</span>
    </div>
    <div style="display:flex;justify-content:space-between;font-size:11.5px;">
      <span style="color:var(--text-muted);">Version / Base</span>
      <span class="mono" id="debug-version">v2 / base v2</span>
    </div>
    <div style="display:flex;flex-direction:column;gap:6px;margin-top:2px;">
      <button class="btn btn-sm btn-danger-outline" id="dbg-sim-409">模擬 409 Conflict (Save Error)</button>
      <button class="btn btn-sm" id="dbg-sim-500">模擬下次 Save 回傳 500</button>
      <button class="btn btn-sm" id="dbg-export-json">檢視 Canonical Schema JSON</button>
      <button class="btn btn-sm" id="dbg-reset-demo">重設為目前 Workflow 種子</button>
    </div>
    <div class="todo-box" style="font-size:11px;">
      <strong>TODO(SML)</strong>: <code>automation_executions</code> 留存期及 PII redaction 未拍板，唔寫死數值。
    </div>
  </div>
</div>

<!-- Popover / Modal / Toast roots -->
<div id="popover-root"></div>
<div id="modal-root"></div>
<div class="toast-wrap" id="toast-wrap"></div>`;

  const ICONS = {
    trigger: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    message: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    ask: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>',
    assign: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    branch: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>',
    field: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    tag: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg>',
    open: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    close: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    comment: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/></svg>',
    jump: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg>',
    clock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    calendar: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    ai: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-1v1a4 4 0 0 1-8 0v-1H7a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4z"/><circle cx="9.5" cy="12" r="1"/><circle cx="14.5" cy="12" r="1"/></svg>',
    http: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    sheet: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/></svg>',
    workflow: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="6" height="6" x="3" y="3" rx="1"/><rect width="6" height="6" x="15" y="3" rx="1"/><rect width="6" height="6" x="9" y="15" rx="1"/><path d="M6 9v2a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9"/><path d="M12 12v3"/></svg>',
    lifecycle: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    end: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="5" y="5" rx="2"/></svg>',
    handoff: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>',
    plus: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    dup: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="13" height="13" x="9" y="9" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    trash: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
    lock: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    chevDown: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    chevRight: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    ads: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>'
  };

  /* ================================================================
   * 2. Canonical Schema v1 Catalog (Frozen 2026-12-31)
   * ================================================================ */
  const TRIGGER_CATALOG = [
    { type: 'event.inbound_message', ui: 'Inbound Message（原生，無對照）', tier: 'GA', entry: 'evaluate_event', desc: '每次收到聯絡人傳入訊息時觸發。' },
    { type: 'event.new_conversation', ui: 'Conversation Opened', tier: 'GA', entry: 'evaluate_event', desc: '新對話開啟時觸發（最常用客服入口）。' },
    { type: 'event.conversation_closed', ui: 'Conversation Closed', tier: 'GA', entry: 'evaluate_event', desc: '對話結案後觸發（可配合 CSAT / 跟進）。' },
    { type: 'event.contact_field_updated', ui: 'Contact Field Updated', tier: 'GA', entry: 'evaluate_event', desc: '聯絡人自訂欄位值變更時觸發。' },
    { type: 'event.contact_tag_updated', ui: 'Contact Tag Updated', tier: 'GA', entry: 'evaluate_event', desc: '聯絡人新增或移除標籤時觸發。' },
    { type: 'event.shortcut', ui: 'Shortcut', tier: 'GA', entry: 'evaluate_event', desc: '客服人員於對話內手動按捷徑觸發。' },
    { type: 'event.manual_trigger', ui: 'Manual Trigger', tier: 'GA', entry: 'evaluate_event', desc: '由管理員或批次動作手動觸發。' },
    { type: 'event.lifecycle_updated', ui: 'Lifecycle Updated', tier: 'GA', entry: 'evaluate_event', desc: '聯絡人生命週期階段變更時觸發。' },
    { type: 'event.missed_call', ui: 'Call Ended（子集：未接來電）', tier: 'GA', entry: 'evaluate_event', desc: '偵測到未接來電時觸發。' },
    { type: 'state.no_reply', ui: 'No Reply（原生，無對照）', tier: 'GA', entry: 'evaluate_state', desc: '逾時未回覆（預設閾值 30 分鐘，可配）。' },
    { type: 'state.idle', ui: 'Idle（原生，無對照）', tier: 'GA', entry: 'evaluate_state', desc: '聯絡人閒置狀態符合條件時觸發。' },
    { type: 'state.dormant', ui: 'Dormant（原生，無對照）', tier: 'GA', entry: 'evaluate_state', desc: '聯絡人長期沉睡狀態時觸發。' },
    { type: 'state.birthday', ui: 'Birthday（原生，無對照）', tier: 'GA', entry: 'evaluate_state', desc: '符合聯絡人生日日期時觸發。' },
    { type: 'event.incoming_webhook', ui: 'Incoming Webhook', tier: 'GATED', entry: 'evaluate_event', desc: '留形；內部未通，validator 擋 publish。' },
    { type: 'schedule', ui: '定時 Schedule（C-3 定案）', tier: 'GATED', entry: 'evaluate_state', desc: '留形唔留執行；validator 擋 publish。' },
    { type: 'event.call_ended', ui: 'Call Ended', tier: 'PLANNED', entry: 'evaluate_event', desc: '需 Call 渠道完成整合。' },
    { type: 'event.click_to_chat_ads', ui: 'Click-to-Chat Ads', tier: 'PLANNED', entry: 'evaluate_event', desc: '需 Meta Business 整合。' },
    { type: 'event.tiktok_messaging_ads', ui: 'TikTok Messaging Ads', tier: 'PLANNED', entry: 'evaluate_event', desc: '需 TikTok Ads 整合。' }
  ];

  const TRIGGER_VARIABLES_MAP = {
    default: [
      { key: 'conversation.id', ref: '$conversation.id', label: '對話 ID' },
      { key: 'conversation.channel', ref: '$conversation.channel', label: '對話渠道' },
      { key: 'conversation.source', ref: '$conversation.source', label: '觸發來源（contact/workflow/api）' },
      { key: 'contact.id', ref: '$contact.id', label: '聯絡人 ID' },
      { key: 'contact.first_name', ref: '$contact.first_name', label: '聯絡人名字' },
      { key: 'contact.phone_masked', ref: '$contact.phone', label: '聯絡人電話（masked）' },
      { key: 'contact.lifecycle_stage', ref: '$contact.lifecycle', label: '生命週期階段' },
      { key: 'contact.tags', ref: '$contact.tags', label: '聯絡人標籤清單' },
      { key: 'workspace.id', ref: '$workspace.id', label: 'Workspace ID' }
    ],
    'event.inbound_message': [
      { key: 'event.message_id', ref: '$message.id', label: '訊息 ID' },
      { key: 'event.message_text', ref: '$message.text', label: '傳入文字內容' },
      { key: 'event.message_type', ref: '$message.type', label: '訊息類型（text/image/audio）' }
    ],
    'event.new_conversation': [
      { key: 'event.opened_at', ref: '$conversation.opened_at', label: '開單時間' },
      { key: 'event.opening_source', ref: '$conversation.source', label: '開單來源' },
      { key: 'event.first_message', ref: '$message.text', label: '首句訊息內容' }
    ],
    'event.conversation_closed': [
      { key: 'event.closed_at', ref: '$conversation.closed_at', label: '結案時間' },
      { key: 'event.close_category', ref: '$conversation.closing_category', label: '結案碼（tenant）' },
      { key: 'event.close_summary', ref: '$conversation.summary', label: '結案摘要' }
    ],
    'event.contact_field_updated': [
      { key: 'event.field_key', ref: '$contact.field_name', label: '變更欄位名稱' },
      { key: 'event.old_value', ref: '$contact.old_value', label: '變更前數值' },
      { key: 'event.new_value', ref: '$contact.new_value', label: '變更後數值' }
    ],
    'event.contact_tag_updated': [
      { key: 'event.tag_action', ref: '$contact.tag_action', label: '動作（add/remove）' },
      { key: 'event.tag_name', ref: '$contact.tag', label: '異動標籤名' }
    ],
    'state.no_reply': [
      { key: 'state.elapsed_minutes', ref: '—', label: '未回覆分鐘數' },
      { key: 'state.threshold_minutes', ref: '—', label: '設定閾值（預設 30）' }
    ],
    'event.incoming_webhook': [
      { key: 'event.webhook_payload', ref: '$webhook.body', label: 'Webhook JSON Payload' },
      { key: 'event.webhook_signature_ok', ref: '—', label: '簽章驗證結果' }
    ]
  };

  function getTriggerVars(type) {
    return [...(TRIGGER_VARIABLES_MAP[type] || []), ...TRIGGER_VARIABLES_MAP.default];
  }

  // Exact 19 Canonical Steps (frozen §4) + Native AI Intent Classifier & Terminal nodes (End / Handoff)
  // AI Objective (Legacy) = DEPRECATED, strictly excluded from creation picker.
  const STEP_CATALOG = [
    // Core 19 Canonical Steps
    { type: 'send_message', name: 'Send a Message', cat: 'action', tier: 'GA', icon: 'message', core19: true, desc: '發送文字 / Snippet / Template，可開 Failure Branch。', help: '預設渠道 last_interacted_channel。開啟 failure_branch 後會即時新增 Failure 出口；若無接失敗出口，發送失敗會中止整個 workflow 並記 FAILED。' },
    { type: 'ask_question', name: 'Ask a Question', cat: 'action', tier: 'GA', icon: 'ask', core19: true, desc: '9 種問題類型；timeout 24h／重試 2 次（已拍板）。', help: '支援 Text / Number / Email / Phone / Choice / Rating / Date / URL / Location。Timeout 預設 24h、答錯重試 2 次（SML 已拍板，凍結版 §7）。' },
    { type: 'assign', name: 'Assign To', cat: 'action', tier: 'GA', icon: 'assign', core19: true, desc: '指派俾 Team / User / AI Agent，支援雙出口。', help: '必填指派對象（Team / User / AI Agent）；支援 round_robin 與 least_open 策略及 online_only / max_open_contacts 進階條件。自帶 Success / Failure 雙 Port。' },
    { type: 'branch', name: 'Branch', cat: 'logic', tier: 'GA', icon: 'branch', core19: true, desc: '單層 AND/OR 條件分流，必備 Else 兜底出口。', help: 'v1 只做單層條件組合（唔做巢狀）。欄位缺值當 false（exists / does_not_exist 除外）。' },
    { type: 'update_contact_field', name: 'Update Contact Field', cat: 'action', tier: 'GA', icon: 'field', core19: true, desc: '型別化聯絡人欄位寫入（值必填）。', help: '更新自訂欄位，例如 order_code、vip_tier、locale。Value 不可留空。' },
    { type: 'update_contact_tag', name: 'Update Contact Tag', cat: 'action', tier: 'GA', icon: 'tag', core19: true, desc: '新增或移除聯絡人標籤。', help: '用於分眾、報表或防止重複觸發標記。' },
    { type: 'open_conversation', name: 'Open Conversation', cat: 'action', tier: 'GA', icon: 'open', core19: true, desc: '開啟已結案對話（零 config）。', help: '將目前對話狀態轉為 Open，毋須額外設定。' },
    { type: 'close_conversation', name: 'Close Conversation', cat: 'action', tier: 'GA', icon: 'close', core19: true, desc: '使用 tenant 結案碼（C-6）結案。', help: 'category 必須讀 tenant 結案碼表（單一來源）；可選填 summary 及同時 unassign。' },
    { type: 'add_comment', name: 'Add Comment', cat: 'action', tier: 'GA', icon: 'comment', core19: true, desc: '新增內部備註，支援 @mention 與 $var。', help: '僅團隊內部可見，唔會發送俾客戶。' },
    { type: 'jump_to', name: 'Jump to Another Step', cat: 'logic', tier: 'GATED', icon: 'jump', core19: true, desc: '跳轉至指定步驟，max_jumps 預設 1。', help: 'GATED：具環風險，validator 會檢查 max_jumps（預設 1）同環路偵測。' },
    { type: 'date_time', name: 'Date & Time', cat: 'logic', tier: 'GA', icon: 'calendar', core19: true, desc: '讀 per-tenant 辦公時間表分流。', help: '單一來源：直接讀取 tenant 辦公時間設定，可選 date_range override。' },
    { type: 'wait', name: 'Wait', cat: 'logic', tier: 'GA', icon: 'clock', core19: true, desc: 'Durable timer（秒/分/時/日），時間必填。', help: '可選對話狀態變化時自動取消計時器。時間必須 > 0。' },
    { type: 'send_capi_event', name: 'Send Conversions API Event', cat: 'action', tier: 'PLANNED', icon: 'ads', core19: true, desc: '回傳 Meta CAPI 轉換事件。', help: 'PLANNED：需 Meta Business integration 完成；validator 會擋 publish。' },
    { type: 'send_tiktok_event', name: 'Send TikTok Lower Funnel Event', cat: 'action', tier: 'PLANNED', icon: 'ads', core19: true, desc: '回傳 TikTok Lower Funnel 事件。', help: 'PLANNED：需 TikTok Ads integration 完成；validator 會擋 publish。' },
    { type: 'trigger_workflow', name: 'Trigger Another Workflow', cat: 'logic', tier: 'GATED', icon: 'workflow', core19: true, desc: '呼叫另一條 workflow（max_call_depth 必填）。', help: 'GATED：max_call_depth 預設 3（SML 已拍板），並須防環路呼叫。' },
    { type: 'http_request', name: 'HTTP Request', cat: 'ai', tier: 'GATED', icon: 'http', core19: true, desc: '外部 HTTP 呼叫（合約已定版、執行未開）。', help: 'GATED：安全合約已定版（SSRF 白名單 / egress / vault / timeout / retry 照凍結版 §7），但執行未開，Phase 2 先開。' },
    { type: 'add_sheets_row', name: 'Add Google Sheets Row', cat: 'action', tier: 'PLANNED', icon: 'sheet', core19: true, desc: '寫入 Google Sheets 新一列（Phase 2）。', help: 'PLANNED：Phase 2 規劃中，validator 會擋 publish。' },
    { type: 'set_lifecycle_stage', name: 'Update Lifecycle', cat: 'action', tier: 'GA', icon: 'lifecycle', core19: true, desc: '對齊 Engine 既有 #166 生命週期。', help: '更新聯絡人 funnel 階段（New Lead / Qualified / Customer / Churned 等）。' },
    { type: 'start_ai_agent', name: 'Start AI Agent', cat: 'ai', tier: 'GA', icon: 'ai', core19: true, desc: '5 段式 Instructions 骨架（取代 Legacy）。', help: 'C-2 定案：5 段骨架 CONTEXT / ROLE & COMMUNICATION STYLE / FLOW / FOLLOW UP HANDLING / BOUNDARIES，上限 15,000 字。' },
    // CRFX Native AI & Existing Terminal Nodes
    { type: 'ai_intent_classifier', name: 'AI Intent Classifier', cat: 'ai', tier: 'GA', icon: 'ai', core19: false, desc: '原生多意圖分類、門檻與 Fallback 分流。', help: '可配多個 Intent、各自 confidence threshold 與 Fallback 出口。KB tenant_floor 及 Intent vs KB 門檻合成保留 TODO(SML)。' },
    { type: 'handoff_to_human', name: 'Handoff to Human', cat: 'action', tier: 'GA', icon: 'handoff', core19: false, desc: '終止自動化並轉交真人客服隊列。', help: '02a 既有終止節點：停用 AI 回覆並移交真人。' },
    { type: 'end', name: 'End', cat: 'logic', tier: 'GA', icon: 'end', core19: false, desc: '結束目前 workflow 分支執行。', help: '02a 既有終止節點：乾淨結束本次 execution。' }
  ];

  const STEP_MAP = Object.fromEntries(STEP_CATALOG.map(s => [s.type, s]));
  const TRIGGER_MAP = Object.fromEntries(TRIGGER_CATALOG.map(t => [t.type, t]));
  const TEAMS = ['HK Support Tier 1', 'Order & Logistics', 'VIP Concierge', 'After-Sales & Refund', 'Sales Inbound'];
  const CLOSURE_CODES = ['resolved_order_inquiry', 'resolved_refund_processed', 'resolved_general_faq', 'escalated_human', 'spam_or_no_response'];
  const LIFECYCLE_STAGES = ['new_lead', 'qualified', 'customer', 'repeat_vip', 'at_risk', 'churned'];
  const QUESTION_TYPES = ['text', 'number', 'email', 'phone', 'single_choice', 'rating', 'date', 'url', 'location'];
  const CHANNELS = [
    { value: 'last_interacted_channel', label: 'Last Interacted Channel (預設)' },
    { value: 'whatsapp', label: 'WhatsApp Business' },
    { value: 'instagram', label: 'Instagram DM' },
    { value: 'messenger', label: 'Facebook Messenger' },
    { value: 'webchat', label: 'Webchat' },
    { value: 'telegram', label: 'Telegram' },
    { value: 'email', label: 'Email' }
  ];
  const CONDITION_CATEGORIES = ['source', 'channel', 'contact.tag', 'contact.lifecycle_stage', 'contact.language', 'conversation.assignee', 'event.first_message'];
  const CONDITION_OPS = [
    { value: 'is_equal_to', label: 'equals' },
    { value: 'is_not_equal_to', label: 'not equals' },
    { value: 'contains', label: 'contains' },
    { value: 'exists', label: 'exists' },
    { value: 'does_not_exist', label: 'does not exist' }
  ];
  const VAR_CHIPS = ['{{contact.first_name}}', '{{conversation.id}}', '{{conversation.channel}}', '{{order.code}}', '{{event.first_message}}'];
  const AI_SECTIONS = [
    { key: 'context', label: 'CONTEXT', ph: '公司背景、產品範圍與對話場景...' },
    { key: 'role', label: 'ROLE & COMMUNICATION STYLE', ph: '角色定位、語氣（廣東話/繁中）、篇幅上限...' },
    { key: 'flow', label: 'FLOW', ph: '先確認問題 -> 查單 -> 判斷轉介或結案...' },
    { key: 'follow_up', label: 'FOLLOW UP HANDLING', ph: '未回覆、追問或轉話題時點處理...' },
    { key: 'boundaries', label: 'BOUNDARIES', ph: '禁談承諾、退款授權上限、私隱保護...' }
  ];

  const TODO_SML_ITEMS = [
    { id: 'c5-kb-floor', title: 'KB tenant_floor 係咪 5.0 (C-5)', detail: '需核 KB Spec v2 正本，Editor 唔會硬編碼 5.0。' },
    { id: 'intent-kb-merge', title: 'Intent 門檻 vs KB 門檻合成規則', detail: '兩組分數點樣加權或 AND/OR 合成待 SML 決定。' },
    { id: 'fallback-copy', title: 'Fallback 過渡句文案', detail: 'AI 未能分類或轉真人時嘅預設過渡句子待定。' },
    { id: 'http-sec', title: 'HTTP Request 安全合約（已定版）', detail: '合約已定版（凍結版 §7）；執行維持 GATED，Phase 2 先開。' },
    { id: 'exec-retention', title: 'automation_executions 留存期 + PII redaction', detail: 'Dry-run 已示範 masked 電話，正式留存政策未拍板。' }
  ];

  /* ================================================================
   * 3. Helpers & Default Workflow
   * ================================================================ */
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const uid = (p) => `${p}_${Math.random().toString(36).slice(2, 7)}`;
  const nowHM = () => {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
  };
  const nowISO = () => new Date().toISOString();

  function createDefaultWorkflow() {
    return {
      id: 'wf_cs_intake_01',
      workspace_id: 'ws_crfx_hk_01',
      name: '客服開單分流 · AI 意圖識別',
      description: '新對話進入後先檢查辦公時間，再由 AI 意圖分類器路由至自動回覆、訂單隊列或售後退款真人客服。',
      status: 'draft',
      enabled: true,
      version: 2,
      base_version: 2,
      priority: 100,
      created_by: 'sml@crfx.tech',
      updated_by: 'sml@crfx.tech',
      updated_at: '2026-12-31T19:25:00+08:00',
      audit_log: [
        { version: 2, actor: 'sml@crfx.tech', at: '2026-12-31 19:25', reason: '同步 Canonical Schema v1 凍結版及辦公時間單一來源', base_version: 1 },
        { version: 1, actor: 'sml@crfx.tech', at: '2026-12-28 14:10', reason: '建立初始客服開單流程', base_version: 0 }
      ],
      trigger: {
        type: 'event.new_conversation',
        state_threshold_minutes: 30,
        conditions: {
          combinator: 'AND',
          rules: [
            { id: 'r1', category: 'source', operator: 'is_not_equal_to', value: 'workflow' },
            { id: 'r2', category: 'channel', operator: 'is_equal_to', value: 'whatsapp' }
          ]
        },
        advanced: {
          trigger_once_per_contact: true,
          dedupe_scope: 'workspace_workflow_contact' // C-4 已拍板 (19:27)：唔包 version
        }
      },
      nodes: [
        { node_id: 'trigger_1', type: 'trigger', label: 'Conversation Opened', x: 420, y: 40, config: {} },
        {
          node_id: 'dt_1', type: 'date_time', label: '辦公時間檢查', x: 420, y: 210,
          config: { source: 'tenant_business_hours', use_override: false, override_from: '', override_to: '' }
        },
        {
          node_id: 'ai_1', type: 'ai_intent_classifier', label: 'AI 意圖分類器', x: 250, y: 390,
          config: {
            model: 'hybrid-kb-intent',
            global_threshold: 0.72,
            kb_tenant_floor: null, // TODO(SML) — C-5 not hardcoded
            fallback_copy: '',     // TODO(SML)
            intents: [
              { id: 'int_order', name: '查單 / 物流', threshold: 0.75, utterances: '幾時送到, 運單號, order status' },
              { id: 'int_refund', name: '退款 / 換貨', threshold: 0.80, utterances: '退貨, 退款, refund, 損壞' }
            ]
          }
        },
        {
          node_id: 'msg_oof', type: 'send_message', label: '非辦公時間自動回覆', x: 640, y: 390,
          config: {
            channel: 'last_interacted_channel',
            msg_type: 'text',
            default_body: '多謝聯絡 {{contact.first_name}}！現正非辦公時間，我哋會於下一個工作天優先跟進對話 #{{conversation.id}}。',
            reply_delay_seconds: 1, // 已拍板預設 1 秒
            failure_branch: true,
            channel_overrides: []
          }
        },
        {
          node_id: 'msg_order', type: 'send_message', label: '回覆查單指引', x: 40, y: 595,
          config: {
            channel: 'last_interacted_channel',
            msg_type: 'text',
            default_body: '你好 {{contact.first_name}}，請提供訂單編號（例如 {{order.code}}），我即刻幫你查最新物流進度。',
            reply_delay_seconds: 1,
            failure_branch: true,
            channel_overrides: [
              { id: 'ov_wa', channel: 'whatsapp', msg_type: 'template', body: 'Template: order_lookup_prompt_zh_hk ({{contact.first_name}})' }
            ]
          }
        },
        {
          node_id: 'assign_refund', type: 'assign', label: '派發售後退款組', x: 350, y: 595,
          config: {
            target_type: 'team',
            target_value: 'After-Sales & Refund',
            strategy: 'least_open',
            online_only: true,
            max_open_contacts: 8
          }
        },
        {
          node_id: 'handoff_fb', type: 'handoff_to_human', label: '低信心轉真人客服', x: 660, y: 595,
          config: { note: 'Intent 低於門檻或發送失敗時轉真人處理' }
        },
        {
          node_id: 'wait_1', type: 'wait', label: '等待客戶回覆', x: 40, y: 800,
          config: { duration: 30, unit: 'minutes', cancel_on_status_change: true }
        },
        {
          node_id: 'close_1', type: 'close_conversation', label: '自動結案歸檔', x: 40, y: 970,
          config: { category: 'resolved_order_inquiry', summary: '已發送查單指引，逾時未回覆自動歸檔', unassign: true }
        }
      ],
      edges: [
        { id: 'e1', from_node: 'trigger_1', from_port: 'out', to_node: 'dt_1' },
        { id: 'e2', from_node: 'dt_1', from_port: 'in_hours', to_node: 'ai_1' },
        { id: 'e3', from_node: 'dt_1', from_port: 'after_hours', to_node: 'msg_oof' },
        { id: 'e4', from_node: 'ai_1', from_port: 'int_order', to_node: 'msg_order' },
        { id: 'e5', from_node: 'ai_1', from_port: 'int_refund', to_node: 'assign_refund' },
        { id: 'e6', from_node: 'ai_1', from_port: 'fallback', to_node: 'handoff_fb' },
        { id: 'e7', from_node: 'msg_oof', from_port: 'failure', to_node: 'handoff_fb' },
        { id: 'e8', from_node: 'msg_order', from_port: 'sent', to_node: 'wait_1' },
        { id: 'e9', from_node: 'msg_order', from_port: 'failure', to_node: 'handoff_fb' },
        { id: 'e10', from_node: 'wait_1', from_port: 'out', to_node: 'close_1' }
      ]
    };
  }

  function defaultNodeConfig(type) {
    switch (type) {
      case 'send_message': return { channel: 'last_interacted_channel', msg_type: 'text', default_body: '你好 {{contact.first_name}}，感謝你的查詢！', reply_delay_seconds: 1, failure_branch: false, channel_overrides: [] };
      case 'ask_question': return { question: '請問你嘅電郵地址係咩？', qtype: 'email', save_to_field: 'contact.email', timeout_value: 24, retry_count: 2 };
      case 'assign': return { target_type: 'team', target_value: '', strategy: 'least_open', online_only: true, max_open_contacts: 10 };
      case 'branch': return { combinator: 'AND', rules: [{ id: uid('br'), category: 'contact.tag', operator: 'contains', value: 'VIP' }] };
      case 'update_contact_field': return { field_key: 'order_code', field_type: 'string', value: '' };
      case 'update_contact_tag': return { action: 'add', tag: 'vip-followup' };
      case 'open_conversation': return {};
      case 'close_conversation': return { category: CLOSURE_CODES[0], summary: '', unassign: true };
      case 'add_comment': return { text: '@support 已由 workflow 處理 {{conversation.id}}' };
      case 'jump_to': return { target_node_id: '', max_jumps: 1 };
      case 'date_time': return { source: 'tenant_business_hours', use_override: false, override_from: '', override_to: '' };
      case 'wait': return { duration: 15, unit: 'minutes', cancel_on_status_change: true };
      case 'send_capi_event': return { event_name: 'Lead', pixel_id: '' };
      case 'send_tiktok_event': return { event_name: 'CompletePayment', pixel_code: '' };
      case 'trigger_workflow': return { target_workflow_id: '', max_call_depth: 3 };
      case 'http_request': return { method: 'POST', url: 'https://api.example.com/hook', timeout_ms: '' };
      case 'add_sheets_row': return { sheet_name: 'Leads', columns: '' };
      case 'set_lifecycle_stage': return { stage: 'qualified' };
      case 'start_ai_agent': return { name: 'CS Concierge Agent', sections: { context: '', role: '', flow: '', follow_up: '', boundaries: '' } };
      case 'ai_intent_classifier': return { model: 'hybrid-kb-intent', global_threshold: 0.72, kb_tenant_floor: null, fallback_copy: '', intents: [{ id: uid('int'), name: '一般查詢', threshold: 0.7, utterances: '查詢, 問題, help' }] };
      case 'handoff_to_human': return { note: '轉交真人客服接手' };
      case 'end': return {};
      default: return {};
    }
  }

  /* ================================================================
   * 4. Ports & Semantics
   * ================================================================ */
  function getNodePorts(node) {
    const c = node.config || {};
    switch (node.type) {
      case 'trigger': return [{ id: 'out', label: 'Next', kind: 'default' }];
      case 'send_message':
        return c.failure_branch
          ? [{ id: 'sent', label: 'Sent', kind: 'success' }, { id: 'failure', label: 'Failure', kind: 'failure' }]
          : [{ id: 'sent', label: 'Sent', kind: 'success' }];
      case 'assign':
        return [{ id: 'success', label: 'Success', kind: 'success' }, { id: 'failure', label: 'Failure', kind: 'failure' }];
      case 'branch':
        return [{ id: 'true', label: 'If True', kind: 'success' }, { id: 'else', label: 'Else', kind: 'fallback' }];
      case 'date_time':
        return [{ id: 'in_hours', label: 'In Hours', kind: 'success' }, { id: 'after_hours', label: 'After Hours', kind: 'fallback' }];
      case 'ai_intent_classifier': {
        const list = (c.intents || []).map(it => ({ id: it.id, label: it.name || 'Intent', kind: 'default' }));
        list.push({ id: 'fallback', label: 'Fallback', kind: 'fallback' });
        return list;
      }
      case 'ask_question':
        return [{ id: 'replied', label: 'Replied', kind: 'success' }, { id: 'timeout', label: 'Timeout', kind: 'fallback' }];
      case 'end':
      case 'handoff_to_human':
      case 'close_conversation':
      case 'jump_to':
        return [];
      default:
        return [{ id: 'out', label: 'Next', kind: 'default' }];
    }
  }

  function getNodeCat(node) {
    if (node.type === 'trigger') return 'trigger';
    return (STEP_MAP[node.type] && STEP_MAP[node.type].cat) || 'action';
  }

  function getNodeTier(node) {
    if (node.type === 'trigger') {
      return (TRIGGER_MAP[state.wf.trigger.type] && TRIGGER_MAP[state.wf.trigger.type].tier) || 'GA';
    }
    return (STEP_MAP[node.type] && STEP_MAP[node.type].tier) || 'GA';
  }

  function getNodeIcon(node) {
    if (node.type === 'trigger') return ICONS.trigger;
    const key = (STEP_MAP[node.type] && STEP_MAP[node.type].icon) || 'workflow';
    return ICONS[key] || ICONS.workflow;
  }

  function getNodeSummary(node) {
    const c = node.config || {};
    if (node.type === 'trigger') {
      const tr = TRIGGER_MAP[state.wf.trigger.type];
      const ruleCnt = (state.wf.trigger.conditions?.rules || []).length;
      const once = state.wf.trigger.advanced?.trigger_once_per_contact ? ' · 單次' : '';
      return `${tr ? tr.type : state.wf.trigger.type} · ${ruleCnt} 條條件${once}`;
    }
    switch (node.type) {
      case 'send_message': {
        const ch = c.channel === 'last_interacted_channel' ? 'last_interacted' : c.channel;
        const ov = (c.channel_overrides || []).length ? ` +${c.channel_overrides.length} 渠道` : '';
        return `[${ch}${ov}] ${c.default_body || '（未填寫訊息）'}`;
      }
      case 'assign':
        return c.target_value ? `${c.target_type}: ${c.target_value} · ${c.strategy}` : '未設定指派對象（必填）';
      case 'wait':
        return c.duration > 0 ? `等待 ${c.duration} ${c.unit}${c.cancel_on_status_change ? ' · 狀態變即取消' : ''}` : '未設定等待時間（必填）';
      case 'ai_intent_classifier':
        return `${(c.intents || []).length} 個 Intent · 門檻 ${(Number(c.global_threshold) || 0).toFixed(2)} · KB floor: TODO(SML)`;
      case 'date_time':
        return c.use_override ? `Tenant 時間表 + Override (${c.override_from || '?'}–${c.override_to || '?'})` : '讀取 per-tenant 辦公時間表';
      case 'close_conversation':
        return `結案碼: ${c.category || '未選'}${c.unassign ? ' · unassign' : ''}`;
      case 'update_contact_field':
        return c.value ? `${c.field_key} = ${c.value}` : `${c.field_key || 'field'}（值必填）`;
      case 'update_contact_tag':
        return `${c.action === 'remove' ? '移除' : '新增'}標籤: ${c.tag || '—'}`;
      case 'branch':
        return `${c.combinator || 'AND'} · ${(c.rules || []).length} 條條件 + Else`;
      case 'ask_question':
        return `[${c.qtype}] ${c.question || '未設定問題'}`;
      case 'start_ai_agent': {
        const total = Object.values(c.sections || {}).join('').length;
        return `${c.name || 'AI Agent'} · ${total}/15,000 字（5 段）`;
      }
      case 'http_request':
        return `${c.method || 'POST'} ${c.url || '—'} · 合約待簽`;
      case 'jump_to':
        return `目標: ${c.target_node_id || '未選'} · max_jumps: ${c.max_jumps ?? 1}`;
      case 'trigger_workflow':
        return `子流程: ${c.target_workflow_id || '未選'} · depth: ${c.max_call_depth || 'TODO(SML)'}`;
      case 'add_comment':
        return c.text || '內部備註';
      case 'set_lifecycle_stage':
        return `Stage → ${c.stage || '—'}`;
      case 'open_conversation':
        return '將對話狀態設為 Open';
      case 'handoff_to_human':
        return c.note || '轉交真人客服';
      case 'end':
        return '結束 workflow 執行';
      default:
        return (STEP_MAP[node.type] && STEP_MAP[node.type].desc) || '';
    }
  }

  /* ================================================================
   * 5. Validator (Canonical Schema v1 Rules)
   * ================================================================ */
  function validateWorkflow(wf) {
    const errors = [];
    const warnings = [];
    const nodeIssues = {};
    const addNodeIssue = (nid, level, msg) => {
      if (!nodeIssues[nid]) nodeIssues[nid] = { errs: [], warns: [] };
      if (level === 'error') nodeIssues[nid].errs.push(msg);
      else nodeIssues[nid].warns.push(msg);
    };

    if (!wf.name || !wf.name.trim()) {
      errors.push({ code: 'NAME_REQUIRED', title: 'Workflow 名稱必填', desc: '請點擊頂部標題輸入有效名稱。', node_id: 'trigger_1' });
    }
    if (wf.nodes.length > MAX_NODES) {
      errors.push({ code: 'CAPACITY_EXCEEDED', title: `超出節點上限 (${wf.nodes.length}/${MAX_NODES})`, desc: 'Canonical Schema v1 規定單條 workflow 最多 200 個節點。', node_id: 'trigger_1' });
    }

    // Trigger rules
    const trDef = TRIGGER_MAP[wf.trigger.type];
    const trigNode = wf.nodes.find(n => n.type === 'trigger');
    if (trDef && trDef.tier === 'GATED') {
      const msg = `Trigger「${trDef.type}」屬 GATED（擋 publish）`;
      errors.push({ code: 'TRIGGER_GATED', title: msg, desc: trDef.desc, node_id: trigNode?.node_id });
      if (trigNode) addNodeIssue(trigNode.node_id, 'error', msg);
    }
    if (trDef && trDef.tier === 'PLANNED') {
      const msg = `Trigger「${trDef.type}」屬 PLANNED（擋 publish）`;
      errors.push({ code: 'TRIGGER_PLANNED', title: msg, desc: trDef.desc, node_id: trigNode?.node_id });
      if (trigNode) addNodeIssue(trigNode.node_id, 'error', msg);
    }
    const rules = wf.trigger.conditions?.rules || [];
    const hasAntiSelf = rules.some(r => r.category === 'source' && r.operator === 'is_not_equal_to' && String(r.value).toLowerCase() === 'workflow');
    if (!hasAntiSelf) {
      const msg = '防自觸提醒：Conditions 未排除 source ≠ workflow';
      warnings.push({ code: 'SELF_TRIGGER', title: msg, desc: '建議加入 source is_not_equal_to workflow，避免重複觸發。', node_id: trigNode?.node_id });
      if (trigNode) addNodeIssue(trigNode.node_id, 'warn', '未排除 source ≠ workflow');
    }

    // Node-level validation
    const incoming = new Set(wf.edges.map(e => e.to_node));
    wf.nodes.forEach(n => {
      if (n.type === 'trigger') return;
      const def = STEP_MAP[n.type];
      const c = n.config || {};
      if (def && def.tier === 'GATED') {
        const msg = `${def.name} 屬 GATED（擋 publish）`;
        errors.push({ code: 'NODE_GATED', title: `${n.label}: GATED`, desc: def.help, node_id: n.node_id });
        addNodeIssue(n.node_id, 'error', msg);
      }
      if (def && def.tier === 'PLANNED') {
        const msg = `${def.name} 屬 PLANNED（擋 publish）`;
        errors.push({ code: 'NODE_PLANNED', title: `${n.label}: PLANNED`, desc: def.help, node_id: n.node_id });
        addNodeIssue(n.node_id, 'error', msg);
      }
      if (n.type === 'assign' && c.target_type !== 'unassign' && (!c.target_value || !String(c.target_value).trim())) {
        const msg = 'Assign To 對象（Team / User）必填';
        errors.push({ code: 'ASSIGN_REQUIRED', title: `${n.label}: ${msg}`, desc: '請喺右側 Inspector 揀選或填寫指派對象。', node_id: n.node_id });
        addNodeIssue(n.node_id, 'error', '指派對象必填');
      }
      if (n.type === 'wait' && (!(Number(c.duration) > 0))) {
        const msg = 'Wait 時間必須 > 0';
        errors.push({ code: 'WAIT_REQUIRED', title: `${n.label}: ${msg}`, desc: '請設定有效等待秒／分／時／日數值。', node_id: n.node_id });
        addNodeIssue(n.node_id, 'error', '等待時間必填');
      }
      if (n.type === 'send_message') {
        if (!c.default_body || !c.default_body.trim()) {
          errors.push({ code: 'MSG_EMPTY', title: `${n.label}: Default 訊息未填寫`, desc: '至少要填寫一段 Default response 內容。', node_id: n.node_id });
          addNodeIssue(n.node_id, 'error', '訊息內容必填');
        }
        if (!c.failure_branch) {
          warnings.push({ code: 'NO_FAILURE_BRANCH', title: `${n.label}: 未開啟 Failure Branch`, desc: '發送失敗時會中止成條 workflow 並記 FAILED。', node_id: n.node_id });
          addNodeIssue(n.node_id, 'warn', '失敗會直接中止');
        }
      }
      if (n.type === 'update_contact_field' && (!c.value || !String(c.value).trim())) {
        errors.push({ code: 'FIELD_VAL_REQUIRED', title: `${n.label}: 欄位值必填`, desc: 'Update Contact Field 必須提供寫入值。', node_id: n.node_id });
        addNodeIssue(n.node_id, 'error', '寫入值必填');
      }
      if (n.type === 'start_ai_agent') {
        const total = Object.values(c.sections || {}).join('').length;
        if (total > 15000) {
          errors.push({ code: 'AI_MAX_CHARS', title: `${n.label}: Instructions 超過 15,000 字`, desc: `目前 ${total} 字，請精簡至 15,000 字內。`, node_id: n.node_id });
          addNodeIssue(n.node_id, 'error', '超過 15,000 字');
        }
      }
      if (!incoming.has(n.node_id)) {
        warnings.push({ code: 'ORPHAN_NODE', title: `${n.label}: 孤立節點（無連入線）`, desc: '目前由 Trigger 無法到達呢個節點。', node_id: n.node_id });
        addNodeIssue(n.node_id, 'warn', '無連入線');
      }
    });

    // Cycle check (DFS)
    const adj = {};
    wf.edges.forEach(e => { (adj[e.from_node] = adj[e.from_node] || []).push(e.to_node); });
    const color = {};
    let hasCycle = false;
    const dfs = (u) => {
      color[u] = 1;
      for (const v of (adj[u] || [])) {
        if (color[v] === 1) { hasCycle = true; return; }
        if (!color[v]) dfs(v);
      }
      color[u] = 2;
    };
    wf.nodes.forEach(n => { if (!color[n.node_id]) dfs(n.node_id); });
    if (hasCycle) {
      errors.push({ code: 'CYCLE_DETECTED', title: '偵測到循環連線 (Cycle)', desc: 'Workflow 出現迴圈，請移除回連邊或改用受控 jump_to。', node_id: null });
    }

    return { errors, warnings, nodeIssues, totalIssues: errors.length + warnings.length };
  }

  /* ================================================================
   * 6. Application State
   * ================================================================ */
  let bridge = null;
  let mountEl = null;
  let pendingSaveCb = null;

  const state = {
    wf: createDefaultWorkflow(),
    savedSnapshot: null,
    saveStatus: 'clean', // 'clean' | 'dirty' | 'saving' | 'error'
    errorBanner: null,   // { code: 409 | 500, message }
    simNext500: false,
    simNext409: false,
    undoStack: [],
    redoStack: [],
    selectedNodeId: 'trigger_1',
    selectedEdgeId: null,
    editingTitle: false,
    wireStyle: 'curve', // 'curve' | 'ortho'
    showMinimap: false,
    view: { x: 80, y: 24, zoom: 0.92 },
    accordions: { trig_cond: true, trig_vars: false, trig_adv: false, msg_def: true },
    varSearch: '',
    nodeHeights: {},
    dryRun: null, // { active, steps: [{node_id, edge_id, status, detail}], currentIdx, timer, failSend }
    picker: null, // { x, y, mode: 'edge'|'port', edgeId, fromNode, fromPort, search, cat }
    debugOpen: false,
    drag: null,
    connect: null
  };

  function loadInitial() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.nodes && parsed.trigger) {
          state.wf = parsed;
        }
      }
    } catch (_) {}
    state.savedSnapshot = JSON.stringify(state.wf);
  }

  function persistLocal() { /* v6: persistence handled by WFED bridge (ed.graph) */ }

  function pushUndo() {
    state.undoStack.push(clone(state.wf));
    if (state.undoStack.length > 50) state.undoStack.shift();
    state.redoStack = [];
  }

  function markDirty() {
    state.wf.updated_at = nowISO();
    if (state.saveStatus !== 'error') {
      state.saveStatus = 'dirty';
    }
    updateTopBar();
  }

  function mutate(fn, { undoable = true, rerenderInspector = true } = {}) {
    if (undoable) pushUndo();
    fn(state.wf);
    markDirty();
    renderCanvas();
    if (rerenderInspector) renderInspector();
    updateMinimap();
  }

  function undo() {
    if (!state.undoStack.length) return;
    state.redoStack.push(clone(state.wf));
    state.wf = state.undoStack.pop();
    state.saveStatus = JSON.stringify(state.wf) === state.savedSnapshot ? 'clean' : 'dirty';
    renderAll();
    showToast('已復原上一步');
  }

  function redo() {
    if (!state.redoStack.length) return;
    state.undoStack.push(clone(state.wf));
    state.wf = state.redoStack.pop();
    state.saveStatus = JSON.stringify(state.wf) === state.savedSnapshot ? 'clean' : 'dirty';
    renderAll();
    showToast('已重做操作');
  }

  /* ================================================================
   * 7. Save / 409 Conflict / Leave Guard
   * ================================================================ */
  function saveWorkflow(onSuccess) {
    if (state.saveStatus === 'saving') return;
    state.saveStatus = 'saving';
    updateTopBar();
    setTimeout(() => {
      if (state.simNext409) {
        state.simNext409 = false;
        state.saveStatus = 'error';
        const srvVer = state.wf.base_version + 1;
        state.errorBanner = {
          code: 409,
          serverVersion: srvVer,
          message: `SAVE_ERROR (409 Conflict)：樂觀鎖撞版 — 伺服器已更新至 v${srvVer}（本地 base_version 為 v${state.wf.base_version}）。為避免覆寫同事改動，請載入最新版並同步版本。`
        };
        updateTopBar();
        showToast('儲存失敗（模擬 409 Conflict）', 'err');
        settleSave(false);
        return;
      }
      if (state.simNext500) {
        state.simNext500 = false;
        state.saveStatus = 'error';
        state.errorBanner = {
          code: 500,
          message: 'SAVE_ERROR (500)：伺服器暫時未能儲存草稿。你的本機變更已保留，請稍後重試。'
        };
        updateTopBar();
        showToast('儲存失敗（模擬 500）', 'err');
        settleSave(false);
        return;
      }
      state.wf.updated_at = nowISO();
      state.savedSnapshot = JSON.stringify(state.wf);
      state.saveStatus = 'clean';
      state.errorBanner = null;
      persistLocal();
      updateTopBar();
      showToast('已儲存草稿', 'ok');
      if (typeof onSuccess === 'function') onSuccess();
      settleSave(true);
    }, 260);
  }

  function triggerSimulated409() {
    state.simNext409 = true;
    state.debugOpen = false;
    document.getElementById('debug-panel').classList.add('hidden');
    showToast('已武裝 409：下次按 Save 會撞版（server +1）', 'err');
  }

  function syncLatestVersion() {
    const newVer = (state.errorBanner && state.errorBanner.serverVersion) || (state.wf.base_version + 1);
    pushUndo();
    state.wf.version = newVer;
    state.wf.base_version = newVer;
    state.wf.updated_by = 'teammate@crfx.tech';
    state.wf.updated_at = nowISO();
    state.errorBanner = null;
    state.saveStatus = 'clean';
    state.savedSnapshot = JSON.stringify(state.wf);
    persistLocal();
    renderAll();
    showToast(`已載入最新版並同步至 v${newVer}`, 'ok');
  }

  /* ================================================================
   * 8. Geometry & Auto Layout
   * ================================================================ */
  function getNodeHeight(nodeId) {
    return state.nodeHeights[nodeId] || 118;
  }

  function getPortAnchor(node, portId, isInput) {
    const h = getNodeHeight(node.node_id);
    if (isInput) return { x: node.x + NODE_W / 2, y: node.y };
    const ports = getNodePorts(node);
    const idx = Math.max(0, ports.findIndex(p => p.id === portId));
    const n = Math.max(1, ports.length);
    return { x: node.x + (NODE_W * (idx + 0.5)) / n, y: node.y + h };
  }

  function computeEdgePath(a, b, style) {
    if (style === 'ortho') {
      const midY = a.y + Math.max(24, (b.y - a.y) * 0.5);
      if (b.y >= a.y + 16) {
        return {
          d: `M ${a.x} ${a.y} L ${a.x} ${midY} L ${b.x} ${midY} L ${b.x} ${b.y}`,
          mx: (a.x + b.x) / 2,
          my: midY
        };
      }
      const sideX = a.x + (b.x >= a.x ? -170 : 170);
      return {
        d: `M ${a.x} ${a.y} L ${a.x} ${a.y + 26} L ${sideX} ${a.y + 26} L ${sideX} ${b.y - 26} L ${b.x} ${b.y - 26} L ${b.x} ${b.y}`,
        mx: sideX,
        my: (a.y + b.y) / 2
      };
    }
    const dy = Math.abs(b.y - a.y);
    const cp = Math.max(46, Math.min(130, dy * 0.52));
    const d = `M ${a.x} ${a.y} C ${a.x} ${a.y + cp}, ${b.x} ${b.y - cp}, ${b.x} ${b.y}`;
    // Cubic Bezier midpoint at t=0.5
    const mx = 0.125 * a.x + 0.375 * a.x + 0.375 * b.x + 0.125 * b.x;
    const my = 0.125 * a.y + 0.375 * (a.y + cp) + 0.375 * (b.y - cp) + 0.125 * b.y;
    return { d, mx, my };
  }

  function autoLayout() {
    pushUndo();
    const trig = state.wf.nodes.find(n => n.type === 'trigger') || state.wf.nodes[0];
    if (!trig) return;
    const adj = {};
    state.wf.edges.forEach(e => { (adj[e.from_node] = adj[e.from_node] || []).push(e.to_node); });
    const level = {};
    const q = [trig.node_id];
    level[trig.node_id] = 0;
    while (q.length) {
      const u = q.shift();
      for (const v of (adj[u] || [])) {
        if (level[v] === undefined) {
          level[v] = level[u] + 1;
          q.push(v);
        }
      }
    }
    state.wf.nodes.forEach(n => { if (level[n.node_id] === undefined) level[n.node_id] = 1; });
    const byLv = {};
    state.wf.nodes.forEach(n => { (byLv[level[n.node_id]] = byLv[level[n.node_id]] || []).push(n); });
    const gapX = NODE_W + 64;
    const gapY = 186;
    Object.entries(byLv).forEach(([lv, list]) => {
      const totalW = (list.length - 1) * gapX;
      list.forEach((n, i) => {
        n.x = Math.round(440 - totalW / 2 + i * gapX);
        n.y = 40 + Number(lv) * gapY;
      });
    });
    markDirty();
    renderCanvas();
    fitToView();
    showToast('已自動整理版面');
  }

  function fitToView() {
    const stage = document.getElementById('canvas-stage');
    if (!stage || !state.wf.nodes.length) return;
    const sw = stage.clientWidth;
    const sh = stage.clientHeight;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    state.wf.nodes.forEach(n => {
      const h = getNodeHeight(n.node_id);
      minX = Math.min(minX, n.x);
      minY = Math.min(minY, n.y);
      maxX = Math.max(maxX, n.x + NODE_W);
      maxY = Math.max(maxY, n.y + h);
    });
    const padTop = 52, padSide = 56, padBottom = 84;
    const bw = Math.max(200, maxX - minX);
    const bh = Math.max(200, maxY - minY);
    const z = Math.max(0.5, Math.min(1.15, Math.min((sw - padSide * 2) / bw, (sh - padTop - padBottom) / bh)));
    state.view.zoom = Number(z.toFixed(2));
    state.view.x = Math.round((sw - bw * z) / 2 - minX * z);
    state.view.y = Math.round(padTop - minY * z + Math.max(0, (sh - padTop - padBottom - bh * z) * 0.25));
    applyTransform();
    updateMinimap();
  }

  function applyTransform() {
    const world = document.getElementById('canvas-world');
    const stage = document.getElementById('canvas-stage');
    world.style.transform = `translate(${state.view.x}px, ${state.view.y}px) scale(${state.view.zoom})`;
    const gs = 20 * state.view.zoom;
    stage.style.backgroundSize = `${gs}px ${gs}px`;
    stage.style.backgroundPosition = `${state.view.x}px ${state.view.y}px`;
    document.getElementById('zoom-readout').textContent = `${Math.round(state.view.zoom * 100)}%`;
    updateMinimap();
  }

  function setZoom(nextZoom, pivotClientX, pivotClientY) {
    const clamped = Math.max(0.5, Math.min(1.5, Number(nextZoom.toFixed(2))));
    const stage = document.getElementById('canvas-stage');
    const rect = stage.getBoundingClientRect();
    const px = pivotClientX !== undefined ? pivotClientX - rect.left : rect.width / 2;
    const py = pivotClientY !== undefined ? pivotClientY - rect.top : rect.height / 2;
    const wx = (px - state.view.x) / state.view.zoom;
    const wy = (py - state.view.y) / state.view.zoom;
    state.view.zoom = clamped;
    state.view.x = Math.round(px - wx * clamped);
    state.view.y = Math.round(py - wy * clamped);
    applyTransform();
  }

  function focusNodeOnCanvas(nodeId) {
    const n = state.wf.nodes.find(x => x.node_id === nodeId);
    if (!n) return;
    state.selectedNodeId = nodeId;
    state.selectedEdgeId = null;
    const stage = document.getElementById('canvas-stage');
    const sw = stage.clientWidth, sh = stage.clientHeight;
    const z = state.view.zoom;
    state.view.x = Math.round(sw / 2 - (n.x + NODE_W / 2) * z);
    state.view.y = Math.round(sh / 2 - (n.y + getNodeHeight(nodeId) / 2) * z - 20);
    applyTransform();
    renderCanvas();
    renderInspector();
  }
  /* ================================================================
   * 9. Toast, Top Bar, Canvas, Edges, Nodes & Mini-map Rendering
   * ================================================================ */
  function showToast(msg, tone = '') {
    const wrap = document.getElementById('toast-wrap');
    const el = document.createElement('div');
    el.className = `toast ${tone}`;
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 180ms ease'; setTimeout(() => el.remove(), 200); }, 2300);
  }

  function serverVersionNow() {
    return (state.errorBanner && state.errorBanner.serverVersion) || state.wf.base_version;
  }

  function notifyBridge(meta) {
    if (!bridge || typeof bridge.onChange !== 'function') return;
    const m = Object.assign({
      dirty: state.saveStatus === 'dirty' || state.saveStatus === 'error',
      status: state.saveStatus,
      serverVersion: serverVersionNow()
    }, meta || {});
    try { bridge.onChange(clone(state.wf), m); } catch (e) {}
  }

  function settleSave(ok) {
    if (pendingSaveCb) { const f = pendingSaveCb; pendingSaveCb = null; f(ok); }
  }

  function saveThen(cb) {
    if (state.errorBanner && state.errorBanner.code === 409) { cb(false); return; }
    if (state.saveStatus === 'clean') { cb(true); return; }
    pendingSaveCb = cb;
    saveWorkflow();
  }

  function loadSeed(seed) {
    stopDryRunTimer();
    state.wf = clone(seed);
    state.savedSnapshot = JSON.stringify(state.wf);
    state.saveStatus = 'clean';
    state.errorBanner = null;
    state.simNext409 = false;
    state.simNext500 = false;
    state.undoStack = [];
    state.redoStack = [];
    const trig = state.wf.nodes.find(n => n.type === 'trigger') || state.wf.nodes[0];
    state.selectedNodeId = trig ? trig.node_id : null;
    state.selectedEdgeId = null;
    state.editingTitle = false;
    state.dryRun = null;
    state.picker = null;
    state.debugOpen = false;
    state.view = { x: 80, y: 24, zoom: 0.92 };
    state.nodeHeights = {};
  }

  const api = {
    mount(el, opts) {
      bridge = opts || {};
      mountEl = el;
      el.innerHTML = SKELETON_HTML;
      loadSeed(bridge.seed ? bridge.seed() : createDefaultWorkflow());
      bindEvents();
      renderAll();
      requestAnimationFrame(() => fitToView());
      notifyBridge();
      return api;
    },
    saveThen,
    isMounted: () => !!mountEl,
    getWf: () => state.wf
  };

  function updateTopBar() {
    const wf = state.wf;
    const titleWrap = document.getElementById('wf-title-wrap');
    if (state.editingTitle) {
      titleWrap.innerHTML = `<input class="wf-title-input" id="wf-title-input" value="${esc(wf.name)}" />`;
      const inp = document.getElementById('wf-title-input');
      inp.focus(); inp.select();
      const commit = () => {
        const val = inp.value.trim();
        state.editingTitle = false;
        if (val && val !== wf.name) {
          mutate(w => { w.name = val; }, { rerenderInspector: false });
        } else {
          updateTopBar();
        }
      };
      inp.onblur = commit;
      inp.onkeydown = (e) => {
        if (e.key === 'Enter') { e.preventDefault(); commit(); }
        if (e.key === 'Escape') { state.editingTitle = false; updateTopBar(); }
      };
    } else {
      titleWrap.innerHTML = `<button class="wf-title-btn" id="wf-title-btn" title="點擊即時改名">${esc(wf.name || '未命名 Workflow')}</button>`;
      document.getElementById('wf-title-btn').onclick = () => { state.editingTitle = true; updateTopBar(); };
    }

    document.getElementById('wf-meta-badge').textContent = `${wf.status} · v${wf.version}`;
    const chip = document.getElementById('save-chip');
    chip.className = `save-chip ${state.saveStatus}`;
    chip.textContent =
      state.saveStatus === 'clean' ? 'CLEAN_SAVED' :
      state.saveStatus === 'dirty' ? 'DIRTY_UNSAVED' :
      state.saveStatus === 'saving' ? 'SAVING…' :
      `SAVE_ERROR (${state.errorBanner?.code || 'ERR'})`;

    document.getElementById('btn-undo').disabled = !state.undoStack.length;
    document.getElementById('btn-redo').disabled = !state.redoStack.length;

    const dt = wf.updated_at ? new Date(wf.updated_at) : null;
    const updText = dt && !isNaN(dt)
      ? `Updated ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`
      : 'Updated —';
    document.getElementById('last-updated-label').textContent = updText;

    const val = validateWorkflow(wf);
    const vBtn = document.getElementById('btn-validator');
    const vCnt = document.getElementById('validator-count');
    vBtn.className = 'btn btn-sm validator-btn ' + (val.errors.length ? 'has-error' : val.warnings.length ? 'has-warn' : 'is-clean');
    vCnt.textContent = val.totalIssues > 0 ? `!${val.totalIssues}` : 'OK';

    // Conflict banner
    const banner = document.getElementById('conflict-banner');
    if (state.errorBanner) {
      banner.classList.remove('hidden');
      document.getElementById('conflict-banner-text').textContent = state.errorBanner.message;
      document.getElementById('btn-sync-latest').classList.toggle('hidden', state.errorBanner.code !== 409);
    } else {
      banner.classList.add('hidden');
    }

    // Debug panel metrics
    document.getElementById('debug-capacity').textContent = `${wf.nodes.length} / ${MAX_NODES} nodes`;
    document.getElementById('debug-version').textContent = `v${wf.version} / base v${wf.base_version}`;
    document.getElementById('minimap-count').textContent = `${wf.nodes.length}/${MAX_NODES}`;
    document.getElementById('btn-wire-style').textContent = state.wireStyle === 'curve' ? 'Curve' : 'Ortho';
    document.getElementById('btn-minimap').classList.toggle('active', state.showMinimap);
    document.getElementById('minimap').classList.toggle('hidden', !state.showMinimap);
    notifyBridge();
  }

  function renderEdges() {
    const val = state.wf;
    const pathsGroup = document.getElementById('edge-paths-group');
    const overlays = document.getElementById('edge-overlays');
    const nodeMap = Object.fromEntries(val.nodes.map(n => [n.node_id, n]));
    const drEdgeMap = {};
    if (state.dryRun && state.dryRun.steps) {
      state.dryRun.steps.slice(0, state.dryRun.currentIdx + 1).forEach((s, idx) => {
        if (s.edge_id) drEdgeMap[s.edge_id] = idx === state.dryRun.currentIdx ? 'dry-active' : `dry-${s.status.toLowerCase()}`;
      });
    }

    let pathsHtml = '';
    let ovHtml = '';
    val.edges.forEach(e => {
      const from = nodeMap[e.from_node];
      const to = nodeMap[e.to_node];
      if (!from || !to) return;
      const ports = getNodePorts(from);
      const port = ports.find(p => p.id === e.from_port) || { id: e.from_port, label: '', kind: 'default' };
      const a = getPortAnchor(from, port.id, false);
      const b = getPortAnchor(to, 'in', true);
      const { d, mx, my } = computeEdgePath(a, b, state.wireStyle);
      const isSelected = state.selectedEdgeId === e.id;
      const isFail = port.kind === 'failure';
      const drCls = drEdgeMap[e.id] || '';
      const marker =
        isSelected ? 'url(#arrow-selected)' :
        drCls === 'dry-ok' ? 'url(#arrow-ok)' :
        drCls === 'dry-warn' ? 'url(#arrow-warn)' :
        drCls === 'dry-blocked' ? 'url(#arrow-blocked)' :
        drCls === 'dry-active' ? 'url(#arrow-selected)' :
        isFail ? 'url(#arrow-failure)' : 'url(#arrow-default)';

      pathsHtml += `<path class="edge-path-hit" data-edge-id="${esc(e.id)}" d="${d}"></path>`;
      pathsHtml += `<path class="edge-path ${isFail ? 'failure' : ''} ${isSelected ? 'selected' : ''} ${drCls}" d="${d}" marker-end="${marker}"></path>`;

      const showLabel = port.label && port.label !== 'Next';
      const lblCls = isSelected ? 'is-selected' : port.kind === 'failure' ? 'is-failure' : port.kind === 'success' ? 'is-success' : '';
      ovHtml += `<div class="edge-mid-wrap" style="left:${mx}px;top:${my}px;">`;
      if (showLabel) {
        ovHtml += `<span class="edge-label ${lblCls}" data-edge-id="${esc(e.id)}">${esc(port.label)}</span>`;
      }
      ovHtml += `<button class="edge-add-btn" data-add-edge="${esc(e.id)}" title="喺呢條連線插入步驟">${ICONS.plus}</button>`;
      ovHtml += `</div>`;
      if (isSelected) {
        ovHtml += `<div class="edge-action-pop" style="left:${mx}px;top:${my}px;">
          <button class="btn btn-sm btn-danger-outline" style="height:24px;padding:0 8px;font-size:11px;" data-del-edge="${esc(e.id)}">刪除連線</button>
        </div>`;
      }
    });

    pathsGroup.innerHTML = pathsHtml;
    overlays.innerHTML = ovHtml;
  }

  function renderCanvas() {
    const val = validateWorkflow(state.wf);
    const nodeLayer = document.getElementById('node-layer');
    const outPortsUsed = new Set(state.wf.edges.map(e => `${e.from_node}::${e.from_port}`));
    const drNodeMap = {};
    let runningNodeId = null;
    if (state.dryRun && state.dryRun.steps) {
      state.dryRun.steps.slice(0, state.dryRun.currentIdx + 1).forEach((s, i) => {
        drNodeMap[s.node_id] = s.status;
        if (i === state.dryRun.currentIdx) runningNodeId = s.node_id;
      });
    }

    let html = '';
    state.wf.nodes.forEach(n => {
      const cat = getNodeCat(n);
      const tier = getNodeTier(n);
      const isSelected = state.selectedNodeId === n.node_id;
      const isTrigger = n.type === 'trigger';
      const issue = val.nodeIssues[n.node_id];
      const hasErr = issue && issue.errs.length > 0;
      const hasWarn = issue && !hasErr && issue.warns.length > 0;
      const drStatus = drNodeMap[n.node_id];
      const drCls = drStatus ? `dry-${drStatus} ${runningNodeId === n.node_id ? 'dry-running' : ''}` : '';
      const ports = getNodePorts(n);
      const trDef = isTrigger ? TRIGGER_MAP[state.wf.trigger.type] : null;
      const titleText = isTrigger ? (trDef ? trDef.ui : n.label) : n.label;
      const subText = isTrigger ? state.wf.trigger.type : n.type;

      html += `<div class="wf-node cat-${cat} ${isSelected ? 'selected' : ''} ${hasErr ? 'has-error' : ''} ${drCls}" data-node-id="${esc(n.node_id)}" style="left:${n.x}px;top:${n.y}px;">`;
      if (drStatus) {
        html += `<span class="node-dry-badge ${drStatus}">${drStatus}</span>`;
      }
      html += `<div class="node-hover-actions">
        ${isTrigger
          ? `<button class="node-act-btn" disabled data-tip="Trigger 鎖定不可複製">${ICONS.lock}</button>
             <button class="node-act-btn danger" disabled data-tip="Trigger 節點已鎖定，唔可以刪除">${ICONS.trash}</button>`
          : `<button class="node-act-btn" data-dup-node="${esc(n.node_id)}" data-tip="複製節點">${ICONS.dup}</button>
             <button class="node-act-btn danger" data-del-node="${esc(n.node_id)}" data-tip="刪除節點 (Delete)">${ICONS.trash}</button>`
        }
      </div>`;
      if (!isTrigger) {
        html += `<div class="node-port-in" data-port-in="${esc(n.node_id)}" title="連入 Port"></div>`;
      }
      html += `<div class="node-top-bar"></div>
        <div class="node-head">
          <div class="node-icon">${getNodeIcon(n)}</div>
          <div class="node-title-col">
            <div class="node-title-row">
              <span class="node-title" title="${esc(titleText)}">${esc(titleText)}</span>
              <span class="tier-chip tier-${tier}">${tier}</span>
            </div>
            <div class="node-type-sub" title="${esc(subText)}">${esc(subText)}</div>
          </div>
          <button class="node-help-btn" data-help-node="${esc(n.node_id)}" title="查看步驟說明">?</button>
        </div>
        <div class="node-body">
          <div class="node-summary-line">${esc(getNodeSummary(n))}</div>
          ${hasErr ? `<div class="node-inline-alert err">${esc(issue.errs[0])}</div>` : hasWarn ? `<div class="node-inline-alert warn">${esc(issue.warns[0])}</div>` : ''}
        </div>`;

      if (ports.length > 0) {
        html += `<div class="node-ports-out">`;
        ports.forEach(p => {
          const used = outPortsUsed.has(`${n.node_id}::${p.id}`);
          const pCls = p.kind === 'failure' ? 'is-failure' : p.kind === 'success' ? 'is-success' : p.kind === 'fallback' ? 'is-fallback' : '';
          html += `<div class="port-slot">
            <span class="port-slot-label ${pCls}" title="${esc(p.label)}">${esc(p.label)}</span>
            <div class="port-dot ${pCls}" data-port-out="${esc(n.node_id)}" data-port-id="${esc(p.id)}" title="拖曳連線：${esc(p.label)}"></div>
            ${!used ? `<div class="port-dangling-stem"></div><button class="port-dangling-add" data-add-port="${esc(n.node_id)}" data-port-id="${esc(p.id)}" title="新增下一步驟">${ICONS.plus}</button>` : ''}
          </div>`;
        });
        html += `</div>`;
      }
      html += `</div>`;
    });

    nodeLayer.innerHTML = html;

    // Measure actual rendered heights so SVG wires attach with pixel precision
    nodeLayer.querySelectorAll('.wf-node').forEach(el => {
      state.nodeHeights[el.dataset.nodeId] = el.offsetHeight;
    });
    renderEdges();
    updateTopBar();
    updateMinimap();
  }

  function updateMinimap() {
    if (!state.showMinimap) return;
    const svg = document.getElementById('minimap-svg');
    const stage = document.getElementById('canvas-stage');
    if (!svg || !stage || !state.wf.nodes.length) return;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    state.wf.nodes.forEach(n => {
      const h = getNodeHeight(n.node_id);
      minX = Math.min(minX, n.x); minY = Math.min(minY, n.y);
      maxX = Math.max(maxX, n.x + NODE_W); maxY = Math.max(maxY, n.y + h);
    });
    const pad = 120;
    minX -= pad; minY -= pad; maxX += pad; maxY += pad;
    const bw = Math.max(400, maxX - minX);
    const bh = Math.max(300, maxY - minY);
    const W = 196, H = 106;
    const scale = Math.min(W / bw, H / bh);
    const ox = (W - bw * scale) / 2;
    const oy = (H - bh * scale) / 2;
    const tx = x => ox + (x - minX) * scale;
    const ty = y => oy + (y - minY) * scale;
    const nodeMap = Object.fromEntries(state.wf.nodes.map(n => [n.node_id, n]));
    let content = '';
    state.wf.edges.forEach(e => {
      const a = nodeMap[e.from_node], b = nodeMap[e.to_node];
      if (!a || !b) return;
      content += `<line x1="${tx(a.x + NODE_W / 2)}" y1="${ty(a.y + getNodeHeight(a.node_id))}" x2="${tx(b.x + NODE_W / 2)}" y2="${ty(b.y)}" stroke="#cbd5e1" stroke-width="1"/>`;
    });
    const colors = { trigger: '#e11d48', action: '#2f72f6', logic: '#d97706', ai: '#7c3aed' };
    state.wf.nodes.forEach(n => {
      const sel = n.node_id === state.selectedNodeId;
      content += `<rect x="${tx(n.x)}" y="${ty(n.y)}" width="${Math.max(8, NODE_W * scale)}" height="${Math.max(5, getNodeHeight(n.node_id) * scale)}" rx="2" fill="${sel ? '#2f72f6' : colors[getNodeCat(n)]}" opacity="${sel ? 1 : 0.72}"/>`;
    });
    const vx = (-state.view.x) / state.view.zoom;
    const vy = (-state.view.y) / state.view.zoom;
    const vw = stage.clientWidth / state.view.zoom;
    const vh = stage.clientHeight / state.view.zoom;
    content += `<rect x="${tx(vx)}" y="${ty(vy)}" width="${vw * scale}" height="${vh * scale}" fill="rgba(47,114,246,0.08)" stroke="#2f72f6" stroke-width="1.2" rx="1"/>`;
    svg.innerHTML = content;
    svg._mmBounds = { minX, minY, scale, ox, oy };
  }

  /* ================================================================
   * 10. Dedicated Inspector Panels (Zero blank states)
   * ================================================================ */
  function renderInspector() {
    const panel = document.getElementById('inspector');
    const node = state.wf.nodes.find(n => n.node_id === state.selectedNodeId);
    if (!node) {
      panel.innerHTML = renderWorkflowOverview();
      bindOverviewEvents(panel);
      return;
    }
    const cat = getNodeCat(node);
    const tier = getNodeTier(node);
    const def = node.type === 'trigger' ? TRIGGER_MAP[state.wf.trigger.type] : STEP_MAP[node.type];
    const headTitle = node.type === 'trigger' ? 'Trigger Settings' : node.label;
    const headSub = node.type === 'trigger' ? state.wf.trigger.type : `${node.type} · ${node.node_id}`;

    let bodyHtml = '';
    if (node.type === 'trigger') bodyHtml = renderTriggerInspector();
    else if (node.type === 'send_message') bodyHtml = renderSendMessageInspector(node);
    else if (node.type === 'assign') bodyHtml = renderAssignInspector(node);
    else if (node.type === 'wait') bodyHtml = renderWaitInspector(node);
    else if (node.type === 'ai_intent_classifier') bodyHtml = renderAiClassifierInspector(node);
    else bodyHtml = renderGenericStepInspector(node, def);

    panel.innerHTML = `
      <div class="insp-head cat-${cat}">
        <div class="node-icon">${getNodeIcon(node)}</div>
        <div class="insp-head-info">
          <div class="insp-title"><span class="trunc">${esc(headTitle)}</span><span class="tier-chip tier-${tier}">${tier}</span></div>
          <div class="insp-sub">${esc(headSub)}</div>
        </div>
        <button class="btn btn-ghost btn-icon" id="insp-overview-btn" title="Workflow 總覽與 Audit Log" style="width:28px;height:28px;">✕</button>
      </div>
      <div class="insp-body">${bodyHtml}</div>
    `;
    document.getElementById('insp-overview-btn').onclick = () => {
      state.selectedNodeId = null;
      renderCanvas();
      renderInspector();
    };
    bindInspectorEvents(panel, node);
  }

  function renderWorkflowOverview() {
    const wf = state.wf;
    const val = validateWorkflow(wf);
    const auditHtml = (wf.audit_log || []).map(a => `
      <div class="audit-row">
        <div class="audit-row-top">
          <span class="mono">v${a.version} (base v${a.base_version})</span>
          <span style="color:var(--text-muted);font-weight:400;" class="tabular">${esc(a.at)}</span>
        </div>
        <div>${esc(a.reason)}</div>
        <div style="color:var(--text-muted);font-size:10.5px;">by ${esc(a.actor)}</div>
      </div>`).join('');
    return `
      <div class="insp-head">
        <div class="node-icon" style="background:var(--primary-soft);color:var(--primary);">${ICONS.workflow}</div>
        <div class="insp-head-info">
          <div class="insp-title"><span class="trunc">Workflow 總覽</span></div>
          <div class="insp-sub">${esc(wf.id)} · ${esc(wf.workspace_id)}</div>
        </div>
      </div>
      <div class="insp-body">
        <div class="insp-section">
          <div class="field">
            <label class="insp-label">Description</label>
            <textarea class="textarea" id="ov-desc" rows="3">${esc(wf.description || '')}</textarea>
          </div>
          <div class="field-row">
            <div class="field">
              <label class="insp-label">Status</label>
              <select class="select" id="ov-status">
                <option value="draft" ${wf.status === 'draft' ? 'selected' : ''}>draft</option>
                <option value="published" ${wf.status === 'published' ? 'selected' : ''}>published</option>
                <option value="disabled" ${wf.status === 'disabled' ? 'selected' : ''}>disabled</option>
              </select>
            </div>
            <div class="field">
              <label class="insp-label">Priority（細=先）</label>
              <input class="input tabular" type="number" id="ov-priority" value="${wf.priority}" />
            </div>
          </div>
          <div class="toggle-row">
            <div class="toggle-text">
              <div class="toggle-title">Enabled（獨立開關）</div>
              <div class="toggle-sub">同 status 分開儲存；關咗即時停跑</div>
            </div>
            <label class="switch"><input type="checkbox" id="ov-enabled" ${wf.enabled ? 'checked' : ''}><span class="switch-slider"></span></label>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted);padding-top:4px;">
            <span>節點容量</span><span class="mono">${wf.nodes.length} / ${MAX_NODES}</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted);">
            <span>Validator</span><span class="mono">${val.errors.length} err · ${val.warnings.length} warn</span>
          </div>
        </div>
        <div class="insp-section">
          <div class="insp-label"><span>TODO(SML) 未拍板留白清單</span><span class="todo-tag">${TODO_SML_ITEMS.length}</span></div>
          ${TODO_SML_ITEMS.slice(0, 5).map(t => `<div class="todo-box" style="padding:7px 9px;font-size:11px;"><strong>${esc(t.title)}</strong><br/>${esc(t.detail)}</div>`).join('')}
        </div>
        <div class="insp-section">
          <div class="insp-label"><span>Publish Audit Log</span><span class="mono" style="color:var(--text-muted);">${(wf.audit_log || []).length}</span></div>
          ${auditHtml || '<div class="insp-hint">暫無發佈紀錄</div>'}
        </div>
      </div>`;
  }

  function bindOverviewEvents(panel) {
    panel.querySelector('#ov-desc').onchange = (e) => mutate(w => { w.description = e.target.value; }, { rerenderInspector: false });
    panel.querySelector('#ov-status').onchange = (e) => mutate(w => { w.status = e.target.value; }, { rerenderInspector: false });
    panel.querySelector('#ov-priority').onchange = (e) => mutate(w => { w.priority = Number(e.target.value) || 100; }, { rerenderInspector: false });
    panel.querySelector('#ov-enabled').onchange = (e) => mutate(w => { w.enabled = e.target.checked; }, { rerenderInspector: false });
  }

  function renderTriggerInspector() {
    const tr = state.wf.trigger;
    const def = TRIGGER_MAP[tr.type];
    const rules = tr.conditions?.rules || [];
    const hasAntiSelf = rules.some(r => r.category === 'source' && r.operator === 'is_not_equal_to' && String(r.value).toLowerCase() === 'workflow');
    const vars = getTriggerVars(tr.type);
    const filteredVars = state.varSearch
      ? vars.filter(v => `${v.key} ${v.ref} ${v.label}`.toLowerCase().includes(state.varSearch.toLowerCase()))
      : vars;

    const groups = { GA: [], GATED: [], PLANNED: [] };
    TRIGGER_CATALOG.forEach(t => groups[t.tier].push(t));
    const opts = Object.entries(groups).map(([tier, items]) =>
      `<optgroup label="${tier}">${items.map(t => `<option value="${esc(t.type)}" ${t.type === tr.type ? 'selected' : ''}>${esc(t.type)} — ${esc(t.ui)}</option>`).join('')}</optgroup>`
    ).join('');

    return `
      <div class="insp-section">
        <div class="field">
          <label class="insp-label"><span>Trigger Type（Canonical Engine 名）</span><span class="tier-chip tier-${def?.tier || 'GA'}">${def?.tier || 'GA'}</span></label>
          <select class="select" id="trig-type">${opts}</select>
          <div class="insp-hint">UI 對照 respond.io：<strong>${esc(def?.ui || '—')}</strong> · 入口 <span class="mono">${esc(def?.entry || '')}</span></div>
        </div>
        ${def?.tier !== 'GA' ? `<div class="${def.tier === 'GATED' ? 'warn-box' : 'err-box'}"><strong>${def.tier}</strong>：${esc(def.desc)}</div>` : ''}
        ${tr.type === 'state.no_reply' ? `
          <div class="field">
            <label class="insp-label">No Reply 閾值（分鐘）</label>
            <input class="input tabular" type="number" min="1" id="trig-threshold" value="${tr.state_threshold_minutes ?? 30}" />
          </div>` : ''}
      </div>

      <!-- Conditions Accordion -->
      <div class="accordion">
        <button class="acc-head" data-acc="trig_cond">
          <span>Conditions</span>
          <span class="acc-head-right"><span class="tabular">${rules.length} 條</span>${state.accordions.trig_cond ? ICONS.chevDown : ICONS.chevRight}</span>
        </button>
        ${state.accordions.trig_cond ? `<div class="acc-body">
          ${!hasAntiSelf ? `<div class="warn-box" style="display:flex;flex-direction:column;gap:6px;">
            <span>防自觸提醒：未排除 <code>source ≠ workflow</code></span>
            <button class="btn btn-sm" id="trig-add-antiself" style="align-self:flex-start;">+ 一鍵加入防自觸條件</button>
          </div>` : ''}
          <div class="field-row">
            <span style="font-size:11.5px;color:var(--text-muted);flex:0 0 auto;">Combinator (單層)</span>
            <select class="select" id="trig-combinator" style="max-width:110px;">
              <option value="AND" ${tr.conditions.combinator === 'AND' ? 'selected' : ''}>AND</option>
              <option value="OR" ${tr.conditions.combinator === 'OR' ? 'selected' : ''}>OR</option>
            </select>
          </div>
          ${rules.map((r, i) => `
            <div class="cond-row">
              <select class="select" data-cond-cat="${i}">${CONDITION_CATEGORIES.map(c => `<option value="${c}" ${r.category === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
              <select class="select" data-cond-op="${i}">${CONDITION_OPS.map(o => `<option value="${o.value}" ${r.operator === o.value ? 'selected' : ''}>${o.label}</option>`).join('')}</select>
              <input class="input" data-cond-val="${i}" value="${esc(r.value)}" placeholder="value" ${r.operator === 'exists' || r.operator === 'does_not_exist' ? 'disabled' : ''} />
              <button class="node-act-btn danger" data-cond-del="${i}" title="刪除條件">${ICONS.trash}</button>
            </div>`).join('')}
          <button class="btn btn-sm" id="trig-add-rule">+ 新增條件</button>
          <div class="insp-hint">v1 只做單層 combinator；欄位缺值當 false（exists 除外）。</div>
        </div>` : ''}
      </div>

      <!-- Variables Accordion -->
      <div class="accordion">
        <button class="acc-head" data-acc="trig_vars">
          <span>Trigger Variables</span>
          <span class="acc-head-right"><span class="tabular">${vars.length} 個</span>${state.accordions.trig_vars ? ICONS.chevDown : ICONS.chevRight}</span>
        </button>
        ${state.accordions.trig_vars ? `<div class="acc-body">
          <input class="input" id="trig-var-search" placeholder="搜尋變數名或 respond.io 對照..." value="${esc(state.varSearch)}" />
          <div style="display:flex;flex-direction:column;gap:5px;max-height:190px;overflow-y:auto;">
            ${filteredVars.map(v => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;background:var(--surface-muted);">
                <div style="min-width:0;">
                  <div class="mono" style="font-size:11px;font-weight:600;color:var(--primary);overflow:hidden;text-overflow:ellipsis;">{{${esc(v.key)}}}</div>
                  <div style="font-size:10.5px;color:var(--text-muted);">${esc(v.label)} · ref: <span class="mono">${esc(v.ref)}</span></div>
                </div>
                <button class="btn btn-sm" data-copy-var="{{${esc(v.key)}}}" style="height:24px;padding:0 7px;font-size:10.5px;">Copy</button>
              </div>`).join('') || '<div class="insp-hint">搵唔到相符變數</div>'}
          </div>
        </div>` : ''}
      </div>

      <!-- Advanced -->
      <div class="insp-section">
        <div class="insp-label">Advanced</div>
        <div class="toggle-row">
          <div class="toggle-text">
            <div class="toggle-title">Trigger once per contact</div>
            <div class="toggle-sub">每位聯絡人只觸發一次</div>
          </div>
          <label class="switch"><input type="checkbox" id="trig-once" ${tr.advanced?.trigger_once_per_contact ? 'checked' : ''}><span class="switch-slider"></span></label>
        </div>
        <div class="todo-box">
          <strong>dedupe_scope</strong><br/>
          C-4 已拍板：<code>workspace_workflow_contact</code>（唔包 version）— 同一 contact 對同一 workflow 永久只觸發一次，republish 唔重置。
        </div>
      </div>
    `;
  }

  function renderSendMessageInspector(node) {
    const c = node.config || {};
    const bodyInvalid = !c.default_body || !c.default_body.trim();
    return `
      <div class="insp-section">
        <div class="field">
          <label class="insp-label">步驟名稱</label>
          <input class="input" id="node-label" value="${esc(node.label)}" />
        </div>
        <div class="field-row">
          <div class="field">
            <label class="insp-label">Channel</label>
            <select class="select" id="sm-channel">${CHANNELS.map(ch => `<option value="${ch.value}" ${c.channel === ch.value ? 'selected' : ''}>${ch.label}</option>`).join('')}</select>
          </div>
          <div class="field" style="max-width:116px;">
            <label class="insp-label">Type</label>
            <select class="select" id="sm-type">
              <option value="text" ${c.msg_type === 'text' ? 'selected' : ''}>text</option>
              <option value="snippet" ${c.msg_type === 'snippet' ? 'selected' : ''}>snippet</option>
              <option value="template" ${c.msg_type === 'template' ? 'selected' : ''}>template</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Default Collapsible Response -->
      <div class="accordion">
        <button class="acc-head" data-acc="msg_def">
          <span>Default Response</span>
          <span class="acc-head-right">${bodyInvalid ? '<span style="color:var(--danger);">必填</span>' : '已填寫'}${state.accordions.msg_def ? ICONS.chevDown : ICONS.chevRight}</span>
        </button>
        ${state.accordions.msg_def ? `<div class="acc-body">
          <textarea class="textarea ${bodyInvalid ? 'invalid' : ''}" id="sm-default-body" rows="4" placeholder="輸入預設回覆訊息...">${esc(c.default_body || '')}</textarea>
          ${bodyInvalid ? '<div class="field-error">Default 訊息內容不可留空。</div>' : ''}
          <div class="insp-hint">點擊變數 chip 插入至訊息游標位置：</div>
          <div class="chip-wrap">${VAR_CHIPS.map(v => `<button class="var-chip" type="button" data-insert-var="${esc(v)}">${esc(v)}</button>`).join('')}</div>
        </div>` : ''}
      </div>

      <!-- Per-channel overrides -->
      <div class="insp-section">
        <div class="insp-label"><span>Channel Overrides</span><span class="mono" style="color:var(--text-muted);">${(c.channel_overrides || []).length}</span></div>
        ${(c.channel_overrides || []).map((ov, idx) => `
          <div class="channel-card">
            <div class="channel-card-head">
              <select class="select" data-ov-ch="${idx}" style="max-width:155px;padding:3px 6px;font-size:11.5px;">
                ${CHANNELS.filter(x => x.value !== 'last_interacted_channel').map(ch => `<option value="${ch.value}" ${ov.channel === ch.value ? 'selected' : ''}>${ch.label}</option>`).join('')}
              </select>
              <button class="node-act-btn danger" data-ov-del="${idx}" title="移除覆寫">${ICONS.trash}</button>
            </div>
            <div class="channel-card-body">
              <select class="select" data-ov-type="${idx}" style="padding:4px 6px;font-size:11.5px;">
                <option value="text" ${ov.msg_type === 'text' ? 'selected' : ''}>text</option>
                <option value="template" ${ov.msg_type === 'template' ? 'selected' : ''}>template</option>
                <option value="snippet" ${ov.msg_type === 'snippet' ? 'selected' : ''}>snippet</option>
              </select>
              <textarea class="textarea" data-ov-body="${idx}" rows="2" placeholder="此渠道專屬內容...">${esc(ov.body || '')}</textarea>
            </div>
          </div>`).join('')}
        <button class="btn btn-sm btn-soft" id="sm-add-channel">+ Add Channel Response</button>
      </div>

      <!-- Failure Branch Toggle & Delay TODO -->
      <div class="insp-section">
        <div class="toggle-row">
          <div class="toggle-text">
            <div class="toggle-title">Failure Branch（失敗出口）</div>
            <div class="toggle-sub">開啟後畫布即時多出紅色 Failure Port</div>
          </div>
          <label class="switch"><input type="checkbox" id="sm-failure-toggle" ${c.failure_branch ? 'checked' : ''}><span class="switch-slider"></span></label>
        </div>
        ${!c.failure_branch ? '<div class="warn-box">關閉狀態下，發送失敗會直接中止成條 workflow 並記 <code>FAILED</code>。</div>' : ''}
        <div class="field">
          <label class="insp-label"><span>reply_delay_seconds</span></label>
          <input class="input tabular" type="number" id="sm-delay" value="${esc(c.reply_delay_seconds ?? '')}" placeholder="預設 1 秒（tenant 可調 0–10）" />
        </div>
      </div>
    `;
  }

  function renderAssignInspector(node) {
    const c = node.config || {};
    const needTarget = c.target_type !== 'unassign';
    const isInvalid = needTarget && (!c.target_value || !String(c.target_value).trim());
    return `
      <div class="insp-section">
        <div class="field">
          <label class="insp-label">步驟名稱</label>
          <input class="input" id="node-label" value="${esc(node.label)}" />
        </div>
        <div class="field">
          <label class="insp-label">Assign Target Type</label>
          <select class="select" id="as-type">
            <option value="team" ${c.target_type === 'team' ? 'selected' : ''}>Team</option>
            <option value="user" ${c.target_type === 'user' ? 'selected' : ''}>User (Agent)</option>
            <option value="ai_agent" ${c.target_type === 'ai_agent' ? 'selected' : ''}>AI Agent</option>
            <option value="workspace" ${c.target_type === 'workspace' ? 'selected' : ''}>Workspace Queue</option>
            <option value="unassign" ${c.target_type === 'unassign' ? 'selected' : ''}>Unassign</option>
          </select>
        </div>
        ${needTarget ? `<div class="field">
          <label class="insp-label"><span>${c.target_type === 'team' ? 'Team' : 'Assignee'}<span class="req">*</span></span></label>
          ${c.target_type === 'team'
            ? `<select class="select ${isInvalid ? 'invalid' : ''}" id="as-value">
                <option value="">— 請選擇 Team（必填）—</option>
                ${TEAMS.map(t => `<option value="${esc(t)}" ${c.target_value === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
              </select>`
            : `<input class="input ${isInvalid ? 'invalid' : ''}" id="as-value" value="${esc(c.target_value || '')}" placeholder="輸入對象名稱或 ID" />`
          }
          ${isInvalid ? '<div class="field-error">必填：未選擇指派對象會擋住 Publish。</div>' : ''}
        </div>` : ''}
        <div class="field">
          <label class="insp-label">Routing Strategy</label>
          <select class="select" id="as-strategy">
            <option value="least_open" ${c.strategy === 'least_open' ? 'selected' : ''}>least_open（最少處理中優先）</option>
            <option value="round_robin" ${c.strategy === 'round_robin' ? 'selected' : ''}>round_robin（輪流派發）</option>
          </select>
        </div>
      </div>
      <div class="insp-section">
        <div class="insp-label">Advanced Routing</div>
        <div class="toggle-row">
          <div class="toggle-text">
            <div class="toggle-title">Online only</div>
            <div class="toggle-sub">只派發俾上線中成員</div>
          </div>
          <label class="switch"><input type="checkbox" id="as-online" ${c.online_only ? 'checked' : ''}><span class="switch-slider"></span></label>
        </div>
        <div class="field">
          <label class="insp-label">max_open_contacts</label>
          <input class="input tabular" type="number" min="1" id="as-max" value="${c.max_open_contacts ?? 10}" />
        </div>
        <div class="info-box">Assign To 自帶 <strong>Success</strong> 及 <strong>Failure</strong> 雙出口 Port，可直接於畫布接駁。</div>
      </div>
    `;
  }

  function renderWaitInspector(node) {
    const c = node.config || {};
    const isInvalid = !(Number(c.duration) > 0);
    return `
      <div class="insp-section">
        <div class="field">
          <label class="insp-label">步驟名稱</label>
          <input class="input" id="node-label" value="${esc(node.label)}" />
        </div>
        <div class="field">
          <label class="insp-label"><span>等待時間 (Durable Timer)<span class="req">*</span></span></label>
          <div class="field-row">
            <input class="input tabular ${isInvalid ? 'invalid' : ''}" type="number" min="1" id="wt-duration" value="${esc(c.duration ?? '')}" placeholder="必填 (> 0)" />
            <select class="select" id="wt-unit">
              <option value="seconds" ${c.unit === 'seconds' ? 'selected' : ''}>秒 (seconds)</option>
              <option value="minutes" ${c.unit === 'minutes' ? 'selected' : ''}>分 (minutes)</option>
              <option value="hours" ${c.unit === 'hours' ? 'selected' : ''}>時 (hours)</option>
              <option value="days" ${c.unit === 'days' ? 'selected' : ''}>日 (days)</option>
            </select>
          </div>
          ${isInvalid ? '<div class="field-error">必填：等待時間必須大於 0。</div>' : ''}
        </div>
        <div class="toggle-row">
          <div class="toggle-text">
            <div class="toggle-title">狀態變化時取消計時</div>
            <div class="toggle-sub">例如客戶回覆或對話結案時自動取消</div>
          </div>
          <label class="switch"><input type="checkbox" id="wt-cancel" ${c.cancel_on_status_change ? 'checked' : ''}><span class="switch-slider"></span></label>
        </div>
      </div>
    `;
  }

  function renderAiClassifierInspector(node) {
    const c = node.config || {};
    const intents = c.intents || [];
    return `
      <div class="insp-section">
        <div class="field">
          <label class="insp-label">步驟名稱</label>
          <input class="input" id="node-label" value="${esc(node.label)}" />
        </div>
        <div class="field">
          <label class="insp-label">Classifier Engine</label>
          <select class="select" id="ai-model">
            <option value="hybrid-kb-intent" ${c.model === 'hybrid-kb-intent' ? 'selected' : ''}>Hybrid Intent + KB Retrieval</option>
            <option value="crfx-intent-v1" ${c.model === 'crfx-intent-v1' ? 'selected' : ''}>CRFX Intent v1 (Light)</option>
          </select>
        </div>
        <div class="field">
          <label class="insp-label"><span>Global Intent Threshold</span><span class="mono">${(Number(c.global_threshold) || 0).toFixed(2)}</span></label>
          <input type="range" min="0.1" max="0.99" step="0.01" id="ai-global-th" value="${c.global_threshold ?? 0.72}" style="width:100%;accent-color:var(--cat-ai);" />
        </div>
      </div>

      <div class="insp-section">
        <div class="insp-label"><span>Intents（每個 Intent 對應一個出口 Port）</span><span class="mono">${intents.length}</span></div>
        ${intents.map((it, i) => `
          <div class="intent-card">
            <div class="intent-card-head">
              <input class="input" data-int-name="${i}" value="${esc(it.name)}" placeholder="Intent 名稱" style="padding:5px 8px;font-weight:600;" />
              <button class="node-act-btn danger" data-int-del="${i}" title="刪除 Intent">${ICONS.trash}</button>
            </div>
            <input class="input" data-int-utt="${i}" value="${esc(it.utterances || '')}" placeholder="例句關鍵字（逗號分隔）" style="padding:4px 8px;font-size:11.5px;" />
            <div style="display:flex;align-items:center;gap:8px;font-size:11px;color:var(--text-muted);">
              <span>門檻</span>
              <input type="range" min="0.1" max="0.99" step="0.01" data-int-th="${i}" value="${it.threshold ?? 0.75}" style="flex:1;accent-color:var(--cat-ai);" />
              <span class="mono" style="min-width:34px;text-align:right;color:var(--text);">${(Number(it.threshold) || 0).toFixed(2)}</span>
            </div>
          </div>`).join('')}
        <button class="btn btn-sm btn-soft" id="ai-add-intent">+ Add Intent</button>
      </div>

      <div class="insp-section">
        <div class="insp-label"><span>Fallback &amp; KB Gate</span><span class="todo-tag">TODO(SML)</span></div>
        <div class="field">
          <label class="insp-label">Fallback 過渡句文案（未拍板）</label>
          <input class="input" id="ai-fallback-copy" value="${esc(c.fallback_copy || '')}" placeholder="TODO(SML)：預設過渡文案待定" />
        </div>
        <div class="todo-box">
          <strong>KB tenant_floor (C-5)</strong>：唔寫死 5.0（待核 KB Spec v2 正本）。<br/>
          <strong>Intent vs KB 門檻合成</strong>：加權 / AND / OR 規則未拍板，保留留白。
        </div>
      </div>
    `;
  }

  function renderGenericStepInspector(node, def) {
    const c = node.config || {};
    let extra = '';
    if (node.type === 'close_conversation') {
      extra = `
        <div class="field">
          <label class="insp-label"><span>結案碼 (tenant 單一來源 · C-6)</span></label>
          <select class="select" id="g-cat">${CLOSURE_CODES.map(k => `<option value="${k}" ${c.category === k ? 'selected' : ''}>${k}</option>`).join('')}</select>
        </div>
        <div class="field">
          <label class="insp-label">Summary（選填）</label>
          <textarea class="textarea" id="g-summary" rows="2">${esc(c.summary || '')}</textarea>
        </div>
        <div class="toggle-row">
          <div class="toggle-text"><div class="toggle-title">結案時同時 Unassign</div></div>
          <label class="switch"><input type="checkbox" id="g-unassign" ${c.unassign ? 'checked' : ''}><span class="switch-slider"></span></label>
        </div>`;
    } else if (node.type === 'date_time') {
      extra = `
        <div class="info-box">讀取 <strong>per-tenant 辦公時間表</strong>（單一來源）。</div>
        <div class="toggle-row">
          <div class="toggle-text"><div class="toggle-title">date_range override</div><div class="toggle-sub">臨時假期／活動時段覆寫</div></div>
          <label class="switch"><input type="checkbox" id="g-dt-ovr" ${c.use_override ? 'checked' : ''}><span class="switch-slider"></span></label>
        </div>
        ${c.use_override ? `<div class="field-row">
          <input class="input" type="date" id="g-dt-from" value="${esc(c.override_from || '')}" />
          <input class="input" type="date" id="g-dt-to" value="${esc(c.override_to || '')}" />
        </div>` : ''}`;
    } else if (node.type === 'update_contact_field') {
      const inv = !c.value || !String(c.value).trim();
      extra = `
        <div class="field"><label class="insp-label">Field Key</label><input class="input mono" id="g-fkey" value="${esc(c.field_key || '')}" /></div>
        <div class="field"><label class="insp-label">Value<span class="req">*</span></label><input class="input ${inv ? 'invalid' : ''}" id="g-fval" value="${esc(c.value || '')}" placeholder="必填" />
        ${inv ? '<div class="field-error">必填：請輸入寫入值。</div>' : ''}</div>`;
    } else if (node.type === 'update_contact_tag') {
      extra = `
        <div class="field"><label class="insp-label">Action</label><select class="select" id="g-tact"><option value="add" ${c.action === 'add' ? 'selected' : ''}>add</option><option value="remove" ${c.action === 'remove' ? 'selected' : ''}>remove</option></select></div>
        <div class="field"><label class="insp-label">Tag Name</label><input class="input" id="g-tname" value="${esc(c.tag || '')}" /></div>`;
    } else if (node.type === 'add_comment') {
      extra = `<div class="field"><label class="insp-label">內部備註（支援 @mention / $var）</label><textarea class="textarea" id="g-comment" rows="3">${esc(c.text || '')}</textarea></div>`;
    } else if (node.type === 'set_lifecycle_stage') {
      extra = `<div class="field"><label class="insp-label">Lifecycle Stage (#166)</label><select class="select" id="g-stage">${LIFECYCLE_STAGES.map(s => `<option value="${s}" ${c.stage === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>`;
    } else if (node.type === 'ask_question') {
      extra = `
        <div class="field"><label class="insp-label">問題內容</label><textarea class="textarea" id="g-qtext" rows="2">${esc(c.question || '')}</textarea></div>
        <div class="field"><label class="insp-label">問題類型（9 種）</label><select class="select" id="g-qtype">${QUESTION_TYPES.map(q => `<option value="${q}" ${c.qtype === q ? 'selected' : ''}>${q}</option>`).join('')}</select></div>
        <div class="field-row">
          <div class="field"><label class="insp-label">Timeout（小時）</label><input class="input" id="g-qto" value="${esc(c.timeout_value || '')}" placeholder="24" /></div>
          <div class="field"><label class="insp-label">Retry（答錯重試）</label><input class="input" id="g-qretry" value="${esc(c.retry_count || '')}" placeholder="2" /></div>
        </div>`;
    } else if (node.type === 'start_ai_agent') {
      const secs = c.sections || {};
      const total = Object.values(secs).join('').length;
      extra = `
        <div class="info-box">C-2 定案：<strong>5 段式</strong> Instructions 骨架（上限 15,000 字），取代已廢止 4 段寫法。</div>
        <div style="display:flex;justify-content:space-between;font-size:11.5px;"><span>總字數</span><span class="mono" style="color:${total > 15000 ? 'var(--danger)' : 'var(--text-muted)'};">${total} / 15,000</span></div>
        ${AI_SECTIONS.map(s => `
          <div class="field">
            <label class="insp-label mono" style="font-size:10.5px;">${s.label}</label>
            <textarea class="textarea" rows="2" data-ai-sec="${s.key}" placeholder="${esc(s.ph)}">${esc(secs[s.key] || '')}</textarea>
          </div>`).join('')}`;
    } else if (node.type === 'branch') {
      extra = `
        <div class="field"><label class="insp-label">Combinator（單層）</label><select class="select" id="g-bcomb"><option value="AND" ${c.combinator === 'AND' ? 'selected' : ''}>AND</option><option value="OR" ${c.combinator === 'OR' ? 'selected' : ''}>OR</option></select></div>
        <div class="info-box">Branch 固定具備 <strong>If True</strong> 與 <strong>Else</strong> 兜底出口。</div>`;
    } else if (node.type === 'jump_to') {
      const targets = state.wf.nodes.filter(n => n.node_id !== node.node_id && n.type !== 'trigger');
      extra = `
        <div class="warn-box">GATED：具環路風險，請設定 max_jumps（預設 1）。</div>
        <div class="field"><label class="insp-label">Target Step</label><select class="select" id="g-jtgt"><option value="">— 選擇目標 —</option>${targets.map(t => `<option value="${t.node_id}" ${c.target_node_id === t.node_id ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}</select></div>
        <div class="field"><label class="insp-label">max_jumps</label><input class="input tabular" type="number" min="1" id="g-jmax" value="${c.max_jumps ?? 1}" /></div>`;
    } else if (node.type === 'trigger_workflow') {
      extra = `
        <div class="warn-box">GATED：<code>max_call_depth</code> 預設 3（已拍板）＋環偵測。</div>
        <div class="field"><label class="insp-label">Target Workflow ID</label><input class="input mono" id="g-twid" value="${esc(c.target_workflow_id || '')}" placeholder="wf_..." /></div>
        <div class="field"><label class="insp-label">max_call_depth</label><input class="input tabular" type="number" id="g-tdepth" value="${esc(c.max_call_depth || '')}" placeholder="3" /></div>`;
    } else if (node.type === 'http_request') {
      extra = `
        <div class="warn-box"><strong>GATED</strong>：安全合約已定版（凍結版 §7），但執行未開（Phase 2 先開）。</div>
        <div class="field-row">
          <select class="select" id="g-hmethod" style="max-width:96px;"><option ${c.method === 'POST' ? 'selected' : ''}>POST</option><option ${c.method === 'GET' ? 'selected' : ''}>GET</option><option ${c.method === 'PUT' ? 'selected' : ''}>PUT</option></select>
          <input class="input mono" id="g-hurl" value="${esc(c.url || '')}" />
        </div>`;
    } else if (def && def.tier === 'PLANNED') {
      extra = `<div class="err-box"><strong>PLANNED</strong>：${esc(def.help)}</div>`;
    } else if (node.type === 'handoff_to_human') {
      extra = `<div class="field"><label class="insp-label">交接備註</label><textarea class="textarea" id="g-hnote" rows="3">${esc(c.note || '')}</textarea></div>`;
    } else {
      extra = `<div class="info-box">${esc(def?.help || '零額外設定步驟。')}</div>`;
    }

    return `
      <div class="insp-section">
        <div class="field">
          <label class="insp-label">步驟名稱</label>
          <input class="input" id="node-label" value="${esc(node.label)}" />
        </div>
        ${extra}
      </div>
      <div class="insp-section">
        <div class="insp-hint">${esc(def?.help || '')}</div>
      </div>`;
  }
  function bindInspectorEvents(panel, node) {
    const q = (sel) => panel.querySelector(sel);
    const labelInp = q('#node-label');
    if (labelInp) labelInp.oninput = (e) => { node.label = e.target.value; markDirty(); renderCanvas(); };

    // Accordions
    panel.querySelectorAll('[data-acc]').forEach(btn => {
      btn.onclick = () => {
        const k = btn.dataset.acc;
        state.accordions[k] = !state.accordions[k];
        renderInspector();
      };
    });

    if (node.type === 'trigger') {
      q('#trig-type').onchange = (e) => mutate(w => { w.trigger.type = e.target.value; });
      const th = q('#trig-threshold');
      if (th) th.onchange = (e) => mutate(w => { w.trigger.state_threshold_minutes = Math.max(1, Number(e.target.value) || 30); }, { rerenderInspector: false });
      const comb = q('#trig-combinator');
      if (comb) comb.onchange = (e) => mutate(w => { w.trigger.conditions.combinator = e.target.value; }, { rerenderInspector: false });
      const addAnti = q('#trig-add-antiself');
      if (addAnti) addAnti.onclick = () => mutate(w => {
        w.trigger.conditions.rules.unshift({ id: uid('r'), category: 'source', operator: 'is_not_equal_to', value: 'workflow' });
      });
      const addRule = q('#trig-add-rule');
      if (addRule) addRule.onclick = () => mutate(w => {
        w.trigger.conditions.rules.push({ id: uid('r'), category: 'channel', operator: 'is_equal_to', value: '' });
      });
      panel.querySelectorAll('[data-cond-cat]').forEach(el => {
        el.onchange = (e) => mutate(w => { w.trigger.conditions.rules[Number(el.dataset.condCat)].category = e.target.value; }, { rerenderInspector: false });
      });
      panel.querySelectorAll('[data-cond-op]').forEach(el => {
        el.onchange = (e) => mutate(w => { w.trigger.conditions.rules[Number(el.dataset.condOp)].operator = e.target.value; });
      });
      panel.querySelectorAll('[data-cond-val]').forEach(el => {
        el.oninput = (e) => { state.wf.trigger.conditions.rules[Number(el.dataset.condVal)].value = e.target.value; markDirty(); renderCanvas(); };
      });
      panel.querySelectorAll('[data-cond-del]').forEach(el => {
        el.onclick = () => mutate(w => { w.trigger.conditions.rules.splice(Number(el.dataset.condDel), 1); });
      });
      const vs = q('#trig-var-search');
      if (vs) vs.oninput = (e) => {
        state.varSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderInspector();
        const next = document.getElementById('trig-var-search');
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      };
      panel.querySelectorAll('[data-copy-var]').forEach(el => {
        el.onclick = () => {
          const val = el.dataset.copyVar;
          if (navigator.clipboard) navigator.clipboard.writeText(val).catch(() => {});
          showToast(`已複製 ${val}`);
        };
      });
      q('#trig-once').onchange = (e) => mutate(w => { w.trigger.advanced.trigger_once_per_contact = e.target.checked; }, { rerenderInspector: false });
      return;
    }

    if (node.type === 'send_message') {
      q('#sm-channel').onchange = (e) => mutate(w => { getN(w, node.node_id).config.channel = e.target.value; }, { rerenderInspector: false });
      q('#sm-type').onchange = (e) => mutate(w => { getN(w, node.node_id).config.msg_type = e.target.value; }, { rerenderInspector: false });
      const defBody = q('#sm-default-body');
      if (defBody) defBody.oninput = (e) => {
        node.config.default_body = e.target.value;
        markDirty(); renderCanvas();
        const empty = !e.target.value.trim();
        defBody.classList.toggle('invalid', empty);
      };
      panel.querySelectorAll('[data-insert-var]').forEach(chip => {
        chip.onclick = () => {
          const ta = q('#sm-default-body');
          const v = chip.dataset.insertVar;
          if (!ta) return;
          const s = ta.selectionStart ?? ta.value.length;
          const e = ta.selectionEnd ?? ta.value.length;
          const next = ta.value.slice(0, s) + v + ta.value.slice(e);
          mutate(w => { getN(w, node.node_id).config.default_body = next; });
          const nta = document.getElementById('sm-default-body');
          if (nta) { nta.focus(); nta.setSelectionRange(s + v.length, s + v.length); }
        };
      });
      q('#sm-add-channel').onclick = () => mutate(w => {
        const list = getN(w, node.node_id).config.channel_overrides || (getN(w, node.node_id).config.channel_overrides = []);
        const pick = ['whatsapp', 'instagram', 'messenger', 'email'].find(ch => !list.some(x => x.channel === ch)) || 'whatsapp';
        list.push({ id: uid('ov'), channel: pick, msg_type: 'text', body: '' });
      });
      panel.querySelectorAll('[data-ov-ch]').forEach(el => {
        el.onchange = (e) => mutate(w => { getN(w, node.node_id).config.channel_overrides[Number(el.dataset.ovCh)].channel = e.target.value; }, { rerenderInspector: false });
      });
      panel.querySelectorAll('[data-ov-type]').forEach(el => {
        el.onchange = (e) => mutate(w => { getN(w, node.node_id).config.channel_overrides[Number(el.dataset.ovType)].msg_type = e.target.value; }, { rerenderInspector: false });
      });
      panel.querySelectorAll('[data-ov-body]').forEach(el => {
        el.oninput = (e) => { node.config.channel_overrides[Number(el.dataset.ovBody)].body = e.target.value; markDirty(); };
      });
      panel.querySelectorAll('[data-ov-del]').forEach(el => {
        el.onclick = () => mutate(w => { getN(w, node.node_id).config.channel_overrides.splice(Number(el.dataset.ovDel), 1); });
      });
      q('#sm-failure-toggle').onchange = (e) => mutate(w => {
        const n = getN(w, node.node_id);
        n.config.failure_branch = e.target.checked;
        if (!e.target.checked) {
          w.edges = w.edges.filter(ed => !(ed.from_node === n.node_id && ed.from_port === 'failure'));
        }
      });
      q('#sm-delay').onchange = (e) => mutate(w => { getN(w, node.node_id).config.reply_delay_seconds = e.target.value; }, { rerenderInspector: false });
      return;
    }

    if (node.type === 'assign') {
      q('#as-type').onchange = (e) => mutate(w => {
        const n = getN(w, node.node_id);
        n.config.target_type = e.target.value;
        n.config.target_value = '';
      });
      const valEl = q('#as-value');
      if (valEl) valEl.onchange = (e) => mutate(w => { getN(w, node.node_id).config.target_value = e.target.value; });
      q('#as-strategy').onchange = (e) => mutate(w => { getN(w, node.node_id).config.strategy = e.target.value; }, { rerenderInspector: false });
      q('#as-online').onchange = (e) => mutate(w => { getN(w, node.node_id).config.online_only = e.target.checked; }, { rerenderInspector: false });
      q('#as-max').onchange = (e) => mutate(w => { getN(w, node.node_id).config.max_open_contacts = Number(e.target.value) || 1; }, { rerenderInspector: false });
      return;
    }

    if (node.type === 'wait') {
      q('#wt-duration').oninput = (e) => {
        const v = e.target.value === '' ? '' : Number(e.target.value);
        node.config.duration = v;
        markDirty(); renderCanvas();
        e.target.classList.toggle('invalid', !(Number(v) > 0));
      };
      q('#wt-unit').onchange = (e) => mutate(w => { getN(w, node.node_id).config.unit = e.target.value; }, { rerenderInspector: false });
      q('#wt-cancel').onchange = (e) => mutate(w => { getN(w, node.node_id).config.cancel_on_status_change = e.target.checked; }, { rerenderInspector: false });
      return;
    }

    if (node.type === 'ai_intent_classifier') {
      q('#ai-model').onchange = (e) => mutate(w => { getN(w, node.node_id).config.model = e.target.value; }, { rerenderInspector: false });
      q('#ai-global-th').oninput = (e) => {
        node.config.global_threshold = Number(e.target.value);
        markDirty(); renderCanvas();
        const span = e.target.previousElementSibling.querySelector('.mono');
        if (span) span.textContent = Number(e.target.value).toFixed(2);
      };
      panel.querySelectorAll('[data-int-name]').forEach(el => {
        el.oninput = (e) => { node.config.intents[Number(el.dataset.intName)].name = e.target.value; markDirty(); renderCanvas(); };
      });
      panel.querySelectorAll('[data-int-utt]').forEach(el => {
        el.oninput = (e) => { node.config.intents[Number(el.dataset.intUtt)].utterances = e.target.value; markDirty(); };
      });
      panel.querySelectorAll('[data-int-th]').forEach(el => {
        el.oninput = (e) => {
          const val = Number(e.target.value);
          node.config.intents[Number(el.dataset.intTh)].threshold = val;
          e.target.nextElementSibling.textContent = val.toFixed(2);
          markDirty();
        };
      });
      panel.querySelectorAll('[data-int-del]').forEach(el => {
        el.onclick = () => mutate(w => {
          const n = getN(w, node.node_id);
          const idx = Number(el.dataset.intDel);
          const removed = n.config.intents.splice(idx, 1)[0];
          if (removed) w.edges = w.edges.filter(ed => !(ed.from_node === n.node_id && ed.from_port === removed.id));
        });
      });
      q('#ai-add-intent').onclick = () => mutate(w => {
        const n = getN(w, node.node_id);
        n.config.intents.push({ id: uid('int'), name: `Intent ${n.config.intents.length + 1}`, threshold: n.config.global_threshold || 0.72, utterances: '' });
      });
      q('#ai-fallback-copy').oninput = (e) => { node.config.fallback_copy = e.target.value; markDirty(); };
      return;
    }

    // Generic steps bindings
    const bindVal = (sel, fn, rerender = false) => { const el = q(sel); if (el) el.onchange = (e) => mutate(w => fn(getN(w, node.node_id), e), { rerenderInspector: rerender }); };
    bindVal('#g-cat', (n, e) => { n.config.category = e.target.value; });
    bindVal('#g-summary', (n, e) => { n.config.summary = e.target.value; });
    bindVal('#g-unassign', (n, e) => { n.config.unassign = e.target.checked; });
    bindVal('#g-dt-ovr', (n, e) => { n.config.use_override = e.target.checked; }, true);
    bindVal('#g-dt-from', (n, e) => { n.config.override_from = e.target.value; });
    bindVal('#g-dt-to', (n, e) => { n.config.override_to = e.target.value; });
    bindVal('#g-fkey', (n, e) => { n.config.field_key = e.target.value; });
    bindVal('#g-fval', (n, e) => { n.config.value = e.target.value; }, true);
    bindVal('#g-tact', (n, e) => { n.config.action = e.target.value; });
    bindVal('#g-tname', (n, e) => { n.config.tag = e.target.value; });
    bindVal('#g-comment', (n, e) => { n.config.text = e.target.value; });
    bindVal('#g-stage', (n, e) => { n.config.stage = e.target.value; });
    bindVal('#g-qtext', (n, e) => { n.config.question = e.target.value; });
    bindVal('#g-qtype', (n, e) => { n.config.qtype = e.target.value; });
    bindVal('#g-qto', (n, e) => { n.config.timeout_value = e.target.value; });
    bindVal('#g-qretry', (n, e) => { n.config.retry_count = e.target.value; });
    bindVal('#g-bcomb', (n, e) => { n.config.combinator = e.target.value; });
    bindVal('#g-jtgt', (n, e) => { n.config.target_node_id = e.target.value; });
    bindVal('#g-jmax', (n, e) => { n.config.max_jumps = Math.max(1, Number(e.target.value) || 1); });
    bindVal('#g-twid', (n, e) => { n.config.target_workflow_id = e.target.value; });
    bindVal('#g-tdepth', (n, e) => { n.config.max_call_depth = e.target.value; });
    bindVal('#g-hmethod', (n, e) => { n.config.method = e.target.value; });
    bindVal('#g-hurl', (n, e) => { n.config.url = e.target.value; });
    bindVal('#g-hnote', (n, e) => { n.config.note = e.target.value; });
    panel.querySelectorAll('[data-ai-sec]').forEach(el => {
      el.oninput = (e) => {
        if (!node.config.sections) node.config.sections = {};
        node.config.sections[el.dataset.aiSec] = e.target.value;
        markDirty(); renderCanvas();
      };
    });
  }

  function getN(wf, id) { return wf.nodes.find(n => n.node_id === id); }

  /* ================================================================
   * 11. Node Actions (Insert on Edge / Port, Duplicate, Delete)
   * ================================================================ */
  function insertStepFromPicker(stepType) {
    const p = state.picker;
    if (!p) return;
    if (state.wf.nodes.length >= MAX_NODES) {
      showToast(`已達容量上限 ${MAX_NODES} 個節點`, 'err');
      closePopover();
      return;
    }
    const def = STEP_MAP[stepType];
    if (!def) return;
    const newId = uid(stepType.split('_')[0]);
    const newNode = { node_id: newId, type: stepType, label: def.name, x: 420, y: 200, config: defaultNodeConfig(stepType) };

    mutate(w => {
      if (p.mode === 'edge') {
        const edge = w.edges.find(e => e.id === p.edgeId);
        if (!edge) return;
        const from = getN(w, edge.from_node);
        const to = getN(w, edge.to_node);
        if (!from || !to) return;
        newNode.x = Math.round((from.x + to.x) / 2);
        newNode.y = Math.round(from.y + 165);
        // Nudge downstream nodes down to avoid overlap
        w.nodes.forEach(n => {
          if (n.y >= newNode.y - 20 && Math.abs(n.x - newNode.x) < NODE_W * 0.9) n.y += 165;
        });
        w.nodes.push(newNode);
        const targetId = edge.to_node;
        edge.to_node = newId;
        const outPorts = getNodePorts(newNode);
        if (outPorts.length > 0) {
          w.edges.push({ id: uid('e'), from_node: newId, from_port: outPorts[0].id, to_node: targetId });
        }
      } else if (p.mode === 'port') {
        const from = getN(w, p.fromNode);
        if (!from) return;
        const ports = getNodePorts(from);
        const pIdx = Math.max(0, ports.findIndex(x => x.id === p.fromPort));
        const offset = (pIdx - (ports.length - 1) / 2) * 300;
        newNode.x = Math.round(from.x + offset);
        newNode.y = Math.round(from.y + getNodeHeight(from.node_id) + 84);
        w.nodes.push(newNode);
        w.edges.push({ id: uid('e'), from_node: p.fromNode, from_port: p.fromPort, to_node: newId });
      }
      state.selectedNodeId = newId;
      state.selectedEdgeId = null;
    });
    closePopover();
    showToast(`已新增「${def.name}」`);
  }

  function duplicateNode(nodeId) {
    const src = getN(state.wf, nodeId);
    if (!src || src.type === 'trigger') return;
    if (state.wf.nodes.length >= MAX_NODES) {
      showToast(`已達容量上限 ${MAX_NODES} 個節點`, 'err');
      return;
    }
    const copy = clone(src);
    copy.node_id = uid(src.type.split('_')[0]);
    copy.label = `${src.label} (Copy)`;
    copy.x += 40;
    copy.y += 34;
    mutate(w => {
      w.nodes.push(copy);
      state.selectedNodeId = copy.node_id;
    });
    showToast(`已複製「${src.label}」`);
  }

  function deleteNode(nodeId) {
    const src = getN(state.wf, nodeId);
    if (!src) return;
    if (src.type === 'trigger') {
      showToast('Trigger 節點已鎖定，唔可以刪除', 'err');
      return;
    }
    mutate(w => {
      w.nodes = w.nodes.filter(n => n.node_id !== nodeId);
      w.edges = w.edges.filter(e => e.from_node !== nodeId && e.to_node !== nodeId);
      if (state.selectedNodeId === nodeId) state.selectedNodeId = null;
    });
    showToast(`已刪除「${src.label}」`);
  }

  /* ================================================================
   * 12. Popovers: Collision-Safe 19-Step Picker, Validator & Help
   * ================================================================ */
  function closePopover() {
    state.picker = null;
    document.getElementById('popover-root').innerHTML = '';
  }

  function clampPopoverPos(anchorX, anchorY, w, h) {
    const pad = 12;
    const inspRight = window.innerWidth - (document.getElementById('inspector').offsetWidth || 380);
    let left = anchorX + 12;
    if (left + w > inspRight - pad) left = anchorX - w - 12;
    if (left < pad) left = pad;
    if (left + w > window.innerWidth - pad) left = window.innerWidth - w - pad;
    let top = anchorY - 40;
    if (top + h > window.innerHeight - pad) top = window.innerHeight - h - pad;
    if (top < 64) top = 64;
    return { left: Math.round(left), top: Math.round(top) };
  }

  function openStepPicker(anchorRect, opts) {
    state.picker = { ...opts, search: '', cat: 'all' };
    renderStepPicker(anchorRect.left + anchorRect.width / 2, anchorRect.top + anchorRect.height / 2);
  }

  function renderStepPicker(ax, ay) {
    const p = state.picker;
    if (!p) return;
    const pos = clampPopoverPos(ax, ay, 344, 440);
    const root = document.getElementById('popover-root');
    const q = (p.search || '').trim().toLowerCase();
    const list = STEP_CATALOG.filter(s => {
      if (p.cat !== 'all' && s.cat !== p.cat) return false;
      if (!q) return true;
      return `${s.name} ${s.type} ${s.desc} ${s.tier}`.toLowerCase().includes(q);
    });
    const coreCount = STEP_CATALOG.filter(s => s.core19).length;
    root.innerHTML = `
      <div class="picker-popover" id="step-picker" style="left:${pos.left}px;top:${pos.top}px;">
        <div class="picker-head">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:12.5px;">插入步驟（${coreCount} 步核心 + 原生）</strong>
            <button class="btn btn-ghost btn-sm" id="pk-close" style="height:22px;padding:0 6px;">✕</button>
          </div>
          <input class="input" id="pk-search" placeholder="搜尋步驟名 / canonical type / GA..." value="${esc(p.search)}" />
          <div class="picker-tabs">
            ${[['all', '全部'], ['action', 'Action'], ['logic', 'Logic'], ['ai', 'AI / Dev']].map(([k, l]) =>
              `<button class="picker-tab ${p.cat === k ? 'active' : ''}" data-pk-cat="${k}">${l}</button>`).join('')}
          </div>
        </div>
        <div class="picker-list">
          ${list.map(s => `
            <button class="picker-item" data-pk-type="${esc(s.type)}">
              <div class="node-icon cat-${s.cat}" style="background:var(--cat-${s.cat}-soft);color:var(--cat-${s.cat});">${ICONS[s.icon] || ICONS.workflow}</div>
              <div class="picker-item-info">
                <div class="picker-item-top">
                  <span class="picker-item-name">${esc(s.name)}</span>
                  <span class="tier-chip tier-${s.tier}">${s.tier}</span>
                </div>
                <div class="picker-item-desc">${esc(s.desc)}</div>
              </div>
            </button>`).join('') || '<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:12px;">搵唔到相符步驟</div>'}
        </div>
        <div class="picker-foot">已隱藏 <strong>DEPRECATED</strong>：AI Objective (Legacy)，請改用 Start AI Agent。</div>
      </div>`;
    const pop = document.getElementById('step-picker');
    pop.querySelector('#pk-close').onclick = closePopover;
    const sInp = pop.querySelector('#pk-search');
    sInp.focus();
    sInp.oninput = (e) => {
      state.picker.search = e.target.value;
      const curPos = e.target.selectionStart;
      renderStepPicker(ax, ay);
      const next = document.getElementById('pk-search');
      if (next) { next.focus(); next.setSelectionRange(curPos, curPos); }
    };
    pop.querySelectorAll('[data-pk-cat]').forEach(btn => {
      btn.onclick = () => { state.picker.cat = btn.dataset.pkCat; renderStepPicker(ax, ay); };
    });
    pop.querySelectorAll('[data-pk-type]').forEach(btn => {
      btn.onclick = () => insertStepFromPicker(btn.dataset.pkType);
    });
  }

  function openValidatorPopover() {
    const val = validateWorkflow(state.wf);
    const btnRect = document.getElementById('btn-validator').getBoundingClientRect();
    const pos = clampPopoverPos(btnRect.left, btnRect.bottom + 42, 348, 430);
    const root = document.getElementById('popover-root');
    root.innerHTML = `
      <div class="floating-popover" style="right:14px;top:62px;left:auto;">
        <div class="fp-head">
          <span>Validator (${val.errors.length} 錯誤 · ${val.warnings.length} 警告)</span>
          <button class="btn btn-ghost btn-sm" id="vp-close" style="height:22px;padding:0 6px;">✕</button>
        </div>
        <div class="fp-body">
          ${val.errors.length === 0 && val.warnings.length === 0 ? '<div class="info-box">所有 Canonical Schema v1 檢查已通過，可以 Publish。</div>' : ''}
          ${val.errors.map(it => `<button class="val-item err" data-jump="${esc(it.node_id || '')}">
            <div class="val-item-title"><span>${esc(it.title)}</span><span class="tier-chip tier-PLANNED">ERROR</span></div>
            <div class="val-item-desc">${esc(it.desc)}</div>
          </button>`).join('')}
          ${val.warnings.map(it => `<button class="val-item warn" data-jump="${esc(it.node_id || '')}">
            <div class="val-item-title"><span>${esc(it.title)}</span><span class="tier-chip tier-GATED">WARN</span></div>
            <div class="val-item-desc">${esc(it.desc)}</div>
          </button>`).join('')}
          <div style="font-size:11px;font-weight:600;color:var(--text-muted);margin-top:4px;">未拍板留白 TODO(SML) (${TODO_SML_ITEMS.length})</div>
          ${TODO_SML_ITEMS.slice(0, 4).map(t => `<div class="val-item todo" style="cursor:default;">
            <div class="val-item-title"><span>${esc(t.title)}</span></div>
            <div class="val-item-desc">${esc(t.detail)}</div>
          </div>`).join('')}
        </div>
      </div>`;
    root.querySelector('#vp-close').onclick = closePopover;
    root.querySelectorAll('[data-jump]').forEach(b => {
      b.onclick = () => {
        if (b.dataset.jump) focusNodeOnCanvas(b.dataset.jump);
        closePopover();
      };
    });
  }

  function openHelpPopover(nodeId, anchorRect) {
    const n = getN(state.wf, nodeId);
    if (!n) return;
    const def = n.type === 'trigger' ? TRIGGER_MAP[state.wf.trigger.type] : STEP_MAP[n.type];
    const pos = clampPopoverPos(anchorRect.right, anchorRect.top + 36, 300, 210);
    const root = document.getElementById('popover-root');
    root.innerHTML = `
      <div class="floating-popover" style="left:${pos.left}px;top:${pos.top}px;width:300px;">
        <div class="fp-head">
          <span>${esc(n.type === 'trigger' ? state.wf.trigger.type : (def?.name || n.label))}</span>
          <button class="btn btn-ghost btn-sm" id="hp-close" style="height:22px;padding:0 6px;">✕</button>
        </div>
        <div class="fp-body">
          <div style="display:flex;align-items:center;gap:6px;"><span class="tier-chip tier-${getNodeTier(n)}">${getNodeTier(n)}</span><span class="mono" style="font-size:11px;color:var(--text-muted);">${esc(n.type)}</span></div>
          <div>${esc(def?.help || def?.desc || '')}</div>
        </div>
      </div>`;
    root.querySelector('#hp-close').onclick = closePopover;
  }

  /* ================================================================
   * 13. Test Dry-Run Cascade Simulator (OK / WARN / BLOCKED / SKIP)
   * ================================================================ */
  function startDryRun() {
    stopDryRunTimer();
    const failSend = document.getElementById('dryrun-fail-toggle').checked;
    const val = validateWorkflow(state.wf);
    const steps = [];
    const visited = new Set();
    const trig = state.wf.nodes.find(n => n.type === 'trigger');
    if (trig) {
      let cur = trig;
      let incomingEdge = null;
      let guard = 0;
      while (cur && guard++ < MAX_NODES) {
        if (visited.has(cur.node_id)) break;
        visited.add(cur.node_id);
        const iss = val.nodeIssues[cur.node_id];
        let status = 'OK';
        let detail = getNodeSummary(cur);
        if (iss && iss.errs.length) {
          status = 'BLOCKED';
          detail = iss.errs[0];
        } else if (iss && iss.warns.length) {
          status = 'WARN';
          detail = iss.warns[0];
        }

        // Choose outgoing edge realistically
        const outEdges = state.wf.edges.filter(e => e.from_node === cur.node_id);
        let nextEdge = null;
        if (cur.type === 'send_message' && failSend) {
          const failEdge = outEdges.find(e => e.from_port === 'failure');
          if (failEdge) {
            status = 'WARN';
            detail = '模擬發送失敗 → 已路由至 Failure Branch';
            nextEdge = failEdge;
          } else {
            status = 'BLOCKED';
            detail = '模擬發送失敗且無接 Failure Branch → 執行中止記 FAILED';
            nextEdge = null;
          }
        } else if (cur.type === 'date_time') {
          nextEdge = outEdges.find(e => e.from_port === 'in_hours') || outEdges[0];
          detail = '辦公時間內 → 走 In Hours 分支';
        } else if (cur.type === 'ai_intent_classifier') {
          nextEdge = outEdges.find(e => e.from_port !== 'fallback') || outEdges[0];
          detail = `命中意圖（模擬信心 0.86 ≥ 門檻）· KB floor: TODO(SML)`;
        } else if (cur.type === 'assign') {
          nextEdge = outEdges.find(e => e.from_port === 'success') || outEdges[0];
        } else {
          nextEdge = outEdges.find(e => e.from_port === 'sent' || e.from_port === 'out') || outEdges[0];
        }

        steps.push({ node_id: cur.node_id, label: cur.label, edge_id: incomingEdge?.id || null, status, detail });
        if (status === 'BLOCKED' || !nextEdge) break;
        incomingEdge = nextEdge;
        cur = getN(state.wf, nextEdge.to_node);
      }
    }
    // Unvisited nodes marked SKIP
    state.wf.nodes.forEach(n => {
      if (!visited.has(n.node_id)) {
        steps.push({ node_id: n.node_id, label: n.label, edge_id: null, status: 'SKIP', detail: '本次模擬路徑未進入此分支' });
      }
    });

    state.dryRun = { active: true, steps, currentIdx: -1, timer: null, failSend };
    document.getElementById('dryrun-dock').classList.remove('hidden');
    renderDryRunDock();
    const stepNext = () => {
      if (!state.dryRun) return;
      state.dryRun.currentIdx++;
      renderCanvas();
      renderDryRunDock();
      if (state.dryRun.currentIdx < state.dryRun.steps.length - 1) {
        state.dryRun.timer = setTimeout(stepNext, 420);
      } else {
        state.dryRun.timer = null;
      }
    };
    stepNext();
  }

  function stopDryRunTimer() {
    if (state.dryRun && state.dryRun.timer) {
      clearTimeout(state.dryRun.timer);
      state.dryRun.timer = null;
    }
  }

  function closeDryRun() {
    stopDryRunTimer();
    state.dryRun = null;
    document.getElementById('dryrun-dock').classList.add('hidden');
    renderCanvas();
  }

  function renderDryRunDock() {
    if (!state.dryRun) return;
    const dr = state.dryRun;
    const shown = dr.steps.slice(0, dr.currentIdx + 1);
    const cnt = (k) => shown.filter(s => s.status === k).length;
    document.getElementById('dryrun-summary').textContent = `OK ${cnt('OK')} · WARN ${cnt('WARN')} · BLOCKED ${cnt('BLOCKED')} · SKIP ${cnt('SKIP')}`;
    const list = document.getElementById('dryrun-list');
    list.innerHTML = shown.map((s, i) => `
      <div class="dryrun-row ${i === dr.currentIdx ? 'active' : ''}" data-dr-focus="${esc(s.node_id)}">
        <span class="dr-pill dr-${s.status}">${s.status}</span>
        <strong style="white-space:nowrap;">${esc(s.label)}</strong>
        <span style="color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(s.detail)}</span>
      </div>`).join('');
    list.scrollTop = list.scrollHeight;
    list.querySelectorAll('[data-dr-focus]').forEach(el => {
      el.onclick = () => focusNodeOnCanvas(el.dataset.drFocus);
    });
    const vv = document.getElementById('dryrun-vars');
    if (vv) {
      const rows = [['$contact.name', 'Chan Tai Man'], ['$contact.phone', '+852 911* **11'], ['$message.button_id', 'followup_yes'], ['$conversation.id', 'conv_8841'], ['$workflow.version', 'v' + state.wf.version]];
      vv.innerHTML = '<div style="padding:6px 12px;border-top:1px dashed var(--border);"><div style="font-size:11px;font-weight:600;color:var(--text-muted);margin-bottom:4px;">變數（模擬值 · masked）</div>' + rows.map(r => `<div style="display:flex;justify-content:space-between;font-size:11.5px;padding:2px 0;"><span class="mono">${r[0]}</span><strong>${r[1]}</strong></div>`).join('') + '</div>';
    }
  }

  /* ================================================================
   * 14. Modals: Publish, DIRTY_UNSAVED Leave 3-Option, Schema JSON
   * ================================================================ */
  function closeModal() { document.getElementById('modal-root').innerHTML = ''; }

  function openPublishModal() {
    const wf = state.wf;
    const val = validateWorkflow(wf);
    const nextVer = wf.version + 1;
    const blocked = val.errors.length > 0;
    document.getElementById('modal-root').innerHTML = `
      <div class="modal-backdrop" id="pub-backdrop">
        <div class="modal" role="dialog" aria-modal="true">
          <div class="modal-head">
            <span class="modal-title">Publish Workflow · v${wf.version} → v${nextVer}</span>
            <button class="btn btn-ghost btn-sm" id="m-close">✕</button>
          </div>
          <div class="modal-body">
            <div style="display:flex;gap:12px;font-size:12px;color:var(--text-muted);padding:9px 12px;background:var(--surface-muted);border:1px solid var(--border);border-radius:8px;">
              <span>節點: <strong class="mono">${wf.nodes.length}/${MAX_NODES}</strong></span>
              <span>錯誤: <strong class="mono" style="color:${blocked ? 'var(--danger)' : 'var(--ok)'};">${val.errors.length}</strong></span>
              <span>警告: <strong class="mono" style="color:${val.warnings.length ? 'var(--warn)' : 'var(--text)'};">${val.warnings.length}</strong></span>
              <span>base_version: <strong class="mono">v${wf.base_version}</strong></span>
            </div>
            ${blocked ? `<div class="err-box"><strong>無法發佈：</strong>仍有 ${val.errors.length} 個阻擋性錯誤（如 GATED / PLANNED / 必填欄缺漏）。請先修正再 Publish。
              <div style="margin-top:6px;"><button class="btn btn-sm btn-danger-outline" id="pub-show-val">開啟 Validator 檢視問題</button></div>
            </div>` : ''}
            <div class="field">
              <label class="insp-label"><span>發佈原因 / Change Reason<span class="req">*</span></span></label>
              <textarea class="textarea" id="pub-reason" rows="3" placeholder="例如：新增 AI 意圖分類器與非辦公時間失敗兜底分支..."></textarea>
            </div>
            <label style="display:flex;align-items:flex-start;gap:8px;padding:10px;border:1px solid var(--warn-border);background:var(--warn-soft);border-radius:8px;font-size:12px;color:#92400e;cursor:pointer;">
              <input type="checkbox" id="pub-ack" style="margin-top:2px;" />
              <span><strong>副作用聲明：</strong>Publish 會建立全新不可覆寫版本 (v${wf.version}→v${nextVer})。Rollback 只能還原 workflow 定義，<strong>外部副作用（已發訊息、CRM 更新、Webhook）無法還原</strong>。</span>
            </label>
          </div>
          <div class="modal-foot">
            <button class="btn" id="m-cancel">取消</button>
            <button class="btn btn-primary" id="pub-confirm" disabled>Confirm Publish v${nextVer}</button>
          </div>
        </div>
      </div>`;
    const root = document.getElementById('modal-root');
    const reasonEl = root.querySelector('#pub-reason');
    const ackEl = root.querySelector('#pub-ack');
    const confirmBtn = root.querySelector('#pub-confirm');
    const sync = () => { confirmBtn.disabled = blocked || !reasonEl.value.trim() || !ackEl.checked; };
    reasonEl.oninput = sync;
    ackEl.onchange = sync;
    root.querySelector('#m-close').onclick = closeModal;
    root.querySelector('#m-cancel').onclick = closeModal;
    const sv = root.querySelector('#pub-show-val');
    if (sv) sv.onclick = () => { closeModal(); openValidatorPopover(); };
    confirmBtn.onclick = () => {
      const reason = reasonEl.value.trim();
      pushUndo();
      const prevBase = state.wf.base_version;
      state.wf.version = nextVer;
      state.wf.base_version = nextVer;
      state.wf.status = 'published';
      state.wf.updated_at = nowISO();
      state.wf.audit_log.unshift({ version: nextVer, actor: 'sml@crfx.tech', at: `${new Date().toISOString().slice(0, 10)} ${nowHM().slice(0, 5)}`, reason, base_version: prevBase });
      state.savedSnapshot = JSON.stringify(state.wf);
      state.saveStatus = 'clean';
      state.errorBanner = null;
      persistLocal();
      closeModal();
      renderAll();
      showToast(`已成功發佈 v${nextVer} 並寫入 Audit Log`, 'ok');
      notifyBridge({ published: true });
    };
  }

  function openLeaveModal() {
    document.getElementById('modal-root').innerHTML = `
      <div class="modal-backdrop">
        <div class="modal" role="dialog" aria-modal="true" style="max-width:460px;">
          <div class="modal-head">
            <span class="modal-title">尚未儲存的變更 (DIRTY_UNSAVED)</span>
            <button class="btn btn-ghost btn-sm" id="lv-close">✕</button>
          </div>
          <div class="modal-body">
            <div style="font-size:13px;color:var(--text);">你有未儲存的編輯內容。離開此 Workflow 編輯器前，請選擇處理方式：</div>
          </div>
          <div class="modal-foot" style="justify-content:space-between;">
            <button class="btn btn-danger-outline" id="lv-discard">Discard Changes</button>
            <div style="display:flex;gap:8px;">
              <button class="btn" id="lv-keep">Keep Editing</button>
              <button class="btn btn-primary" id="lv-save">Save &amp; Leave</button>
            </div>
          </div>
        </div>
      </div>`;
    const root = document.getElementById('modal-root');
    root.querySelector('#lv-close').onclick = closeModal;
    root.querySelector('#lv-keep').onclick = closeModal;
    root.querySelector('#lv-discard').onclick = () => {
      state.wf = JSON.parse(state.savedSnapshot);
      state.saveStatus = 'clean';
      state.errorBanner = null;
      closeModal();
      renderAll();
      showToast('已捨棄未儲存變更（模擬返回 Workflows 清單）');
    };
    root.querySelector('#lv-save').onclick = () => {
      closeModal();
      saveWorkflow(() => showToast('已儲存並返回 Workflows 清單', 'ok'));
    };
  }

  function openJsonModal() {
    const json = JSON.stringify(state.wf, null, 2);
    document.getElementById('modal-root').innerHTML = `
      <div class="modal-backdrop">
        <div class="modal wide" role="dialog" aria-modal="true">
          <div class="modal-head">
            <span class="modal-title">Canonical Schema v1 JSON</span>
            <button class="btn btn-ghost btn-sm" id="jm-close">✕</button>
          </div>
          <div class="modal-body">
            <pre class="mono" style="margin:0;padding:12px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:11.5px;overflow:auto;max-height:420px;">${esc(json)}</pre>
          </div>
          <div class="modal-foot">
            <button class="btn" id="jm-copy">Copy JSON</button>
            <button class="btn btn-primary" id="jm-done">Done</button>
          </div>
        </div>
      </div>`;
    const root = document.getElementById('modal-root');
    root.querySelector('#jm-close').onclick = closeModal;
    root.querySelector('#jm-done').onclick = closeModal;
    root.querySelector('#jm-copy').onclick = () => {
      if (navigator.clipboard) navigator.clipboard.writeText(json).catch(() => {});
      showToast('已複製 Schema JSON', 'ok');
    };
  }

  function downloadStandaloneHtml() {
    const html = '<!doctype html>\n' + document.documentElement.outerHTML;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'crfx-workflow-editor.html';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('已下載 crfx-workflow-editor.html', 'ok');
  }

  /* ================================================================
   * 15. Canvas Pointer Events (Pan / Drag Node / Drag-to-Connect / Zoom)
   * ================================================================ */
  function bindWindowEvents() {
    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (!mountEl || !document.getElementById('canvas-stage')) return;
      const inInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        if (inInput) return;
        e.preventDefault();
        if (e.shiftKey) redo(); else undo();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
        if (inInput) return;
        e.preventDefault();
        redo();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveWorkflow();
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && !inInput) {
        if (state.selectedEdgeId) {
          const eid = state.selectedEdgeId;
          mutate(w => { w.edges = w.edges.filter(x => x.id !== eid); state.selectedEdgeId = null; });
          showToast('已刪除連線');
        } else if (state.selectedNodeId && state.selectedNodeId !== 'trigger_1') {
          deleteNode(state.selectedNodeId);
        }
      } else if (e.key === 'Escape') {
        closePopover();
        closeModal();
      }
    });

    // Warn before leaving tab with unsaved edits
    window.addEventListener('beforeunload', (e) => {
      if (state.saveStatus === 'dirty' && mountEl && document.getElementById('canvas-stage')) { e.preventDefault(); e.returnValue = ''; }
    });

    window.addEventListener('resize', () => { if (document.getElementById('minimap-svg')) updateMinimap(); });
  }

  function bindEvents() {
    const firstBind = !window.__wfeWinBound; window.__wfeWinBound = true;
    const stage = document.getElementById('canvas-stage');

    stage.addEventListener('pointerdown', (e) => {
      // Quick action buttons inside nodes / edges
      const addEdgeBtn = e.target.closest('[data-add-edge]');
      if (addEdgeBtn) {
        e.stopPropagation();
        openStepPicker(addEdgeBtn.getBoundingClientRect(), { mode: 'edge', edgeId: addEdgeBtn.dataset.addEdge });
        return;
      }
      const addPortBtn = e.target.closest('[data-add-port]');
      if (addPortBtn) {
        e.stopPropagation();
        openStepPicker(addPortBtn.getBoundingClientRect(), { mode: 'port', fromNode: addPortBtn.dataset.addPort, fromPort: addPortBtn.dataset.portId });
        return;
      }
      const dupBtn = e.target.closest('[data-dup-node]');
      if (dupBtn) { e.stopPropagation(); duplicateNode(dupBtn.dataset.dupNode); return; }
      const delBtn = e.target.closest('[data-del-node]');
      if (delBtn) { e.stopPropagation(); deleteNode(delBtn.dataset.delNode); return; }
      const helpBtn = e.target.closest('[data-help-node]');
      if (helpBtn) { e.stopPropagation(); openHelpPopover(helpBtn.dataset.helpNode, helpBtn.getBoundingClientRect()); return; }
      const delEdgeBtn = e.target.closest('[data-del-edge]');
      if (delEdgeBtn) {
        e.stopPropagation();
        const eid = delEdgeBtn.dataset.delEdge;
        mutate(w => { w.edges = w.edges.filter(x => x.id !== eid); state.selectedEdgeId = null; });
        showToast('已刪除連線');
        return;
      }
      const edgeHit = e.target.closest('[data-edge-id]');
      if (edgeHit) {
        e.stopPropagation();
        closePopover();
        state.selectedEdgeId = edgeHit.dataset.edgeId;
        state.selectedNodeId = null;
        renderCanvas();
        renderInspector();
        return;
      }

      // Output port drag-to-connect
      const portOut = e.target.closest('[data-port-out]');
      if (portOut) {
        e.stopPropagation();
        const fromId = portOut.dataset.portOut;
        const fromPort = portOut.dataset.portId;
        const fromNode = getN(state.wf, fromId);
        const startAnchor = getPortAnchor(fromNode, fromPort, false);
        state.connect = { fromId, fromPort, start: startAnchor };
        stage.classList.add('connecting');
        stage.querySelectorAll('.node-port-in').forEach(el => {
          if (el.dataset.portIn !== fromId) el.classList.add('target-ready');
        });
        stage.setPointerCapture(e.pointerId);
        return;
      }

      // Node drag / select
      const nodeEl = e.target.closest('.wf-node');
      if (nodeEl) {
        e.stopPropagation();
        closePopover();
        const nid = nodeEl.dataset.nodeId;
        const node = getN(state.wf, nid);
        const changed = state.selectedNodeId !== nid || state.selectedEdgeId !== null;
        state.selectedNodeId = nid;
        state.selectedEdgeId = null;
        if (changed) { renderCanvas(); renderInspector(); }
        state.drag = {
          kind: 'node',
          nodeId: nid,
          startX: e.clientX,
          startY: e.clientY,
          origX: node.x,
          origY: node.y,
          moved: false
        };
        nodeEl.classList.add('dragging');
        stage.setPointerCapture(e.pointerId);
        return;
      }

      // Ignore floating UI inside canvas
      if (e.target.closest('#canvas-controls') || e.target.closest('#minimap') || e.target.closest('#dryrun-dock')) return;

      // Canvas background pan & deselect
      closePopover();
      if (state.selectedEdgeId || state.selectedNodeId) {
        state.selectedEdgeId = null;
        state.selectedNodeId = null;
        renderCanvas();
        renderInspector();
      }
      state.drag = { kind: 'pan', startX: e.clientX, startY: e.clientY, origX: state.view.x, origY: state.view.y };
      stage.classList.add('panning');
      stage.setPointerCapture(e.pointerId);
    });

    stage.addEventListener('pointermove', (e) => {
      if (state.connect) {
        const rect = stage.getBoundingClientRect();
        const wx = (e.clientX - rect.left - state.view.x) / state.view.zoom;
        const wy = (e.clientY - rect.top - state.view.y) / state.view.zoom;
        const { d } = computeEdgePath(state.connect.start, { x: wx, y: wy }, state.wireStyle);
        const prev = document.getElementById('connect-preview');
        prev.setAttribute('d', d);
        prev.classList.remove('hidden');
        return;
      }
      if (!state.drag) return;
      const dx = e.clientX - state.drag.startX;
      const dy = e.clientY - state.drag.startY;
      if (state.drag.kind === 'pan') {
        state.view.x = Math.round(state.drag.origX + dx);
        state.view.y = Math.round(state.drag.origY + dy);
        applyTransform();
      } else if (state.drag.kind === 'node') {
        if (!state.drag.moved && (Math.abs(dx) > 3 || Math.abs(dy) > 3)) {
          state.drag.moved = true;
          pushUndo();
        }
        if (!state.drag.moved) return;
        const node = getN(state.wf, state.drag.nodeId);
        if (!node) return;
        node.x = Math.round((state.drag.origX + dx / state.view.zoom) / 10) * 10;
        node.y = Math.round((state.drag.origY + dy / state.view.zoom) / 10) * 10;
        const el = stage.querySelector(`.wf-node[data-node-id="${CSS.escape(node.node_id)}"]`);
        if (el) { el.style.left = `${node.x}px`; el.style.top = `${node.y}px`; }
        renderEdges();
        updateMinimap();
      }
    });

    const endPointer = (e) => {
      if (state.connect) {
        const prev = document.getElementById('connect-preview');
        prev.classList.add('hidden');
        stage.classList.remove('connecting');
        stage.querySelectorAll('.node-port-in').forEach(el => el.classList.remove('target-ready'));
        const under = document.elementFromPoint(e.clientX, e.clientY);
        const tgtNodeEl = under && under.closest('.wf-node');
        if (tgtNodeEl) {
          const toId = tgtNodeEl.dataset.nodeId;
          const { fromId, fromPort } = state.connect;
          const tgtNode = getN(state.wf, toId);
          if (toId !== fromId && tgtNode && tgtNode.type !== 'trigger') {
            mutate(w => {
              // Replace existing outgoing from same port so branching stays clean
              w.edges = w.edges.filter(ed => !(ed.from_node === fromId && ed.from_port === fromPort));
              w.edges.push({ id: uid('e'), from_node: fromId, from_port: fromPort, to_node: toId });
            });
            showToast('已建立連線');
          }
        }
        state.connect = null;
        return;
      }
      if (state.drag) {
        if (state.drag.kind === 'node') {
          stage.querySelectorAll('.wf-node.dragging').forEach(el => el.classList.remove('dragging'));
          if (state.drag.moved) markDirty();
        }
        stage.classList.remove('panning');
        state.drag = null;
      }
    };
    stage.addEventListener('pointerup', endPointer);
    stage.addEventListener('pointercancel', endPointer);

    // Wheel zoom centered at cursor
    stage.addEventListener('wheel', (e) => {
      if (e.target.closest('#dryrun-dock')) return;
      e.preventDefault();
      if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) >= 4) {
        const delta = e.deltaY < 0 ? 0.08 : -0.08;
        setZoom(state.view.zoom + delta, e.clientX, e.clientY);
      }
    }, { passive: false });

    // Mini-map click to pan
    document.getElementById('minimap-svg').addEventListener('pointerdown', (e) => {
      const svg = e.currentTarget;
      const b = svg._mmBounds;
      if (!b) return;
      const rect = svg.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const wx = b.minX + (mx - b.ox) / b.scale;
      const wy = b.minY + (my - b.oy) / b.scale;
      state.view.x = Math.round(stage.clientWidth / 2 - wx * state.view.zoom);
      state.view.y = Math.round(stage.clientHeight / 2 - wy * state.view.zoom);
      applyTransform();
    });

    // Top bar controls
    document.getElementById('btn-back').onclick = () => {
      if (bridge && typeof bridge.onBack === 'function') { bridge.onBack(); return; }
      if (state.saveStatus === 'dirty' || state.saveStatus === 'error') openLeaveModal();
      else showToast('已返回 Workflows 清單（示範模式）');
    };
    document.getElementById('btn-undo').onclick = undo;
    document.getElementById('btn-redo').onclick = redo;
    document.getElementById('btn-validator').onclick = (e) => { e.stopPropagation(); openValidatorPopover(); };
    document.getElementById('btn-save').onclick = () => saveWorkflow();
    document.getElementById('btn-test').onclick = startDryRun;
    document.getElementById('btn-publish').onclick = openPublishModal;
    document.getElementById('btn-sync-latest').onclick = syncLatestVersion;
    document.getElementById('btn-dismiss-error').onclick = () => { state.errorBanner = null; updateTopBar(); };

    // Canvas floating controls
    document.getElementById('btn-zoom-out').onclick = () => setZoom(state.view.zoom - 0.1);
    document.getElementById('btn-zoom-in').onclick = () => setZoom(state.view.zoom + 0.1);
    document.getElementById('btn-fit').onclick = fitToView;
    document.getElementById('btn-layout').onclick = autoLayout;
    document.getElementById('btn-wire-style').onclick = () => {
      state.wireStyle = state.wireStyle === 'curve' ? 'ortho' : 'curve';
      renderEdges();
      updateTopBar();
    };
    document.getElementById('btn-minimap').onclick = () => {
      state.showMinimap = !state.showMinimap;
      updateTopBar();
      updateMinimap();
    };

    // Dry-run controls
    (function () {
      const dock = document.getElementById('dryrun-dock');
      const head = dock.querySelector('.dryrun-head');
      head.title = '拖動標題列可移動呢個視窗';
      document.getElementById('dryrun-mini').onclick = () => dock.classList.toggle('mini');
      head.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button, input, label, select, textarea, a')) return;
        const parent = dock.offsetParent; if (!parent) return;
        const dr = dock.getBoundingClientRect(), pr = parent.getBoundingClientRect();
        dock.style.left = (dr.left - pr.left) + 'px';
        dock.style.top = (dr.top - pr.top) + 'px';
        dock.style.bottom = 'auto';
        dock.style.transform = 'none';
        const dx = e.clientX - dr.left, dy = e.clientY - dr.top;
        const move = (ev) => {
          let x = ev.clientX - pr.left - dx, y = ev.clientY - pr.top - dy;
          x = Math.max(0, Math.min(x, pr.width - dr.width));
          y = Math.max(0, Math.min(y, pr.height - 30));
          dock.style.left = x + 'px'; dock.style.top = y + 'px';
        };
        const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
        e.preventDefault();
      });
    })();
    document.getElementById('dryrun-rerun').onclick = startDryRun;
    document.getElementById('dryrun-fail-toggle').onchange = startDryRun;
    document.getElementById('dryrun-close').onclick = closeDryRun;

    // Debug panel
    document.getElementById('btn-debug-toggle').onclick = () => {
      state.debugOpen = !state.debugOpen;
      document.getElementById('debug-panel').classList.toggle('hidden', !state.debugOpen);
    };
    document.getElementById('btn-debug-close').onclick = () => {
      state.debugOpen = false;
      document.getElementById('debug-panel').classList.add('hidden');
    };
    document.getElementById('dbg-sim-409').onclick = triggerSimulated409;
    document.getElementById('dbg-sim-500').onclick = () => {
      state.simNext500 = true;
      showToast('已武裝：下次按 Save 會模擬 500 錯誤');
      state.debugOpen = false;
      document.getElementById('debug-panel').classList.add('hidden');
    };
    document.getElementById('dbg-export-json').onclick = () => {
      state.debugOpen = false;
      document.getElementById('debug-panel').classList.add('hidden');
      openJsonModal();
    };
    const _dlBtn = document.getElementById('dbg-download-html'); if (_dlBtn) _dlBtn.onclick = downloadStandaloneHtml;
    document.getElementById('dbg-reset-demo').onclick = () => {
      if (bridge && typeof bridge.seed === 'function') {
        loadSeed(bridge.seed());
        state.debugOpen = false;
        document.getElementById('debug-panel').classList.add('hidden');
        renderAll();
        fitToView();
        notifyBridge();
        showToast('已重設為目前 Workflow 種子');
      }
    };

    if (firstBind) bindWindowEvents();
  }

  function renderAll() {
    renderCanvas();
    renderInspector();
    updateTopBar();
  }

  /* ================================================================
   * 16. Boot
   * ================================================================ */
  return api;
})();