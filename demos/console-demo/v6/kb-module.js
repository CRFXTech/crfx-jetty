/* =====================================================================
   Knowledge Base (upgraded) — Documents & Websites / Manual Entries /
   Test Retrieval, with priority ordering, chunks drawer and crawl
   settings. Ported 2027-01-02 from the Gemini build SML supplied
   (crfx-wp-console__2.zip), feature-targeted: only this module was
   taken. Seed data is local to this module (masked); live wiring is a
   production-line package.
   ===================================================================== */
const KB_S = {
  kbaseTab: 'sources', kbaseSrcQuery: '', kbaseSrcType: 'All', kbaseSrcStatus: 'All',
  kbaseSrcPage: 1, kbaseSrcPageSize: 50, kbaseDemoBulk: false, kbaseDragId: '',
  kbaseEntryFilter: 'All', kbaseEntryQuery: '', kbaseEntryFormOpen: false,
  kbaseDrawerSourceId: '', kbaseChunkQuery: '', kbaseChunkPage: 1, kbaseChunkPageSize: 15,
  kbaseExpandedChunks: {}, kbaseRagQuery: '', kbaseRagTopK: 5, kbaseRagMinScore: 60,
  kbaseRagSearching: false, kbaseRagResults: null, kbaseRagLatencyMs: 0,
  kbaseAdvCrawlOpen: false, kbaseUploadFile: null, kbaseUploadError: '', kbaseWebError: ''
};
const KB_IC = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" width="14" height="14"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  fileDoc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
};
function kbOpenModal(html) {
  const box = document.getElementById('kbase-modal-box');
  if (box && typeof html === 'string') box.innerHTML = html;
  document.getElementById('kbase-modal-backdrop')?.classList.add('open');
}
function kbCloseModal() {
  document.getElementById('kbase-modal-backdrop')?.classList.remove('open');
  const box = document.getElementById('kbase-modal-box');
  if (box) { box.innerHTML = ''; box.classList.remove('modal-lg'); }
}
window.KBASE = {
  S: KB_S, IC: KB_IC,
  copyText: function (t, msg) { if (navigator.clipboard) navigator.clipboard.writeText(t); window.CRFX['toast'](msg || 'Copied'); },
  mount: function () {
    return '<div class="kbase-root">' + renderKbaseView()
      + '<div class="kbase-drawer-backdrop" id="kbase-chunks-backdrop" onclick="closeKbaseChunksDrawer()"></div>'
      + '<aside class="kbase-drawer" id="kbase-chunks-drawer" aria-label="Parsed Knowledge Chunks Drawer"></aside>'
      + '<div class="kbase-modal-backdrop" id="kbase-modal-backdrop" onclick="if(event.target===this) kbCloseModal()"><div class="kbase-modal" id="kbase-modal-box"></div></div>'
      + '</div>';
  },
  afterRender: function () {
    if (KB_S.kbaseDrawerSourceId) openKbaseChunksDrawer(KB_S.kbaseDrawerSourceId);
  }
};

let KBASE_SOURCES = [
  {
    id: 'kbsrc-1',
    priority: 1,
    type: 'File',
    title: 'biz-retail.pdf',
    fileName: 'biz-retail.pdf',
    size: '0.4 MB',
    status: 'Indexed',
    enabled: true,
    resync: '',
    lastSynced: '28/12/2026, 14:22:09',
    chunksCount: 5,
    deleteLocked: true,
    crawlDepth: 0,
    useSitemap: false,
    extraUrls: '',
    includeRules: '',
    excludeRules: ''
  },
  {
    id: 'kbsrc-2',
    priority: 1,
    type: 'File',
    title: 'biz-cleaning.pdf',
    fileName: 'biz-cleaning.pdf',
    size: '0.3 MB',
    status: 'Indexed',
    enabled: true,
    resync: '',
    lastSynced: '28/12/2026, 14:23:41',
    chunksCount: 6,
    deleteLocked: true,
    crawlDepth: 0,
    useSitemap: false,
    extraUrls: '',
    includeRules: '',
    excludeRules: ''
  },
  {
    id: 'kbsrc-3',
    priority: 2,
    type: 'File',
    title: 'biz-restaurant.pdf',
    fileName: 'biz-restaurant.pdf',
    size: '0.3 MB',
    status: 'Indexed',
    enabled: true,
    resync: '',
    lastSynced: '28/12/2026, 14:25:12',
    chunksCount: 3,
    deleteLocked: true,
    crawlDepth: 0,
    useSitemap: false,
    extraUrls: '',
    includeRules: '',
    excludeRules: ''
  },
  {
    id: 'kbsrc-4',
    priority: 2,
    type: 'File',
    title: 'E2E 測試目錄',
    fileName: 'biz-e2e-catalogue.pdf',
    size: '0.2 MB',
    status: 'Indexed',
    enabled: true,
    resync: '',
    lastSynced: '29/12/2026, 01:12:40',
    chunksCount: 2,
    deleteLocked: true,
    crawlDepth: 0,
    useSitemap: false,
    extraUrls: '',
    includeRules: '',
    excludeRules: ''
  },
  {
    id: 'kbsrc-5',
    priority: 3,
    type: 'File',
    title: 'QA 135 Probe Doc',
    fileName: 'qa-135-probe.txt',
    size: '< 0.1 MB',
    status: 'Indexed',
    enabled: true,
    resync: '',
    lastSynced: '29/12/2026, 01:48:05',
    chunksCount: 1,
    deleteLocked: false,
    crawlDepth: 0,
    useSitemap: false,
    extraUrls: '',
    includeRules: '',
    excludeRules: ''
  },
  {
    id: 'kbsrc-6',
    priority: 4,
    type: 'Website',
    title: 'https://crufex.com/',
    fileName: '',
    size: '—',
    status: 'Indexed',
    enabled: true,
    resync: 'Never',
    lastSynced: '29/12/2026, 02:03:51',
    chunksCount: 55,
    deleteLocked: false,
    crawlDepth: 3,
    useSitemap: true,
    extraUrls: 'https://crufex.com/faq\nhttps://crufex.com/pricing',
    includeRules: '/help/*\n/pricing*',
    excludeRules: '/admin/*\n/login*'
  }
];
let KBASE_SEED_BACKUP = null;

function kbaseBuildWebsiteChunks() {
  const base = [
    { id: 1, ref: '/overview', tokens: 204, text: 'CRFX WP Console unifies WhatsApp, Facebook Messenger, Instagram DM, and LINE customer support inside a single omnichannel inbox with shared Knowledge Base policies and live order lookup.' },
    { id: 2, ref: '/pricing', tokens: 192, text: 'Plans & Billing: Starter, Growth, and Enterprise tiers support flexible agent seats, automated routing queues, SLA escalation timers, and transparent usage-based AI token pricing. Enterprise annual commitments include dedicated WhatsApp onboarding, custom webhook retry policies, sandbox environments, and priority engineering SLA across APAC business hours.' },
    { id: 3, ref: '/features/coexistence', tokens: 178, text: 'WhatsApp Coexistence lets SMB merchants keep their existing WhatsApp Business mobile app active while syncing conversations, templates, and webhooks into CRFX Console.' },
    { id: 4, ref: '/help/rag-kb', tokens: 166, text: 'Knowledge Base Retrieval uses hybrid semantic-first search powered by vertex / text-multilingual-embedding-002 with reranking to cite exact PDF, website, and manual Q&A snippets.' },
    { id: 5, ref: '/help/security', tokens: 152, text: 'Data Governance & Guardrails: Open complaint tickets automatically pause promotional broadcasts, and opt-out statuses sync instantaneously across WhatsApp, Email, SMS, and Instagram.' }
  ];
  const topics = ['/help/onboarding', '/help/templates', '/help/routing', '/help/sla', '/help/webhooks', '/docs/api', '/docs/crm', '/help/billing', '/help/exports', '/legal/privacy'];
  for (let i = 6; i <= 55; i++) {
    const path = topics[(i - 6) % topics.length];
    const isLong = i % 7 === 0;
    base.push({
      id: i,
      ref: `${path}#s${i}`,
      tokens: isLong ? 286 : 138 + ((i * 13) % 58),
      text: isLong
        ? `Crawled section #${i} from https://crufex.com${path}: Detailed operational guide covering multi-store permissions, automated queue assignment rules, and fallback routing when agents are Busy or Away. Managers can configure shared priority tiers so retail policies and SLA docs are retrieved with equal weighting during hybrid semantic search. If a customer message triggers a complaint keyword or billing dispute, the console automatically pauses outbound promotional sequences until the linked ticket is marked Resolved or Closed.`
        : `Crawled section #${i} from https://crufex.com${path}: Reference documentation for CRFX omnichannel workflows, template allowlists, retry scheduling, and contact opt-in synchronization.`
    });
  }
  return base;
}

const KBASE_CHUNKS = {
  'kbsrc-1': [
    { id: 1, ref: 'Section 1 · Exchange', tokens: 184, text: 'CRFX Retail Operations Guide — Store Exchange Policy: Customers presenting a valid receipt within 14 calendar days may exchange unused merchandise in original packaging at any Hong Kong retail location.' },
    { id: 2, ref: 'Section 2 · Delivery', tokens: 212, text: 'Delivery SLA: Standard orders placed before 2:00 PM HKT are dispatched the same business day. SF Express tracking numbers are sent automatically via WhatsApp once scanned at the warehouse.' },
    { id: 3, ref: 'Section 3 · Loyalty', tokens: 165, text: 'Loyalty Points: Members earn 1 point per HK$10 spent across online and store orders. Every 100 points can be redeemed for a HK$25 voucher applicable to regular-priced items.' },
    { id: 4, ref: 'Section 4 · Refunds', tokens: 158, text: 'Refund Processing: Approved credit card and FPS refunds are initiated within 3 business days. Bank posting typically takes 5 to 7 working days depending on the card issuer.' },
    { id: 5, ref: 'Section 5 · Warranty', tokens: 141, text: 'Product Warranty: Electronic accessories carry a 12-month limited manufacturer warranty covering defects under normal retail use. Physical damage and water ingress are excluded.' }
  ],
  'kbsrc-2': [
    { id: 1, ref: 'Packages · Standard', tokens: 196, text: 'Standard Office & Home Cleaning Packages: Basic 3-hour cleaning session starts at HK$480. Deep steam sanitization adds HK$220 and includes eco-friendly certified disinfectants.' },
    { id: 2, ref: 'Packages · Corporate', tokens: 188, text: 'Corporate Cleaning Contracts: Businesses booking more than 10 sessions per month qualify for a 15% volume discount, monthly invoicing via FPS, and a dedicated account coordinator.' },
    { id: 3, ref: 'Booking · Reschedule', tokens: 173, text: 'Rescheduling Notice: Appointments may be modified or cancelled free of charge up to 24 hours before the scheduled start time. Same-day cancellations incur a HK$150 dispatch fee.' },
    { id: 4, ref: 'Coverage · Zones', tokens: 158, text: 'Service Coverage: Hong Kong Island, Kowloon, and major New Territories districts. Outlying islands including Discovery Bay and Mui Wo incur a HK$120 transport surcharge.' },
    { id: 5, ref: 'Safety · Supplies', tokens: 144, text: 'Supplies & Equipment: All cleaners bring hospital-grade microfiber cloths, HEPA vacuums, and biodegradable surface solutions. Fragrance-free products can be requested in advance.' },
    { id: 6, ref: 'Addon · Post-Reno', tokens: 169, text: 'Post-Renovation Deep Clean: Quoted by square footage starting at HK$8.5 per sq. ft. (minimum HK$2,400), covering paint splatter removal, window tracks, and cabinet interiors.' }
  ],
  'kbsrc-3': [
    { id: 1, ref: 'Hours · Locations', tokens: 149, text: 'Restaurant Operating Hours: Monday–Friday 11:30 AM to 10:00 PM. Weekends & Public Holidays 10:30 AM to 10:30 PM. Last kitchen order is taken 30 minutes prior to closing.' },
    { id: 2, ref: 'Reservations · Deposit', tokens: 132, text: 'Table Reservations: Groups of 6 or more require a deposit of HK$200 per guest, fully deducted from the final dine-in bill. Free cancellation applies up to 48 hours before arrival.' },
    { id: 3, ref: 'Menu · Allergens', tokens: 121, text: 'Allergen Note: Vegetarian, gluten-free, and nut-free substitutions are available upon request. Please inform our staff or note dietary requirements in your WhatsApp booking message.' }
  ],
  'kbsrc-4': [
    { id: 1, ref: 'Catalogue · SKU', tokens: 136, text: 'E2E Retail Catalogue: Features CRFX-POS-KIT (HK$5,200), Store SIM & Webhook Adapter (HK$800), and HK Retail Annual Add-on Pack (HK$7,500) for multi-store coexistence.' },
    { id: 2, ref: 'Catalogue · Onboarding', tokens: 118, text: 'Provisioning Lead Time: Digital licenses activate within 15 minutes after Stripe or FPS confirmation; physical POS hardware ships within 2 working days via SF Express.' }
  ],
  'kbsrc-5': [
    { id: 1, ref: 'Probe · Verification', tokens: 94, text: 'QA 135 Probe Document: Verification sentinel doc confirming multilingual embedding pipeline health and reranker pass-through latency under 200ms.' }
  ],
  'kbsrc-6': kbaseBuildWebsiteChunks()
};

let KBASE_ENTRIES = [
  {
    id: 'kbent-1',
    type: 'Policy',
    question: 'What is the standard return and refund policy?',
    answer: 'Unopened items can be returned within 14 days of delivery for a full refund. Return shipping is covered for defective or damaged goods.',
    keywords: ['return', 'refund', '14 days', 'shipping'],
    enabled: true,
    updatedAt: '29 Dec 2026, 10:15'
  },
  {
    id: 'kbent-2',
    type: 'Product / Price',
    question: 'Do you offer bulk discounts for corporate cleaning contracts?',
    answer: 'Yes. Commercial plans above 10 sessions per month qualify for a 15% volume discount and a dedicated account coordinator.',
    keywords: ['cleaning', 'corporate', 'discount', 'price', 'bulk'],
    enabled: true,
    updatedAt: '28 Dec 2026, 16:40'
  }
];

function kbaseNowLabel() {
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}, ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}
function kbaseShortDate() {
  const d = new Date();
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${String(d.getDate()).padStart(2,'0')} ${months[d.getMonth()]} ${d.getFullYear()}, ${nowTime()}`;
}
function kbaseGetSource(id) { return KBASE_SOURCES.find(s => s.id === id); }
function kbaseGetStats() {
  const fileCount = KBASE_SOURCES.filter(s => s.type === 'File').length;
  const webCount = KBASE_SOURCES.filter(s => s.type === 'Website').length;
  const totalChunks = KBASE_SOURCES.reduce((sum, s) => sum + (s.chunksCount || 0), 0);
  const embeddedChunks = KBASE_SOURCES.reduce((sum, s) => sum + (s.status === 'Indexed' ? (s.chunksCount || 0) : 0), 0);
  const activeSources = KBASE_SOURCES.filter(s => s.enabled).length;
  const activeEntries = KBASE_ENTRIES.filter(e => e.enabled).length;
  return { fileCount, webCount, totalChunks, embeddedChunks, activeSources, activeEntries };
}
function kbaseFilteredSources() {
  const q = KB_S.kbaseSrcQuery.trim().toLowerCase();
  return KBASE_SOURCES.filter(s => {
    if (KB_S.kbaseSrcType !== 'All' && s.type !== KB_S.kbaseSrcType) return false;
    if (KB_S.kbaseSrcStatus !== 'All' && s.status !== KB_S.kbaseSrcStatus) return false;
    if (q) {
      const hay = `${s.title} ${s.fileName} ${s.type} ${s.resync}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
function kbaseFilteredEntries() {
  const q = KB_S.kbaseEntryQuery.trim().toLowerCase();
  return KBASE_ENTRIES.filter(e => {
    if (KB_S.kbaseEntryFilter !== 'All' && e.type !== KB_S.kbaseEntryFilter) return false;
    if (q) {
      const hay = `${e.question} ${e.answer} ${(e.keywords || []).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderKbaseView() {
  const st = kbaseGetStats();
  const activeTab = KB_S.kbaseTab;
  return `
    <div class="kbase-wrap">
      <!-- Page Header -->
      <div class="kbase-head">
        <div>
          <div class="kbase-kicker">KNOWLEDGE BASE</div>
          <h1 class="kbase-title">Knowledge Sources</h1>
          <p class="kbase-sub">File uploads are available (4 MB max). Website crawling, sitemap sync, priority ordering, and resync are live.</p>
        </div>
        <div class="kbase-head-actions">
          <button type="button" class="btn btn-secondary" onclick="window.CRFX.go('ai')">Back to Agents</button>
          <button type="button" class="btn btn-primary" onclick="openKbaseAddModal()" style="display:inline-flex;align-items:center;gap:6px">
            ${KB_IC.plus}
            <span>Add KB Source</span>
          </button>
        </div>
      </div>

      <!-- Summary KPI Strip -->
      <div class="kbase-kpi-strip">
        <div class="kbase-kpi">
          <div class="kbase-kpi-top"><span>Total Sources</span><span class="kbase-dot blue"></span></div>
          <div class="kbase-kpi-num">${KBASE_SOURCES.length}</div>
          <div class="kbase-kpi-sub">${st.fileCount} files · ${st.webCount} website${st.webCount === 1 ? '' : 's'} · ${st.activeSources} active</div>
        </div>
        <div class="kbase-kpi">
          <div class="kbase-kpi-top"><span>Indexed Chunks</span><span class="kbase-dot green"></span></div>
          <div class="kbase-kpi-num">${st.embeddedChunks} / ${st.totalChunks}</div>
          <div class="kbase-kpi-sub">text-multilingual-embedding-002</div>
        </div>
        <div class="kbase-kpi">
          <div class="kbase-kpi-top"><span>Manual Entries</span><span class="kbase-dot amber"></span></div>
          <div class="kbase-kpi-num">${KBASE_ENTRIES.length}</div>
          <div class="kbase-kpi-sub">${st.activeEntries} active Q&amp;A / policy rules</div>
        </div>
        <div class="kbase-kpi">
          <div class="kbase-kpi-top"><span>Retrieval Pipeline</span><span class="kbase-dot green"></span></div>
          <div class="kbase-kpi-num" style="font-size:17px;padding-top:4px">Hybrid Semantic</div>
          <div class="kbase-kpi-sub"><span class="kbase-dot green"></span>Rerank active · OK</div>
        </div>
      </div>

      <!-- Horizontal Tabs -->
      <div class="kbase-tabs" role="tablist" aria-label="Knowledge Base Sections">
        <button type="button" role="tab" class="kbase-tab ${activeTab === 'sources' ? 'active' : ''}" onclick="kbaseSwitchTab('sources')">
          <span>Documents &amp; Websites</span>
          <span class="kbase-tab-badge" id="kbase-badge-sources">${KBASE_SOURCES.length}</span>
        </button>
        <button type="button" role="tab" class="kbase-tab ${activeTab === 'entries' ? 'active' : ''}" onclick="kbaseSwitchTab('entries')">
          <span>Manual Entries</span>
          <span class="kbase-tab-badge" id="kbase-badge-entries">${KBASE_ENTRIES.length}</span>
        </button>
        <button type="button" role="tab" class="kbase-tab ${activeTab === 'retrieval' ? 'active' : ''}" onclick="kbaseSwitchTab('retrieval')">
          <span>Test Retrieval</span>
        </button>
      </div>

      <!-- Tab Content -->
      <div id="kbase-tab-content">
        ${activeTab === 'sources' ? renderKbaseSourcesTab() : activeTab === 'entries' ? renderKbaseEntriesTab() : renderKbaseRetrievalTab()}
      </div>
    </div>
  `;
}

function kbasePriorityCounts() {
  const m = {};
  KBASE_SOURCES.forEach(s => { const p = Number(s.priority) || 1; m[p] = (m[p] || 0) + 1; });
  return m;
}
function kbasePagedSources() {
  const all = kbaseFilteredSources();
  const total = all.length;
  const sz = KB_S.kbaseSrcPageSize;
  if (!sz || sz <= 0) return { rows: all, total, start: total ? 1 : 0, end: total, page: 1, pages: 1 };
  const pages = Math.max(1, Math.ceil(total / sz));
  if (KB_S.kbaseSrcPage > pages) KB_S.kbaseSrcPage = pages;
  if (KB_S.kbaseSrcPage < 1) KB_S.kbaseSrcPage = 1;
  const from = (KB_S.kbaseSrcPage - 1) * sz;
  const rows = all.slice(from, from + sz);
  return { rows, total, start: total ? from + 1 : 0, end: Math.min(total, from + sz), page: KB_S.kbaseSrcPage, pages };
}

function renderKbaseSourcesTableRows() {
  const { rows } = kbasePagedSources();
  if (!rows.length) {
    return `<tr><td colspan="7" style="text-align:center;padding:38px 18px;color:#64748b">No knowledge sources match the current filters. <button type="button" class="kbase-sample-q" onclick="kbaseResetSourceFilters()">Reset filters</button></td></tr>`;
  }
  const prioCounts = kbasePriorityCounts();
  const filtering = Boolean(KB_S.kbaseSrcQuery.trim() || KB_S.kbaseSrcType !== 'All' || KB_S.kbaseSrcStatus !== 'All');
  const gripSvg = '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><circle cx="5" cy="3.5" r="1.2"/><circle cx="11" cy="3.5" r="1.2"/><circle cx="5" cy="8" r="1.2"/><circle cx="11" cy="8" r="1.2"/><circle cx="5" cy="12.5" r="1.2"/><circle cx="11" cy="12.5" r="1.2"/></svg>';

  return rows.map(src => {
    const p = Number(src.priority) || 1;
    const isShared = prioCounts[p] > 1;
    const isWeb = src.type === 'Website';
    const subParts = [];
    if (src.fileName && src.fileName !== src.title) subParts.push(src.fileName);
    if (isWeb) subParts.push(`last synced ${src.lastSynced}`);
    subParts.push(`${src.chunksCount} chunk${src.chunksCount === 1 ? '' : 's'}`);
    const subtitle = subParts.join(' · ');

    const stCls = src.status === 'Indexed' ? 'indexed' : src.status === 'Syncing' ? 'syncing' : 'failed';
    const dotCls = src.status === 'Indexed' ? 'green' : src.status === 'Syncing' ? 'blue' : 'red';
    const statusSub = isWeb && src.resync ? `resync ${src.resync}` : '';

    return `
      <tr class="${src.enabled ? '' : 'paused'}"
          data-kbase-id="${src.id}"
          draggable="${filtering ? 'false' : 'true'}"
          ondragstart="kbaseDragStart(event,'${src.id}')"
          ondragover="kbaseDragOver(event,'${src.id}')"
          ondragleave="kbaseDragLeave(event)"
          ondrop="kbaseDrop(event,'${src.id}')"
          ondragend="kbaseDragEnd(event)">
        <td>
          <div class="kbase-prio-cell">
            <span class="kbase-drag-handle ${filtering ? 'disabled' : ''}" title="${filtering ? 'Clear filters to drag & reorder' : 'Drag row up/down to reorder'}">${gripSvg}</span>
            <input type="number" min="1" max="99" value="${p}"
                   class="kbase-prio-input ${isShared ? 'shared' : ''}"
                   title="${isShared ? `Shared Priority P${p} (${prioCounts[p]} sources)` : `Priority P${p} — type same number to group sources`}"
                   aria-label="Priority for ${window.CRFX.escapeHtml(src.title)}"
                   onchange="kbaseSetPriority('${src.id}', this.value)"
                   onclick="this.select()" />
          </div>
        </td>
        <td>
          <span class="kbase-type-pill ${isWeb ? 'web' : 'file'}">${isWeb ? KB_IC.globe : KB_IC.fileDoc}<span>${window.CRFX.escapeHtml(src.type)}</span></span>
        </td>
        <td style="min-width:230px">
          <div class="kbase-src-title">
            <span>${window.CRFX.escapeHtml(src.title)}</span>
            ${src.enabled ? '' : '<span class="kbase-paused-tag">Paused</span>'}
          </div>
          <div class="kbase-src-sub">${window.CRFX.escapeHtml(subtitle)}</div>
        </td>
        <td style="white-space:nowrap;font-family:'Space Grotesk',sans-serif;font-variant-numeric:tabular-nums">${window.CRFX.escapeHtml(src.size)}</td>
        <td style="white-space:nowrap">
          <span class="kbase-status-pill ${stCls}"><span class="kbase-dot ${dotCls}"></span>${window.CRFX.escapeHtml(src.status)}</span>
          ${statusSub ? `<div class="kbase-status-sub">${window.CRFX.escapeHtml(statusSub)}</div>` : ''}
        </td>
        <td style="white-space:nowrap">
          <label class="kbase-switch" title="${src.enabled ? 'Enabled in AI retrieval (click to pause)' : 'Paused from AI retrieval (click to enable)'}">
            <input type="checkbox" ${src.enabled ? 'checked' : ''} onchange="kbaseToggleSourceEnabled('${src.id}')" />
            <span class="kbase-switch-track"></span>
          </label>
        </td>
        <td>
          <div class="kbase-actions">
            <button type="button" class="kbase-act-link" id="kbase-resync-${src.id}" ${src.status === 'Syncing' ? 'disabled' : ''} onclick="kbaseResyncSource('${src.id}')">
              <span class="${src.status === 'Syncing' ? 'kbase-spinning' : ''}" style="display:inline-flex">${KB_IC.refresh}</span>
              <span>${src.status === 'Syncing' ? 'Syncing' : 'Resync'}</span>
            </button>
            <button type="button" class="kbase-act-btn" onclick="openKbaseChunksDrawer('${src.id}')">View chunks</button>
            ${isWeb ? `<button type="button" class="kbase-act-btn" title="Crawl & resync settings" onclick="openKbaseWebSettingsModal('${src.id}')" aria-label="Crawl settings">${KB_IC.gear}</button>` : ''}
            ${src.deleteLocked
              ? `<button type="button" class="kbase-act-btn" disabled title="System-protected source (locked)">${KB_IC.lock}<span>Delete</span></button>`
              : `<button type="button" class="kbase-act-btn danger" onclick="openKbaseDeleteModal('${src.id}')">Delete</button>`
            }
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function renderKbaseSourcesFooterHtml() {
  const pg = kbasePagedSources();
  return `
    <div class="kbase-foot-group">
      <span>Showing <strong style="color:#0f172a">${pg.start}–${pg.end}</strong> of <strong style="color:#0f172a">${pg.total}</strong> sources</span>
      <span style="color:#cbd5e1">·</span>
      <span style="font-size:11.5px;color:#64748b">Same priority numbers are allowed · Drag ⋮⋮ to reorder</span>
      <button type="button" class="kbase-demo-btn" onclick="kbaseToggleBulkDemo()">${KB_S.kbaseDemoBulk ? 'Reset to 6 rows' : 'Demo: Load 100 rows'}</button>
    </div>
    <div class="kbase-foot-group">
      <label style="display:inline-flex;align-items:center;gap:5px;font-size:11.5px">Rows
        <select class="select" style="height:26px;font-size:11.5px;padding:0 6px" onchange="kbaseSetPageSize(this.value)">
          <option value="25" ${KB_S.kbaseSrcPageSize===25?'selected':''}>25</option>
          <option value="50" ${KB_S.kbaseSrcPageSize===50?'selected':''}>50</option>
          <option value="100" ${KB_S.kbaseSrcPageSize===100?'selected':''}>100</option>
          <option value="0" ${KB_S.kbaseSrcPageSize===0?'selected':''}>All</option>
        </select>
      </label>
      <button type="button" class="kbase-page-btn" ${pg.page<=1?'disabled':''} onclick="kbaseSetPage(${pg.page-1})">‹ Prev</button>
      <span style="font-size:11.5px;font-weight:600;color:#334155;font-variant-numeric:tabular-nums">${pg.page} / ${pg.pages}</span>
      <button type="button" class="kbase-page-btn" ${pg.page>=pg.pages?'disabled':''} onclick="kbaseSetPage(${pg.page+1})">Next ›</button>
    </div>
  `;
}

function renderKbaseSourcesTab() {
  return `
    <div class="kbase-card kbase-scroll-card">
      <div class="kbase-toolbar">
        <div class="kbase-toolbar-left">
          <div class="kbase-search-box">
            ${KB_IC.search}
            <input type="text" id="kbase-src-search" value="${window.CRFX.escapeHtml(KB_S.kbaseSrcQuery)}" placeholder="Search title, filename, or URL..." oninput="kbaseSetSourceQuery(this.value)" />
          </div>
          <select class="select" style="height:32px;font-size:12.5px" onchange="KB_S.kbaseSrcType=this.value;KB_S.kbaseSrcPage=1;window.CRFX.renderScreen()">
            <option value="All" ${KB_S.kbaseSrcType==='All'?'selected':''}>Type: All</option>
            <option value="File" ${KB_S.kbaseSrcType==='File'?'selected':''}>Type: File</option>
            <option value="Website" ${KB_S.kbaseSrcType==='Website'?'selected':''}>Type: Website</option>
          </select>
          <select class="select" style="height:32px;font-size:12.5px" onchange="KB_S.kbaseSrcStatus=this.value;KB_S.kbaseSrcPage=1;window.CRFX.renderScreen()">
            <option value="All" ${KB_S.kbaseSrcStatus==='All'?'selected':''}>Status: All</option>
            <option value="Indexed" ${KB_S.kbaseSrcStatus==='Indexed'?'selected':''}>Status: Indexed</option>
            <option value="Syncing" ${KB_S.kbaseSrcStatus==='Syncing'?'selected':''}>Status: Syncing</option>
            <option value="Failed" ${KB_S.kbaseSrcStatus==='Failed'?'selected':''}>Status: Failed</option>
          </select>
        </div>
        <button type="button" class="kbase-act-btn" onclick="kbaseResyncAll()">${KB_IC.refresh}<span>Resync All</span></button>
      </div>
      <div class="kbase-table-wrap" id="kbase-table-wrap">
        <table class="kbase-table">
          <thead>
            <tr>
              <th>Priority</th>
              <th>Type</th>
              <th>Source</th>
              <th>Size</th>
              <th>Status</th>
              <th>Active</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="kbase-sources-tbody">
            ${renderKbaseSourcesTableRows()}
          </tbody>
        </table>
      </div>
      <div class="kbase-table-foot" id="kbase-sources-foot">
        ${renderKbaseSourcesFooterHtml()}
      </div>
    </div>
  `;
}

function renderKbaseEntriesListHtml() {
  const rows = kbaseFilteredEntries();
  if (!rows.length) {
    return `<div style="padding:36px 20px;text-align:center;font-size:13px;color:#64748b">No manual entries found matching your filter.</div>`;
  }
  const catCls = { 'FAQ': 'faq', 'Product / Price': 'price', 'Policy': 'policy' };
  return rows.map(en => `
    <div class="kbase-entry-item ${en.enabled ? '' : 'paused'}" data-entry-id="${en.id}">
      <div style="min-width:0;flex:1">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="kbase-entry-cat ${catCls[en.type] || 'faq'}">${window.CRFX.escapeHtml(en.type)}</span>
          ${en.enabled ? '' : '<span class="kbase-paused-tag">Paused</span>'}
        </div>
        <div class="kbase-entry-q">${window.CRFX.escapeHtml(en.question)}</div>
        <div class="kbase-entry-a">${window.CRFX.escapeHtml(en.answer)}</div>
        <div class="kbase-entry-meta">
          <span>Updated ${window.CRFX.escapeHtml(en.updatedAt || 'just now')}</span>
          ${(en.keywords && en.keywords.length) ? `<span>·</span>${en.keywords.map(k => `<span class="kbase-kw-chip">${window.CRFX.escapeHtml(k)}</span>`).join('')}` : ''}
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:7px;flex-shrink:0">
        <label class="kbase-switch" title="${en.enabled ? 'Enabled in retrieval' : 'Paused from retrieval'}">
          <input type="checkbox" ${en.enabled ? 'checked' : ''} onchange="kbaseToggleEntryEnabled('${en.id}')" />
          <span class="kbase-switch-track"></span>
        </label>
        <button type="button" class="kbase-act-btn" onclick="openKbaseEditEntryModal('${en.id}')">${KB_IC.edit}<span>Edit</span></button>
        <button type="button" class="kbase-act-btn danger" onclick="kbaseDeleteEntry('${en.id}')">Delete</button>
      </div>
    </div>
  `).join('');
}

function renderKbaseEntriesTab() {
  const cats = ['All', 'FAQ', 'Product / Price', 'Policy'];
  return `
    <div style="display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;overflow:hidden">
      <div class="kbase-card kbase-scroll-card">
        <div class="kbase-toolbar" style="align-items:center">
          <div>
            <div style="font-size:14px;font-weight:700;color:#0f172a">Saved Entries</div>
            <div style="font-size:12px;color:#64748b;margin-top:1px">Direct Q&amp;A, pricing rules, and policy snippets injected into AI responses.</div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <div class="kbase-search-box" style="max-width:210px;min-width:160px">
              ${KB_IC.search}
              <input type="text" value="${window.CRFX.escapeHtml(KB_S.kbaseEntryQuery)}" placeholder="Filter entries..." oninput="kbaseSetEntryQuery(this.value)" />
            </div>
            <div class="kbase-pills">
              ${cats.map(cat => {
                const cnt = cat === 'All' ? KBASE_ENTRIES.length : KBASE_ENTRIES.filter(e => e.type === cat).length;
                return `<button type="button" class="kbase-pill ${KB_S.kbaseEntryFilter === cat ? 'active' : ''}" onclick="kbaseSetEntryFilter('${cat}')">${window.CRFX.escapeHtml(cat)} <span style="opacity:0.7;font-variant-numeric:tabular-nums">${cnt}</span></button>`;
              }).join('')}
            </div>
            <button type="button" class="btn btn-primary btn-sm" onclick="KB_S.kbaseEntryFormOpen=!KB_S.kbaseEntryFormOpen;window.CRFX.renderScreen()" style="display:inline-flex;align-items:center;gap:5px">${KB_IC.plus}<span>${KB_S.kbaseEntryFormOpen ? 'Hide Form' : 'New Entry'}</span></button>
          </div>
        </div>
        <div id="kbase-entries-list" class="kbase-scroll-list">
          ${renderKbaseEntriesListHtml()}
        </div>
      </div>

      ${KB_S.kbaseEntryFormOpen ? `
        <div class="kbase-card kbase-card-pad" style="flex-shrink:0">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
            <h3 style="font-size:13.5px;font-weight:700;color:#0f172a">Add New Entry</h3>
            <button type="button" class="kbase-act-btn" style="padding:3px 8px;font-size:11px" onclick="KB_S.kbaseEntryFormOpen=false;window.CRFX.renderScreen()">Close</button>
          </div>
          <form id="kbase-add-entry-form" onsubmit="kbaseHandleAddEntry(event)" style="display:flex;flex-direction:column;gap:10px">
            <div class="kbase-form-grid">
              <div class="kbase-field">
                <label for="kbase-entry-type">Type</label>
                <select id="kbase-entry-type" class="kbase-select">
                  <option value="FAQ">FAQ</option>
                  <option value="Product / Price">Product / Price</option>
                  <option value="Policy">Policy</option>
                </select>
              </div>
              <div class="kbase-field">
                <label for="kbase-entry-question">Question</label>
                <input id="kbase-entry-question" type="text" class="kbase-input" required placeholder="e.g., What are your standard shipping hours in Hong Kong?" />
              </div>
            </div>
            <div class="kbase-field">
              <label for="kbase-entry-answer">Answer</label>
              <textarea id="kbase-entry-answer" rows="2" class="kbase-textarea" required placeholder="Provide a clear, factual answer the AI agent can cite..."></textarea>
            </div>
            <div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap">
              <div class="kbase-field" style="flex:1;min-width:220px">
                <label for="kbase-entry-keywords">Boost Keywords <span style="font-weight:400;color:#94a3b8">(optional, comma-separated)</span></label>
                <input id="kbase-entry-keywords" type="text" class="kbase-input" placeholder="e.g., shipping, delivery, SF Express, cut-off" />
              </div>
              <button type="submit" class="btn btn-primary" style="display:inline-flex;align-items:center;gap:6px">${KB_IC.plus}<span>Add entry</span></button>
            </div>
          </form>
        </div>
      ` : ''}
    </div>
  `;
}

function kbaseHighlightTerms(text, terms) {
  let out = window.CRFX.escapeHtml(text);
  const uniq = [...new Set(terms.filter(t => t.length >= 2))];
  uniq.sort((a, b) => b.length - a.length);
  uniq.forEach(t => {
    const safe = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(`(${safe})`, 'gi'), '<mark class="kbase-mark">$1</mark>');
  });
  return out;
}

function renderKbaseRagResultsHtml() {
  if (KB_S.kbaseRagSearching) {
    return `<div class="kbase-rag-empty"><div style="font-size:13px;font-weight:600;color:#2f72f6">Embedding query &amp; reranking chunks…</div><div style="font-size:12px;color:#64748b;margin-top:4px">Running hybrid_semantic_first across active documents, websites, and manual entries.</div></div>`;
  }
  if (!KB_S.kbaseRagResults) {
    return `
      <div class="kbase-rag-empty">
        <div style="font-size:13.5px;font-weight:600;color:#334155">Enter a customer question above to preview ranked KB chunks.</div>
        <div style="font-size:12px;color:#64748b;margin-top:6px">
          Try:
          <button type="button" class="kbase-sample-q" onclick="kbaseQuickSearch('return and refund policy')">return and refund policy</button>
          <button type="button" class="kbase-sample-q" onclick="kbaseQuickSearch('cleaning service pricing')">cleaning service pricing</button>
          <button type="button" class="kbase-sample-q" onclick="kbaseQuickSearch('table reservation deposit')">table reservation deposit</button>
          <button type="button" class="kbase-sample-q" onclick="kbaseQuickSearch('WhatsApp tracking SF Express')">WhatsApp tracking SF Express</button>
        </div>
      </div>
    `;
  }
  const results = KB_S.kbaseRagResults;
  if (!results.length) {
    return `<div class="kbase-rag-empty"><div style="font-size:13.5px;font-weight:600;color:#334155">No chunks met the ≥ ${KB_S.kbaseRagMinScore}% relevance threshold.</div><div style="font-size:12px;color:#64748b;margin-top:4px">Try lowering the minimum score filter or broadening your customer query.</div></div>`;
  }
  const terms = KB_S.kbaseRagQuery.toLowerCase().split(/[\s,?.!]+/).filter(Boolean);
  return `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin:16px 0 10px;flex-wrap:wrap;font-size:12px;color:#64748b">
      <span>Showing top <strong style="color:#0f172a">${results.length}</strong> ranked match${results.length === 1 ? '' : 'es'} for <strong style="color:#0f172a">"${window.CRFX.escapeHtml(KB_S.kbaseRagQuery)}"</strong></span>
      <span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace">latency: <strong style="color:#0f172a">${KB_S.kbaseRagLatencyMs} ms</strong></span>
    </div>
    <div style="display:flex;flex-direction:column;gap:10px">
      ${results.map(r => {
        const sCls = r.score >= 85 ? 'hi' : r.score >= 70 ? 'mid' : 'lo';
        return `
          <div class="kbase-rag-res">
            <div class="kbase-rag-res-head">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="kbase-type-pill ${r.kind === 'Website' ? 'web' : 'file'}" style="font-size:10.5px;padding:2px 6px">${window.CRFX.escapeHtml(r.kind)}</span>
                <span style="font-size:12.5px;font-weight:700;color:#0f172a">${window.CRFX.escapeHtml(r.sourceLabel)}</span>
                <span style="font-size:11px;color:#64748b;font-family:ui-monospace,SFMono-Regular,Menlo,monospace">${r.tokens} tokens</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                <span class="kbase-score-pill ${sCls}">${r.score}% match</span>
                ${r.sourceId ? `<button type="button" class="kbase-act-btn" style="padding:3px 7px;font-size:11px" onclick="openKbaseChunksDrawer('${r.sourceId}')">Inspect source</button>` : ''}
              </div>
            </div>
            <div style="font-size:12.8px;color:#334155;line-height:1.56">${kbaseHighlightTerms(r.snippet, terms)}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderKbaseRetrievalTab() {
  const st = kbaseGetStats();
  return `
    <div class="kbase-card kbase-scroll-card" style="padding:16px 20px">
      <div style="flex-shrink:0">
        <div style="margin-bottom:12px">
          <h3 style="font-size:15px;font-weight:700;color:#0f172a">Test Retrieval</h3>
          <p style="font-size:12.5px;color:#64748b;margin-top:2px">Simulate a customer query to inspect which active document chunks, website snippets, and manual entries the RAG pipeline retrieves and ranks.</p>
        </div>

        <form onsubmit="kbaseHandleTestSearch(event)" class="kbase-rag-form">
          <div class="kbase-rag-input-wrap">
            ${KB_IC.search}
            <input id="kbase-rag-input" type="text" value="${window.CRFX.escapeHtml(KB_S.kbaseRagQuery)}" placeholder="Customer question (e.g., refund policy, cleaning price, restaurant hours)" />
          </div>
          <button type="submit" class="btn btn-primary" ${KB_S.kbaseRagSearching ? 'disabled' : ''} style="height:40px;padding:0 18px">${KB_S.kbaseRagSearching ? 'Searching...' : 'Search KB'}</button>
        </form>

        <div class="kbase-rag-opts" style="padding-bottom:10px">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <label style="display:inline-flex;align-items:center;gap:5px">Top K
              <select class="select" style="height:28px;font-size:12px" onchange="KB_S.kbaseRagTopK=Number(this.value);if(KB_S.kbaseRagQuery)kbaseRunSearch(KB_S.kbaseRagQuery,true)">
                <option value="3" ${KB_S.kbaseRagTopK===3?'selected':''}>3</option>
                <option value="5" ${KB_S.kbaseRagTopK===5?'selected':''}>5</option>
                <option value="8" ${KB_S.kbaseRagTopK===8?'selected':''}>8</option>
              </select>
            </label>
            <label style="display:inline-flex;align-items:center;gap:5px">Min score
              <select class="select" style="height:28px;font-size:12px" onchange="KB_S.kbaseRagMinScore=Number(this.value);if(KB_S.kbaseRagQuery)kbaseRunSearch(KB_S.kbaseRagQuery,true)">
                <option value="50" ${KB_S.kbaseRagMinScore===50?'selected':''}>≥ 50%</option>
                <option value="60" ${KB_S.kbaseRagMinScore===60?'selected':''}>≥ 60%</option>
                <option value="70" ${KB_S.kbaseRagMinScore===70?'selected':''}>≥ 70%</option>
                <option value="80" ${KB_S.kbaseRagMinScore===80?'selected':''}>≥ 80%</option>
              </select>
            </label>
          </div>
          <span style="font-size:11.5px;color:#64748b">Searching across <strong style="color:#0f172a">${st.activeSources}</strong> active sources &amp; <strong style="color:#0f172a">${st.activeEntries}</strong> active manual entries</span>
        </div>
      </div>

      <div id="kbase-rag-results" class="kbase-scroll-list" style="padding-right:4px">
        ${renderKbaseRagResultsHtml()}
      </div>

      <div class="kbase-diag-bar" style="flex-shrink:0;margin-top:12px;padding-top:10px">
        <span class="kbase-dot green"></span>
        <span>Search mode: <strong>hybrid_semantic_first (ok)</strong></span>
        <span style="color:#cbd5e1">·</span>
        <span>embedding: <strong>vertex / text-multilingual-embedding-002</strong></span>
        <span style="color:#cbd5e1">·</span>
        <span>chunks embedded <strong>${st.embeddedChunks}/${st.totalChunks}</strong></span>
        <span style="color:#cbd5e1">·</span>
        <span style="color:#047857;font-weight:600">rerank active</span>
      </div>
    </div>
  `;
}

// ===== KB Interactive Handlers =====
function kbaseSwitchTab(tab) {
  KB_S.kbaseTab = tab;
  window.CRFX.renderScreen();
}
function kbaseSetSourceQuery(val) {
  KB_S.kbaseSrcQuery = val;
  KB_S.kbaseSrcPage = 1;
  const tb = document.getElementById('kbase-sources-tbody');
  if (tb) tb.innerHTML = renderKbaseSourcesTableRows();
  const ft = document.getElementById('kbase-sources-foot');
  if (ft) ft.innerHTML = renderKbaseSourcesFooterHtml();
}
function kbaseResetSourceFilters() {
  KB_S.kbaseSrcQuery = '';
  KB_S.kbaseSrcType = 'All';
  KB_S.kbaseSrcStatus = 'All';
  KB_S.kbaseSrcPage = 1;
  window.CRFX.renderScreen();
}
function kbaseSetPage(p) {
  KB_S.kbaseSrcPage = p;
  const tb = document.getElementById('kbase-sources-tbody');
  if (tb) tb.innerHTML = renderKbaseSourcesTableRows();
  const ft = document.getElementById('kbase-sources-foot');
  if (ft) ft.innerHTML = renderKbaseSourcesFooterHtml();
  const wrap = document.getElementById('kbase-table-wrap');
  if (wrap) wrap.scrollTop = 0;
}
function kbaseSetPageSize(val) {
  KB_S.kbaseSrcPageSize = Number(val);
  KB_S.kbaseSrcPage = 1;
  window.CRFX.renderScreen();
}
function kbaseSortByPriority() {
  KBASE_SOURCES.sort((a, b) => (Number(a.priority) || 99) - (Number(b.priority) || 99));
}
function kbaseSetPriority(id, rawVal) {
  const src = kbaseGetSource(id);
  if (!src) return;
  const p = Math.min(99, Math.max(1, parseInt(rawVal, 10) || 1));
  src.priority = p;
  kbaseSortByPriority();
  const tied = KBASE_SOURCES.filter(s => (Number(s.priority) || 1) === p).length;
  window.CRFX.toast(tied > 1 ? `"${src.title}" set to P${p} (${tied} sources share P${p})` : `"${src.title}" set to P${p}`, 'green');
  window.CRFX.renderScreen();
}
function kbaseDragStart(e, id) {
  KB_S.kbaseDragId = id;
  if (e.dataTransfer) { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', id); }
  const tr = e.currentTarget;
  if (tr) setTimeout(() => tr.classList.add('kbase-dragging'), 0);
}
function kbaseDragOver(e, targetId) {
  e.preventDefault();
  if (!KB_S.kbaseDragId || KB_S.kbaseDragId === targetId) return;
  const tr = e.currentTarget;
  if (tr) {
    const rect = tr.getBoundingClientRect ? tr.getBoundingClientRect() : { top: 0, height: 40 };
    const after = (e.clientY - rect.top) > (rect.height / 2);
    tr.classList.toggle('kbase-drop-before', !after);
    tr.classList.toggle('kbase-drop-after', after);
  }
  const wrap = document.getElementById('kbase-table-wrap');
  if (wrap && wrap.getBoundingClientRect) {
    const wr = wrap.getBoundingClientRect();
    if (e.clientY < wr.top + 56) wrap.scrollTop -= 14;
    else if (e.clientY > wr.bottom - 56) wrap.scrollTop += 14;
  }
}
function kbaseDragLeave(e) {
  const tr = e.currentTarget;
  if (tr) { tr.classList.remove('kbase-drop-before', 'kbase-drop-after'); }
}
function kbaseDrop(e, targetId) {
  e.preventDefault();
  const srcId = KB_S.kbaseDragId || (e.dataTransfer && e.dataTransfer.getData('text/plain'));
  const tr = e.currentTarget;
  const rect = tr && tr.getBoundingClientRect ? tr.getBoundingClientRect() : { top: 0, height: 40 };
  const after = (e.clientY - rect.top) > (rect.height / 2);
  if (tr) tr.classList.remove('kbase-drop-before', 'kbase-drop-after');
  if (!srcId || srcId === targetId) { KB_S.kbaseDragId = ''; return; }
  const fromIdx = KBASE_SOURCES.findIndex(s => s.id === srcId);
  const targetIdx = KBASE_SOURCES.findIndex(s => s.id === targetId);
  if (fromIdx < 0 || targetIdx < 0) { KB_S.kbaseDragId = ''; return; }
  const targetPrio = Number(KBASE_SOURCES[targetIdx].priority) || 1;
  const [moved] = KBASE_SOURCES.splice(fromIdx, 1);
  moved.priority = targetPrio;
  let insertIdx = KBASE_SOURCES.findIndex(s => s.id === targetId);
  if (after) insertIdx += 1;
  KBASE_SOURCES.splice(insertIdx, 0, moved);
  KB_S.kbaseDragId = '';
  window.CRFX.toast(`Moved "${moved.title}" (Priority P${targetPrio})`, 'green');
  window.CRFX.renderScreen();
}
function kbaseDragEnd() {
  KB_S.kbaseDragId = '';
  document.querySelectorAll('#kbase-sources-tbody tr').forEach(tr => {
    tr.classList.remove('kbase-dragging', 'kbase-drop-before', 'kbase-drop-after');
  });
}
function kbaseToggleBulkDemo() {
  if (!KB_S.kbaseDemoBulk) {
    KBASE_SEED_BACKUP = KBASE_SOURCES.slice();
    const kinds = ['Retail SOP', 'Warranty Terms', 'Shipping Guide', 'Store Hours', 'VIP Benefits', 'API Webhook', 'FAQ Archive', 'Price List', 'Return Policy', 'Support Script'];
    for (let i = 7; i <= 100; i++) {
      const isWeb = i % 5 === 0;
      const id = `kbsrc-demo-${i}`;
      const label = kinds[i % kinds.length];
      KBASE_SOURCES.push({
        id,
        priority: Math.min(10, Math.ceil(i / 10)),
        type: isWeb ? 'Website' : 'File',
        title: isWeb ? `https://help.crufex.com/kb/${i}-${label.toLowerCase().replace(/\s+/g,'-')}` : `${label.toLowerCase().replace(/\s+/g,'-')}-v${i}.pdf`,
        fileName: isWeb ? '' : `${label.toLowerCase().replace(/\s+/g,'-')}-v${i}.pdf`,
        size: isWeb ? '—' : `${(0.1 + ((i * 7) % 18) / 10).toFixed(1)} MB`,
        status: i % 17 === 0 ? 'Failed' : 'Indexed',
        enabled: i % 11 !== 0,
        resync: isWeb ? (i % 2 === 0 ? 'Daily' : 'Weekly') : '',
        lastSynced: '29/12/2026, 02:10:00',
        chunksCount: 2 + (i % 8),
        deleteLocked: false,
        crawlDepth: isWeb ? 3 : 0,
        useSitemap: isWeb,
        extraUrls: '',
        includeRules: '',
        excludeRules: ''
      });
      if (!KBASE_CHUNKS[id]) {
        KBASE_CHUNKS[id] = [
          { id: 1, ref: 'Section 1', tokens: 142, text: `Demo knowledge chunk #1 for ${label} (#${i}). Supports internal scrolling, priority tier grouping, and pagination testing.` },
          { id: 2, ref: 'Section 2', tokens: 128, text: `Demo knowledge chunk #2 for ${label} (#${i}). Shared priority values allow equal weighting during hybrid semantic retrieval.` }
        ];
      }
    }
    KB_S.kbaseDemoBulk = true;
    KB_S.kbaseSrcPage = 1;
    window.CRFX.toast('Loaded 100 demo sources — scroll inside table or paginate', 'green');
  } else {
    if (KBASE_SEED_BACKUP) {
      KBASE_SOURCES = KBASE_SEED_BACKUP;
      KBASE_SEED_BACKUP = null;
    }
    KB_S.kbaseDemoBulk = false;
    KB_S.kbaseSrcPage = 1;
    window.CRFX.toast('Reset to 6 original knowledge sources');
  }
  window.CRFX.renderScreen();
}
function kbaseToggleSourceEnabled(id) {
  const src = kbaseGetSource(id);
  if (!src) return;
  src.enabled = !src.enabled;
  window.CRFX.toast(src.enabled ? `"${src.title}" enabled in AI retrieval` : `"${src.title}" paused from AI retrieval`, src.enabled ? 'green' : '');
  window.CRFX.renderScreen();
}
function kbaseResyncSource(id) {
  const src = kbaseGetSource(id);
  if (!src || src.status === 'Syncing') return;
  src.status = 'Syncing';
  window.CRFX.renderScreen();
  setTimeout(() => {
    const s = kbaseGetSource(id);
    if (!s) return;
    s.status = 'Indexed';
    s.lastSynced = kbaseNowLabel();
    window.CRFX.toast(`Resynced "${s.title}" successfully`, 'green');
    window.CRFX.renderScreen();
  }, 650);
}
function kbaseResyncAll() {
  const targets = KBASE_SOURCES.filter(s => s.enabled);
  if (!targets.length) { window.CRFX.toast('No active sources to resync'); return; }
  targets.forEach(s => { s.status = 'Syncing'; });
  window.CRFX.renderScreen();
  setTimeout(() => {
    const ts = kbaseNowLabel();
    targets.forEach(s => { s.status = 'Indexed'; s.lastSynced = ts; });
    window.CRFX.toast(`All ${targets.length} active sources resynced`, 'green');
    window.CRFX.renderScreen();
  }, 850);
}
function openKbaseDeleteModal(id) {
  const src = kbaseGetSource(id);
  if (!src || src.deleteLocked) return;
  document.getElementById('kbase-modal-box').classList.remove('modal-lg');
  kbOpenModal(`
    <div class="modal-head">
      <div>
        <div style="font-size:11px;font-weight:700;color:#dc2626;text-transform:uppercase;letter-spacing:0.05em">Delete Knowledge Source</div>
        <h3 style="font-size:16px;font-weight:700;color:#0f172a;margin-top:2px">Remove "${window.CRFX.escapeHtml(src.title)}"?</h3>
      </div>
      <button type="button" class="icon-btn" onclick="kbCloseModal()" aria-label="Close">${KB_IC.close}</button>
    </div>
    <div class="modal-body" style="padding-top:12px;font-size:13px;color:#475569;line-height:1.55">
      This will permanently remove <strong>${src.chunksCount} indexed chunk${src.chunksCount === 1 ? '' : 's'}</strong> from the Knowledge Base and exclude it from future AI Agent answers.
    </div>
    <div class="modal-foot">
      <button type="button" class="btn btn-secondary" onclick="kbCloseModal()">Cancel</button>
      <button type="button" class="btn" style="background:#dc2626;border-color:#dc2626;color:#fff" onclick="kbaseConfirmDeleteSource('${src.id}')">Delete source</button>
    </div>
  `);
}
function kbaseConfirmDeleteSource(id) {
  const src = kbaseGetSource(id);
  if (!src || src.deleteLocked) return;
  KBASE_SOURCES = KBASE_SOURCES.filter(s => s.id !== id);
  delete KBASE_CHUNKS[id];
  if (KB_S.kbaseDrawerSourceId === id) closeKbaseChunksDrawer();
  kbCloseModal();
  window.CRFX.toast(`Deleted "${src.title}"`);
  window.CRFX.renderScreen();
}

// ===== Chunks Slide-Over Drawer (scrolling, jump-to, paging, expand/collapse) =====
function kbaseGetFilteredChunks(src) {
  const all = KBASE_CHUNKS[src.id] || [];
  const q = KB_S.kbaseChunkQuery.trim().toLowerCase();
  return q ? all.filter(ch => `${ch.id} ${ch.ref || ''} ${ch.text}`.toLowerCase().includes(q)) : all;
}
function kbaseRenderChunkCardsHtml(src, filtered) {
  const total = filtered.length;
  const sz = KB_S.kbaseChunkPageSize;
  const pages = (!sz || sz <= 0) ? 1 : Math.max(1, Math.ceil(total / sz));
  if (KB_S.kbaseChunkPage > pages) KB_S.kbaseChunkPage = pages;
  if (KB_S.kbaseChunkPage < 1) KB_S.kbaseChunkPage = 1;
  const slice = (!sz || sz <= 0) ? filtered : filtered.slice((KB_S.kbaseChunkPage - 1) * sz, KB_S.kbaseChunkPage * sz);

  if (!slice.length) {
    return `<div style="text-align:center;padding:30px 14px;font-size:12.5px;color:#64748b">No chunks matched "${window.CRFX.escapeHtml(KB_S.kbaseChunkQuery)}".</div>`;
  }
  return slice.map(ch => {
    const key = `${src.id}:${ch.id}`;
    const isLong = ch.text.length > 240;
    const expanded = !!KB_S.kbaseExpandedChunks[key];
    return `
      <div class="kbase-chunk-card" id="kbase-chunk-card-${ch.id}" data-chunk-id="${ch.id}">
        <div class="kbase-chunk-head">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span style="font-family:'Space Grotesk',sans-serif;font-size:12px;font-weight:700;color:#0f172a">Chunk #${ch.id}</span>
            ${ch.ref ? `<span class="kbase-kw-chip">${window.CRFX.escapeHtml(ch.ref)}</span>` : ''}
            <span style="font-size:11px;color:#64748b;font-family:ui-monospace,SFMono-Regular,Menlo,monospace">${ch.tokens} tokens</span>
          </div>
          <div style="display:flex;align-items:center;gap:5px">
            <button type="button" class="kbase-act-btn" style="padding:3px 7px;font-size:11px" onclick="kbaseTestChunkInRetrieval('${src.id}', ${ch.id})">Test</button>
            <button type="button" class="kbase-act-btn" style="padding:3px 7px;font-size:11px" onclick="kbaseCopyChunk('${src.id}', ${ch.id})">${KB_IC.copy}<span>Copy</span></button>
          </div>
        </div>
        <div class="kbase-chunk-text ${isLong && !expanded ? 'clamped' : ''}">${window.CRFX.escapeHtml(ch.text)}</div>
        ${isLong ? `<button type="button" class="kbase-sample-q" style="align-self:flex-start;padding:0;font-size:11.5px" onclick="kbaseToggleChunkExpand('${src.id}', ${ch.id})">${expanded ? 'Show less ▴' : 'Show more ▾'}</button>` : ''}
      </div>
    `;
  }).join('');
}
function kbaseRenderDrawerFooterHtml(src, filteredCount) {
  const sz = KB_S.kbaseChunkPageSize;
  const pages = (!sz || sz <= 0) ? 1 : Math.max(1, Math.ceil(filteredCount / sz));
  const pg = KB_S.kbaseChunkPage;
  return `
    <div style="display:flex;align-items:center;gap:6px">
      <button type="button" class="kbase-act-link" style="padding:4px 6px" onclick="kbaseResyncSource('${src.id}')">${KB_IC.refresh}<span>Resync</span></button>
      <button type="button" class="kbase-page-btn" onclick="kbaseScrollChunks('top')" title="Scroll to top">↑ Top</button>
      <button type="button" class="kbase-page-btn" onclick="kbaseScrollChunks('bottom')" title="Scroll to bottom">↓ End</button>
    </div>
    <div style="display:flex;align-items:center;gap:6px">
      ${pages > 1 ? `
        <button type="button" class="kbase-page-btn" ${pg<=1?'disabled':''} onclick="kbaseSetChunkPage(${pg-1})">‹</button>
        <span style="font-size:11.5px;font-weight:600;color:#334155;font-variant-numeric:tabular-nums">${pg}/${pages}</span>
        <button type="button" class="kbase-page-btn" ${pg>=pages?'disabled':''} onclick="kbaseSetChunkPage(${pg+1})">›</button>
      ` : ''}
      <button type="button" class="btn btn-secondary btn-sm" onclick="closeKbaseChunksDrawer()">Close</button>
    </div>
  `;
}
function renderKbaseChunksDrawerContent(src) {
  const allChunks = KBASE_CHUNKS[src.id] || [];
  const filtered = kbaseGetFilteredChunks(src);
  const totalTokens = allChunks.reduce((sum, ch) => sum + (ch.tokens || 0), 0);

  return `
    <div class="kbase-drawer-head">
      <div style="min-width:0">
        <div style="font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#94a3b8">Parsed Knowledge Chunks · P${Number(src.priority)||1}</div>
        <div style="font-family:'Space Grotesk',sans-serif;font-size:17px;font-weight:700;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px">${window.CRFX.escapeHtml(src.title)}</div>
        <div style="font-size:12px;color:#64748b;margin-top:2px">${allChunks.length} indexed chunk${allChunks.length === 1 ? '' : 's'} · ${totalTokens.toLocaleString()} tokens · ${window.CRFX.escapeHtml(src.status)}${src.enabled ? '' : ' (Paused)'}</div>
      </div>
      <button type="button" class="icon-btn" onclick="closeKbaseChunksDrawer()" aria-label="Close drawer">${KB_IC.close}</button>
    </div>
    <div class="kbase-drawer-subbar">
      <div class="kbase-search-box" style="max-width:none;flex:1;min-width:150px">
        ${KB_IC.search}
        <input type="text" id="kbase-chunk-search" value="${window.CRFX.escapeHtml(KB_S.kbaseChunkQuery)}" placeholder="Search within chunks..." oninput="kbaseSetChunkQuery(this.value)" />
      </div>
      <form onsubmit="kbaseJumpToChunk(event)" style="display:inline-flex;align-items:center;gap:4px">
        <input type="number" id="kbase-jump-num" class="kbase-jump-input" min="1" max="${Math.max(1, allChunks.length)}" placeholder="#ID" aria-label="Jump to chunk number" />
        <button type="submit" class="kbase-page-btn" style="height:32px">Go</button>
      </form>
      <select class="select" style="height:32px;font-size:11.5px;padding:0 6px" onchange="kbaseSetChunkPageSize(this.value)" aria-label="Chunks per page">
        <option value="15" ${KB_S.kbaseChunkPageSize===15?'selected':''}>15 / pg</option>
        <option value="30" ${KB_S.kbaseChunkPageSize===30?'selected':''}>30 / pg</option>
        <option value="0" ${KB_S.kbaseChunkPageSize===0?'selected':''}>All (${allChunks.length})</option>
      </select>
      <span id="kbase-chunks-shown" style="font-size:11px;color:#64748b;white-space:nowrap">${filtered.length} found</span>
    </div>
    <div class="kbase-drawer-body" id="kbase-chunks-body">
      ${kbaseRenderChunkCardsHtml(src, filtered)}
    </div>
    <div class="kbase-drawer-foot" id="kbase-chunks-foot">
      ${kbaseRenderDrawerFooterHtml(src, filtered.length)}
    </div>
  `;
}
function kbaseRefreshChunksDrawer() {
  const src = kbaseGetSource(KB_S.kbaseDrawerSourceId);
  if (!src) return;
  const filtered = kbaseGetFilteredChunks(src);
  const body = document.getElementById('kbase-chunks-body');
  if (body) body.innerHTML = kbaseRenderChunkCardsHtml(src, filtered);
  const foot = document.getElementById('kbase-chunks-foot');
  if (foot) foot.innerHTML = kbaseRenderDrawerFooterHtml(src, filtered.length);
  const shown = document.getElementById('kbase-chunks-shown');
  if (shown) shown.textContent = `${filtered.length} found`;
}
function openKbaseChunksDrawer(id) {
  const src = kbaseGetSource(id);
  if (!src) return;
  KB_S.kbaseDrawerSourceId = id;
  KB_S.kbaseChunkQuery = '';
  KB_S.kbaseChunkPage = 1;
  const panel = document.getElementById('kbase-chunks-drawer');
  panel.innerHTML = renderKbaseChunksDrawerContent(src);
  document.getElementById('kbase-chunks-backdrop')?.classList.add('open');
  panel.classList.add('open');
}
function closeKbaseChunksDrawer() {
  KB_S.kbaseDrawerSourceId = '';
  document.getElementById('kbase-chunks-backdrop')?.classList.remove('open');
  document.getElementById('kbase-chunks-drawer')?.classList.remove('open');
}
function kbaseSetChunkQuery(val) {
  KB_S.kbaseChunkQuery = val;
  KB_S.kbaseChunkPage = 1;
  kbaseRefreshChunksDrawer();
}
function kbaseSetChunkPage(p) {
  KB_S.kbaseChunkPage = p;
  kbaseRefreshChunksDrawer();
  kbaseScrollChunks('top');
}
function kbaseSetChunkPageSize(val) {
  KB_S.kbaseChunkPageSize = Number(val);
  KB_S.kbaseChunkPage = 1;
  kbaseRefreshChunksDrawer();
  kbaseScrollChunks('top');
}
function kbaseScrollChunks(where) {
  const body = document.getElementById('kbase-chunks-body');
  if (!body) return;
  body.scrollTop = where === 'bottom' ? body.scrollHeight : 0;
}
function kbaseJumpToChunk(e) {
  if (e) e.preventDefault();
  const src = kbaseGetSource(KB_S.kbaseDrawerSourceId);
  if (!src) return;
  const inp = document.getElementById('kbase-jump-num');
  const num = parseInt(inp ? inp.value : '', 10);
  if (!num) return;
  KB_S.kbaseChunkQuery = '';
  const searchInp = document.getElementById('kbase-chunk-search');
  if (searchInp) searchInp.value = '';
  const filtered = kbaseGetFilteredChunks(src);
  const idx = filtered.findIndex(c => c.id === num);
  if (idx < 0) { window.CRFX.toast(`Chunk #${num} not found in ${src.title}`); return; }
  if (KB_S.kbaseChunkPageSize > 0) KB_S.kbaseChunkPage = Math.floor(idx / KB_S.kbaseChunkPageSize) + 1;
  kbaseRefreshChunksDrawer();
  const el = document.getElementById(`kbase-chunk-card-${num}`);
  if (el) {
    if (typeof el.scrollIntoView === 'function') el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('highlight');
    setTimeout(() => el.classList.remove('highlight'), 1800);
  }
}
function kbaseToggleChunkExpand(srcId, chunkId) {
  const key = `${srcId}:${chunkId}`;
  KB_S.kbaseExpandedChunks[key] = !KB_S.kbaseExpandedChunks[key];
  kbaseRefreshChunksDrawer();
}
function kbaseCopyChunk(srcId, chunkId) {
  const ch = (KBASE_CHUNKS[srcId] || []).find(c => c.id === chunkId);
  if (ch) KBASE.copyText(ch.text, `Chunk #${chunkId} copied to clipboard`);
}
function kbaseTestChunkInRetrieval(srcId, chunkId) {
  const ch = (KBASE_CHUNKS[srcId] || []).find(c => c.id === chunkId);
  if (!ch) return;
  const snippetQuery = ch.text.split(/[:.,]/)[0].trim().slice(0, 48);
  closeKbaseChunksDrawer();
  KB_S.kbaseTab = 'retrieval';
  KB_S.kbaseRagQuery = snippetQuery;
  window.CRFX.renderScreen();
  kbaseRunSearch(snippetQuery);
}

// ===== Manual Entries Handlers =====
function kbaseSetEntryFilter(cat) {
  KB_S.kbaseEntryFilter = cat;
  window.CRFX.renderScreen();
}
function kbaseSetEntryQuery(val) {
  KB_S.kbaseEntryQuery = val;
  const list = document.getElementById('kbase-entries-list');
  if (list) list.innerHTML = renderKbaseEntriesListHtml();
}
function kbaseToggleEntryEnabled(id) {
  const en = KBASE_ENTRIES.find(e => e.id === id);
  if (!en) return;
  en.enabled = !en.enabled;
  window.CRFX.toast(en.enabled ? 'Entry enabled in AI retrieval' : 'Entry paused from AI retrieval', en.enabled ? 'green' : '');
  window.CRFX.renderScreen();
}
function kbaseHandleAddEntry(e) {
  e.preventDefault();
  const type = document.getElementById('kbase-entry-type').value;
  const question = document.getElementById('kbase-entry-question').value.trim();
  const answer = document.getElementById('kbase-entry-answer').value.trim();
  const kwRaw = document.getElementById('kbase-entry-keywords').value.trim();
  if (!question || !answer) return;
  const keywords = kwRaw ? kwRaw.split(',').map(x => x.trim()).filter(Boolean) : [];
  KBASE_ENTRIES.unshift({
    id: 'kbent-' + Date.now(),
    type,
    question,
    answer,
    keywords,
    enabled: true,
    updatedAt: kbaseShortDate()
  });
  window.CRFX.toast('Manual entry added to Knowledge Base', 'green');
  window.CRFX.renderScreen();
}
function openKbaseEditEntryModal(id) {
  const en = KBASE_ENTRIES.find(e => e.id === id);
  if (!en) return;
  document.getElementById('kbase-modal-box').classList.remove('modal-lg');
  kbOpenModal(`
    <form onsubmit="kbaseSaveEditEntry(event, '${en.id}')">
      <div class="modal-head">
        <div>
          <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.05em">Edit Manual Entry</div>
          <h3 style="font-size:16px;font-weight:700;color:#0f172a;margin-top:2px">${window.CRFX.escapeHtml(en.type)}</h3>
        </div>
        <button type="button" class="icon-btn" onclick="kbCloseModal()" aria-label="Close">${KB_IC.close}</button>
      </div>
      <div class="modal-body" style="display:flex;flex-direction:column;gap:12px;padding-top:12px">
        <div class="kbase-field">
          <label for="kbase-edit-type">Type</label>
          <select id="kbase-edit-type" class="kbase-select">
            <option value="FAQ" ${en.type==='FAQ'?'selected':''}>FAQ</option>
            <option value="Product / Price" ${en.type==='Product / Price'?'selected':''}>Product / Price</option>
            <option value="Policy" ${en.type==='Policy'?'selected':''}>Policy</option>
          </select>
        </div>
        <div class="kbase-field">
          <label for="kbase-edit-question">Question</label>
          <input id="kbase-edit-question" type="text" class="kbase-input" required value="${window.CRFX.escapeHtml(en.question)}" />
        </div>
        <div class="kbase-field">
          <label for="kbase-edit-answer">Answer</label>
          <textarea id="kbase-edit-answer" rows="4" class="kbase-textarea" required>${window.CRFX.escapeHtml(en.answer)}</textarea>
        </div>
        <div class="kbase-field">
          <label for="kbase-edit-keywords">Boost Keywords (comma-separated)</label>
          <input id="kbase-edit-keywords" type="text" class="kbase-input" value="${window.CRFX.escapeHtml((en.keywords || []).join(', '))}" />
        </div>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn btn-secondary" onclick="kbCloseModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Save changes</button>
      </div>
    </form>
  `);
}
function kbaseSaveEditEntry(e, id) {
  e.preventDefault();
  const en = KBASE_ENTRIES.find(x => x.id === id);
  if (!en) return;
  en.type = document.getElementById('kbase-edit-type').value;
  en.question = document.getElementById('kbase-edit-question').value.trim();
  en.answer = document.getElementById('kbase-edit-answer').value.trim();
  const kwRaw = document.getElementById('kbase-edit-keywords').value.trim();
  en.keywords = kwRaw ? kwRaw.split(',').map(x => x.trim()).filter(Boolean) : [];
  en.updatedAt = kbaseShortDate();
  kbCloseModal();
  window.CRFX.toast('Manual entry updated', 'green');
  window.CRFX.renderScreen();
}
function kbaseDeleteEntry(id) {
  KBASE_ENTRIES = KBASE_ENTRIES.filter(e => e.id !== id);
  window.CRFX.toast('Manual entry removed');
  window.CRFX.renderScreen();
}

// ===== Real Client-Side RAG Retrieval Scorer =====
function kbaseScoreText(hay, queryTerms, rawQuery) {
  const lower = hay.toLowerCase();
  if (!queryTerms.length) return 0;
  let hits = 0;
  queryTerms.forEach(t => { if (lower.includes(t)) hits += 1; });
  const phraseBonus = lower.includes(rawQuery.toLowerCase()) ? 0.25 : 0;
  const ratio = hits / queryTerms.length;
  if (hits === 0 && phraseBonus === 0) return 0;
  const rawScore = Math.min(0.98, 0.56 + ratio * 0.34 + phraseBonus * 0.32);
  return Math.round(rawScore * 100);
}
function kbaseQuickSearch(q) {
  KB_S.kbaseRagQuery = q;
  const inp = document.getElementById('kbase-rag-input');
  if (inp) inp.value = q;
  kbaseRunSearch(q);
}
function kbaseHandleTestSearch(e) {
  e.preventDefault();
  const inp = document.getElementById('kbase-rag-input');
  const q = (inp ? inp.value : KB_S.kbaseRagQuery).trim();
  if (!q) {
    window.CRFX.toast('Enter a customer question to test retrieval.');
    return;
  }
  KB_S.kbaseRagQuery = q;
  kbaseRunSearch(q);
}
function kbaseRunSearch(query, instant = false) {
  const clean = query.trim();
  KB_S.kbaseRagQuery = clean;
  const terms = clean.toLowerCase().split(/[\s,?.!/]+/).filter(t => t.length >= 2);
  const execute = () => {
    const pool = [];
    KBASE_SOURCES.forEach(src => {
      if (!src.enabled || src.status === 'Failed') return;
      const chunks = KBASE_CHUNKS[src.id] || [];
      chunks.forEach(ch => {
        const sc = kbaseScoreText(`${src.title} ${ch.ref || ''} ${ch.text}`, terms, clean);
        if (sc >= KB_S.kbaseRagMinScore) {
          pool.push({
            kind: src.type,
            sourceId: src.id,
            sourceLabel: `${src.title} · Chunk #${ch.id}`,
            snippet: ch.text,
            tokens: ch.tokens,
            score: sc
          });
        }
      });
    });
    KBASE_ENTRIES.forEach(en => {
      if (!en.enabled) return;
      const sc = kbaseScoreText(`${en.type} ${en.question} ${en.answer} ${(en.keywords || []).join(' ')}`, terms, clean);
      if (sc >= KB_S.kbaseRagMinScore) {
        pool.push({
          kind: 'Manual Entry',
          sourceId: '',
          sourceLabel: `${en.type} · ${en.question}`,
          snippet: en.answer,
          tokens: Math.max(24, Math.round(en.answer.length / 4)),
          score: Math.min(99, sc + 3)
        });
      }
    });
    pool.sort((a, b) => b.score - a.score);
    KB_S.kbaseRagResults = pool.slice(0, KB_S.kbaseRagTopK);
    KB_S.kbaseRagLatencyMs = 96 + Math.floor(Math.random() * 88);
    KB_S.kbaseRagSearching = false;
    const area = document.getElementById('kbase-rag-results');
    if (area) area.innerHTML = renderKbaseRagResultsHtml();
    else window.CRFX.renderScreen();
  };

  if (instant) { execute(); return; }
  KB_S.kbaseRagSearching = true;
  const area = document.getElementById('kbase-rag-results');
  if (area) area.innerHTML = renderKbaseRagResultsHtml();
  setTimeout(execute, 260);
}

// ===== Add KB Source & Website Settings Modals =====
function renderKbaseAddModalBody() {
  const f = KB_S.kbaseUploadFile;
  return `
    <div class="modal-head">
      <div>
        <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.05em">Knowledge Base</div>
        <h3 style="font-size:17px;font-weight:700;color:#0f172a;margin-top:1px">Add Knowledge Source</h3>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" onclick="kbCloseModal()">Close</button>
    </div>
    <div class="modal-body" style="background:#f8fafc;display:flex;flex-direction:column;gap:14px;padding:16px 20px">
      <!-- Upload File Card -->
      <form onsubmit="kbaseHandleUploadFile(event)" class="kbase-modal-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
          <h4 style="font-size:14px;font-weight:700;color:#0f172a">Upload File</h4>
          <span class="kbase-status-pill indexed"><span class="kbase-dot green"></span>Live</span>
        </div>
        <div class="kbase-dropzone" id="kbase-dropzone"
          onclick="document.getElementById('kbase-file-input').click()"
          ondragover="event.preventDefault();this.classList.add('dragover')"
          ondragleave="this.classList.remove('dragover')"
          ondrop="kbaseHandleDrop(event)">
          <input id="kbase-file-input" type="file" accept=".pdf,.docx,.html,.txt,.md" style="display:none" onchange="kbaseHandleFilePick(this.files)" />
          <div style="display:inline-flex;align-items:center;gap:6px;color:#2f72f6;font-weight:600;font-size:13px">${KB_IC.upload}<span>${f ? window.CRFX.escapeHtml(f.name) : 'Click to choose or drag & drop a file'}</span></div>
          <div style="font-size:11.5px;color:#64748b;margin-top:4px">${f ? `${(f.size < 102400 ? '< 0.1 MB' : (f.size / (1024 * 1024)).toFixed(2) + ' MB')} · Ready to parse` : 'PDF, DOCX, HTML, TXT or MD · Max 4 MB'}</div>
        </div>
        ${KB_S.kbaseUploadError ? `<div class="kbase-err-msg">${window.CRFX.escapeHtml(KB_S.kbaseUploadError)}</div>` : ''}
        <div class="kbase-form-grid" style="grid-template-columns:1fr 180px">
          <div class="kbase-field">
            <label for="kbase-upload-title">Title <span style="font-weight:400;color:#94a3b8">(optional)</span></label>
            <input id="kbase-upload-title" type="text" class="kbase-input" placeholder="e.g., 2027 Pricing & Service Catalogue" />
          </div>
          <div class="kbase-field">
            <label for="kbase-upload-prio">Priority placement</label>
            <select id="kbase-upload-prio" class="kbase-select">
              <option value="bottom">Add to bottom</option>
              <option value="top">Add to top (#1)</option>
            </select>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-top:2px">
          <span style="font-size:11.5px;color:#64748b">The document is split into searchable chunks; the original file is not kept.</span>
          <button type="submit" class="btn btn-primary btn-sm">Upload &amp; parse</button>
        </div>
      </form>

      <!-- Add Website / Sitemap Card -->
      <form onsubmit="kbaseHandleAddWebsite(event)" class="kbase-modal-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
          <h4 style="font-size:14px;font-weight:700;color:#0f172a">Add Website / Sitemap</h4>
          <span class="kbase-status-pill indexed"><span class="kbase-dot green"></span>Live</span>
        </div>
        <div class="kbase-field">
          <label for="kbase-web-url">Website URL</label>
          <input id="kbase-web-url" type="url" class="kbase-input" required placeholder="https://your-shop.example" />
        </div>
        ${KB_S.kbaseWebError ? `<div class="kbase-err-msg">${window.CRFX.escapeHtml(KB_S.kbaseWebError)}</div>` : ''}
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;align-items:end">
          <div class="kbase-field">
            <label for="kbase-web-depth">Crawl depth</label>
            <input id="kbase-web-depth" type="number" min="1" max="10" value="3" class="kbase-input" />
          </div>
          <div class="kbase-field">
            <label for="kbase-web-resync">Resync</label>
            <select id="kbase-web-resync" class="kbase-select">
              <option value="Never">Never</option>
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
            </select>
          </div>
          <label style="display:flex;align-items:center;gap:7px;font-size:13px;color:#334155;padding-bottom:8px;cursor:pointer">
            <input id="kbase-web-sitemap" type="checkbox" checked />
            <span>Use sitemap</span>
          </label>
        </div>

        <div class="kbase-adv-box">
          <button type="button" class="kbase-adv-toggle" onclick="kbaseToggleAdvCrawl()">
            <span>Advanced crawl rules</span>
            <span style="font-size:11px;color:#64748b">${KB_S.kbaseAdvCrawlOpen ? 'Hide ▴' : 'Expand ▾'}</span>
          </button>
          ${KB_S.kbaseAdvCrawlOpen ? `
            <div class="kbase-adv-panel">
              <div class="kbase-field">
                <label for="kbase-web-extra">Extra URLs <span style="font-weight:400;color:#94a3b8">(one per line)</span></label>
                <textarea id="kbase-web-extra" rows="2" class="kbase-textarea" placeholder="https://your-shop.example/faq"></textarea>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
                <div class="kbase-field">
                  <label for="kbase-web-include">Include <span style="font-weight:400;color:#94a3b8">(glob or text)</span></label>
                  <textarea id="kbase-web-include" rows="2" class="kbase-textarea" placeholder="/help/*"></textarea>
                </div>
                <div class="kbase-field">
                  <label for="kbase-web-exclude">Exclude <span style="font-weight:400;color:#94a3b8">(glob or text)</span></label>
                  <textarea id="kbase-web-exclude" rows="2" class="kbase-textarea" placeholder="/admin/*"></textarea>
                </div>
              </div>
            </div>
          ` : ''}
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-top:2px">
          <span style="font-size:11.5px;color:#64748b">Public pages only — login-walled pages are skipped, never logged into.</span>
          <button type="submit" class="btn btn-primary btn-sm">Add source &amp; crawl</button>
        </div>
      </form>
    </div>
  `;
}
function openKbaseAddModal() {
  KB_S.kbaseUploadFile = null;
  KB_S.kbaseUploadError = '';
  KB_S.kbaseWebError = '';
  KB_S.kbaseAdvCrawlOpen = false;
  document.getElementById('kbase-modal-box').classList.add('modal-lg');
  kbOpenModal(renderKbaseAddModalBody());
}
function kbaseToggleAdvCrawl() {
  KB_S.kbaseAdvCrawlOpen = !KB_S.kbaseAdvCrawlOpen;
  document.getElementById('kbase-modal-box').innerHTML = renderKbaseAddModalBody();
}
function kbaseHandleDrop(e) {
  e.preventDefault();
  document.getElementById('kbase-dropzone')?.classList.remove('dragover');
  if (e.dataTransfer && e.dataTransfer.files) kbaseHandleFilePick(e.dataTransfer.files);
}
function kbaseHandleFilePick(files) {
  const file = files && files[0];
  if (!file) return;
  if (file.size > 4 * 1024 * 1024) {
    KB_S.kbaseUploadFile = null;
    KB_S.kbaseUploadError = `File exceeds the 4 MB limit (${(file.size / (1024 * 1024)).toFixed(2)} MB). Please compress or split it.`;
  } else {
    KB_S.kbaseUploadFile = { name: file.name, size: file.size };
    KB_S.kbaseUploadError = '';
  }
  document.getElementById('kbase-modal-box').innerHTML = renderKbaseAddModalBody();
}
function kbaseHandleUploadFile(e) {
  e.preventDefault();
  const titleEl = document.getElementById('kbase-upload-title');
  const prioEl = document.getElementById('kbase-upload-prio');
  const f = KB_S.kbaseUploadFile;
  const fileName = f ? f.name : 'uploaded_document.pdf';
  const title = (titleEl ? titleEl.value.trim() : '') || fileName;
  const sizeStr = f ? (f.size < 102400 ? '< 0.1 MB' : `${(f.size / (1024 * 1024)).toFixed(1)} MB`) : '0.4 MB';
  const newId = 'kbsrc-' + Date.now();
  const maxPrio = KBASE_SOURCES.reduce((m, s) => Math.max(m, Number(s.priority) || 1), 1);
  const newSrc = {
    id: newId,
    priority: (prioEl && prioEl.value === 'top') ? 1 : maxPrio + 1,
    type: 'File',
    title,
    fileName,
    size: sizeStr,
    status: 'Indexed',
    enabled: true,
    resync: '',
    lastSynced: kbaseNowLabel(),
    chunksCount: 4,
    deleteLocked: false,
    crawlDepth: 0,
    useSitemap: false,
    extraUrls: '',
    includeRules: '',
    excludeRules: ''
  };
  KBASE_CHUNKS[newId] = [
    { id: 1, ref: 'Section 1 · Overview', tokens: 162, text: `Parsed content from ${title} (${fileName}): Primary business policies, service definitions, and customer support guidelines ready for AI Agent citations.` },
    { id: 2, ref: 'Section 2 · Details', tokens: 148, text: `Detailed procedures extracted from ${title}, covering turnaround SLAs, escalation rules, and regional Hong Kong coverage terms.` },
    { id: 3, ref: 'Section 3 · FAQ', tokens: 134, text: `Frequently asked questions and standard responses parsed from ${fileName} for instant retrieval inside WhatsApp, Facebook, and Instagram chats.` },
    { id: 4, ref: 'Section 4 · Notes', tokens: 112, text: `Appendix & compliance notes indexed with vertex / text-multilingual-embedding-002.` }
  ];
  if (prioEl && prioEl.value === 'top') KBASE_SOURCES.unshift(newSrc);
  else KBASE_SOURCES.push(newSrc);
  KB_S.kbaseTab = 'sources';
  KB_S.kbaseSrcPage = 1;
  kbCloseModal();
  window.CRFX.toast(`Uploaded & parsed "${title}" (P${newSrc.priority} · 4 chunks indexed)`, 'green');
  window.CRFX.renderScreen();
}
function kbaseHandleAddWebsite(e) {
  e.preventDefault();
  const url = document.getElementById('kbase-web-url').value.trim();
  const depth = Math.min(10, Math.max(1, Number(document.getElementById('kbase-web-depth').value) || 3));
  const resync = document.getElementById('kbase-web-resync').value;
  const useSitemap = !!document.getElementById('kbase-web-sitemap').checked;
  const extraUrls = document.getElementById('kbase-web-extra')?.value.trim() || '';
  const includeRules = document.getElementById('kbase-web-include')?.value.trim() || '';
  const excludeRules = document.getElementById('kbase-web-exclude')?.value.trim() || '';
  if (!/^https?:\/\//i.test(url)) {
    KB_S.kbaseWebError = 'Please enter a valid http:// or https:// website URL.';
    document.getElementById('kbase-modal-box').innerHTML = renderKbaseAddModalBody();
    return;
  }
  const newId = 'kbsrc-' + Date.now();
  const maxPrio = KBASE_SOURCES.reduce((m, s) => Math.max(m, Number(s.priority) || 1), 1);
  KBASE_SOURCES.push({
    id: newId,
    priority: maxPrio + 1,
    type: 'Website',
    title: url,
    fileName: '',
    size: '—',
    status: 'Indexed',
    enabled: true,
    resync,
    lastSynced: kbaseNowLabel(),
    chunksCount: 12,
    deleteLocked: false,
    crawlDepth: depth,
    useSitemap,
    extraUrls,
    includeRules,
    excludeRules
  });
  KBASE_CHUNKS[newId] = [
    { id: 1, ref: '/ (Home)', tokens: 174, text: `Crawled landing page content from ${url} (depth ${depth}, sitemap ${useSitemap ? 'enabled' : 'disabled'}). Key product offerings and merchant contact details indexed.` },
    { id: 2, ref: '/faq', tokens: 158, text: `Public FAQ & help pages discovered under ${url}. Login-walled pages were automatically skipped.` },
    { id: 3, ref: '/policies', tokens: 141, text: `Terms, privacy, and service delivery policies extracted from ${url}. Scheduled resync: ${resync}.` }
  ];
  KB_S.kbaseTab = 'sources';
  kbCloseModal();
  window.CRFX.toast(`Added website "${url}" (P${maxPrio + 1} · 12 chunks)`, 'green');
  window.CRFX.renderScreen();
}
function openKbaseWebSettingsModal(id) {
  const src = kbaseGetSource(id);
  if (!src || src.type !== 'Website') return;
  document.getElementById('kbase-modal-box').classList.remove('modal-lg');
  kbOpenModal(`
    <form onsubmit="kbaseSaveWebSettings(event, '${src.id}')">
      <div class="modal-head">
        <div>
          <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.05em">Website Crawl Settings</div>
          <h3 style="font-size:15.5px;font-weight:700;color:#0f172a;margin-top:2px;word-break:break-all">${window.CRFX.escapeHtml(src.title)}</h3>
        </div>
        <button type="button" class="icon-btn" onclick="kbCloseModal()" aria-label="Close">${KB_IC.close}</button>
      </div>
      <div class="modal-body" style="display:flex;flex-direction:column;gap:12px;padding-top:12px">
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;align-items:end">
          <div class="kbase-field">
            <label for="kbase-ws-depth">Crawl depth</label>
            <input id="kbase-ws-depth" type="number" min="1" max="10" value="${src.crawlDepth || 3}" class="kbase-input" />
          </div>
          <div class="kbase-field">
            <label for="kbase-ws-resync">Resync</label>
            <select id="kbase-ws-resync" class="kbase-select">
              <option value="Never" ${src.resync==='Never'?'selected':''}>Never</option>
              <option value="Daily" ${src.resync==='Daily'?'selected':''}>Daily</option>
              <option value="Weekly" ${src.resync==='Weekly'?'selected':''}>Weekly</option>
            </select>
          </div>
          <label style="display:flex;align-items:center;gap:7px;font-size:13px;color:#334155;padding-bottom:8px;cursor:pointer">
            <input id="kbase-ws-sitemap" type="checkbox" ${src.useSitemap ? 'checked' : ''} />
            <span>Use sitemap</span>
          </label>
        </div>
        <div class="kbase-field">
          <label for="kbase-ws-extra">Extra URLs (one per line)</label>
          <textarea id="kbase-ws-extra" rows="2" class="kbase-textarea">${window.CRFX.escapeHtml(src.extraUrls || '')}</textarea>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div class="kbase-field">
            <label for="kbase-ws-include">Include rules</label>
            <textarea id="kbase-ws-include" rows="2" class="kbase-textarea">${window.CRFX.escapeHtml(src.includeRules || '')}</textarea>
          </div>
          <div class="kbase-field">
            <label for="kbase-ws-exclude">Exclude rules</label>
            <textarea id="kbase-ws-exclude" rows="2" class="kbase-textarea">${window.CRFX.escapeHtml(src.excludeRules || '')}</textarea>
          </div>
        </div>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn btn-secondary" onclick="kbCloseModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Save settings</button>
      </div>
    </form>
  `);
}
function kbaseSaveWebSettings(e, id) {
  e.preventDefault();
  const src = kbaseGetSource(id);
  if (!src) return;
  src.crawlDepth = Math.min(10, Math.max(1, Number(document.getElementById('kbase-ws-depth').value) || 3));
  src.resync = document.getElementById('kbase-ws-resync').value;
  src.useSitemap = !!document.getElementById('kbase-ws-sitemap').checked;
  src.extraUrls = document.getElementById('kbase-ws-extra').value.trim();
  src.includeRules = document.getElementById('kbase-ws-include').value.trim();
  src.excludeRules = document.getElementById('kbase-ws-exclude').value.trim();
  kbCloseModal();
  window.CRFX.toast(`Crawl settings saved for ${src.title}`, 'green');
  window.CRFX.renderScreen();
}


document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && KB_S.kbaseDrawerSourceId) closeKbaseChunksDrawer();
});
window.CRFX_SCREENS = window.CRFX_SCREENS || {};
window.CRFX_SCREENS.kb = function (root) {
  root.innerHTML = window.KBASE.mount();
  window.KBASE.afterRender();
};
Object.assign(window, { kbaseBuildWebsiteChunks, kbaseNowLabel, kbaseShortDate, kbaseGetSource, kbaseGetStats, kbaseFilteredSources, kbaseFilteredEntries, renderKbaseView, kbasePriorityCounts, kbasePagedSources, renderKbaseSourcesTableRows, renderKbaseSourcesFooterHtml, renderKbaseSourcesTab, renderKbaseEntriesListHtml, renderKbaseEntriesTab, kbaseHighlightTerms, renderKbaseRagResultsHtml, renderKbaseRetrievalTab, kbaseSwitchTab, kbaseSetSourceQuery, kbaseResetSourceFilters, kbaseSetPage, kbaseSetPageSize, kbaseSortByPriority, kbaseSetPriority, kbaseDragStart, kbaseDragOver, kbaseDragLeave, kbaseDrop, kbaseDragEnd, kbaseToggleBulkDemo, kbaseToggleSourceEnabled, kbaseResyncSource, kbaseResyncAll, openKbaseDeleteModal, kbaseConfirmDeleteSource, kbaseGetFilteredChunks, kbaseRenderChunkCardsHtml, kbaseRenderDrawerFooterHtml, renderKbaseChunksDrawerContent, kbaseRefreshChunksDrawer, openKbaseChunksDrawer, closeKbaseChunksDrawer, kbaseSetChunkQuery, kbaseSetChunkPage, kbaseSetChunkPageSize, kbaseScrollChunks, kbaseJumpToChunk, kbaseToggleChunkExpand, kbaseCopyChunk, kbaseTestChunkInRetrieval, kbaseSetEntryFilter, kbaseSetEntryQuery, kbaseToggleEntryEnabled, kbaseHandleAddEntry, openKbaseEditEntryModal, kbaseSaveEditEntry, kbaseDeleteEntry, kbaseScoreText, kbaseQuickSearch, kbaseHandleTestSearch, kbaseRunSearch, renderKbaseAddModalBody, openKbaseAddModal, kbaseToggleAdvCrawl, kbaseHandleDrop, kbaseHandleFilePick, kbaseHandleUploadFile, kbaseHandleAddWebsite, openKbaseWebSettingsModal, kbaseSaveWebSettings });
