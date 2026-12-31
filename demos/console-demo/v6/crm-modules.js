/* =====================================================================
   CRMX — Contacts / Tickets / Service Logs / Deals / Pipeline modules
   Ported 2027-01-01 from the crfx-wp-console reference prototype
   (AI Studio single-file build) into console-demo v6, following the
   workflow-editor.js (WFE) precedent: standalone module file, state
   renamed CRMXS, all CSS scoped under .crmx-root in styles.css.
   Personal phone numbers in seed data are masked to +852 9111 1111.
   ===================================================================== */
const CXIC = {
  dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
  inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',
  contacts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  customers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/></svg>',
  cases: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  logs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>',
  deals: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.5-1.5-3-1.5-2 0-3 1-3 2s1 1.7 3 2 3 1 3 2-1.2 2-3 2c-1.5 0-2.5-.5-3-1.5"/><path d="M12 6v2m0 8v2"/></svg>',
  pipeline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="10" rx="1"/><rect x="17" y="4" width="4" height="13" rx="1"/></svg>',
  broadcast: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',
  workflows: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M6 9v3a3 3 0 0 0 3 3h6"/></svg>',
  ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  unlock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
  collapse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/></svg>',
  expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="m13 17 5-5-5-5"/><path d="m6 17 5-5-5-5"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  logo: '<svg viewBox="0 0 32 32" width="28" height="28"><rect width="32" height="32" rx="8" fill="#0f172a"/><path d="M16 5.5 25 10.7v10.6L16 26.5l-9-5.2V10.7L16 5.5z" fill="none" stroke="#fff" stroke-width="2"/><path d="M16 5.5 21 13l4-2.3M16 5.5 11 13 7 10.7M16 26.5V16m0 0 5-3m-5 3-5-3" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>'
};

function cxEsc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function cxFmtMoney(n) {
  return '$' + Number(n || 0).toLocaleString('en-US');
}
function cxNowTime() {
  const d = new Date();
  return String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0');
}
function cxTodayStamp() { return '20261231'; }
function cxToast(msg, tone = '') {
  const wrap = document.getElementById('crmx-toast-wrap');
  const el = document.createElement('div');
  el.className = 'toast ' + tone;
  el.innerHTML = '<span>' + cxEsc(msg) + '</span>';
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.2s'; setTimeout(() => el.remove(), 220); }, 3600);
}
function cxCopyText(text, label = 'Copied') {
  if (navigator.clipboard) navigator.clipboard.writeText(text).catch(()=>{});
  cxToast(label + ': ' + text, 'green');
}

const CXOWNERS = ['Samuel Lai', 'John Lai', 'Mia Chan'];
const CXCATEGORIES = ['Payment / FPS', 'Meta Coexistence', 'Template Allowlist', 'Refund / Complaint', 'Order Dispatch', 'Product Inquiry', 'VIP Pricing', 'API Webhook', 'General Support'];
const CXSTAGES = ['Qualified', 'Quoted', 'Negotiation', 'Closed-Won', 'Closed-Lost'];
const CXLOST_REASONS = ['Price Too High', 'Competitor Chosen', 'No Response (Stalled)', 'Budget / Timing Hold', 'Duplicate / Invalid Lead', 'Technical Fit Mismatch'];
const CXCLOSING_TEMPLATES = {
  STANDARD_RESOLVED: {
    label: 'STANDARD_RESOLVED（標準已解決結案）',
    body: '多謝你聯絡 CRFX！今次查詢已經處理妥當。如有其他需要歡迎隨時再搵我哋。'
  },
  FOLLOW_UP_PROMISE: {
    label: 'FOLLOW_UP_PROMISE（承諾跟進 — 需綁定 Task）',
    body: '收到你嘅要求！我哋嘅同事 {{owner}} 已經安排跟進，會於承諾時間內再向你匯報最新進度。'
  },
  CALLBACK_SCHEDULED: {
    label: 'CALLBACK_SCHEDULED（預約回電）',
    body: '已確認為你安排電話跟進，同事會透過 {{phone}} 與你聯絡，謝謝支持。'
  },
  QUICK_THANKS: {
    label: 'QUICK_THANKS（簡單查詢致謝）',
    body: '希望以上資料幫到你！如仍需協助，直接回覆呢個對話就可以。'
  }
};

const CRMXS = {
  route: 'contact-profile', // Default lands directly on SML-MUI Contact 360 matching reference screenshot
  sidebarCollapsed: false,
  selectedContactId: 'c-sml',
  selectedInboxContactId: 'c-sml',
  contactTab: 'service-record',
  tlFilter: 'All',
  tlChannel: 'All',
  tlHideSystem: false,
  expandedTlIds: { 'tl-sml-1': true, 'tl-sml-4': true },

  // Support Tickets filters
  tktStatus: 'All',
  tktPriority: 'All',
  tktCategory: 'All',
  tktOwner: 'All',
  tktExcludeOrphan: false,

  // Service Logs filters
  logChannel: 'All',
  logStatus: 'All',
  logLinked: 'All',
  logConf: 'All',

  // Deals filters
  dealStage: 'All',
  dealSource: 'All',
  dealOwner: 'All',
  dealOnlyStalled: false,

  // Kanban filters
  kbLifecycle: 'All',
  kbSource: 'All',
  kbOwner: 'All',
  kbHideComplaints: false,
  kbMinScore: 0,
  kbSelectedDealId: 'DEAL-20261229-0301',
  kbInspectorOpen: true,
  kbClosingTpl: 'FOLLOW_UP_PROMISE',

  // Drawer / Modal tracking
  drawer: null, // { type: 'ticket'|'log'|'deal', id }
  drawerClosingTpl: 'STANDARD_RESOLVED',

  contacts: [
    {
      id: 'c-sml', initials: 'SM', name: 'SML-MUI', code: '—612259810', tier: 'VIP',
      lifecycle: 'Hot Lead', lifecycleLocked: true, lifecycleLockBy: 'Samuel Lai · 28 Dec 14:20',
      owner: 'Samuel Lai', phone: '+852 9111 1111', email: 'sml@crufex.com', country: 'Hong Kong',
      language: 'Cantonese', birthday: '1990-06-14', gender: 'Male', joined: '12 Aug 2026', store: 'CRFX HK Retail',
      ltv: 48600, yoy: '+24%', aov: 8100, ordersCompleted: 6, ordersProcessing: 1, ordersCancelled: 0,
      points: 2450, lastOrderDate: '24 Dec 2026', csat: '4.8 / 5.0', nps: '+62', leadScore: 88,
      channels: { wa: '+852 9111 1111', fb: '', ig: '', email: 'sml@crufex.com', sms: '' },
      optIn: { wa: true, email: true, sms: false, ig: true },
      freqCapOk: true,
      tags: ['vip', 'hk-retail'],
      firstTouch: { channel: 'WhatsApp Ads', sourceRef: 'WA_CTWA_2612_HK', campaign: 'Year-End Coexistence Promo', adId: 'AD-9841203', at: '12 Aug 2026 11:04' },
      lastTouch: { channel: 'IG Lead Form', sourceRef: 'IG_LEAD_RETAIL_Q4', campaign: 'Winter Catalog Retarget', adId: 'AD-9910442', at: '31 Dec 2026 09:42' }
    },
    {
      id: 'c-miu', initials: 'SM', name: 'Samuel Miu', code: '—558102447', tier: 'Enterprise',
      lifecycle: 'Customer', lifecycleLocked: false, lifecycleLockBy: '',
      owner: 'John Lai', phone: '+852 9111 1111', email: 'samuel.miu@crufex.com', country: 'Hong Kong',
      language: 'Cantonese', birthday: '—', gender: '—', joined: '04 Mar 2026', store: 'CRFX Direct',
      ltv: 126000, yoy: '+41%', aov: 11450, ordersCompleted: 11, ordersProcessing: 0, ordersCancelled: 1,
      points: 6120, lastOrderDate: '29 Dec 2026', csat: '4.9 / 5.0', nps: '+74', leadScore: 92,
      channels: { wa: '+852 9111 1111', fb: 'samuel.miu', ig: '', email: 'samuel.miu@crufex.com', sms: '+852 9111 1111' },
      optIn: { wa: true, email: true, sms: true, ig: false },
      freqCapOk: true,
      tags: ['enterprise', 'fps-buyer'],
      firstTouch: { channel: 'QR Code', sourceRef: 'QR_HK_EXPO_B12', campaign: 'HK Retail Tech Expo', adId: 'OFFLINE-B12', at: '04 Mar 2026 15:18' },
      lastTouch: { channel: 'WhatsApp Ads', sourceRef: 'WA_CTWA_ENT_FPS', campaign: 'FPS Auto-Reconcile', adId: 'AD-9902180', at: '30 Dec 2026 16:22' }
    },
    {
      id: 'c-crfx', initials: 'CH', name: 'Crufex HK', code: '—2956366868', tier: 'Partner',
      lifecycle: 'Active Lead', lifecycleLocked: false, lifecycleLockBy: '',
      owner: 'Samuel Lai', phone: '+852 9111 1111', email: 'ops@crufex.hk', country: 'Hong Kong',
      language: 'English / Cantonese', birthday: '—', gender: '—', joined: '19 Sep 2026', store: 'CRFX HK HQ',
      ltv: 85400, yoy: '+18%', aov: 21350, ordersCompleted: 4, ordersProcessing: 1, ordersCancelled: 0,
      points: 1800, lastOrderDate: '18 Dec 2026', csat: '4.5 / 5.0', nps: '+48', leadScore: 79,
      channels: { wa: '+852 9111 1111', fb: 'crufex.hk', ig: '@crufex.hk', email: 'ops@crufex.hk', sms: '' },
      optIn: { wa: true, email: true, sms: false, ig: true },
      freqCapOk: true,
      tags: ['coexistence', 'meta-api'],
      firstTouch: { channel: 'WhatsApp Ads', sourceRef: 'WA_META_PARTNER', campaign: 'Meta Coexistence Launch', adId: 'AD-9711022', at: '19 Sep 2026 10:11' },
      lastTouch: { channel: 'WhatsApp Ads', sourceRef: 'WA_META_PARTNER_V2', campaign: 'Coexistence Migration Q4', adId: 'AD-9930118', at: '31 Dec 2026 10:02' }
    },
    {
      id: 'c-qa', initials: 'SL', name: 'Samuel Lai (Sandbox)', code: '—15550107998', tier: 'Sandbox',
      lifecycle: 'Qualified', lifecycleLocked: false, lifecycleLockBy: '',
      owner: 'Mia Chan', phone: '+1 555-010-7998', email: 'slai.qa@crufex.com', country: 'United States',
      language: 'English', birthday: '—', gender: '—', joined: '01 Dec 2026', store: 'QA Allowlist',
      ltv: 12200, yoy: '—', aov: 6100, ordersCompleted: 2, ordersProcessing: 0, ordersCancelled: 0,
      points: 450, lastOrderDate: '28 Dec 2026', csat: '4.7 / 5.0', nps: '+55', leadScore: 64,
      channels: { wa: '+1 555-010-7998', fb: '', ig: '', email: 'slai.qa@crufex.com', sms: '+1 555-010-7998' },
      optIn: { wa: true, email: true, sms: true, ig: false },
      freqCapOk: true,
      tags: ['qa-test', 'allowlist'],
      firstTouch: { channel: 'QR Code', sourceRef: 'QR_QA_SANDBOX', campaign: 'Internal Sandbox Test', adId: 'QA-001', at: '01 Dec 2026 09:00' },
      lastTouch: { channel: 'WhatsApp Ads', sourceRef: 'WA_ALLOWLIST_131030', campaign: 'Template Allowlist Check', adId: 'QA-131', at: '28 Dec 2026 10:05' }
    },
    {
      id: 'c-hrg', initials: 'HR', name: 'Harbour Retail Group', code: '—882340119', tier: 'VIP',
      lifecycle: 'Hot Lead', lifecycleLocked: true, lifecycleLockBy: 'Mia Chan · 26 Dec 17:45',
      owner: 'Mia Chan', phone: '+852 9111 1111', email: 'procurement@harbourretail.hk', country: 'Hong Kong',
      language: 'Cantonese', birthday: '—', gender: '—', joined: '11 Jan 2026', store: 'Multi-Store HK',
      ltv: 210300, yoy: '+52%', aov: 23366, ordersCompleted: 9, ordersProcessing: 2, ordersCancelled: 0,
      points: 8900, lastOrderDate: '27 Dec 2026', csat: '4.6 / 5.0', nps: '+58', leadScore: 94,
      channels: { wa: '+852 9111 1111', fb: 'harbour.retail', ig: '@harbourretail', email: 'procurement@harbourretail.hk', sms: '' },
      optIn: { wa: true, email: true, sms: false, ig: true },
      freqCapOk: false,
      tags: ['vip', 'multi-store', 'hk-retail'],
      firstTouch: { channel: 'IG Lead Forms', sourceRef: 'IG_LEAD_MULTISTORE', campaign: 'Multi-Store POS Sync', adId: 'AD-8829104', at: '11 Jan 2026 14:15' },
      lastTouch: { channel: 'WhatsApp Ads', sourceRef: 'WA_CTWA_UPGRADE', campaign: 'Enterprise Annual Renewal', adId: 'AD-9942001', at: '30 Dec 2026 11:30' }
    }
  ],

  tickets: [
    {
      id: 'CASE-20261231-0104', subject: 'Coexistence Meta case follow-up', category: 'Meta Coexistence',
      contactId: 'c-crfx', status: 'In Progress', subStatus: 'Waiting Internal', priority: 'P1',
      owner: 'Samuel Lai', slaLabel: 'Overdue 42m', slaOverdue: true, updated: 'Today 10:15',
      isOrphan: false, sourceChannel: 'WhatsApp', orphanReason: '', isComplaint: false,
      linkedLogs: ['LOG-9041', 'LOG-9037'], description: 'Meta coexistence onboarding webhook 延遲同步，需跟進 Meta Partner 工程師 case #META-77821。'
    },
    {
      id: 'CASE-20261230-0103', subject: 'FPS payment dispatch check', category: 'Payment / FPS',
      contactId: 'c-miu', status: 'Waiting Customer', subStatus: 'Waiting Customer', priority: 'P2',
      owner: 'John Lai', slaLabel: '01h 48m left', slaOverdue: false, updated: 'Yesterday',
      isOrphan: false, sourceChannel: 'WhatsApp', orphanReason: '', isComplaint: false,
      linkedLogs: ['LOG-9039'], description: '客戶提交 FPS 入數紙截圖，等待核對參考編號 #FPS-261230-88。'
    },
    {
      id: 'CASE-20261228-0102', subject: 'Template allowlist test (#131030)', category: 'Template Allowlist',
      contactId: 'c-qa', status: 'Resolved', subStatus: '', priority: 'P3',
      owner: 'Samuel Lai', slaLabel: 'Met (14m FRT)', slaOverdue: false, updated: '28 Dec',
      isOrphan: false, sourceChannel: 'WhatsApp', orphanReason: '', isComplaint: false,
      linkedLogs: ['LOG-9034'], description: '完成 QA DB11 retest 範本發送白名單測試，錯誤碼 #131030 已消除。'
    },
    {
      id: 'CASE-20261231-0105', subject: 'VIP refund escalation — duplicate charge complaint', category: 'Refund / Complaint',
      contactId: 'c-sml', status: 'Open', subStatus: 'Escalated', priority: 'P1',
      owner: 'Samuel Lai', slaLabel: 'Overdue 18m', slaOverdue: true, updated: 'Today 10:02',
      isOrphan: false, sourceChannel: 'WhatsApp', orphanReason: '', isComplaint: true,
      linkedLogs: ['LOG-9042', 'LOG-9038'], description: '客戶反映 TST 分店訂單出現重複扣款，觸發 Open Complaint Pause 護欄，暫停促銷廣播。'
    },
    {
      id: 'CASE-20261230-0106', subject: 'Unlinked phone inquiry — missing CRM contact', category: 'Order Dispatch',
      contactId: '', orphanLabel: '+852 9111 1111 (Unknown)',
      status: 'Open', subStatus: 'On Hold', priority: 'P3',
      owner: 'Mia Chan', slaLabel: '03h 15m left', slaOverdue: false, updated: 'Today 08:40',
      isOrphan: true, sourceChannel: 'Web Chat', orphanReason: '匿名訪客只提供訂單尾號，未驗證手機或電郵身份', isComplaint: false,
      linkedLogs: ['LOG-9036'], description: '孤兒票範例：Web Chat 匿名查詢送貨進度，需補回身份核實後再合併 Contact。'
    },
    {
      id: 'CASE-20261229-0107', subject: 'Multi-store webhook timeout retry alert', category: 'API Webhook',
      contactId: 'c-hrg', status: 'Closed', subStatus: '', priority: 'P4',
      owner: 'Mia Chan', slaLabel: 'Met (09m FRT)', slaOverdue: false, updated: '29 Dec',
      isOrphan: false, sourceChannel: 'Email', orphanReason: '', isComplaint: false,
      linkedLogs: ['LOG-9035'], description: 'POS 同步 timeout 已由重試機制恢復正常，確認無訂單遺漏。'
    }
  ],

  serviceLogs: [
    {
      id: 'LOG-9042', contactId: 'c-sml', channel: 'WhatsApp', inboundAt: 'Today 09:58',
      frt: '02m 14s', idleLabel: 'Idle 14m left', status: 'IDLE_WARNING',
      aiCategory: 'Refund / Complaint', aiConf: 0.91, confState: 'AI_AUTO',
      linkedTickets: ['CASE-20261231-0105'], linkedDeals: ['DEAL-20261229-0301'],
      openTasks: 0,
      messages: [
        { role: 'in', time: '09:58', text: 'Welcome and congratulations!! This message confirms our sandbox reply — 另外想查返我 24 號張單係咪扣咗兩次錢？' },
        { role: 'sys', time: '09:58', text: 'System: Auto-assigned to Samuel Lai (Round-Robin) · 內部指派不重置 Idle 計時' },
        { role: 'out', time: '10:00', text: 'Received! 我哋即刻幫你對返銀行同 Stripe 紀錄，有結果第一時間通知你。' },
        { role: 'in', time: '10:01', text: '好呀，唔該儘快覆我，下星期仲想加購 30 間分店套餐。' }
      ]
    },
    {
      id: 'LOG-9041', contactId: 'c-crfx', channel: 'WhatsApp', inboundAt: 'Today 09:30',
      frt: '04m 40s', idleLabel: 'Idle 26m left', status: 'ACTIVE',
      aiCategory: 'Meta Coexistence', aiConf: 0.87, confState: 'AI_AUTO',
      linkedTickets: ['CASE-20261231-0104'], linkedDeals: ['DEAL-20261230-0304'],
      openTasks: 1,
      messages: [
        { role: 'in', time: '09:30', text: 'Coexistence sync 今朝又停咗喺 pending meta，可以幫我睇吓 status 嗎？' },
        { role: 'out', time: '09:35', text: '已開立 CASE-20261231-0104 並提交截圖畀 Meta Partner Support。' }
      ]
    },
    {
      id: 'LOG-9040', contactId: 'c-sml', channel: 'Instagram', inboundAt: 'Today 09:12',
      frt: '01m 52s', idleLabel: 'Closed 09:45', status: 'CLOSED_IDLE',
      aiCategory: 'Product Inquiry', aiConf: 0.62, confState: 'AI_LOW_CONF',
      linkedTickets: [], linkedDeals: ['DEAL-20261229-0301'],
      openTasks: 0,
      messages: [
        { role: 'in', time: '09:12', text: '喺 IG 睇到你哋 Winter Catalog，想問下 HK Retail 優惠幾時完？' },
        { role: 'out', time: '09:14', text: 'Hi SML-MUI! 優惠做到 1 月 15 號，已將 PDF 價格表寄去 sml@crufex.com。' }
      ]
    },
    {
      id: 'LOG-9039', contactId: 'c-miu', channel: 'WhatsApp', inboundAt: 'Yesterday 16:20',
      frt: '03m 05s', idleLabel: 'Idle 08m left', status: 'IDLE_WARNING',
      aiCategory: 'Payment / FPS', aiConf: 0.94, confState: 'HUMAN_VERIFIED',
      linkedTickets: ['CASE-20261230-0103'], linkedDeals: ['DEAL-20261228-0302'],
      openTasks: 1,
      messages: [
        { role: 'in', time: '16:20', text: '我已經轉咗 FPS HK$68,000，請幫我核實並安排發貨。' },
        { role: 'out', time: '16:23', text: '收到 Samuel Miu！麻煩補返 FPS Reference No. 方便財務對數。' }
      ]
    },
    {
      id: 'LOG-9038', contactId: 'c-sml', channel: 'Email', inboundAt: 'Yesterday 14:05',
      frt: '11m 18s', idleLabel: 'Closed 15:20', status: 'CLOSED_MANUAL',
      aiCategory: 'VIP Pricing', aiConf: 0.89, confState: 'AI_AUTO',
      linkedTickets: ['CASE-20261231-0105'], linkedDeals: [],
      openTasks: 0,
      messages: [
        { role: 'in', time: '14:05', text: 'Attached invoice #INV-2026-441 shows two authorizations.' },
        { role: 'out', time: '14:16', text: 'Thanks for flagging — escalated to our finance team for instant check.' }
      ]
    },
    {
      id: 'LOG-9037', contactId: 'c-hrg', channel: 'Facebook', inboundAt: 'Yesterday 11:10',
      frt: '02m 30s', idleLabel: 'Closed 12:00', status: 'CLOSED_IDLE',
      aiCategory: 'Order Dispatch', aiConf: 0.58, confState: 'AI_LOW_CONF',
      linkedTickets: ['CASE-20261231-0104'], linkedDeals: ['DEAL-20261226-0305'],
      openTasks: 0,
      messages: [
        { role: 'in', time: '11:10', text: '下星期一尖沙咀分店可唔可以加單 50 套？' },
        { role: 'out', time: '11:12', text: '可以呀！已通知 Mia Chan 為你預留庫存並確認送貨時段。' }
      ]
    },
    {
      id: 'LOG-9036', contactId: '', orphanLabel: '+852 9111 1111', channel: 'Web Chat', inboundAt: 'Today 08:38',
      frt: '06m 12s', idleLabel: 'Idle 19m left', status: 'ACTIVE',
      aiCategory: 'Order Dispatch', aiConf: 0.83, confState: 'AI_AUTO',
      linkedTickets: ['CASE-20261230-0106'], linkedDeals: [],
      openTasks: 0,
      messages: [
        { role: 'in', time: '08:38', text: '請問尾號 8842 張單幾時送到？' },
        { role: 'out', time: '08:44', text: '請問可以提供下單電郵或電話方便核實身份嗎？' }
      ]
    },
    {
      id: 'LOG-9035', contactId: 'c-hrg', channel: 'Email', inboundAt: '29 Dec 17:02',
      frt: '09m 10s', idleLabel: 'Closed 18:10', status: 'CLOSED_MANUAL',
      aiCategory: 'API Webhook', aiConf: 0.96, confState: 'HUMAN_VERIFIED',
      linkedTickets: ['CASE-20261229-0107'], linkedDeals: [],
      openTasks: 0,
      messages: [
        { role: 'in', time: '17:02', text: 'Seeing intermittent 504 on order webhook endpoint.' },
        { role: 'out', time: '17:11', text: 'Verified retry queue cleared with zero lost events.' }
      ]
    },
    {
      id: 'LOG-9034', contactId: 'c-qa', channel: 'WhatsApp', inboundAt: '28 Dec 10:05',
      frt: '01m 05s', idleLabel: 'Closed 10:40', status: 'CLOSED_IDLE',
      aiCategory: 'Template Allowlist', aiConf: 0.92, confState: 'HUMAN_VERIFIED',
      linkedTickets: ['CASE-20261228-0102'], linkedDeals: [],
      openTasks: 0,
      messages: [
        { role: 'in', time: '10:05', text: 'QA DB11 retest 20261228 ok' },
        { role: 'out', time: '10:06', text: 'Template allowlist (#131030) verified successfully.' }
      ]
    }
  ],

  // Exact sum of all 10 deals = $482,500
  deals: [
    {
      id: 'DEAL-20261229-0301', title: 'HK Retail 30-Store WA Bundle', contactId: 'c-sml',
      value: 52000, prob: 60, stage: 'Qualified', leadScore: 88, source: 'WhatsApp Ads',
      nextAction: 'Today 16:00', stalledDays: 4, owner: 'Samuel Lai', speedToLead: '02m 14s',
      snapshotLocked: false, lostReason: '',
      quoteUrl: 'https://pay.crufex.com/q/DEAL-0301',
      aiCat: 'VIP Pricing', aiConf: 0.89, aiState: 'AI_AUTO',
      linkedLogs: ['LOG-9042', 'LOG-9040'],
      calls: [{ time: '30 Dec 15:20', outcome: '約定回電', note: '客戶要求比較年付折扣，約定今日 16:00 再確認。', by: 'Samuel Lai' }],
      tasks: []
    },
    {
      id: 'DEAL-20261230-0302', title: 'Coexistence Onboarding Expansion', contactId: 'c-crfx',
      value: 38500, prob: 45, stage: 'Qualified', leadScore: 79, source: 'IG Lead Forms',
      nextAction: '02 Jan 11:00', stalledDays: 0, owner: 'Samuel Lai', speedToLead: '04m 40s',
      snapshotLocked: false, lostReason: '',
      quoteUrl: 'https://pay.crufex.com/q/DEAL-0302',
      aiCat: 'Meta Coexistence', aiConf: 0.84, aiState: 'AI_AUTO',
      linkedLogs: ['LOG-9041'],
      calls: [],
      tasks: [{ id: 'tk-1', text: 'Follow up Meta case #77821 before quote call', due: '02 Jan 10:00', done: false }]
    },
    {
      id: 'DEAL-20261227-0303', title: 'Sandbox Upgrade to Growth Plan', contactId: 'c-qa',
      value: 24000, prob: 40, stage: 'Qualified', leadScore: 64, source: 'QR Code',
      nextAction: 'Overdue 2d', stalledDays: 3, owner: 'Mia Chan', speedToLead: '01m 05s',
      snapshotLocked: false, lostReason: '',
      quoteUrl: 'https://pay.crufex.com/q/DEAL-0303',
      aiCat: 'Template Allowlist', aiConf: 0.71, aiState: 'AI_LOW_CONF',
      linkedLogs: ['LOG-9034'],
      calls: [],
      tasks: []
    },
    {
      id: 'DEAL-20261228-0304', title: 'FPS Auto-Reconcile Enterprise', contactId: 'c-miu',
      value: 68000, prob: 70, stage: 'Quoted', leadScore: 92, source: 'WhatsApp Ads',
      nextAction: 'Today 18:00', stalledDays: 0, owner: 'John Lai', speedToLead: '03m 05s',
      snapshotLocked: false, lostReason: '',
      quoteUrl: 'https://pay.crufex.com/q/DEAL-0304',
      aiCat: 'Payment / FPS', aiConf: 0.94, aiState: 'HUMAN_VERIFIED',
      linkedLogs: ['LOG-9039'],
      calls: [{ time: '29 Dec 11:05', outcome: '已接通', note: '財務部確認 FPS 額度，等待正式 PO。', by: 'John Lai' }],
      tasks: [{ id: 'tk-2', text: 'Confirm FPS reference with finance', due: 'Today 17:30', done: false }]
    },
    {
      id: 'DEAL-20261226-0305', title: 'Harbour Flagship Broadcast Pack', contactId: 'c-hrg',
      value: 45000, prob: 65, stage: 'Quoted', leadScore: 94, source: 'IG Lead Forms',
      nextAction: 'Overdue 3d', stalledDays: 5, owner: 'Mia Chan', speedToLead: '02m 30s',
      snapshotLocked: false, lostReason: '',
      quoteUrl: 'https://pay.crufex.com/q/DEAL-0305',
      aiCat: 'Product Inquiry', aiConf: 0.66, aiState: 'AI_LOW_CONF',
      linkedLogs: ['LOG-9037'],
      calls: [{ time: '28 Dec 14:40', outcome: '未接', note: '已留 WhatsApp 語音跟進。', by: 'Mia Chan' }],
      tasks: []
    },
    {
      id: 'DEAL-20261224-0306', title: 'Multi-Store POS Sync Annual', contactId: 'c-hrg',
      value: 95000, prob: 85, stage: 'Negotiation', leadScore: 94, source: 'WhatsApp Ads',
      nextAction: 'Tomorrow 10:00', stalledDays: 0, owner: 'Mia Chan', speedToLead: '02m 08s',
      snapshotLocked: false, lostReason: '',
      quoteUrl: 'https://pay.crufex.com/q/DEAL-0306',
      aiCat: 'API Webhook', aiConf: 0.93, aiState: 'HUMAN_VERIFIED',
      linkedLogs: ['LOG-9035'],
      calls: [{ time: '30 Dec 10:15', outcome: '已接通', note: '法務正在審閱 SLA 附錄條款。', by: 'Mia Chan' }],
      tasks: [{ id: 'tk-3', text: 'Send revised MSA PDF', due: 'Tomorrow 09:30', done: false }]
    },
    {
      id: 'DEAL-20261223-0307', title: 'HK-Wide AI Agent Concierge', contactId: 'c-sml',
      value: 62000, prob: 80, stage: 'Negotiation', leadScore: 88, source: 'QR Code',
      nextAction: 'Overdue 1d', stalledDays: 3, owner: 'Samuel Lai', speedToLead: '01m 52s',
      snapshotLocked: false, lostReason: '',
      quoteUrl: 'https://pay.crufex.com/q/DEAL-0307',
      aiCat: 'VIP Pricing', aiConf: 0.88, aiState: 'AI_AUTO',
      linkedLogs: ['LOG-9040'],
      calls: [],
      tasks: []
    },
    {
      id: 'DEAL-20261219-0308', title: 'Year-End VIP Loyalty Suite', contactId: 'c-miu',
      value: 58000, prob: 100, stage: 'Closed-Won', leadScore: 92, source: 'WhatsApp Ads',
      nextAction: 'Completed', stalledDays: 0, owner: 'John Lai', speedToLead: '02m 21s',
      snapshotLocked: true, lostReason: '',
      quoteUrl: 'https://pay.crufex.com/q/DEAL-0308',
      aiCat: 'Payment / FPS', aiConf: 0.95, aiState: 'HUMAN_VERIFIED',
      linkedLogs: ['LOG-9039'],
      calls: [],
      tasks: []
    },
    {
      id: 'DEAL-20261215-0309', title: 'TST Pickup Automation Add-on', contactId: 'c-crfx',
      value: 18000, prob: 100, stage: 'Closed-Won', leadScore: 79, source: 'QR Code',
      nextAction: 'Completed', stalledDays: 0, owner: 'Samuel Lai', speedToLead: '03m 45s',
      snapshotLocked: true, lostReason: '',
      quoteUrl: 'https://pay.crufex.com/q/DEAL-0309',
      aiCat: 'Order Dispatch', aiConf: 0.90, aiState: 'AI_AUTO',
      linkedLogs: ['LOG-9041'],
      calls: [],
      tasks: []
    },
    {
      id: 'DEAL-20261212-0310', title: 'Legacy SMS Blast Migration', contactId: 'c-qa',
      value: 22000, prob: 0, stage: 'Closed-Lost', leadScore: 64, source: 'IG Lead Forms',
      nextAction: 'Closed', stalledDays: 0, owner: 'Mia Chan', speedToLead: '05m 12s',
      snapshotLocked: true, lostReason: 'Budget / Timing Hold',
      quoteUrl: 'https://pay.crufex.com/q/DEAL-0310',
      aiCat: 'General Support', aiConf: 0.78, aiState: 'AI_LOW_CONF',
      linkedLogs: ['LOG-9034'],
      calls: [],
      tasks: []
    }
  ],

  timeline: [
    { id: 'tl-sml-1', contactId: 'c-sml', type: 'Service Logs', channel: 'WhatsApp', title: 'Service Log LOG-9042 · IDLE_WARNING', time: 'Today 09:58', body: 'Welcome and congratulations!! This message confirms our sandbox reply — 另外查詢 24 號訂單重複扣款。', meta: { logId: 'LOG-9042', frt: '02m 14s', closure: 'IDLE_WARNING (14m left)', aiCat: 'Refund / Complaint (0.91)', ticketId: 'CASE-20261231-0105', dealId: 'DEAL-20261229-0301' }, isSystem: false },
    { id: 'tl-sml-2', contactId: 'c-sml', type: 'System', channel: 'WhatsApp', title: 'system · Assignment', time: 'Today 09:58', body: 'Auto-assigned to Samuel Lai (Round-Robin)', meta: { note: '內部指派不會重置 Idle 計時器' }, isSystem: true },
    { id: 'tl-sml-3', contactId: 'c-sml', type: 'Messages', channel: 'WhatsApp', title: 'messages · Outbound Reply', time: 'Today 10:01', body: 'Received! Let me know which template you want to test next.', meta: {}, isSystem: false },
    { id: 'tl-sml-4', contactId: 'c-sml', type: 'Tickets', channel: 'WhatsApp', title: 'Support Ticket CASE-20261231-0105 · Escalated', time: 'Today 10:02', body: 'VIP refund escalation — duplicate charge complaint (P1 · Overdue SLA)', meta: { ticketId: 'CASE-20261231-0105', mode: 'Support SLA' }, isSystem: false },
    { id: 'tl-sml-5', contactId: 'c-sml', type: 'Service Logs', channel: 'Instagram', title: 'Service Log LOG-9040 · CLOSED_IDLE', time: 'Today 09:12', body: 'IG 查詢 Winter Catalog 優惠截止日期，已補發報價 PDF。', meta: { logId: 'LOG-9040', frt: '01m 52s', closure: 'CLOSED_IDLE', aiCat: 'Product Inquiry (0.62 · AI_LOW_CONF)', dealId: 'DEAL-20261229-0301' }, isSystem: false },
    { id: 'tl-sml-6', contactId: 'c-sml', type: 'Deals', channel: 'WhatsApp', title: 'Deal DEAL-20261229-0301 · Qualified ($52,000)', time: '29 Dec 16:40', body: 'HK Retail 30-Store WA Bundle — Attribution: WhatsApp Ads (WA_CTWA_2612_HK)', meta: { dealId: 'DEAL-20261229-0301' }, isSystem: false },
    { id: 'tl-sml-7', contactId: 'c-sml', type: 'Calls', channel: 'Phone', title: 'Outbound Call · 約定回電', time: '30 Dec 15:20', body: 'Samuel Lai 致電 SML-MUI：客戶要求比較年付折扣，約定今日 16:00 再確認。', meta: {}, isSystem: false },
    { id: 'tl-sml-8', contactId: 'c-sml', type: 'Lifecycle', channel: 'System', title: 'Lifecycle Stage → Hot Lead (Locked)', time: '28 Dec 14:20', body: 'Manual Override Lock enabled by Samuel Lai — 自動化腳本將不會覆寫階段。', meta: {}, isSystem: true },
    { id: 'tl-sml-9', contactId: 'c-sml', type: 'Orders', channel: 'Web', title: 'Order #ORD-2026-8841 Completed · $8,100', time: '24 Dec 19:15', body: 'HK Retail Annual Add-on Pack · +420 Loyalty Points credited', meta: {}, isSystem: false },
    { id: 'tl-sml-10', contactId: 'c-sml', type: 'Notes', channel: 'Internal', title: 'Internal Note · Samuel Lai', time: '24 Dec 19:30', body: 'VIP 客戶，預計 Q1 會擴展至 30 間分店，處理投訴優先級最高。', meta: {}, isSystem: false },
    { id: 'tl-sml-11', contactId: 'c-sml', type: 'Tasks', channel: 'Internal', title: 'Task · Prepare 30-Store Volume Quote', time: '29 Dec 17:00', body: 'Due Today 16:00 · Assigned to Samuel Lai', meta: {}, isSystem: false },
    { id: 'tl-miu-1', contactId: 'c-miu', type: 'Service Logs', channel: 'WhatsApp', title: 'Service Log LOG-9039 · IDLE_WARNING', time: 'Yesterday 16:20', body: 'FPS HK$68,000 入數核實查詢，已連住 CASE-20261230-0103。', meta: { logId: 'LOG-9039', frt: '03m 05s', closure: 'IDLE_WARNING', aiCat: 'Payment / FPS (0.94 · HUMAN_VERIFIED)', ticketId: 'CASE-20261230-0103' }, isSystem: false },
    { id: 'tl-crfx-1', contactId: 'c-crfx', type: 'Service Logs', channel: 'WhatsApp', title: 'Service Log LOG-9041 · ACTIVE', time: 'Today 09:30', body: 'Meta Coexistence onboarding status check · 已開立 CASE-20261231-0104。', meta: { logId: 'LOG-9041', frt: '04m 40s', closure: 'ACTIVE', aiCat: 'Meta Coexistence (0.87)', ticketId: 'CASE-20261231-0104' }, isSystem: false }
  ],

  broadcasts: [
    { status: 'Completed', time: '28 Dec 2026 10:05', name: 'QA DB11 retest 20261228', labels: ['qa-test'], channel: 'WhatsApp', segment: 'QA Allowlist', recipients: 12, msgs: 12 },
    { status: 'Completed', time: '24 Dec 2026 14:30', name: 'Year-End VIP Preview', labels: ['vip', 'promo-dec'], channel: 'WhatsApp', segment: 'VIP - hk-retail', recipients: 240, msgs: 240 },
    { status: 'Scheduled', time: '30 Dec 2026 09:30', name: 'TST Weekend Pickup Notice', labels: ['hk-retail'], channel: 'WhatsApp', segment: 'Payment Stage', recipients: 86, msgs: 86 },
    { status: 'In Progress', time: '28 Dec 2026 14:15', name: 'Winter Catalog Teaser', labels: ['promo-dec'], channel: 'WhatsApp', segment: 'All Opted-in', recipients: 410, msgs: 410 },
    { status: 'Draft', time: '—', name: 'Abandoned Browse Follow-up', labels: ['follow-up'], channel: 'WhatsApp', segment: 'Browse Event (Pending)', recipients: 0, msgs: 0 },
    { status: 'Failed', time: '21 Dec 2026 18:00', name: 'Legacy Promo Test', labels: ['qa-test'], channel: 'WhatsApp', segment: 'Internal QA', recipients: 5, msgs: 5 }
  ],

  notifications: [
    { title: 'SLA Overdue: CASE-20261231-0104', sub: 'Meta Coexistence follow-up · Overdue 42m', route: 'cases', id: 'CASE-20261231-0104' },
    { title: 'Open Complaint Pause: SML-MUI', sub: 'CASE-20261231-0105 已暫停促銷廣播', route: 'contact-profile', id: 'c-sml' },
    { title: 'Stalled Deal Alert: Harbour Retail', sub: 'DEAL-20261226-0305 · Stalled 5 days', route: 'pipeline', id: 'DEAL-20261226-0305' }
  ]
};


function cxGetContact(id) { return CRMXS.contacts.find(c => c.id === id) || null; }
function cxGetOpenComplaintForContact(contactId) {
  return CRMXS.tickets.find(t => t.contactId === contactId && t.isComplaint && t.status !== 'Resolved' && t.status !== 'Closed');
}
function cxGetOpenTicketsForIds(ticketIds) {
  return (ticketIds || []).map(id => CRMXS.tickets.find(t => t.id === id)).filter(t => t && t.status !== 'Resolved' && t.status !== 'Closed');
}
function cxStatusBadgeClass(st) {
  const m = {
    'Open': 'b-blue', 'In Progress': 'b-amber', 'Waiting Customer': 'b-purple',
    'Resolved': 'b-green', 'Closed': 'b-gray',
    'ACTIVE': 'b-green', 'IDLE_WARNING': 'b-amber', 'CLOSED_IDLE': 'b-gray', 'CLOSED_MANUAL': 'b-blue',
    'Qualified': 'b-blue', 'Quoted': 'b-purple', 'Negotiation': 'b-amber',
    'Closed-Won': 'b-green', 'Closed-Lost': 'b-red',
    'Completed': 'b-green', 'Scheduled': 'b-blue', 'Draft': 'b-gray', 'Failed': 'b-red'
  };
  return m[st] || 'b-gray';
}
function cxPriBadgeClass(p) { return p === 'P1' ? 'b-red' : p === 'P2' ? 'b-amber' : p === 'P3' ? 'b-blue' : 'b-gray'; }
function cxConfBadgeHtml(state, score) {
  if (state === 'HUMAN_VERIFIED') return `<span class="badge b-green">HUMAN_VERIFIED</span>`;
  if (state === 'AI_LOW_CONF' || score < 0.8) return `<span class="badge b-amber">AI_LOW_CONF ${score.toFixed(2)}</span>`;
  return `<span class="badge b-blue">AI_AUTO ${score.toFixed(2)}</span>`;
}
function cxScoreColor(s) { return s >= 85 ? 'var(--green)' : s >= 65 ? 'var(--primary)' : 'var(--amber)'; }


function cxRenderCasesView() {
  const openCnt = CRMXS.tickets.filter(t => t.status === 'Open').length;
  const progCnt = CRMXS.tickets.filter(t => t.status === 'In Progress').length;
  const waitCnt = CRMXS.tickets.filter(t => t.status === 'Waiting Customer' || t.subStatus === 'Waiting Customer').length;
  const overdueCnt = CRMXS.tickets.filter(t => t.slaOverdue && t.status !== 'Resolved' && t.status !== 'Closed').length;

  const filtered = CRMXS.tickets.filter(t => {
    if (CRMXS.tktStatus !== 'All') {
      if (CRMXS.tktStatus === 'Waiting Customer') {
        if (t.status !== 'Waiting Customer' && t.subStatus !== 'Waiting Customer') return false;
      } else if (t.status !== CRMXS.tktStatus) return false;
    }
    if (CRMXS.tktPriority !== 'All' && t.priority !== CRMXS.tktPriority) return false;
    if (CRMXS.tktCategory !== 'All' && t.category !== CRMXS.tktCategory) return false;
    if (CRMXS.tktOwner !== 'All' && t.owner !== CRMXS.tktOwner) return false;
    if (CRMXS.tktExcludeOrphan && t.isOrphan) return false;
    return true;
  });

  const statusTabs = ['All', 'Open', 'In Progress', 'Waiting Customer', 'Resolved', 'Closed'];
  return `
    <div class="page-head">
      <div>
        <div class="page-kicker">Support Cases · mode = support</div>
        <h1 class="page-title">Support Tickets</h1>
        <p class="page-sub">售後與支援工單管理（SLA / FRT / CSAT），與 Sales 商機嚴格分表計數。</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-amber" onclick="cxOpenConflictModal('CASE-20261231-0105','c-sml')">模擬 409 Conflict 防重複</button>
        <button class="btn btn-primary" onclick="cxOpenCreateTicketModal()">+ Create Ticket</button>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label"><span>Open Tickets</span><span class="badge b-blue">Support SLA</span></div>
        <div class="kpi-val">${openCnt}</div>
        <div class="kpi-foot">新開立待處理工單</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>In Progress</span></div>
        <div class="kpi-val amber">${progCnt}</div>
        <div class="kpi-foot">內部跟進處理中</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>Waiting Customer</span></div>
        <div class="kpi-val">${waitCnt}</div>
        <div class="kpi-foot">等待客戶補充資料</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>Overdue SLA</span><span class="badge b-red">Alert</span></div>
        <div class="kpi-val red">${overdueCnt}</div>
        <div class="kpi-foot">已超時需即時升級處理</div>
      </div>
    </div>

    <div class="filter-bar">
      <div class="filter-left">
        <div class="tabs">
          ${statusTabs.map(st => `<button class="tab-btn ${CRMXS.tktStatus===st?'active':''}" onclick="CRMXS.tktStatus='${st}';cxRender()">${st}</button>`).join('')}
        </div>
      </div>
      <div class="filter-right">
        <select class="select" onchange="CRMXS.tktPriority=this.value;cxRender()">
          <option value="All">Priority: All</option>
          ${['P1','P2','P3','P4'].map(p => `<option ${CRMXS.tktPriority===p?'selected':''} value="${p}">${p}</option>`).join('')}
        </select>
        <select class="select" onchange="CRMXS.tktCategory=this.value;cxRender()">
          <option value="All">Category: All</option>
          ${CXCATEGORIES.map(cat => `<option ${CRMXS.tktCategory===cat?'selected':''} value="${cxEsc(cat)}">${cxEsc(cat)}</option>`).join('')}
        </select>
        <select class="select" onchange="CRMXS.tktOwner=this.value;cxRender()">
          <option value="All">Assignee: All</option>
          ${CXOWNERS.map(o => `<option ${CRMXS.tktOwner===o?'selected':''} value="${cxEsc(o)}">${cxEsc(o)}</option>`).join('')}
        </select>
        <label class="switch-wrap">
          <input type="checkbox" ${CRMXS.tktExcludeOrphan?'checked':''} onchange="CRMXS.tktExcludeOrphan=this.checked;cxRender()" />
          <span class="switch"></span>
          <span>排除孤兒票</span>
        </label>
      </div>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Ticket ID</th>
            <th>Subject / Category</th>
            <th>Contact</th>
            <th>Mode</th>
            <th>Status / Sub-status</th>
            <th>Priority</th>
            <th>Assignee</th>
            <th>SLA Countdown</th>
            <th class="r">Service Logs</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.length ? filtered.map(t => {
            const c = cxGetContact(t.contactId);
            return `
              <tr class="clickable" onclick="cxOpenDrawer('ticket','${t.id}')">
                <td><span class="mono-id">${cxEsc(t.id)}</span>${t.isOrphan ? '<div><span class="badge b-amber" style="margin-top:3px">Orphan 孤兒票</span></div>' : ''}</td>
                <td>
                  <div class="cell-title">${cxEsc(t.subject)}</div>
                  <div class="cell-sub">${cxEsc(t.category)}${t.isComplaint ? ' · <span style="color:var(--red);font-weight:600">Complaint</span>' : ''}</div>
                </td>
                <td>${c ? `<span style="font-weight:500;color:var(--text)">${cxEsc(c.name)}</span><div class="cell-sub">${cxEsc(c.phone)}</div>` : `<span style="color:var(--amber);font-weight:600">${cxEsc(t.orphanLabel || 'Unlinked')}</span><div class="cell-sub">${cxEsc(t.sourceChannel)}</div>`}</td>
                <td><span class="badge b-blue">Support SLA</span></td>
                <td>
                  <span class="badge ${cxStatusBadgeClass(t.status)}">${cxEsc(t.status)}</span>
                  ${t.subStatus ? `<div class="cell-sub">${cxEsc(t.subStatus)}</div>` : ''}
                </td>
                <td><span class="badge ${cxPriBadgeClass(t.priority)}">${cxEsc(t.priority)}</span></td>
                <td>${cxEsc(t.owner)}</td>
                <td><span class="num" style="font-weight:600;color:${t.slaOverdue && t.status!=='Resolved' && t.status!=='Closed' ? 'var(--red)' : 'var(--text-2)'}">${cxEsc(t.slaLabel)}</span></td>
                <td class="r"><span class="badge b-gray num">${t.linkedLogs.length}</span></td>
              </tr>
            `;
          }).join('') : `<tr><td colspan="9" style="text-align:center;padding:28px;color:var(--muted)">目前篩選條件下沒有符合的工單。</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}


function cxRenderLogsView() {
  const total = CRMXS.serviceLogs.length;
  const idleClosed = CRMXS.serviceLogs.filter(l => l.status === 'CLOSED_IDLE').length;
  const noTicket = CRMXS.serviceLogs.filter(l => l.linkedTickets.length === 0);
  const noTicketAiPct = total ? Math.round((noTicket.length / total) * 100) : 0;

  const filtered = CRMXS.serviceLogs.filter(l => {
    if (CRMXS.logChannel !== 'All' && l.channel !== CRMXS.logChannel) return false;
    if (CRMXS.logStatus !== 'All' && l.status !== CRMXS.logStatus) return false;
    if (CRMXS.logLinked === 'with' && l.linkedTickets.length === 0) return false;
    if (CRMXS.logLinked === 'without' && l.linkedTickets.length > 0) return false;
    if (CRMXS.logConf !== 'All' && l.confState !== CRMXS.logConf) return false;
    return true;
  });

  return `
    <div class="page-head">
      <div>
        <div class="page-kicker">Omnichannel Session Tracker</div>
        <h1 class="page-title">Service Logs</h1>
        <p class="page-sub">集中追蹤所有單一渠道單次接觸紀錄；即使無開 Ticket（~80% 簡單查詢）仍保留完整 FRT、Idle 與 AI 分類。</p>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">今日總接觸數 (Sessions)</div>
        <div class="kpi-val">${total}</div>
        <div class="kpi-foot">跨 WhatsApp / IG / FB / Web / Email</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">平均 FRT（首次回應）</div>
        <div class="kpi-val blue">04m 38s</div>
        <div class="kpi-foot">低於目標 SLA 10 分鐘</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Idle Auto-Close 數</div>
        <div class="kpi-val amber">${idleClosed}</div>
        <div class="kpi-foot">內部備註 / 轉派不重置計時</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">未開票但已 AI 分類佔比</div>
        <div class="kpi-val green">${noTicketAiPct}%</div>
        <div class="kpi-foot">${noTicket.length} / ${total} 單純查詢免開 Ticket</div>
      </div>
    </div>

    <div class="filter-bar">
      <div class="filter-left">
        <select class="select" onchange="CRMXS.logChannel=this.value;cxRender()">
          <option value="All">渠道: All</option>
          ${['WhatsApp','Instagram','Facebook','Web Chat','Email'].map(ch => `<option ${CRMXS.logChannel===ch?'selected':''} value="${ch}">${ch}</option>`).join('')}
        </select>
        <select class="select" onchange="CRMXS.logStatus=this.value;cxRender()">
          <option value="All">結案類型: All</option>
          ${['ACTIVE','IDLE_WARNING','CLOSED_IDLE','CLOSED_MANUAL'].map(st => `<option ${CRMXS.logStatus===st?'selected':''} value="${st}">${st}</option>`).join('')}
        </select>
        <select class="select" onchange="CRMXS.logLinked=this.value;cxRender()">
          <option value="All">關聯 Ticket: All</option>
          <option value="with" ${CRMXS.logLinked==='with'?'selected':''}>有關聯 Ticket</option>
          <option value="without" ${CRMXS.logLinked==='without'?'selected':''}>無關聯 Ticket</option>
        </select>
        <select class="select" onchange="CRMXS.logConf=this.value;cxRender()">
          <option value="All">AI 信心: All</option>
          <option value="AI_AUTO" ${CRMXS.logConf==='AI_AUTO'?'selected':''}>AI_AUTO (>=0.80)</option>
          <option value="AI_LOW_CONF" ${CRMXS.logConf==='AI_LOW_CONF'?'selected':''}>AI_LOW_CONF (<0.80)</option>
          <option value="HUMAN_VERIFIED" ${CRMXS.logConf==='HUMAN_VERIFIED'?'selected':''}>HUMAN_VERIFIED</option>
        </select>
      </div>
      <div class="filter-right" style="font-size:12px;color:var(--muted)">點擊任意紀錄開啟 Closing Msg & Promise Guard</div>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Log ID</th>
            <th>Contact</th>
            <th>Channel</th>
            <th>Inbound At</th>
            <th>FRT</th>
            <th>Idle / Closed At</th>
            <th>AI Category + Confidence</th>
            <th>Linked Ticket / Deal</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.map(l => {
            const c = cxGetContact(l.contactId);
            return `
              <tr class="clickable" onclick="cxOpenDrawer('log','${l.id}')">
                <td><span class="mono-id">${cxEsc(l.id)}</span></td>
                <td>${c ? `<span style="font-weight:600;color:var(--text)">${cxEsc(c.name)}</span>` : `<span style="color:var(--amber);font-weight:600">${cxEsc(l.orphanLabel)}</span>`}</td>
                <td><span class="badge b-gray">${cxEsc(l.channel)}</span></td>
                <td class="num">${cxEsc(l.inboundAt)}</td>
                <td class="num" style="font-weight:600">${cxEsc(l.frt)}</td>
                <td class="num" style="color:${l.status==='IDLE_WARNING'?'var(--amber)':'var(--text-2)'};font-weight:${l.status==='IDLE_WARNING'?'600':'400'}">${cxEsc(l.idleLabel)}</td>
                <td>
                  <div style="font-weight:600;color:var(--text);margin-bottom:2px">${cxEsc(l.aiCategory)}</div>
                  ${cxConfBadgeHtml(l.confState, l.aiConf)}
                </td>
                <td>
                  ${l.linkedTickets.map(tid => `<span class="badge b-blue" style="margin-right:3px;margin-bottom:2px">${cxEsc(tid.slice(-4))}</span>`).join('')}
                  ${l.linkedDeals.map(did => `<span class="badge b-purple" style="margin-right:3px;margin-bottom:2px">DEAL-${cxEsc(did.slice(-4))}</span>`).join('')}
                  ${!l.linkedTickets.length && !l.linkedDeals.length ? '<span style="color:var(--subtle);font-size:11.5px">No Ticket</span>' : ''}
                </td>
                <td><span class="badge ${cxStatusBadgeClass(l.status)}">${cxEsc(l.status)}</span></td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}


function cxRenderContactsListView(onlyOrdered) {
  const list = onlyOrdered ? CRMXS.contacts.filter(c => c.ordersCompleted > 0) : CRMXS.contacts;
  return `
    <div class="page-head">
      <div>
        <div class="page-kicker">${onlyOrdered ? 'Ordered Customers' : 'CRM Directory'}</div>
        <h1 class="page-title">${onlyOrdered ? 'Customers (Ordered)' : 'Contacts'}</h1>
        <p class="page-sub">點擊任何聯絡人進入三欄式 Contact 360（Service Record / 歸因 / Marketing Guardrails）。</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-primary" onclick="cxNavigate('contact-profile',{contactId:'c-sml'})">開啟 SML-MUI 檔案</button>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Contact</th>
            <th>Phone / Email</th>
            <th>Lifecycle Stage</th>
            <th>Lead Score</th>
            <th>Owner</th>
            <th class="r">Total Spend (LTV)</th>
            <th class="r">Orders</th>
            <th>Guardrails</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(c => {
            const comp = cxGetOpenComplaintForContact(c.id);
            return `
              <tr class="clickable" onclick="cxNavigate('contact-profile',{contactId:'${c.id}'})">
                <td>
                  <div style="display:flex;align-items:center;gap:9px">
                    <div class="c-avatar" style="width:32px;height:32px;font-size:12px">${cxEsc(c.initials)}</div>
                    <div>
                      <div class="cell-title">${cxEsc(c.name)} <span style="font-weight:400;color:var(--subtle)">${cxEsc(c.code)}</span></div>
                      <div class="cell-sub">${cxEsc(c.tags.join(' · '))}</div>
                    </div>
                  </div>
                </td>
                <td><div style="color:var(--text)">${cxEsc(c.phone)}</div><div class="cell-sub">${cxEsc(c.email)}</div></td>
                <td>
                  <span class="badge ${c.lifecycle==='Customer'?'b-green':c.lifecycle==='Hot Lead'?'b-amber':'b-blue'}">${cxEsc(c.lifecycle)}</span>
                  ${c.lifecycleLocked ? `<span class="badge b-purple" title="Manual Override Lock">${CXIC.lock}</span>` : ''}
                </td>
                <td><span class="num" style="font-weight:700;color:${cxScoreColor(c.leadScore)}">${c.leadScore}</span>/100</td>
                <td>${cxEsc(c.owner)}</td>
                <td class="r num" style="font-weight:700">${cxFmtMoney(c.ltv)}</td>
                <td class="r num">${c.ordersCompleted}</td>
                <td>${comp ? `<span class="badge b-red">Complaint Pause</span>` : (c.optIn.wa && c.freqCapOk ? `<span class="badge b-green">All Clear</span>` : `<span class="badge b-amber">Check Cap</span>`)}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function cxRenderContactProfileView() {
  const c = cxGetContact(CRMXS.selectedContactId) || CRMXS.contacts[0];
  const openComplaint = cxGetOpenComplaintForContact(c.id);
  const contactDeals = CRMXS.deals.filter(d => d.contactId === c.id && d.stage !== 'Closed-Lost');
  const contactTickets = CRMXS.tickets.filter(t => t.contactId === c.id);
  const allOptOk = c.optIn.wa || c.optIn.email;

  const tlTypes = ['All', 'Service Logs', 'Messages', 'Deals', 'Tickets', 'Tasks', 'Orders', 'Lifecycle', 'Notes', 'Calls', 'System'];
  const contactTl = CRMXS.timeline.filter(item => item.contactId === c.id);
  const filteredTl = contactTl.filter(item => {
    if (CRMXS.tlFilter !== 'All' && item.type !== CRMXS.tlFilter) return false;
    if (CRMXS.tlChannel !== 'All' && item.channel !== CRMXS.tlChannel) return false;
    if (CRMXS.tlHideSystem && item.isSystem) return false;
    return true;
  });

  const tabs = [
    { id: 'service-record', label: `Service Record (${contactTl.length})` },
    { id: 'profile', label: 'Profile' },
    { id: 'channels', label: 'Channels & Consent' },
    { id: 'orders', label: `Orders (${c.ordersCompleted})` },
    { id: 'loyalty', label: 'Loyalty & Points' },
    { id: 'surveys', label: 'Surveys (1)' }
  ];

  let midBody = '';
  if (CRMXS.contactTab === 'service-record') {
    midBody = `
      <div class="pill-row">
        ${tlTypes.map(t => {
          const cnt = t === 'All' ? contactTl.length : contactTl.filter(x => x.type === t).length;
          return `<button class="f-pill ${CRMXS.tlFilter===t?'active':''}" onclick="CRMXS.tlFilter='${t}';cxRender()">${cxEsc(t)}${cnt?` <span style="opacity:.7">${cnt}</span>`:''}</button>`;
        }).join('')}
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:11px;padding-bottom:10px;border-bottom:1px solid var(--border-soft)">
        <div style="display:flex;align-items:center;gap:8px">
          <select class="select" onchange="CRMXS.tlChannel=this.value;cxRender()">
            <option value="All">渠道: All Channels</option>
            ${['WhatsApp','Instagram','Email','Phone','Web','Internal','System'].map(ch => `<option ${CRMXS.tlChannel===ch?'selected':''} value="${ch}">${ch}</option>`).join('')}
          </select>
        </div>
        <label class="switch-wrap">
          <input type="checkbox" ${CRMXS.tlHideSystem?'checked':''} onchange="CRMXS.tlHideSystem=this.checked;cxRender()" />
          <span class="switch"></span>
          <span>隱藏系統自動紀錄</span>
        </label>
      </div>

      <div style="display:flex;gap:8px;margin-bottom:12px;align-items:flex-end">
        <textarea id="inline-note-input" class="textarea" rows="2" style="flex:1" placeholder="新增 Internal Note（內部備註不會重置 Service Log Idle 計時）..."></textarea>
        <button class="btn btn-primary" onclick="cxAddInlineNote('${c.id}')">Add Note</button>
      </div>

      ${filteredTl.length ? filteredTl.map(item => {
        const exp = !!CRMXS.expandedTlIds[item.id];
        const hasDetails = item.meta && Object.keys(item.meta).length > 0;
        return `
          <div class="tl-item">
            <div class="tl-head" onclick="cxToggleTlExpand('${item.id}')">
              <div class="tl-type">
                <span>${cxEsc(item.title)}</span>
                <span class="badge b-gray">${cxEsc(item.channel)}</span>
                ${item.isSystem ? '<span class="badge b-purple">System</span>' : ''}
              </div>
              <div class="tl-time">${cxEsc(item.time)} ${hasDetails ? (exp ? '▾' : '▸') : ''}</div>
            </div>
            <div class="tl-body">${cxEsc(item.body)}</div>
            ${exp && hasDetails ? `
              <div class="tl-expand">
                <div style="display:flex;flex-wrap:wrap;gap:12px;font-size:11.5px;color:var(--text-2)">
                  ${item.meta.frt ? `<span><b>FRT:</b> <span class="num">${cxEsc(item.meta.frt)}</span></span>` : ''}
                  ${item.meta.closure ? `<span><b>Idle / 結案:</b> ${cxEsc(item.meta.closure)}</span>` : ''}
                  ${item.meta.aiCat ? `<span><b>AI Category:</b> ${cxEsc(item.meta.aiCat)}</span>` : ''}
                  ${item.meta.note ? `<span style="color:var(--amber)"><b>提醒:</b> ${cxEsc(item.meta.note)}</span>` : ''}
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  ${item.meta.logId ? `<button class="btn btn-xs btn-secondary" onclick="event.stopPropagation();cxOpenDrawer('log','${item.meta.logId}')">檢視 ${cxEsc(item.meta.logId)}</button>` : ''}
                  ${item.meta.ticketId ? `<button class="btn btn-xs btn-secondary" onclick="event.stopPropagation();cxOpenDrawer('ticket','${item.meta.ticketId}')">開啟 Ticket ${cxEsc(item.meta.ticketId.slice(-4))}</button>` : ''}
                  ${item.meta.dealId ? `<button class="btn btn-xs btn-secondary" onclick="event.stopPropagation();cxOpenDrawer('deal','${item.meta.dealId}')">查看 Deal ${cxEsc(item.meta.dealId.slice(-4))}</button>` : ''}
                </div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('') : `<div style="padding:26px;text-align:center;color:var(--muted);border:1px dashed var(--border);border-radius:7px">目前篩選條件下沒有紀錄。</div>`}
    `;
  } else if (CRMXS.contactTab === 'profile') {
    midBody = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <h3 style="font-size:14px;font-weight:700">Basic Information</h3>
        <span class="badge b-green">Synced</span>
      </div>
      <div class="field-row" style="grid-template-columns:repeat(3,1fr);margin-bottom:12px">
        <div class="field"><label>Display name</label><input class="input" id="pf-name" value="${cxEsc(c.name)}" /></div>
        <div class="field"><label>Chinese name</label><input class="input" placeholder="—" /></div>
        <div class="field"><label>Phone</label><input class="input" id="pf-phone" value="${cxEsc(c.phone)}" /></div>
        <div class="field"><label>Email</label><input class="input" id="pf-email" value="${cxEsc(c.email)}" /></div>
        <div class="field"><label>Country</label><input class="input" id="pf-country" value="${cxEsc(c.country)}" /></div>
        <div class="field"><label>Language</label><input class="input" id="pf-lang" value="${cxEsc(c.language)}" /></div>
        <div class="field"><label>Birthday</label><input class="input" value="${cxEsc(c.birthday)}" /></div>
        <div class="field"><label>Gender</label><input class="input" value="${cxEsc(c.gender)}" /></div>
        <div class="field"><label>Lifecycle</label><input class="input" value="${cxEsc(c.lifecycle)}" readonly /></div>
        <div class="field"><label>Owner</label><input class="input" value="${cxEsc(c.owner)}" readonly /></div>
        <div class="field"><label>Store</label><input class="input" value="${cxEsc(c.store)}" readonly /></div>
        <div class="field"><label>Joined</label><input class="input" value="${cxEsc(c.joined)}" readonly /></div>
      </div>
      <button class="btn btn-primary btn-sm" onclick="cxSaveProfileEdits('${c.id}')">Save Changes</button>
      <div class="divider" style="margin:16px 0"></div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <h3 style="font-size:13.5px;font-weight:700">Custom CRM Fields</h3>
        <button class="btn btn-secondary btn-xs" onclick="cxCopyText('segment=${c.tier};store=${c.store}','Copied CRM fields')">Copy</button>
      </div>
      <div style="padding:14px;background:var(--bg);border:1px solid var(--border);border-radius:7px;font-size:12px;color:var(--text-2);display:flex;gap:18px;flex-wrap:wrap">
        <span><b>First Source Ref:</b> ${cxEsc(c.firstTouch.sourceRef)}</span>
        <span><b>Last Ad ID:</b> ${cxEsc(c.lastTouch.adId)}</span>
        <span><b>Tier:</b> ${cxEsc(c.tier)}</span>
      </div>
      <div class="divider" style="margin:16px 0"></div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <h3 style="font-size:13.5px;font-weight:700">Saved Addresses</h3>
        <button class="btn btn-secondary btn-xs" onclick="cxToast('已開啟新增地址表單（示範）')">+ Add Address</button>
      </div>
      <div style="padding:14px;background:var(--bg);border:1px solid var(--border);border-radius:7px;font-size:12px;color:var(--muted)">
        Unit 1208, Harbour Centre, Tsim Sha Tsui, Kowloon, Hong Kong (Default Shipping)
      </div>
    `;
  } else if (CRMXS.contactTab === 'channels') {
    midBody = `
      <h3 style="font-size:14px;font-weight:700;margin-bottom:10px">Consent & Marketing Opt-in History</h3>
      <div class="table-wrap" style="min-width:0">
        <table style="min-width:0">
          <thead><tr><th>Channel</th><th>Status</th><th>Updated</th><th>Source</th></tr></thead>
          <tbody>
            <tr><td>WhatsApp</td><td><span class="badge ${c.optIn.wa?'b-green':'b-amber'}">${c.optIn.wa?'OPTED_IN':'OPTED_OUT'}</span></td><td>Today 09:58</td><td>${cxEsc(c.firstTouch.sourceRef)}</td></tr>
            <tr><td>Email</td><td><span class="badge ${c.optIn.email?'b-green':'b-amber'}">${c.optIn.email?'OPTED_IN':'OPTED_OUT'}</span></td><td>24 Dec 2026</td><td>Order Checkout</td></tr>
            <tr><td>SMS Marketing</td><td><span class="badge ${c.optIn.sms?'b-green':'b-amber'}">${c.optIn.sms?'OPTED_IN':'OPTED_OUT'}</span></td><td>12 Aug 2026</td><td>Default Guardrail</td></tr>
            <tr><td>Instagram DM</td><td><span class="badge ${c.optIn.ig?'b-green':'b-amber'}">${c.optIn.ig?'OPTED_IN':'OPTED_OUT'}</span></td><td>31 Dec 2026</td><td>IG Lead Form</td></tr>
          </tbody>
        </table>
      </div>
    `;
  } else if (CRMXS.contactTab === 'orders') {
    midBody = `
      <div class="table-wrap" style="min-width:0">
        <table style="min-width:0">
          <thead><tr><th>Order ID</th><th>Date</th><th>Items</th><th>Status</th><th class="r">Total</th></tr></thead>
          <tbody>
            <tr><td class="mono-id">ORD-2026-8841</td><td>24 Dec 2026</td><td>HK Retail Annual Add-on</td><td><span class="badge b-green">Completed</span></td><td class="r num">$8,100</td></tr>
            <tr><td class="mono-id">ORD-2026-8790</td><td>10 Nov 2026</td><td>WhatsApp Seat Expansion (x5)</td><td><span class="badge b-green">Completed</span></td><td class="r num">$12,500</td></tr>
            <tr><td class="mono-id">ORD-2026-8902</td><td>29 Dec 2026</td><td>TST POS Coexistence Kit</td><td><span class="badge b-blue">Processing</span></td><td class="r num">$6,400</td></tr>
          </tbody>
        </table>
      </div>
    `;
  } else if (CRMXS.contactTab === 'loyalty') {
    midBody = `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;border:1px solid var(--border);border-radius:7px;background:var(--bg);margin-bottom:12px">
        <div><div style="font-size:12px;color:var(--muted)">Available Balance</div><div class="kpi-val blue">${c.points.toLocaleString()} pts</div></div>
        <button class="btn btn-primary btn-sm" onclick="cxAdjustPointsPrompt('${c.id}')">Adjust Points</button>
      </div>
      <div class="cell-sub">最近變動：24 Dec 2026 · +420 pts (Order #ORD-2026-8841)</div>
    `;
  } else {
    midBody = `
      <div class="section-box">
        <div class="section-box-title"><span>Post-Service CSAT Survey</span><span class="badge b-green">${cxEsc(c.csat)}</span></div>
        <div style="font-size:12.5px;color:var(--text-2)">"回應非常快，WhatsApp 同 IG 對話整合得好順暢。" — 24 Dec 2026</div>
      </div>
    `;
  }

  return `
    <div class="c360-top">
      <div class="c360-head">
        <div class="c360-id">
          <button class="btn btn-secondary btn-sm" onclick="cxNavigate('contacts')">← Back to Contacts</button>
          <div class="c-avatar">${cxEsc(c.initials)}<span class="dot dot-green"></span></div>
          <div>
            <div class="c360-name-row">
              <span class="c360-name">${cxEsc(c.name)}</span>
              <span class="badge b-blue">Tier ${cxEsc(c.tier)}</span>
              <span class="badge ${c.lifecycle==='Customer'?'b-green':c.lifecycle==='Hot Lead'?'b-amber':'b-gray'}">${cxEsc(c.lifecycle)}</span>
              <button class="lock-btn ${c.lifecycleLocked?'locked':''}" onclick="cxToggleLifecycleLock('${c.id}')" title="Manual Override Lock: 防止自動化腳本覆寫 Lifecycle Stage">
                ${c.lifecycleLocked ? CXIC.lock : CXIC.unlock}
                <span>${c.lifecycleLocked ? 'Manual Override Lock' : 'Auto Unlocked'}</span>
              </button>
            </div>
            <div class="cell-sub num">${cxEsc(c.code)}</div>
          </div>
        </div>
        <div class="head-actions">
          <button class="btn btn-primary btn-sm" onclick="CRMXS.selectedInboxContactId='${c.id}';cxNavigate('inbox')">Open in Inbox</button>
          <button class="btn btn-secondary btn-sm" onclick="CRMXS.contactTab='profile';cxRender()">Edit Profile</button>
          <button class="btn btn-secondary btn-sm" onclick="CRMXS.contactTab='service-record';cxRender();setTimeout(()=>document.getElementById('inline-note-input')?.focus(),50)">Add Note</button>
          <button class="btn btn-secondary btn-sm" onclick="cxAdjustPointsPrompt('${c.id}')">Adjust Points</button>
          <button class="btn btn-secondary btn-sm" onclick="cxToast('已開啟重複聯絡人合併工具 (Merge Demo)')">Merge</button>
          <button class="btn btn-danger-outline btn-sm" onclick="cxToast('已開啟封鎖確認（示範模式未實際封鎖）','amber')">Block</button>
        </div>
      </div>
      <div class="c360-meta">
        <span>Store <b style="color:var(--text)">${cxEsc(c.store)}</b></span>
        <span>Joined <b style="color:var(--text)">${cxEsc(c.joined)}</b></span>
        <span>Opt-in <b style="color:${c.optIn.wa?'var(--green)':'var(--amber)'}">${c.optIn.wa?'WhatsApp Active':'WhatsApp Off'}</b></span>
        ${c.lifecycleLocked ? `<span style="color:var(--purple)">${CXIC.lock} Locked by ${cxEsc(c.lifecycleLockBy)}</span>` : ''}
      </div>
    </div>

    <div class="c360-grid">
      <!-- Left Column: Basic & Attribution -->
      <div class="c360-col">
        <div class="side-card">
          <div class="side-title"><span>Owner</span></div>
          <select class="select" style="width:100%;margin-bottom:10px" onchange="cxChangeContactOwner('${c.id}',this.value)">
            ${CXOWNERS.map(o => `<option ${c.owner===o?'selected':''} value="${cxEsc(o)}">${cxEsc(o)}</option>`).join('')}
          </select>
          <div class="kv"><span class="kv-k">Phone</span><span class="kv-v num">${cxEsc(c.phone)}</span></div>
          <div class="kv"><span class="kv-k">Email</span><span class="kv-v">${cxEsc(c.email)}</span></div>
          <div class="kv"><span class="kv-k">Country</span><span class="kv-v">${cxEsc(c.country)}</span></div>
          <div class="kv"><span class="kv-k">Language</span><span class="kv-v">${cxEsc(c.language)}</span></div>
          <div class="kv"><span class="kv-k">Birthday</span><span class="kv-v">${cxEsc(c.birthday)}</span></div>
          <div class="kv"><span class="kv-k">Gender</span><span class="kv-v">${cxEsc(c.gender)}</span></div>

          <div class="divider"></div>
          <div class="side-title"><span>Connected Channels</span><button class="btn-ghost" style="font-size:11.5px" onclick="CRMXS.contactTab='channels';cxRender()">Manage</button></div>
          <div class="kv"><span class="kv-k">WhatsApp<div class="cell-sub num">${cxEsc(c.channels.wa||'—')}</div></span><span class="badge ${c.channels.wa?'b-blue':'b-gray'}">${c.channels.wa?'Linked':'Not linked'}</span></div>
          <div class="kv"><span class="kv-k">Facebook<div class="cell-sub">${cxEsc(c.channels.fb||'—')}</div></span><span class="badge ${c.channels.fb?'b-blue':'b-gray'}">${c.channels.fb?'Linked':'Not linked'}</span></div>
          <div class="kv"><span class="kv-k">Instagram<div class="cell-sub">${cxEsc(c.channels.ig||'—')}</div></span><span class="badge ${c.channels.ig?'b-blue':'b-gray'}">${c.channels.ig?'Linked':'Not linked'}</span></div>
          <div class="kv"><span class="kv-k">Email<div class="cell-sub">${cxEsc(c.channels.email||'—')}</div></span><span class="badge ${c.channels.email?'b-blue':'b-gray'}">${c.channels.email?'Linked':'Not linked'}</span></div>
          <div class="kv"><span class="kv-k">SMS<div class="cell-sub">${cxEsc(c.channels.sms||'—')}</div></span><span class="badge ${c.channels.sms?'b-blue':'b-gray'}">${c.channels.sms?'Linked':'Not linked'}</span></div>

          <div class="divider"></div>
          <div class="side-title"><span>Opt-in Quick Status</span></div>
          <div class="opt-grid">
            <button class="opt-btn ${c.optIn.wa?'in':'out'}" onclick="cxToggleOptIn('${c.id}','wa')">● WA ${c.optIn.wa?'IN':'OUT'}</button>
            <button class="opt-btn ${c.optIn.email?'in':'out'}" onclick="cxToggleOptIn('${c.id}','email')">● Email ${c.optIn.email?'IN':'OUT'}</button>
            <button class="opt-btn ${c.optIn.sms?'in':'out'}" onclick="cxToggleOptIn('${c.id}','sms')">● SMS ${c.optIn.sms?'IN':'OUT'}</button>
            <button class="opt-btn ${c.optIn.ig?'in':'out'}" onclick="cxToggleOptIn('${c.id}','ig')">● IG ${c.optIn.ig?'IN':'OUT'}</button>
          </div>
          <div class="cell-sub" style="margin-top:6px">切換會即時更新右欄 Marketing Guardrails</div>

          <div class="divider"></div>
          <div class="side-title"><span>Tags</span></div>
          <div class="tag-list">
            ${c.tags.map((tg, idx) => `<span class="tag-chip">${cxEsc(tg)} <button onclick="cxRemoveContactTag('${c.id}',${idx})" title="Remove">×</button></span>`).join('')}
          </div>
          <div style="display:flex;gap:6px">
            <input id="new-tag-input" class="input" style="flex:1;min-width:0" placeholder="Add tag..." onkeydown="if(event.key==='Enter') cxAddContactTag('${c.id}')" />
            <button class="btn btn-secondary btn-sm" onclick="cxAddContactTag('${c.id}')">Add</button>
          </div>
        </div>

        <!-- NEW: Attribution Cards -->
        <div class="side-card">
          <div class="side-title"><span>Attribution (Read-Only)</span><span class="badge b-gray">Locked</span></div>
          <div class="attr-card">
            <div class="attr-head"><span>First-Touch Attribution</span><span style="color:var(--muted)">${cxEsc(c.firstTouch.channel)}</span></div>
            <div class="attr-ref">${cxEsc(c.firstTouch.sourceRef)}</div>
            <div class="cell-sub">${cxEsc(c.firstTouch.campaign)} · ${cxEsc(c.firstTouch.adId)}</div>
            <div class="cell-sub num">${cxEsc(c.firstTouch.at)}</div>
          </div>
          <div class="attr-card">
            <div class="attr-head"><span>Last-Touch Attribution</span><span style="color:var(--muted)">${cxEsc(c.lastTouch.channel)}</span></div>
            <div class="attr-ref">${cxEsc(c.lastTouch.sourceRef)}</div>
            <div class="cell-sub">${cxEsc(c.lastTouch.campaign)} · ${cxEsc(c.lastTouch.adId)}</div>
            <div class="cell-sub num">${cxEsc(c.lastTouch.at)}</div>
          </div>
        </div>

        <!-- NEW: Lead Score Gauge -->
        <div class="side-card">
          <div class="side-title"><span>Lead Score</span><span class="num" style="font-size:15px;font-weight:700;color:${cxScoreColor(c.leadScore)}">${c.leadScore} / 100</span></div>
          <div class="score-bar"><div class="score-fill" style="width:${c.leadScore}%;background:${cxScoreColor(c.leadScore)}"></div></div>
          <div class="cell-sub">歸因意圖 + 報價互動 + 多渠道回覆速度綜合計算</div>
        </div>
      </div>

      <!-- Middle Column: Service Record -->
      <div class="c360-col">
        <div class="card" style="overflow:hidden">
          <div class="c-tabs">
            ${tabs.map(t => `<button class="c-tab ${CRMXS.contactTab===t.id?'active':''}" onclick="CRMXS.contactTab='${t.id}';cxRender()">${cxEsc(t.label)}</button>`).join('')}
          </div>
          <div class="c-tab-body">${midBody}</div>
        </div>
      </div>

      <!-- Right Column: Summary & Guardrails -->
      <div class="c360-col">
        <div class="side-card">
          <div class="side-title"><span>Total Spend (LTV)</span></div>
          <div class="kpi-val" style="margin-bottom:6px">${cxFmtMoney(c.ltv)}</div>
          <div class="kv"><span class="kv-k">YoY</span><span class="kv-v num" style="color:var(--green)">${cxEsc(c.yoy)}</span></div>
          <div class="kv"><span class="kv-k">AOV</span><span class="kv-v num">${cxFmtMoney(c.aov)}</span></div>
        </div>

        <div class="side-card">
          <div class="side-title"><span>Order Counts</span></div>
          <div class="kv"><span class="kv-k">Completed</span><span class="kv-v num">${c.ordersCompleted}</span></div>
          <div class="kv"><span class="kv-k">Processing</span><span class="kv-v num">${c.ordersProcessing}</span></div>
          <div class="kv"><span class="kv-k">Cancelled / Refunded</span><span class="kv-v num">${c.ordersCancelled}</span></div>
        </div>

        <div class="side-card">
          <div class="kv" style="padding:0"><span class="kv-k">Loyalty Points</span><span class="kv-v num" style="font-size:15px;font-weight:700">${c.points.toLocaleString()}</span></div>
          <div class="divider"></div>
          <div class="kv" style="padding:0"><span class="kv-k">Last Order Date</span><span class="kv-v num">${cxEsc(c.lastOrderDate)}</span></div>
        </div>

        <div class="side-card">
          <div class="side-title"><span>Lifecycle Stage</span>${c.lifecycleLocked ? `<span class="badge b-purple">${CXIC.lock} Locked</span>` : ''}</div>
          <select class="select" style="width:100%" onchange="cxChangeLifecycleStage('${c.id}',this.value)">
            ${['Subscriber','Qualified','Active Lead','Hot Lead','Customer','Churned'].map(st => `<option ${c.lifecycle===st?'selected':''} value="${st}">${st}</option>`).join('')}
          </select>
          <div class="cell-sub" style="margin-top:5px">手動切換將自動啟用 Manual Override Lock 防自動化覆寫。</div>
        </div>

        <div class="side-card">
          <div class="side-title"><span>CSAT / NPS</span></div>
          <div class="num" style="font-size:15px;font-weight:700">${cxEsc(c.csat)} <span style="color:var(--muted);font-weight:500">· NPS ${cxEsc(c.nps)}</span></div>
        </div>

        <!-- NEW: Active Deals -->
        <div class="side-card">
          <div class="side-title"><span>Active Deals (${contactDeals.length})</span><button class="btn-ghost" style="font-size:11.5px" onclick="cxNavigate('pipeline')">Kanban</button></div>
          ${contactDeals.length ? contactDeals.map(d => `
            <div style="padding:7px 8px;border:1px solid var(--border);border-radius:6px;margin-bottom:6px;cursor:pointer" onclick="cxOpenDrawer('deal','${d.id}')">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:4px">
                <span style="font-weight:600;font-size:12px;color:var(--text)">${cxEsc(d.title)}</span>
              </div>
              <div style="display:flex;justify-content:space-between;margin-top:3px;font-size:11.5px">
                <span class="num" style="font-weight:700">${cxFmtMoney(d.value)}</span>
                <span class="badge ${cxStatusBadgeClass(d.stage)}">${cxEsc(d.stage)}</span>
              </div>
            </div>
          `).join('') : '<div class="cell-sub">無進行中商機</div>'}
        </div>

        <!-- NEW: Linked Tickets -->
        <div class="side-card">
          <div class="side-title"><span>Linked Tickets (${contactTickets.length})</span></div>
          ${contactTickets.map(t => `
            <div style="padding:7px 8px;border:1px solid var(--border);border-radius:6px;margin-bottom:6px;cursor:pointer" onclick="cxOpenDrawer('ticket','${t.id}')">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;margin-bottom:2px">
                <span class="mono-id" style="font-size:11px">${cxEsc(t.id.slice(-9))}</span>
                <span class="badge b-blue">Support SLA</span>
              </div>
              <div class="cell-sub" style="color:var(--text-2)">${cxEsc(t.subject)}</div>
            </div>
          `).join('')}
          ${contactDeals.slice(0,1).map(d => `
            <div style="padding:7px 8px;border:1px solid var(--border);border-radius:6px;cursor:pointer" onclick="cxOpenDrawer('deal','${d.id}')">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;margin-bottom:2px">
                <span class="mono-id" style="font-size:11px">${cxEsc(d.id.slice(-9))}</span>
                <span class="badge b-purple">Sales Lead</span>
              </div>
              <div class="cell-sub" style="color:var(--text-2)">${cxEsc(d.title)}</div>
            </div>
          `).join('')}
        </div>

        <!-- NEW: Marketing Guardrails -->
        <div class="side-card">
          <div class="side-title"><span>Marketing Guardrails</span></div>
          <div class="guard-row">
            <span style="display:flex;align-items:center;gap:7px"><span class="dot ${allOptOk?'dot-green':'dot-red'}"></span>Opt-in Active</span>
            <span class="badge ${allOptOk?'b-green':'b-red'}">${allOptOk?'OK':'Blocked'}</span>
          </div>
          <div class="guard-row">
            <span style="display:flex;align-items:center;gap:7px"><span class="dot ${c.freqCapOk?'dot-green':'dot-amber'}"></span>Frequency Cap</span>
            <span class="badge ${c.freqCapOk?'b-green':'b-amber'}">${c.freqCapOk?'OK':'Near Limit'}</span>
          </div>
          <div class="guard-row">
            <span style="display:flex;align-items:center;gap:7px"><span class="dot ${openComplaint?'dot-red':'dot-green'}"></span>Open Complaint Pause</span>
            <span class="badge ${openComplaint?'b-red':'b-green'}">${openComplaint?'Paused':'Clear'}</span>
          </div>
          ${openComplaint ? `
            <div class="alert alert-amber" style="margin-top:8px;font-size:11.5px">
              <b>已暫停促銷廣播</b>
              <span>因存在未結案投訴工單 ${cxEsc(openComplaint.id)}。</span>
              <button class="btn btn-xs btn-secondary" style="align-self:flex-start;margin-top:2px" onclick="cxOpenDrawer('ticket','${openComplaint.id}')">檢視投訴 Ticket</button>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}


function cxRenderDealsView() {
  const totalVal = CRMXS.deals.reduce((s, d) => s + d.value, 0);
  const activeDeals = CRMXS.deals.filter(d => d.stage !== 'Closed-Won' && d.stage !== 'Closed-Lost');
  const won = CRMXS.deals.filter(d => d.stage === 'Closed-Won').length;
  const closedAll = CRMXS.deals.filter(d => d.stage === 'Closed-Won' || d.stage === 'Closed-Lost').length;
  const winRate = closedAll ? Math.round((won / closedAll) * 100) : 0;
  const stalledCnt = activeDeals.filter(d => d.stalledDays > 0).length;

  const filtered = CRMXS.deals.filter(d => {
    if (CRMXS.dealStage !== 'All' && d.stage !== CRMXS.dealStage) return false;
    if (CRMXS.dealSource !== 'All' && d.source !== CRMXS.dealSource) return false;
    if (CRMXS.dealOwner !== 'All' && d.owner !== CRMXS.dealOwner) return false;
    if (CRMXS.dealOnlyStalled && d.stalledDays <= 0) return false;
    return true;
  });

  return `
    <div class="page-head">
      <div>
        <div class="page-kicker">Sales / Lead Follow-ups · 獨立於 Support Tickets</div>
        <h1 class="page-title">Deals & Lead Follow-ups</h1>
        <p class="page-sub">追蹤 SQL 商機、報價、成交歸因（attribution_snapshot）與 Stalled 停滯警示，不套用 Support SLA 罰分。</p>
      </div>
      <div class="head-actions">
        <div class="seg">
          <button class="active" onclick="cxNavigate('deals')">列表檢視</button>
          <button onclick="cxNavigate('pipeline')">看板檢視 (Sales Pipeline)</button>
        </div>
        <button class="btn btn-primary" onclick="cxOpenCreateDealModal()">+ Create Deal</button>
      </div>
    </div>

    <div class="kpi-grid kpi-grid-5">
      <div class="kpi-card">
        <div class="kpi-label">Total Pipeline Value</div>
        <div class="kpi-val">${cxFmtMoney(totalVal)}</div>
        <div class="kpi-foot">共 ${CRMXS.deals.length} 張商機總值</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Active Deals</div>
        <div class="kpi-val blue">${activeDeals.length}</div>
        <div class="kpi-foot">Qualified / Quoted / Negotiation</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Win Rate %</div>
        <div class="kpi-val green">${winRate}%</div>
        <div class="kpi-foot">${won} Won / ${closedAll} Closed</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Avg Speed-to-Lead</div>
        <div class="kpi-val">02m 54s</div>
        <div class="kpi-foot">首次銷售回應速度</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Stalled Deals</div>
        <div class="kpi-val red">${stalledCnt}</div>
        <div class="kpi-foot">逾期未跟進警示</div>
      </div>
    </div>

    <div class="filter-bar">
      <div class="filter-left">
        <div class="tabs">
          ${['All', ...CXSTAGES].map(st => `<button class="tab-btn ${CRMXS.dealStage===st?'active':''}" onclick="CRMXS.dealStage='${st}';cxRender()">${st}</button>`).join('')}
        </div>
      </div>
      <div class="filter-right">
        <select class="select" onchange="CRMXS.dealSource=this.value;cxRender()">
          <option value="All">Source: All</option>
          ${['WhatsApp Ads','IG Lead Forms','QR Code'].map(s => `<option ${CRMXS.dealSource===s?'selected':''} value="${s}">${s}</option>`).join('')}
        </select>
        <select class="select" onchange="CRMXS.dealOwner=this.value;cxRender()">
          <option value="All">Owner: All</option>
          ${CXOWNERS.map(o => `<option ${CRMXS.dealOwner===o?'selected':''} value="${cxEsc(o)}">${cxEsc(o)}</option>`).join('')}
        </select>
        <label class="switch-wrap">
          <input type="checkbox" ${CRMXS.dealOnlyStalled?'checked':''} onchange="CRMXS.dealOnlyStalled=this.checked;cxRender()" />
          <span class="switch"></span>
          <span>僅顯示 Stalled</span>
        </label>
      </div>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Deal ID</th>
            <th>Deal Title / Contact</th>
            <th class="r">Value ($)</th>
            <th class="r">Prob (%)</th>
            <th>Stage</th>
            <th>Lead Score</th>
            <th>Attribution Source</th>
            <th>Next Action Due / Stale</th>
            <th>Owner</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.map(d => {
            const c = cxGetContact(d.contactId);
            return `
              <tr class="clickable" onclick="cxOpenDrawer('deal','${d.id}')">
                <td><span class="mono-id">${cxEsc(d.id)}</span>${d.snapshotLocked ? '<div><span class="badge b-purple" style="margin-top:2px">'+CXIC.lock+' Snapshot</span></div>' : ''}</td>
                <td><div class="cell-title">${cxEsc(d.title)}</div><div class="cell-sub">${c ? cxEsc(c.name) : '—'}</div></td>
                <td class="r num" style="font-weight:700;color:var(--text)">${cxFmtMoney(d.value)}</td>
                <td class="r num">${d.prob}%</td>
                <td><span class="badge ${cxStatusBadgeClass(d.stage)}">${cxEsc(d.stage)}</span></td>
                <td><span class="num" style="font-weight:700;color:${cxScoreColor(d.leadScore)}">${d.leadScore}</span></td>
                <td><span class="badge b-gray">${cxEsc(d.source)}</span></td>
                <td>
                  <span style="font-size:12px;color:${d.stalledDays>0?'var(--red)':'var(--text-2)'};font-weight:${d.stalledDays>0?'600':'400'}">${cxEsc(d.nextAction)}</span>
                  ${d.stalledDays > 0 ? `<div><span class="stalled-tag">STALLED ${d.stalledDays} DAYS</span></div>` : ''}
                </td>
                <td>${cxEsc(d.owner)}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}


function cxRenderPipelineView() {
  const totalVal = CRMXS.deals.reduce((s, d) => s + d.value, 0);
  const activeCount = CRMXS.deals.filter(d => d.stage !== 'Closed-Won' && d.stage !== 'Closed-Lost').length;

  const visibleDeals = CRMXS.deals.filter(d => {
    const c = cxGetContact(d.contactId);
    if (CRMXS.kbLifecycle !== 'All' && (!c || c.lifecycle !== CRMXS.kbLifecycle)) return false;
    if (CRMXS.kbSource !== 'All' && d.source !== CRMXS.kbSource) return false;
    if (CRMXS.kbOwner !== 'All' && d.owner !== CRMXS.kbOwner) return false;
    if (CRMXS.kbHideComplaints && c && cxGetOpenComplaintForContact(c.id)) return false;
    if (d.leadScore < CRMXS.kbMinScore) return false;
    return true;
  });

  const selDeal = CRMXS.deals.find(d => d.id === CRMXS.kbSelectedDealId) || visibleDeals[0] || CRMXS.deals[0];
  const selContact = selDeal ? cxGetContact(selDeal.contactId) : null;
  const selLog = selDeal && selDeal.linkedLogs.length ? CRMXS.serviceLogs.find(l => l.id === selDeal.linkedLogs[0]) : null;
  const openTasksCnt = selDeal ? selDeal.tasks.filter(t => !t.done).length : 0;
  const promiseBlocked = CRMXS.kbClosingTpl === 'FOLLOW_UP_PROMISE' && openTasksCnt === 0;

  return `
    <div class="kanban-wrap">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;flex-shrink:0">
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
          <div>
            <div class="page-kicker">Sales Pipeline Kanban</div>
            <div style="display:flex;align-items:baseline;gap:14px;flex-wrap:wrap">
              <h1 class="page-title" style="font-size:18px">Pipeline Value: <span style="color:var(--primary)">${cxFmtMoney(totalVal)}</span></h1>
              <span style="font-size:12.5px;color:var(--muted)">Active Deals: <b class="num" style="color:var(--text)">${activeCount}</b> <span style="opacity:.75">/ ${CRMXS.deals.length} total</span></span>
            </div>
          </div>
        </div>
        <div class="head-actions">
          <div class="seg">
            <button onclick="cxNavigate('deals')">列表檢視</button>
            <button class="active" onclick="cxNavigate('pipeline')">看板檢視</button>
          </div>
          <button class="btn btn-primary btn-sm" onclick="cxOpenCreateDealModal()">+ Create Deal</button>
        </div>
      </div>

      <div class="filter-bar" style="margin-bottom:0;flex-shrink:0;padding:8px 12px">
        <div class="filter-left">
          <select class="select" onchange="CRMXS.kbLifecycle=this.value;cxRender()">
            <option value="All">Lifecycle: All</option>
            ${['Qualified','Active Lead','Hot Lead','Customer'].map(x => `<option ${CRMXS.kbLifecycle===x?'selected':''} value="${x}">${x}</option>`).join('')}
          </select>
          <select class="select" onchange="CRMXS.kbSource=this.value;cxRender()">
            <option value="All">Attribution: All</option>
            ${['WhatsApp Ads','IG Lead Forms','QR Code'].map(x => `<option ${CRMXS.kbSource===x?'selected':''} value="${x}">${x}</option>`).join('')}
          </select>
          <select class="select" onchange="CRMXS.kbOwner=this.value;cxRender()">
            <option value="All">Owner: All</option>
            ${CXOWNERS.map(o => `<option ${CRMXS.kbOwner===o?'selected':''} value="${cxEsc(o)}">${cxEsc(o)}</option>`).join('')}
          </select>
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--text-2);margin-left:4px">
            <span>Lead Score ≥ <b class="num" id="kb-score-lbl">${CRMXS.kbMinScore}</b></span>
            <input type="range" min="0" max="95" step="5" value="${CRMXS.kbMinScore}" style="width:92px;accent-color:var(--primary)" oninput="CRMXS.kbMinScore=Number(this.value);document.getElementById('kb-score-lbl').textContent=this.value" onchange="cxRender()" />
          </label>
        </div>
        <div class="filter-right">
          <label class="switch-wrap">
            <input type="checkbox" ${CRMXS.kbHideComplaints?'checked':''} onchange="CRMXS.kbHideComplaints=this.checked;cxRender()" />
            <span class="switch"></span>
            <span>Hide Open Complaints</span>
          </label>
          <span style="font-size:11.5px;color:var(--muted)">拖拉卡片換 Stage（Closed-Lost 需填原因）</span>
        </div>
      </div>

      <div class="kanban-scroll">
        ${CXSTAGES.map(stage => {
          const cards = visibleDeals.filter(d => d.stage === stage);
          const colSum = cards.reduce((s, d) => s + d.value, 0);
          return `
            <div class="kb-col" data-stage="${stage}" ondragover="cxKbDragOver(event)" ondragleave="cxKbDragLeave(event)" ondrop="cxKbDrop(event,'${stage}')">
              <div class="kb-head">
                <div class="kb-title">
                  <span class="dot ${stage==='Closed-Won'?'dot-green':stage==='Closed-Lost'?'dot-red':stage==='Negotiation'?'dot-amber':'dot-gray'}"></span>
                  <span>${stage}</span>
                  <span class="kb-count">${cards.length}</span>
                </div>
                <div class="kb-sum">${cxFmtMoney(colSum)}</div>
              </div>
              <div class="kb-cards">
                ${cards.length ? cards.map(d => {
                  const c = cxGetContact(d.contactId);
                  const hasComp = c && cxGetOpenComplaintForContact(c.id);
                  return `
                    <div class="deal-card ${CRMXS.kbSelectedDealId===d.id?'selected':''}" draggable="true" ondragstart="cxKbDragStart(event,'${d.id}')" ondragend="cxKbDragEnd(event)" onclick="cxSelectKanbanDeal('${d.id}')">
                      <div class="dc-top">
                        <span class="dc-id">${cxEsc(d.id.slice(-9))}</span>
                        <span class="badge ${d.leadScore>=85?'b-green':d.leadScore>=70?'b-blue':'b-amber'} num">Score ${d.leadScore}</span>
                      </div>
                      <div class="dc-title">${cxEsc(d.title)}</div>
                      <div class="dc-contact">${c ? cxEsc(c.name) : '—'} · ${cxEsc(d.owner)}</div>
                      <div class="dc-val">${cxFmtMoney(d.value)}</div>
                      <div class="dc-tags">
                        <span class="badge b-gray">${cxEsc(d.source)}</span>
                        ${hasComp ? '<span class="badge b-red">Complaint Open</span>' : ''}
                        ${d.snapshotLocked ? `<span class="badge b-purple">${CXIC.lock} Locked</span>` : ''}
                      </div>
                      ${d.stalledDays > 0 && stage !== 'Closed-Won' && stage !== 'Closed-Lost' ? `<span class="stalled-tag">STALLED ${d.stalledDays} DAYS</span>` : ''}
                      ${d.lostReason ? `<div class="cell-sub" style="color:var(--red);margin-top:4px">Lost: ${cxEsc(d.lostReason)}</div>` : ''}
                      <div class="dc-foot">
                        <span>Next: <b style="color:${d.stalledDays>0?'var(--red)':'var(--text-2)'}">${cxEsc(d.nextAction)}</b></span>
                        <button class="btn-ghost" style="font-size:11px" onclick="event.stopPropagation();cxOpenDrawer('deal','${d.id}')">詳情</button>
                      </div>
                    </div>
                  `;
                }).join('') : `<div style="padding:18px 10px;text-align:center;color:var(--subtle);font-size:11.5px;border:1px dashed var(--border);border-radius:6px">拖放 Deal 至此欄</div>`}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    ${selDeal ? `
      <div class="inspector">
        <div class="inspector-head">
          <div style="display:flex;align-items:center;gap:10px;min-width:0">
            <span class="badge b-blue">Quick Inspector</span>
            <b style="color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${cxEsc(selDeal.id)} · ${cxEsc(selDeal.title)}</b>
            <span class="num" style="font-weight:700;color:var(--primary)">${cxFmtMoney(selDeal.value)}</span>
            <span class="badge ${cxStatusBadgeClass(selDeal.stage)}">${cxEsc(selDeal.stage)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            ${selContact ? `<button class="btn btn-xs btn-secondary" onclick="cxNavigate('contact-profile',{contactId:'${selContact.id}'})">開啟 ${cxEsc(selContact.name)} Profile</button>` : ''}
            <button class="btn btn-xs btn-secondary" onclick="CRMXS.kbInspectorOpen=!CRMXS.kbInspectorOpen;cxRender()">${CRMXS.kbInspectorOpen ? '收合抽屜 ▾' : '展開抽屜 ▴'}</button>
          </div>
        </div>
        ${CRMXS.kbInspectorOpen ? `
          <div class="inspector-grid">
            <!-- Col 1: Omnichannel Service Log + Log Call -->
            <div class="insp-col">
              <div class="insp-label">1. Omnichannel Service Log & Log Call</div>
              ${selLog ? `
                <div style="font-size:12px;margin-bottom:8px;padding:7px 9px;background:var(--bg);border:1px solid var(--border);border-radius:6px">
                  <div style="display:flex;justify-content:space-between;margin-bottom:3px">
                    <b>${cxEsc(selLog.id)} · ${cxEsc(selLog.channel)}</b>
                    <span class="num" style="color:var(--primary);font-weight:600">FRT ${cxEsc(selLog.frt)}</span>
                  </div>
                  <div style="color:var(--text-2);font-size:11.5px">${cxEsc(selLog.messages[0]?.text || '')}</div>
                </div>
              ` : '<div class="cell-sub" style="margin-bottom:8px">暫無關聯 Service Log</div>'}
              <div style="display:flex;gap:6px;margin-bottom:6px;flex-wrap:wrap">
                <select id="call-outcome" class="select" style="height:27px">
                  <option value="已接通">已接通</option>
                  <option value="未接">未接</option>
                  <option value="約定回電">約定回電</option>
                </select>
                <input id="call-note" class="input" style="flex:1;height:27px;min-width:120px" placeholder="通話摘要（將寫入 Service Record）..." />
                <button class="btn btn-primary btn-xs" style="height:27px;padding:0 10px" onclick="cxLogDealCall('${selDeal.id}')">Log Call</button>
              </div>
              ${selDeal.calls.slice(0,2).map(cl => `<div class="cell-sub">📞 ${cxEsc(cl.time)} · <b>${cxEsc(cl.outcome)}</b> — ${cxEsc(cl.note)}</div>`).join('')}
            </div>

            <!-- Col 2: AI Category Suggestion -->
            <div class="insp-col">
              <div class="insp-label">2. AI Category Suggestion</div>
              <div style="padding:9px 10px;border:1px solid var(--border);border-radius:6px;background:#fafbfc;margin-bottom:8px">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:5px">
                  <b style="font-size:13px">${cxEsc(selDeal.aiCat)}</b>
                  ${cxConfBadgeHtml(selDeal.aiState, selDeal.aiConf)}
                </div>
                <div class="cell-sub">基於多渠道對話意圖與歸因來源（${cxEsc(selDeal.source)}）自動預測。</div>
              </div>
              <div style="display:flex;gap:6px">
                <select id="kb-ai-cat" class="select" style="flex:1;height:27px">
                  ${CXCATEGORIES.map(cat => `<option ${selDeal.aiCat===cat?'selected':''} value="${cxEsc(cat)}">${cxEsc(cat)}</option>`).join('')}
                </select>
                <button class="btn btn-secondary btn-xs" style="height:27px;padding:0 10px" onclick="cxVerifyDealAi('${selDeal.id}')">確認 HUMAN_VERIFIED</button>
              </div>
            </div>

            <!-- Col 3: Closing Msg & Promise Guard -->
            <div class="insp-col">
              <div class="insp-label">3. Closing Msg & Promise Guard</div>
              <div style="display:flex;gap:6px;margin-bottom:7px">
                <select class="select" style="flex:1;height:27px" onchange="CRMXS.kbClosingTpl=this.value;cxRender()">
                  ${Object.entries(CXCLOSING_TEMPLATES).map(([k,v]) => `<option ${CRMXS.kbClosingTpl===k?'selected':''} value="${k}">${cxEsc(v.label)}</option>`).join('')}
                </select>
              </div>
              ${promiseBlocked ? `
                <div class="alert alert-amber" style="margin-bottom:7px;padding:7px 9px;font-size:11.5px">
                  <b>PROMISE_GUARD_TASK_REQUIRED</b>
                  <span>選用 FOLLOW_UP_PROMISE 但無未完成 Follow-up Task。</span>
                </div>
              ` : `
                <div class="alert alert-green" style="margin-bottom:7px;padding:7px 9px;font-size:11.5px">
                  <b>Promise Guard OK</b>
                  <span>已連結 ${openTasksCnt} 個未完成跟進 Task，可安全發送結案訊息。</span>
                </div>
              `}
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <button class="btn btn-secondary btn-xs" style="height:27px" onclick="cxQuickAddDealTask('${selDeal.id}')">+ 建立跟進 Task</button>
                <button class="btn btn-primary btn-xs" style="height:27px" ${promiseBlocked?'disabled':''} onclick="cxToast('已發送結案訊息並更新商機狀態','green')">發送 Closing Msg</button>
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    ` : ''}
  `;
}


function cxOpenDrawer(type, id) {
  CRMXS.drawer = { type, id };
  if (type === 'log') CRMXS.drawerClosingTpl = 'STANDARD_RESOLVED';
  cxRenderDrawer();
  document.getElementById('crmx-drawer-backdrop').classList.add('open');
  document.getElementById('crmx-drawer').classList.add('open');
}

function cxCloseDrawer() {
  CRMXS.drawer = null;
  document.getElementById('crmx-drawer-backdrop').classList.remove('open');
  document.getElementById('crmx-drawer').classList.remove('open');
}

function cxRenderDrawer() {
  const el = document.getElementById('crmx-drawer');
  if (!CRMXS.drawer) return;
  const { type, id } = CRMXS.drawer;

  if (type === 'ticket') {
    const t = CRMXS.tickets.find(x => x.id === id);
    if (!t) return cxCloseDrawer();
    const c = cxGetContact(t.contactId);
    const transitions = ['Open', 'In Progress', 'Resolved', 'Closed'];
    const subStatuses = ['', 'Waiting Customer', 'Waiting Internal', 'On Hold', 'Escalated'];
    el.innerHTML = `
      <div class="drawer-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;flex-wrap:wrap">
            <span class="mono-id">${cxEsc(t.id)}</span>
            <span class="badge b-blue">Support SLA</span>
            <span class="badge ${cxPriBadgeClass(t.priority)}">${cxEsc(t.priority)}</span>
            ${t.isOrphan ? '<span class="badge b-amber">is_orphan 孤兒票</span>' : ''}
          </div>
          <h2 style="font-size:16px;font-weight:700">${cxEsc(t.subject)}</h2>
        </div>
        <button class="icon-btn" onclick="cxCloseDrawer()" aria-label="Close">${CXIC.close}</button>
      </div>
      <div class="drawer-body">
        ${t.isComplaint && t.status !== 'Resolved' && t.status !== 'Closed' ? `
          <div class="alert alert-red"><b>Open Complaint Pause Active</b><span>此工單正在觸發聯絡人促銷廣播暫停護欄。結案（Resolved / Closed）後將自動解除。</span></div>
        ` : ''}
        <div class="section-box">
          <div class="section-box-title">狀態流轉 (Open → In Progress → Resolved → Closed)</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
            ${transitions.map(st => `<button class="btn btn-sm ${t.status===st?'btn-primary':'btn-secondary'}" onclick="cxSetTicketStatus('${t.id}','${st}')">${st}</button>`).join('')}
          </div>
          <div class="field">
            <label>Sub-status 細項狀態</label>
            <select class="select" onchange="cxSetTicketSubStatus('${t.id}',this.value)">
              ${subStatuses.map(ss => `<option ${t.subStatus===ss?'selected':''} value="${cxEsc(ss)}">${ss || '— (None)'}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="section-box">
          <div class="section-box-title"><span>工單摘要</span><span class="num" style="color:${t.slaOverdue?'var(--red)':'var(--text-2)'};font-size:12px">${cxEsc(t.slaLabel)}</span></div>
          <p style="color:var(--text-2);margin-bottom:8px">${cxEsc(t.description)}</p>
          <div class="kv"><span class="kv-k">Contact</span><span class="kv-v">${c ? `<button class="btn-ghost" onclick="cxCloseDrawer();cxNavigate('contact-profile',{contactId:'${c.id}'})">${cxEsc(c.name)} (${cxEsc(c.phone)})</button>` : cxEsc(t.orphanLabel)}</span></div>
          <div class="kv"><span class="kv-k">Category</span><span class="kv-v">${cxEsc(t.category)}</span></div>
          <div class="kv"><span class="kv-k">Assignee</span><span class="kv-v">${cxEsc(t.owner)}</span></div>
          ${t.isOrphan ? `<div class="kv"><span class="kv-k">Source Channel</span><span class="kv-v">${cxEsc(t.sourceChannel)}</span></div><div class="kv"><span class="kv-k">Orphan Reason</span><span class="kv-v">${cxEsc(t.orphanReason)}</span></div>` : ''}
        </div>

        <div class="section-box">
          <div class="section-box-title"><span>關聯 Service Logs (M:N · ${t.linkedLogs.length})</span></div>
          ${t.linkedLogs.length ? t.linkedLogs.map(lid => {
            const log = CRMXS.serviceLogs.find(l => l.id === lid);
            return log ? `
              <div style="display:flex;align-items:center;justify-content:space-between;padding:7px 9px;border:1px solid var(--border);border-radius:6px;margin-bottom:6px;cursor:pointer" onclick="cxOpenDrawer('log','${log.id}')">
                <div><b class="mono-id">${cxEsc(log.id)}</b> · <span class="badge b-gray">${cxEsc(log.channel)}</span><div class="cell-sub">FRT ${cxEsc(log.frt)} · ${cxEsc(log.aiCategory)}</div></div>
                <span class="badge ${cxStatusBadgeClass(log.status)}">${cxEsc(log.status)}</span>
              </div>
            ` : '';
          }).join('') : '<div class="cell-sub">暫無關聯 Service Log</div>'}
        </div>

        <div class="section-box" style="background:#fafbfc">
          <div class="section-box-title"><span>防重複開票 Guardrail Demo</span></div>
          <div class="cell-sub" style="margin-bottom:8px">模擬客服於對話介面再按一次「+ Ticket」，系統偵測同聯絡人存在未結案工單並回傳 HTTP 409 Conflict。</div>
          <button class="btn btn-amber btn-sm" onclick="cxOpenConflictModal('${t.id}','${t.contactId || 'c-sml'}')">+ Ticket（觸發 409 Conflict）</button>
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn btn-secondary" onclick="cxCloseDrawer()">Close</button>
      </div>
    `;
    return;
  }

  if (type === 'log') {
    const l = CRMXS.serviceLogs.find(x => x.id === id);
    if (!l) return cxCloseDrawer();
    const c = cxGetContact(l.contactId);
    const openTkts = cxGetOpenTicketsForIds(l.linkedTickets);
    const tpl = CXCLOSING_TEMPLATES[CRMXS.drawerClosingTpl];
    const previewMsg = tpl.body
      .replace('{{owner}}', c ? c.owner : 'Samuel Lai')
      .replace('{{phone}}', c ? c.phone : '+852 9111 1111')
      + (openTkts.length ? `\n\n[注意：您仍有進行中工單 ${openTkts.map(x=>x.id).join(', ')} 正在跟進中，此訊息不會關閉上述工單。]` : '');
    const promiseBlocked = CRMXS.drawerClosingTpl === 'FOLLOW_UP_PROMISE' && l.openTasks === 0;

    el.innerHTML = `
      <div class="drawer-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px">
            <span class="mono-id">${cxEsc(l.id)}</span>
            <span class="badge b-gray">${cxEsc(l.channel)}</span>
            <span class="badge ${cxStatusBadgeClass(l.status)}">${cxEsc(l.status)}</span>
          </div>
          <h2 style="font-size:16px;font-weight:700">${c ? cxEsc(c.name) : cxEsc(l.orphanLabel)} · Session Transcript</h2>
        </div>
        <button class="icon-btn" onclick="cxCloseDrawer()" aria-label="Close">${CXIC.close}</button>
      </div>
      <div class="drawer-body">
        <div class="alert alert-blue">
          <b>FRT: ${cxEsc(l.frt)} · Idle 狀態: ${cxEsc(l.idleLabel)}</b>
          <span>系統規則：內部動作（Internal Note / 轉派負責人）<b>不會重置 Idle 計時器</b>，防止客服誤延遲自動結案。</span>
        </div>

        <div class="section-box">
          <div class="section-box-title">對話紀錄 (${l.messages.length})</div>
          <div class="msg-list">
            ${l.messages.map(m => `<div class="msg ${m.role}">${cxEsc(m.text)}<div class="msg-meta"><span>${cxEsc(m.time)}</span><span>${m.role==='sys'?'Internal Action (No Idle Reset)':m.role==='in'?'Customer':'Agent'}</span></div></div>`).join('')}
          </div>
          <div style="display:flex;gap:6px;margin-top:10px">
            <input id="log-internal-note" class="input" style="flex:1" placeholder="輸入內部備註（驗證不重置 Idle 計時）..." />
            <button class="btn btn-secondary btn-sm" onclick="cxAddLogInternalNote('${l.id}')">Add Internal Note</button>
          </div>
        </div>

        <div class="section-box">
          <div class="section-box-title"><span>AI Category 一鍵修正</span>${cxConfBadgeHtml(l.confState, l.aiConf)}</div>
          <div style="display:flex;gap:8px;align-items:center">
            <select id="log-ai-cat" class="select" style="flex:1">
              ${CXCATEGORIES.map(cat => `<option ${l.aiCategory===cat?'selected':''} value="${cxEsc(cat)}">${cxEsc(cat)}</option>`).join('')}
            </select>
            <button class="btn btn-primary btn-sm" onclick="cxVerifyLogAi('${l.id}')">標記 HUMAN_VERIFIED</button>
          </div>
        </div>

        <div class="section-box">
          <div class="section-box-title"><span>Closing Msg & Promise Guard</span><span class="badge ${l.openTasks>0?'b-green':'b-gray'}">Open Tasks: ${l.openTasks}</span></div>
          <div class="field" style="margin-bottom:8px">
            <label>選擇結案訊息模板</label>
            <select class="select" onchange="CRMXS.drawerClosingTpl=this.value;cxRenderDrawer()">
              ${Object.entries(CXCLOSING_TEMPLATES).map(([k,v]) => `<option ${CRMXS.drawerClosingTpl===k?'selected':''} value="${k}">${cxEsc(v.label)}</option>`).join('')}
            </select>
          </div>
          ${openTkts.length ? `
            <div class="alert alert-blue" style="margin-bottom:8px">
              <b>防誤導提示：自動帶入 {{open_ticket_ids}}</b>
              <span>偵測到此對話連住未結案工單：${openTkts.map(x=>cxEsc(x.id)).join(', ')}</span>
            </div>
          ` : ''}
          ${promiseBlocked ? `
            <div class="alert alert-amber" style="margin-bottom:8px">
              <b>PROMISE_GUARD_TASK_REQUIRED</b>
              <span>你選用了 FOLLOW_UP_PROMISE 承諾跟進模板，但此 Session 目前沒有未完成 Follow-up Task。必須先建立 Task 方可發送結案。</span>
              <button class="btn btn-secondary btn-xs" style="align-self:flex-start;margin-top:4px" onclick="cxCreateTaskForLog('${l.id}')">+ 建立跟進 Task 解鎖</button>
            </div>
          ` : CRMXS.drawerClosingTpl === 'FOLLOW_UP_PROMISE' ? `
            <div class="alert alert-green" style="margin-bottom:8px"><b>Promise Guard 已通過</b><span>已連結 ${l.openTasks} 個未完成 Task，可安全發送結案。</span></div>
          ` : ''}
          <textarea class="textarea" rows="4" style="width:100%;background:var(--bg)" readonly>${cxEsc(previewMsg)}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px">
            <button class="btn btn-primary btn-sm" ${promiseBlocked?'disabled':''} onclick="cxCloseLogWithMsg('${l.id}')">發送 Closing Msg 並結案</button>
          </div>
        </div>
      </div>
      <div class="drawer-foot"><button class="btn btn-secondary" onclick="cxCloseDrawer()">Close</button></div>
    `;
    return;
  }

  if (type === 'deal') {
    const d = CRMXS.deals.find(x => x.id === id);
    if (!d) return cxCloseDrawer();
    const c = cxGetContact(d.contactId);
    el.innerHTML = `
      <div class="drawer-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;flex-wrap:wrap">
            <span class="mono-id">${cxEsc(d.id)}</span>
            <span class="badge ${cxStatusBadgeClass(d.stage)}">${cxEsc(d.stage)}</span>
            ${d.stalledDays > 0 && d.stage !== 'Closed-Won' && d.stage !== 'Closed-Lost' ? `<span class="stalled-tag" style="margin:0">STALLED ${d.stalledDays} DAYS</span>` : ''}
          </div>
          <h2 style="font-size:16px;font-weight:700">${cxEsc(d.title)}</h2>
        </div>
        <button class="icon-btn" onclick="cxCloseDrawer()" aria-label="Close">${CXIC.close}</button>
      </div>
      <div class="drawer-body">
        <div class="section-box" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
          <div><div class="cell-sub">Value</div><div class="kpi-val" style="font-size:18px">${cxFmtMoney(d.value)}</div></div>
          <div><div class="cell-sub">Probability</div><div class="kpi-val" style="font-size:18px">${d.prob}%</div></div>
          <div><div class="cell-sub">Speed-to-Lead</div><div class="kpi-val blue" style="font-size:16px">${cxEsc(d.speedToLead)}</div></div>
        </div>

        <div class="section-box" style="background:${d.snapshotLocked?'var(--purple-soft)':'#fafbfc'};border-color:${d.snapshotLocked?'var(--purple-border)':'var(--border)'}">
          <div class="section-box-title">
            <span>attribution_snapshot</span>
            <span class="badge ${d.snapshotLocked?'b-purple':'b-gray'}">${d.snapshotLocked ? CXIC.lock + ' 成交後不可變' : '待成交後鎖定'}</span>
          </div>
          <div class="kv"><span class="kv-k">Source</span><span class="kv-v">${cxEsc(d.source)}</span></div>
          ${c ? `
            <div class="kv"><span class="kv-k">First-Touch Ref</span><span class="kv-v mono-id">${cxEsc(c.firstTouch.sourceRef)}</span></div>
            <div class="kv"><span class="kv-k">Last-Touch Ref</span><span class="kv-v mono-id">${cxEsc(c.lastTouch.sourceRef)}</span></div>
            <div class="kv"><span class="kv-k">Campaign</span><span class="kv-v">${cxEsc(c.lastTouch.campaign)}</span></div>
          ` : ''}
        </div>

        <div class="section-box">
          <div class="section-box-title"><span>報價 / 付款連結</span><button class="btn btn-xs btn-secondary" onclick="cxCopyText('${cxEsc(d.quoteUrl)}','Copied Quote Link')">Copy Link</button></div>
          <div class="mono-id" style="color:var(--primary);font-size:12px;word-break:break-all">${cxEsc(d.quoteUrl)}</div>
        </div>

        <div class="section-box">
          <div class="section-box-title"><span>Follow-up Tasks (${d.tasks.length})</span><button class="btn btn-xs btn-secondary" onclick="cxQuickAddDealTask('${d.id}')">+ Add Task</button></div>
          ${d.tasks.length ? d.tasks.map((tk, i) => `
            <label style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-soft);cursor:pointer">
              <input type="checkbox" ${tk.done?'checked':''} onchange="cxToggleDealTask('${d.id}',${i})" />
              <span style="flex:1;text-decoration:${tk.done?'line-through':'none'};color:${tk.done?'var(--subtle)':'var(--text)'}">${cxEsc(tk.text)}</span>
              <span class="cell-sub num">${cxEsc(tk.due)}</span>
            </label>
          `).join('') : '<div class="cell-sub">尚未建立跟進 Task。</div>'}
        </div>

        <div class="section-box">
          <div class="section-box-title">關聯 Service Logs (${d.linkedLogs.length})</div>
          ${d.linkedLogs.map(lid => {
            const log = CRMXS.serviceLogs.find(l => l.id === lid);
            return log ? `<div style="display:flex;justify-content:space-between;padding:7px 9px;border:1px solid var(--border);border-radius:6px;margin-bottom:6px;cursor:pointer" onclick="cxOpenDrawer('log','${log.id}')"><div><b class="mono-id">${cxEsc(log.id)}</b> · ${cxEsc(log.channel)}</div><span class="badge ${cxStatusBadgeClass(log.status)}">${cxEsc(log.status)}</span></div>` : '';
          }).join('')}
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn btn-secondary" onclick="cxCloseDrawer();cxNavigate('pipeline')">在 Kanban 開啟</button>
        <button class="btn btn-primary" onclick="cxCloseDrawer()">Done</button>
      </div>
    `;
  }
}


function cxOpenModal(html) {
  document.getElementById('crmx-modal-box').innerHTML = html;
  document.getElementById('crmx-modal-backdrop').classList.add('open');
}
function cxCloseModal() {
  document.getElementById('crmx-modal-backdrop').classList.remove('open');
}

function cxOpenCreateTicketModal(presetContactId = 'c-sml', fromConflict = false) {
  cxOpenModal(`
    <div class="modal-head">
      <h3 style="font-size:15px;font-weight:700">${fromConflict ? '+ 開啟新議題 Ticket（確認與現有工單不同）' : '+ Create Support Ticket'}</h3>
      <button class="icon-btn" onclick="cxCloseModal()">${CXIC.close}</button>
    </div>
    <form onsubmit="cxSubmitCreateTicket(event)">
      <div class="modal-body">
        <div class="field">
          <label>Subject 主題 *</label>
          <input class="input" id="nt-subject" required placeholder="例如：Stripe refund receipt mismatch" />
        </div>
        <div class="field-row">
          <div class="field">
            <label>Category</label>
            <select class="select" id="nt-cat">${CXCATEGORIES.map(c => `<option value="${cxEsc(c)}">${cxEsc(c)}</option>`).join('')}</select>
          </div>
          <div class="field">
            <label>Priority</label>
            <select class="select" id="nt-pri"><option>P1</option><option selected>P2</option><option>P3</option><option>P4</option></select>
          </div>
        </div>
        <div class="field-row">
          <div class="field" id="nt-contact-wrap">
            <label>Contact</label>
            <select class="select" id="nt-contact">${CRMXS.contacts.map(c => `<option ${c.id===presetContactId?'selected':''} value="${c.id}">${cxEsc(c.name)} (${cxEsc(c.phone)})</option>`).join('')}</select>
          </div>
          <div class="field">
            <label>Assignee</label>
            <select class="select" id="nt-owner">${CXOWNERS.map(o => `<option value="${cxEsc(o)}">${cxEsc(o)}</option>`).join('')}</select>
          </div>
        </div>
        <label style="display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--amber-soft);border:1px solid var(--amber-border);border-radius:6px;cursor:pointer;font-size:12px">
          <input type="checkbox" id="nt-orphan" onchange="document.getElementById('orphan-fields').style.display=this.checked?'flex':'none';document.getElementById('nt-contact-wrap').style.opacity=this.checked?'0.45':'1'" />
          <span><b>建立孤兒票 (is_orphan)</b> — 暫未綁定 CRM Contact</span>
        </label>
        <div id="orphan-fields" style="display:none;flex-direction:column;gap:8px;padding:10px;border:1px dashed var(--amber-border);border-radius:6px">
          <div class="field"><label>source_channel *</label><select class="select" id="nt-orphan-ch"><option>WhatsApp</option><option>Web Chat</option><option>Instagram</option><option>Facebook</option><option>Email</option></select></div>
          <div class="field"><label>orphan_reason *</label><input class="input" id="nt-orphan-reason" placeholder="例如：匿名訪客只提供訂單尾號，未核實手機" /></div>
        </div>
        <label style="display:flex;align-items:center;gap:7px;font-size:12px;cursor:pointer">
          <input type="checkbox" id="nt-complaint" />
          <span>標記為投訴工單（觸發 Open Complaint Pause 廣播護欄）</span>
        </label>
        <div class="field"><label>Description</label><textarea class="textarea" id="nt-desc" rows="2" placeholder="輸入工單詳細內容..."></textarea></div>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn btn-secondary" onclick="cxCloseModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Create Ticket</button>
      </div>
    </form>
  `);
}

function cxSubmitCreateTicket(e) {
  e.preventDefault();
  const isOrphan = document.getElementById('nt-orphan').checked;
  const orphanReason = document.getElementById('nt-orphan-reason').value.trim();
  if (isOrphan && !orphanReason) {
    cxToast('孤兒票必須填寫 orphan_reason', 'amber');
    return;
  }
  const newId = 'CASE-' + cxTodayStamp() + '-' + String(108 + CRMXS.tickets.length).padStart(4, '0');
  const tkt = {
    id: newId,
    subject: document.getElementById('nt-subject').value.trim(),
    category: document.getElementById('nt-cat').value,
    contactId: isOrphan ? '' : document.getElementById('nt-contact').value,
    orphanLabel: isOrphan ? 'Unlinked (' + document.getElementById('nt-orphan-ch').value + ')' : '',
    status: 'Open', subStatus: '',
    priority: document.getElementById('nt-pri').value,
    owner: document.getElementById('nt-owner').value,
    slaLabel: '04h 00m left', slaOverdue: false, updated: 'Just now',
    isOrphan, sourceChannel: document.getElementById('nt-orphan-ch').value, orphanReason,
    isComplaint: document.getElementById('nt-complaint').checked,
    linkedLogs: [], description: document.getElementById('nt-desc').value.trim() || '新建支援工單。'
  };
  CRMXS.tickets.unshift(tkt);
  if (!isOrphan) {
    CRMXS.timeline.unshift({
      id: 'tl-' + Date.now(), contactId: tkt.contactId, type: 'Tickets', channel: tkt.sourceChannel,
      title: `Support Ticket ${tkt.id} · Opened`, time: 'Today ' + cxNowTime(),
      body: tkt.subject, meta: { ticketId: tkt.id }, isSystem: false
    });
  }
  cxCloseModal();
  cxToast(`已建立工單 ${tkt.id}${isOrphan ? '（孤兒票）' : ''}`, 'green');
  CRMXS.route = 'cases';
  cxRender();
}

function cxOpenConflictModal(existingTicketId, contactId) {
  const existing = CRMXS.tickets.find(t => t.id === existingTicketId) || CRMXS.tickets[0];
  const c = cxGetContact(existing.contactId || contactId);
  cxOpenModal(`
    <div class="modal-head" style="background:var(--amber-soft);border-color:var(--amber-border)">
      <div style="display:flex;align-items:center;gap:8px">
        <span class="badge b-amber">HTTP 409 Conflict</span>
        <h3 style="font-size:15px;font-weight:700;color:#92400e">防重複開票護欄觸發</h3>
      </div>
      <button class="icon-btn" onclick="cxCloseModal()">${CXIC.close}</button>
    </div>
    <div class="modal-body">
      <p style="color:var(--text-2);font-size:12.5px">系統偵測到 <b>${c ? cxEsc(c.name) : '此聯絡人'}</b> 已有進行中之 Support Ticket。建議直接關聯或更新現有工單，避免重複派工及雙重計算 SLA。</p>
      <div class="section-box" style="background:#fafbfc">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
          <span class="mono-id">${cxEsc(existing.id)}</span>
          <span class="badge ${cxStatusBadgeClass(existing.status)}">${cxEsc(existing.status)}</span>
        </div>
        <div style="font-weight:700;color:var(--text);margin-bottom:3px">${cxEsc(existing.subject)}</div>
        <div class="cell-sub">Assignee: ${cxEsc(existing.owner)} · ${cxEsc(existing.slaLabel)}</div>
      </div>
    </div>
    <div class="modal-foot" style="justify-content:space-between">
      <button class="btn btn-secondary" onclick="cxOpenCreateTicketModal('${cxEsc(existing.contactId || contactId)}', true)">+ 開啟新議題 Ticket</button>
      <button class="btn btn-primary" onclick="cxCloseModal();cxOpenDrawer('ticket','${cxEsc(existing.id)}')">查看現有 Ticket</button>
    </div>
  `);
}

function cxOpenCreateDealModal() {
  cxOpenModal(`
    <div class="modal-head">
      <h3 style="font-size:15px;font-weight:700">+ Create Deal / Lead Follow-up</h3>
      <button class="icon-btn" onclick="cxCloseModal()">${CXIC.close}</button>
    </div>
    <form onsubmit="cxSubmitCreateDeal(event)">
      <div class="modal-body">
        <div class="field"><label>Deal Title *</label><input class="input" id="nd-title" required placeholder="例如：Q1 Multi-Branch Upgrade" /></div>
        <div class="field-row">
          <div class="field"><label>Contact</label><select class="select" id="nd-contact">${CRMXS.contacts.map(c => `<option value="${c.id}">${cxEsc(c.name)}</option>`).join('')}</select></div>
          <div class="field"><label>Value (HKD / $) *</label><input class="input" id="nd-val" type="number" min="100" required value="35000" /></div>
        </div>
        <div class="field-row">
          <div class="field"><label>Stage</label><select class="select" id="nd-stage">${CXSTAGES.slice(0,3).map(s => `<option value="${s}">${s}</option>`).join('')}</select></div>
          <div class="field"><label>Attribution Source</label><select class="select" id="nd-src"><option>WhatsApp Ads</option><option>IG Lead Forms</option><option>QR Code</option></select></div>
        </div>
        <div class="field-row">
          <div class="field"><label>Owner</label><select class="select" id="nd-owner">${CXOWNERS.map(o => `<option value="${cxEsc(o)}">${cxEsc(o)}</option>`).join('')}</select></div>
          <div class="field"><label>Next Action Due</label><input class="input" id="nd-due" value="Tomorrow 14:00" /></div>
        </div>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn btn-secondary" onclick="cxCloseModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Create Deal</button>
      </div>
    </form>
  `);
}

function cxSubmitCreateDeal(e) {
  e.preventDefault();
  const c = cxGetContact(document.getElementById('nd-contact').value);
  const id = 'DEAL-' + cxTodayStamp() + '-' + String(311 + CRMXS.deals.length).padStart(4, '0');
  CRMXS.deals.unshift({
    id, title: document.getElementById('nd-title').value.trim(),
    contactId: c.id, value: Number(document.getElementById('nd-val').value), prob: 50,
    stage: document.getElementById('nd-stage').value, leadScore: c.leadScore,
    source: document.getElementById('nd-src').value,
    nextAction: document.getElementById('nd-due').value.trim() || 'TBD',
    stalledDays: 0, owner: document.getElementById('nd-owner').value,
    speedToLead: '02m 10s', snapshotLocked: false, lostReason: '',
    quoteUrl: 'https://pay.crufex.com/q/' + id.slice(-4),
    aiCat: 'Product Inquiry', aiConf: 0.85, aiState: 'AI_AUTO',
    linkedLogs: ['LOG-9042'], calls: [], tasks: []
  });
  cxCloseModal();
  cxToast(`已建立商機 ${id}`, 'green');
  cxRender();
}

let PENDING_LOST_DEAL = null;
function cxOpenLostReasonModal(dealId) {
  const d = CRMXS.deals.find(x => x.id === dealId);
  if (!d) return;
  PENDING_LOST_DEAL = dealId;
  cxOpenModal(`
    <div class="modal-head" style="background:var(--red-soft);border-color:var(--red-border)">
      <h3 style="font-size:15px;font-weight:700;color:var(--red)">Stage Gate：必須填寫 Lost Reason</h3>
      <button class="icon-btn" onclick="PENDING_LOST_DEAL=null;cxCloseModal()">${CXIC.close}</button>
    </div>
    <form onsubmit="cxConfirmLostReason(event)">
      <div class="modal-body">
        <p style="font-size:12.5px;color:var(--text-2)">將商機 <b>${cxEsc(d.id)} (${cxEsc(d.title)})</b> 移至 <b>Closed-Lost</b> 前，必須選擇流失原因，否則系統將拒絕移動。</p>
        <div class="field">
          <label>Lost Reason *</label>
          <select class="select" id="lr-select" required>
            <option value="">— 請選擇原因 —</option>
            ${CXLOST_REASONS.map(r => `<option value="${cxEsc(r)}">${cxEsc(r)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>補充備註</label>
          <textarea class="textarea" id="lr-note" rows="2" placeholder="簡述流失背景或未來重啟時機..."></textarea>
        </div>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn btn-secondary" onclick="PENDING_LOST_DEAL=null;cxCloseModal();cxToast('已取消移動，卡片保持原階段')">Cancel</button>
        <button type="submit" class="btn btn-danger">確認移至 Closed-Lost</button>
      </div>
    </form>
  `);
}

function cxConfirmLostReason(e) {
  e.preventDefault();
  const reason = document.getElementById('lr-select').value;
  if (!reason || !PENDING_LOST_DEAL) return;
  const d = CRMXS.deals.find(x => x.id === PENDING_LOST_DEAL);
  if (d) {
    d.stage = 'Closed-Lost';
    d.prob = 0;
    d.stalledDays = 0;
    d.nextAction = 'Closed';
    d.lostReason = reason;
    d.snapshotLocked = true;
    cxToast(`${d.id} 已移至 Closed-Lost（原因：${reason}）`, 'amber');
  }
  PENDING_LOST_DEAL = null;
  cxCloseModal();
  cxRender();
}


function cxSetTicketStatus(id, st) {
  const t = CRMXS.tickets.find(x => x.id === id);
  if (!t) return;
  t.status = st;
  if (st === 'Resolved' || st === 'Closed') {
    t.slaOverdue = false;
    t.slaLabel = 'Met (' + st + ')';
    t.subStatus = '';
  }
  cxToast(`${t.id} 狀態已更新為 ${st}`, 'green');
  cxRender();
  cxRenderDrawer();
}
function cxSetTicketSubStatus(id, ss) {
  const t = CRMXS.tickets.find(x => x.id === id);
  if (!t) return;
  t.subStatus = ss;
  cxToast(`${t.id} Sub-status: ${ss || 'None'}`);
  cxRender();
}
function cxAddLogInternalNote(logId) {
  const input = document.getElementById('log-internal-note');
  const txt = (input?.value || '').trim();
  if (!txt) return;
  const l = CRMXS.serviceLogs.find(x => x.id === logId);
  if (!l) return;
  l.messages.push({ role: 'sys', time: cxNowTime(), text: 'Internal Note (不重置 Idle 計時): ' + txt });
  cxToast('已寫入 Internal Note — Idle 計時器維持不變', 'amber');
  cxRenderDrawer();
}
function cxVerifyLogAi(logId) {
  const l = CRMXS.serviceLogs.find(x => x.id === logId);
  if (!l) return;
  l.aiCategory = document.getElementById('log-ai-cat').value;
  l.confState = 'HUMAN_VERIFIED';
  l.aiConf = 1.00;
  cxToast(`${l.id} AI 分類已修正並標記為 HUMAN_VERIFIED`, 'green');
  cxRender();
  cxRenderDrawer();
}
function cxCreateTaskForLog(logId) {
  const l = CRMXS.serviceLogs.find(x => x.id === logId);
  if (!l) return;
  l.openTasks += 1;
  cxToast('已建立 Follow-up Task — Promise Guard 阻擋已解除！', 'green');
  cxRenderDrawer();
}
function cxCloseLogWithMsg(logId) {
  const l = CRMXS.serviceLogs.find(x => x.id === logId);
  if (!l) return;
  l.status = 'CLOSED_MANUAL';
  l.idleLabel = 'Closed ' + cxNowTime();
  l.messages.push({ role: 'out', time: cxNowTime(), text: '[Closing Msg · ' + CRMXS.drawerClosingTpl + '] 已發送結案訊息並結束本次 Session。' });
  cxToast(`${l.id} 已發送結案訊息並標記 CLOSED_MANUAL`, 'green');
  cxRender();
  cxRenderDrawer();
}

// Contact 360 mutations
function cxToggleTlExpand(id) {
  CRMXS.expandedTlIds[id] = !CRMXS.expandedTlIds[id];
  cxRender();
}
function cxAddInlineNote(contactId) {
  const inp = document.getElementById('inline-note-input');
  const txt = (inp?.value || '').trim();
  if (!txt) return;
  CRMXS.timeline.unshift({
    id: 'tl-' + Date.now(), contactId, type: 'Notes', channel: 'Internal',
    title: 'Internal Note · Samuel Lai', time: 'Today ' + cxNowTime(),
    body: txt, meta: { note: '內部備註不重置 Service Log Idle 計時' }, isSystem: false
  });
  cxToast('已新增 Internal Note 至 Service Record', 'green');
  cxRender();
}
function cxToggleOptIn(contactId, ch) {
  const c = cxGetContact(contactId);
  if (!c) return;
  c.optIn[ch] = !c.optIn[ch];
  cxToast(`${ch.toUpperCase()} Opt-in 已切換為 ${c.optIn[ch] ? 'IN' : 'OUT'}（已同步 Guardrails）`);
  cxRender();
}
function cxChangeContactOwner(contactId, owner) {
  const c = cxGetContact(contactId);
  if (!c) return;
  c.owner = owner;
  CRMXS.timeline.unshift({
    id: 'tl-' + Date.now(), contactId, type: 'System', channel: 'System',
    title: 'system · Owner Reassigned', time: 'Today ' + cxNowTime(),
    body: `Owner changed to ${owner}（不重置 Idle 計時）`, meta: {}, isSystem: true
  });
  cxToast(`已重新指派 Owner 為 ${owner}`);
  cxRender();
}
function cxChangeLifecycleStage(contactId, stage) {
  const c = cxGetContact(contactId);
  if (!c) return;
  c.lifecycle = stage;
  c.lifecycleLocked = true;
  c.lifecycleLockBy = 'Samuel Lai · Today ' + cxNowTime();
  CRMXS.timeline.unshift({
    id: 'tl-' + Date.now(), contactId, type: 'Lifecycle', channel: 'System',
    title: `Lifecycle Stage → ${stage} (Locked)`, time: 'Today ' + cxNowTime(),
    body: '手動切換觸發 Manual Override Lock，防止自動化腳本蓋過。', meta: {}, isSystem: false
  });
  cxToast(`Lifecycle 已更新為 ${stage} 並啟用 Manual Override Lock`, 'green');
  cxRender();
}
function cxToggleLifecycleLock(contactId) {
  const c = cxGetContact(contactId);
  if (!c) return;
  c.lifecycleLocked = !c.lifecycleLocked;
  c.lifecycleLockBy = c.lifecycleLocked ? 'Samuel Lai · Today ' + cxNowTime() : '';
  cxToast(c.lifecycleLocked ? '已鎖定 Manual Override Lock' : '已解除鎖定，允許自動化更新');
  cxRender();
}
function cxAddContactTag(contactId) {
  const inp = document.getElementById('new-tag-input');
  const val = (inp?.value || '').trim();
  if (!val) return;
  const c = cxGetContact(contactId);
  if (c && !c.tags.includes(val)) c.tags.push(val);
  cxRender();
}
function cxRemoveContactTag(contactId, idx) {
  const c = cxGetContact(contactId);
  if (!c) return;
  c.tags.splice(idx, 1);
  cxRender();
}
function cxSaveProfileEdits(contactId) {
  const c = cxGetContact(contactId);
  if (!c) return;
  c.name = document.getElementById('pf-name').value.trim() || c.name;
  c.phone = document.getElementById('pf-phone').value.trim() || c.phone;
  c.email = document.getElementById('pf-email').value.trim() || c.email;
  c.country = document.getElementById('pf-country').value.trim() || c.country;
  c.language = document.getElementById('pf-lang').value.trim() || c.language;
  cxToast('聯絡人資料已儲存', 'green');
  cxRender();
}
function cxAdjustPointsPrompt(contactId) {
  const c = cxGetContact(contactId);
  if (!c) return;
  cxOpenModal(`
    <div class="modal-head"><h3 style="font-size:15px;font-weight:700">Adjust Loyalty Points</h3><button class="icon-btn" onclick="cxCloseModal()">${CXIC.close}</button></div>
    <form onsubmit="event.preventDefault();const delta=Number(document.getElementById('pts-delta').value||0);const c=cxGetContact('${c.id}');c.points=Math.max(0,c.points+delta);cxCloseModal();cxToast('已調整積分 '+delta+' pts','green');cxRender();">
      <div class="modal-body">
        <div class="cell-sub">目前結餘：<b class="num">${c.points.toLocaleString()} pts</b></div>
        <div class="field"><label>調整數值（可輸入正數或負數）</label><input id="pts-delta" class="input" type="number" value="500" /></div>
      </div>
      <div class="modal-foot"><button type="button" class="btn btn-secondary" onclick="cxCloseModal()">Cancel</button><button type="submit" class="btn btn-primary">Apply</button></div>
    </form>
  `);
}

// ========== Kanban Drag & Drop + Inspector Actions ==========
let CXDRAGGING_DEAL_ID = null;
function cxKbDragStart(e, dealId) {
  CXDRAGGING_DEAL_ID = dealId;
  e.dataTransfer.setData('text/plain', dealId);
  e.dataTransfer.effectAllowed = 'move';
  setTimeout(() => e.target.classList.add('dragging'), 0);
}
function cxKbDragEnd(e) {
  e.target.classList.remove('dragging');
  document.querySelectorAll('.kb-col').forEach(col => col.classList.remove('drag-over'));
}
function cxKbDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  e.currentTarget.classList.add('drag-over');
}
function cxKbDragLeave(e) {
  e.currentTarget.classList.remove('drag-over');
}
function cxKbDrop(e, targetStage) {
  e.preventDefault();
  e.currentTarget.classList.remove('drag-over');
  const dealId = e.dataTransfer.getData('text/plain') || CXDRAGGING_DEAL_ID;
  const d = CRMXS.deals.find(x => x.id === dealId);
  if (!d || d.stage === targetStage) return;

  if (targetStage === 'Closed-Lost') {
    cxOpenLostReasonModal(d.id);
    return;
  }
  d.stage = targetStage;
  d.lostReason = '';
  if (targetStage === 'Closed-Won') {
    d.prob = 100;
    d.stalledDays = 0;
    d.nextAction = 'Completed';
    d.snapshotLocked = true;
    const c = cxGetContact(d.contactId);
    if (c) {
      c.lifecycle = 'Customer';
      CRMXS.timeline.unshift({
        id: 'tl-' + Date.now(), contactId: c.id, type: 'Deals', channel: 'System',
        title: `Deal ${d.id} · Closed-Won (${cxFmtMoney(d.value)})`, time: 'Today ' + cxNowTime(),
        body: '已升格為 Customer、踢出催單流程並鎖定歸因快照 (attribution_snapshot)。', meta: { dealId: d.id }, isSystem: false
      });
    }
    cxToast('已升格為 Customer、踢出催單流程並鎖定歸因快照', 'green');
  } else {
    d.prob = targetStage === 'Negotiation' ? 80 : targetStage === 'Quoted' ? 65 : 45;
    cxToast(`${d.id} 已移至 ${targetStage}`);
  }
  CRMXS.kbSelectedDealId = d.id;
  cxRender();
}
function cxSelectKanbanDeal(dealId) {
  CRMXS.kbSelectedDealId = dealId;
  CRMXS.kbInspectorOpen = true;
  cxRender();
}
function cxLogDealCall(dealId) {
  const d = CRMXS.deals.find(x => x.id === dealId);
  if (!d) return;
  const outcome = document.getElementById('call-outcome').value;
  const note = (document.getElementById('call-note').value || '').trim() || '無額外備註';
  d.calls.unshift({ time: 'Today ' + cxNowTime(), outcome, note, by: 'Samuel Lai' });
  d.stalledDays = 0;
  d.nextAction = outcome === '約定回電' ? 'Callback Scheduled' : 'Followed Up';
  if (d.contactId) {
    CRMXS.timeline.unshift({
      id: 'tl-' + Date.now(), contactId: d.contactId, type: 'Calls', channel: 'Phone',
      title: `Outbound Call · ${outcome}`, time: 'Today ' + cxNowTime(),
      body: `Samuel Lai (${d.id}): ${note}`, meta: { dealId: d.id }, isSystem: false
    });
  }
  cxToast(`已記錄通話（${outcome}）並自動寫入 Contact Service Record Timeline`, 'green');
  cxRender();
}
function cxVerifyDealAi(dealId) {
  const d = CRMXS.deals.find(x => x.id === dealId);
  if (!d) return;
  d.aiCat = document.getElementById('kb-ai-cat').value;
  d.aiState = 'HUMAN_VERIFIED';
  d.aiConf = 1.00;
  cxToast(`${d.id} AI 建議已標記 HUMAN_VERIFIED`, 'green');
  cxRender();
}
function cxQuickAddDealTask(dealId) {
  const d = CRMXS.deals.find(x => x.id === dealId);
  if (!d) return;
  d.tasks.push({ id: 'tk-' + Date.now(), text: 'Follow-up quote & next step confirmation', due: 'Tomorrow 11:00', done: false });
  cxToast('已新增跟進 Task，Promise Guard 阻擋已解除', 'green');
  cxRender();
  if (CRMXS.drawer && CRMXS.drawer.type === 'deal') cxRenderDrawer();
}
function cxToggleDealTask(dealId, idx) {
  const d = CRMXS.deals.find(x => x.id === dealId);
  if (!d || !d.tasks[idx]) return;
  d.tasks[idx].done = !d.tasks[idx].done;
  cxRenderDrawer();
}

// ---------- CRMX shell glue (v6 integration; not in reference) ----------
function cxNavigate(route, opts) {
  opts = opts || {};
  if (opts.contactId) CRMXS.selectedContactId = opts.contactId;
  if (opts.contactTab) CRMXS.contactTab = opts.contactTab;
  var internal = ['cases', 'logs', 'contacts', 'customers', 'contact-profile', 'deals', 'pipeline'];
  if (internal.indexOf(route) >= 0) {
    CRMXS.route = route;
    cxRender();
    var v = document.getElementById('crmx-view');
    if (v) v.scrollTop = 0;
    return;
  }
  if (window.CRFX && window.CRFX.go) window.CRFX.go(route);
}

function cxRender() {
  var viewEl = document.getElementById('crmx-view');
  if (!viewEl) return;
  var root = viewEl.closest('.crmx-root');
  var html = '';
  switch (CRMXS.route) {
    case 'cases': html = cxRenderCasesView(); break;
    case 'logs': html = cxRenderLogsView(); break;
    case 'contacts': html = cxRenderContactsListView(false); break;
    case 'customers': html = cxRenderContactsListView(true); break;
    case 'contact-profile': html = cxRenderContactProfileView(); break;
    case 'deals': html = cxRenderDealsView(); break;
    case 'pipeline': html = cxRenderPipelineView(); break;
    default: html = cxRenderContactsListView(false);
  }
  if (root) root.classList.toggle('crmx-flush', CRMXS.route === 'pipeline');
  viewEl.innerHTML = html;
}

// ---------- CRMX public mount API ----------
function cxMount(el, view, opts) {
  opts = opts || {};
  var routeMap = { contacts: 'contacts', customers: 'customers', profile: 'contact-profile', tickets: 'cases', logs: 'logs', deals: 'deals', pipeline: 'pipeline' };
  CRMXS.route = routeMap[view] || 'contacts';
  if (opts.contactId) CRMXS.selectedContactId = opts.contactId;
  el.innerHTML = '<div class="crmx-root">'
    + '<div class="crmx-view" id="crmx-view"></div>'
    + '<div class="drawer-backdrop" id="crmx-drawer-backdrop" onclick="cxCloseDrawer()"></div>'
    + '<aside class="drawer" id="crmx-drawer" aria-label="Detail Drawer"></aside>'
    + '<div class="modal-backdrop" id="crmx-modal-backdrop" onclick="if(event.target===this) cxCloseModal()"><div class="modal" id="crmx-modal-box"></div></div>'
    + '<div class="toast-wrap" id="crmx-toast-wrap"></div>'
    + '</div>';
  cxRender();
}

window.CRMX = { mount: cxMount, S: CRMXS, render: cxRender, navigate: cxNavigate };

document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  if (document.getElementById('crmx-modal-backdrop')) cxCloseModal();
  if (document.getElementById('crmx-drawer')) cxCloseDrawer();
});
