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
  expandFull: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  paperclip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>',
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
    label: 'STANDARD_RESOLVED (Resolved)',
    body: '多謝你聯絡 CRFX！今次查詢已經處理妥當。如有其他需要歡迎隨時再搵我哋。'
  },
  FOLLOW_UP_PROMISE: {
    label: 'FOLLOW_UP_PROMISE (Follow-up + Task)',
    body: '收到你嘅要求！我哋嘅同事 {{owner}} 已經安排跟進，會於承諾時間內再向你匯報最新進度。'
  },
  CALLBACK_SCHEDULED: {
    label: 'CALLBACK_SCHEDULED (Callback)',
    body: '已確認為你安排電話跟進，同事會透過 {{phone}} 與你聯絡，謝謝支持。'
  },
  QUICK_THANKS: {
    label: 'QUICK_THANKS (Quick Thanks)',
    body: '希望以上資料幫到你！如仍需協助，直接回覆呢個對話就可以。'
  }
};

const CXCURRENT_USER = 'Samuel Lai';
const CXTEAM = ['Samuel Lai', 'John Lai', 'Mia Chan', 'Karen Wong'];
const CXSLA_POLICIES = ['P1 Critical (2h Resolution)', 'P2 High (4h Resolution)', 'P3 Standard (1d Resolution)', 'P4 Low (3d Resolution)', 'VIP Dedicated (1h FRT)'];
const CXCANNED_REPLIES = [
  { label: 'Escalated to Finance', text: '多謝你通知！我哋已經將有關交易紀錄交畀財務同事即時核對，預計 2 小時內會有結果覆返你。' },
  { label: 'Submitted to Meta', text: '我哋已連同 webhook log 及截圖開立 Meta Partner Support case，收到工程師更新後會第一時間通知你。' },
  { label: 'Request Verification', text: '為保障帳戶安全，麻煩提供落單時使用嘅電話號碼或電郵地址，方便我哋即時幫你查閱訂單進度。' },
  { label: 'Confirm Resolution', text: '剛剛已確認系統回復正常，如未來仍有任何異常歡迎隨時再聯絡我哋！' }
];

const CRMXS = {
  route: 'contact-profile', // Default lands directly on SML-MUI Contact 360 matching reference screenshot
  sidebarCollapsed: false,
  selectedContactId: 'c-sml',
  selectedInboxContactId: 'c-sml',
  contactTab: 'service-record',
  contactPreset: 'neutral',
  expandedOrderIds: {},
  newTagSource: 'Manual',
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
  logSentiment: 'All',
  logHasExtra: 'All',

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

  // Ticket detail (Jira workbench) state
  jiraTicketId: '',
  jiraLogTab: 'merged',
  jiraLogQuery: '',
  jiraLogsExpanded: false,
  jiraEditingDesc: false,
  jiraDescPreview: false,
  jiraDescDraftHtml: '',
  jiraEditingFields: false,
  jiraActivityTab: 'comments',
  jiraComposerDraft: '',

  // Service Log detail (Session Workbench) state
  logViewId: 'LOG-9042',
  logTranscriptFilter: 'All',
  logTranscriptQuery: '',
  logActTab: 'notes',
  logComposerDraft: '',
  playingCallId: '',

  // Create Ticket draft + Contact Search Popup state
  createDraft: null,
  cpFilter: { name: '', phone: '', email: '', idOrTag: '' },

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
      tagSources: { 'vip': 'Manual', 'hk-retail': 'AI' },
      segments: ['HK Retail VIP', 'High Intent Q4', '30-Store Expansion'],
      orders: [
        {
          id: 'ORD-2026-8902', date: '29 Dec 2026', status: 'Processing', total: 6400, discount: 400,
          paymentMethod: 'FPS (HSBC Instant)', paymentRef: 'FPS-20261229-902', carrier: 'SF Express', trackingNo: 'SF1492803122HK',
          shippingAddr: 'Unit 1208, Harbour Centre, Tsim Sha Tsui, Kowloon',
          items: [
            { sku: 'CRFX-POS-KIT', name: 'TST POS Coexistence Kit', qty: 1, unitPrice: 5200 },
            { sku: 'CRFX-SIM-EC', name: 'Store SIM & Webhook Adapter', qty: 2, unitPrice: 800 }
          ]
        },
        {
          id: 'ORD-2026-8841', date: '24 Dec 2026', status: 'Completed', total: 8100, discount: 900,
          paymentMethod: 'Stripe · Visa •••• 4242', paymentRef: 'ch_3Q9xLmCRFX8841B', carrier: 'Digital Provisioning', trackingNo: 'AUTO-PROV-8841',
          shippingAddr: 'Digital License · HK-TST-01',
          items: [
            { sku: 'CRFX-ANN-ADDON', name: 'HK Retail Annual Add-on Pack', qty: 1, unitPrice: 7500 },
            { sku: 'CRFX-AI-5K', name: 'AI Auto-Classifier Quota (5,000 sessions)', qty: 1, unitPrice: 1500 }
          ]
        },
        {
          id: 'ORD-2026-8790', date: '10 Nov 2026', status: 'Completed', total: 12500, discount: 0,
          paymentMethod: 'Bank Transfer (HSBC)', paymentRef: 'TT-20261110-790', carrier: 'Digital Provisioning', trackingNo: 'AUTO-PROV-8790',
          shippingAddr: 'Digital License · HQ',
          items: [
            { sku: 'CRFX-WA-SEAT', name: 'WhatsApp Agent Seat Expansion', qty: 5, unitPrice: 2500 }
          ]
        }
      ],
      loyaltyHistory: [
        { date: '24 Dec 2026', event: 'Order #ORD-2026-8841 completed', delta: '+420 pts', balance: '2,450 pts', by: 'System' },
        { date: '10 Nov 2026', event: 'Order #ORD-2026-8790 completed', delta: '+625 pts', balance: '2,030 pts', by: 'System' },
        { date: '18 Oct 2026', event: 'Redeemed Priority Onboarding Credit', delta: '-500 pts', balance: '1,405 pts', by: 'Samuel Lai' }
      ],
      surveys: [
        { id: 'SRV-401', type: 'CSAT', score: '5 / 5', rating: 'positive', channel: 'WhatsApp', date: '24 Dec 2026', ref: 'LOG-9040', comment: '回應非常快，WhatsApp 同 IG 對話整合得好順暢。' },
        { id: 'SRV-388', type: 'NPS', score: '9 / 10', rating: 'promoter', channel: 'Email', date: '12 Nov 2026', ref: 'ORD-2026-8790', comment: '多店客服效率提升明顯，會推薦俾其他零售團隊。' }
      ],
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
      tagSources: { 'enterprise': 'Manual', 'fps-buyer': 'AI' },
      segments: ['Enterprise Direct', 'FPS Auto-Reconcile'],
      orders: [
        {
          id: 'ORD-2026-8910', date: '29 Dec 2026', status: 'Completed', total: 24000, discount: 1000,
          paymentMethod: 'FPS Enterprise Transfer', paymentRef: 'FPS-ENT-2910', carrier: 'Digital Provisioning', trackingNo: 'AUTO-PROV-8910',
          shippingAddr: 'Digital License · Direct',
          items: [
            { sku: 'CRFX-FPS-ENT', name: 'FPS Auto-Reconcile Enterprise Module', qty: 1, unitPrice: 25000 }
          ]
        }
      ],
      loyaltyHistory: [
        { date: '29 Dec 2026', event: 'Order #ORD-2026-8910 completed', delta: '+1,200 pts', balance: '6,120 pts', by: 'System' }
      ],
      surveys: [
        { id: 'SRV-399', type: 'CSAT', score: '5 / 5', rating: 'positive', channel: 'WhatsApp', date: '29 Dec 2026', ref: 'LOG-9039', comment: 'FPS 對帳流程快好多，財務同事非常滿意。' }
      ],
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
      tagSources: { 'coexistence': 'AI', 'meta-api': 'Manual' },
      segments: ['Coexistence Partner', 'Meta API'],
      orders: [
        {
          id: 'ORD-2026-8812', date: '18 Dec 2026', status: 'Completed', total: 18000, discount: 0,
          paymentMethod: 'Bank Transfer', paymentRef: 'TT-20261218-812', carrier: 'Digital Provisioning', trackingNo: 'AUTO-PROV-8812',
          shippingAddr: 'HK HQ · Digital Provisioning',
          items: [
            { sku: 'CRFX-META-COEX', name: 'Meta Coexistence Onboarding Pack', qty: 1, unitPrice: 18000 }
          ]
        }
      ],
      loyaltyHistory: [
        { date: '18 Dec 2026', event: 'Partner renewal bonus', delta: '+900 pts', balance: '1,800 pts', by: 'System' }
      ],
      surveys: [
        { id: 'SRV-392', type: 'CSAT', score: '4 / 5', rating: 'positive', channel: 'WhatsApp', date: '18 Dec 2026', ref: 'LOG-9041', comment: 'Coexistence setup 整體順利，期待 Meta case 盡快結案。' }
      ],
      firstTouch: { channel: 'WhatsApp Ads', sourceRef: 'WA_META_PARTNER', campaign: 'Meta Coexistence Launch', adId: 'AD-9711022', at: '19 Sep 2026 10:11' },
      lastTouch: { channel: 'WhatsApp Ads', sourceRef: 'WA_META_PARTNER_V2', campaign: 'Coexistence Migration Q4', adId: 'AD-9930118', at: '31 Dec 2026 10:02' }
    },
    {
      id: 'c-qa', initials: 'SL', name: 'Samuel Lai (Sandbox)', code: '—15550107998', tier: 'Sandbox',
      lifecycle: 'Qualified', lifecycleLocked: false, lifecycleLockBy: '',
      owner: 'Mia Chan', phone: '+1 555-010-7998', email: 'slai.qa@crufex.com', country: 'United States',
      language: 'English', birthday: '—', gender: '—', joined: '01 Dec 2026', store: 'QA Allowlist',
      ltv: 0, yoy: '—', aov: 0, ordersCompleted: 0, ordersProcessing: 0, ordersCancelled: 0,
      points: 0, lastOrderDate: '—', csat: '4.7 / 5.0', nps: '+55', leadScore: 64,
      channels: { wa: '+1 555-010-7998', fb: '', ig: '', email: 'slai.qa@crufex.com', sms: '+1 555-010-7998' },
      optIn: { wa: true, email: true, sms: true, ig: false },
      freqCapOk: true,
      tags: ['qa-test', 'allowlist'],
      tagSources: { 'qa-test': 'Manual', 'allowlist': 'Manual' },
      segments: ['QA Allowlist', 'Support Only'],
      orders: [],
      loyaltyHistory: [],
      surveys: [
        { id: 'SRV-375', type: 'CSAT', score: '5 / 5', rating: 'positive', channel: 'Email', date: '28 Dec 2026', ref: 'LOG-9034', comment: 'Sandbox allowlist test passed cleanly.' }
      ],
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
      tagSources: { 'vip': 'Manual', 'multi-store': 'AI', 'hk-retail': 'AI' },
      segments: ['HK Retail VIP', 'Multi-Store HK'],
      orders: [
        {
          id: 'ORD-2026-8890', date: '27 Dec 2026', status: 'Processing', total: 42000, discount: 2000,
          paymentMethod: 'Corporate Cheque / Bank', paymentRef: 'PO-HRG-2026-19', carrier: 'SF Express', trackingNo: 'SF1492801190HK',
          shippingAddr: '18/F Harbour Plaza, Causeway Bay, Hong Kong',
          items: [
            { sku: 'CRFX-POS-SYNC', name: 'Multi-Store POS Sync License (Annual)', qty: 10, unitPrice: 4400 }
          ]
        }
      ],
      loyaltyHistory: [
        { date: '27 Dec 2026', event: 'Multi-store tier bonus', delta: '+1,500 pts', balance: '8,900 pts', by: 'System' }
      ],
      surveys: [
        { id: 'SRV-394', type: 'NPS', score: '8 / 10', rating: 'passive', channel: 'WhatsApp', date: '26 Dec 2026', ref: 'LOG-9037', comment: '機能好齊全，希望 Broadcast 頻率提醒更早彈出。' }
      ],
      firstTouch: { channel: 'IG Lead Forms', sourceRef: 'IG_LEAD_MULTISTORE', campaign: 'Multi-Store POS Sync', adId: 'AD-8829104', at: '11 Jan 2026 14:15' },
      lastTouch: { channel: 'WhatsApp Ads', sourceRef: 'WA_CTWA_UPGRADE', campaign: 'Enterprise Annual Renewal', adId: 'AD-9942001', at: '30 Dec 2026 11:30' }
    }
  ],

  tickets: [
    {
      id: 'CASE-20261231-0105', mode: 'support',
      subject: 'VIP refund escalation — duplicate charge complaint', category: 'Refund / Complaint',
      contactId: 'c-sml', status: 'Open', subStatus: 'Escalated', priority: 'P1',
      creator: 'Mia Chan', createdAt: '31 Dec 2026 09:59', owner: 'Samuel Lai',
      watchers: ['Samuel Lai', 'John Lai', 'Karen Wong'],
      slaPolicy: 'VIP Dedicated (1h FRT)', dueDate: '2026-12-31 12:00', slaPaused: false,
      slaLabel: 'Overdue 18m', slaOverdue: true, updated: 'Today 10:02',
      isOrphan: false, sourceChannel: 'WhatsApp', orphanReason: '', isComplaint: true,
      linkedLogs: ['LOG-9042', 'LOG-9038'], linkedDeals: ['DEAL-20261229-0301'],
      customFields: { orderId: 'ORD-2026-8841', paymentRef: 'ch_3Q9xLmCRFX8841A/B', storeCode: 'HK-TST-01', affectedChannel: 'WhatsApp + Stripe', customNote: 'VIP 擬下週加購 30 間分店方案，需優先安撫並確保 2 小時內退回預授權。' },
      description: '客戶 SML-MUI 反映 24 Dec 2026 尖沙咀分店訂單 ORD-2026-8841 喺銀行月結單出現兩次 HK$8,100 扣款（ch_3Q9xLmCRFX8841A 及 B）。\n\n排查重點：\n• Stripe Dashboard 顯示第一筆為 pending authorization，第二筆為 captured\n• 已觸發 Open Complaint Pause 護欄，系統自動暫停對 SML-MUI 發送促銷廣播\n• 需聯絡 @John Lai 核對財務退回紀錄，並附上正式截圖回覆客戶',
      attachments: [
        { id: 'att-1', name: 'stripe_double_charge.png', type: 'image', size: '248 KB', uploadedBy: 'Mia Chan', at: 'Today 10:01', url: cxMakeReceiptSvg('Stripe Charge Evidence', 'ORD-2026-8841 · HK$8,100 x2', 'Auth #A: Pending | Auth #B: Captured', '#dc2626') },
        { id: 'att-2', name: 'invoice_INV-2026-441.pdf', type: 'pdf', size: '412 KB', uploadedBy: 'SML-MUI (Email)', at: 'Yesterday 14:05', url: '' }
      ],
      comments: [
        { id: 'cm-1', author: 'Mia Chan', time: 'Today 10:00', text: 'Hi SML-MUI，已經收到你傳嚟嘅銀行截圖同 Invoice #INV-2026-441，我哋正同財務核實重複預授權紀錄，預計 2 小時內覆返你。' },
        { id: 'cm-2', author: 'Samuel Lai', time: 'Today 10:08', text: '剛確認 Stripe 第二筆係重複 authorization hold，並非正式入帳，我哋已提交即時釋放申請。' }
      ],
      remarks: [
        { id: 'rm-1', author: 'Samuel Lai', time: 'Today 10:03', text: '@John Lai 麻煩幫手喺 HSBC Portal 對返今日 Stripe Payout 有無收到兩筆 $8,100。呢位係 VIP 準備簽 $52k 30-store bundle！' },
        { id: 'rm-2', author: 'John Lai', time: 'Today 10:11', text: 'Check 咗，HSBC 只收到一筆 $8,100（12/24 19:22）。另一筆應該係銀行 3D-Secure timeout 造成嘅預授權，已叫 @Karen Wong 出正式 void letter。' }
      ],
      history: [
        { actor: 'Samuel Lai', time: 'Today 10:08', text: '新增客戶可見回覆 Comment（已確認 Stripe 重複預授權）' },
        { actor: 'John Lai', time: 'Today 10:05', text: '新增內部備註 Internal Remark · 已核對 HSBC Payout' },
        { actor: 'System', time: 'Today 10:02', text: 'Complaint Flag 啟用 → 觸發 Open Complaint Pause 廣播暫停護欄' },
        { actor: 'Mia Chan', time: 'Today 09:59', text: '建立工單 CASE-20261231-0105 · Priority 設為 P1 · 指派給 Samuel Lai' }
      ]
    },
    {
      id: 'CASE-20261231-0104', mode: 'support',
      subject: 'Coexistence Meta case follow-up', category: 'Meta Coexistence',
      contactId: 'c-crfx', status: 'In Progress', subStatus: 'Waiting Internal', priority: 'P1',
      creator: 'Samuel Lai', createdAt: '30 Dec 2026 16:40', owner: 'Samuel Lai',
      watchers: ['Samuel Lai', 'Mia Chan'],
      slaPolicy: 'P1 Critical (2h Resolution)', dueDate: '2026-12-31 11:00', slaPaused: false,
      slaLabel: 'Overdue 42m', slaOverdue: true, updated: 'Today 10:15',
      isOrphan: false, sourceChannel: 'WhatsApp', orphanReason: '', isComplaint: false,
      linkedLogs: ['LOG-9041', 'LOG-9037'], linkedDeals: ['DEAL-20261230-0302'],
      customFields: { orderId: 'ONB-META-77821', paymentRef: 'N/A (Partner Case)', storeCode: 'HK-HQ-00', affectedChannel: 'WhatsApp Cloud API', customNote: 'Meta Partner Support ticket #META-77821 等待 L2 webhook trace 回覆。' },
      description: 'Crufex HK 進行 WhatsApp Business App Coexistence onboarding 時，狀態停留於 "Pending Meta Verification" 超過 18 小時。\n\n• 受影響 WABA ID：1048829103821\n• Test number 正常收發，但生產號碼歷史訊息 echo webhook 延遲 4–6 分鐘\n• 需追蹤 Meta Partner case #META-77821 並匯出 webhook_timeout.log',
      attachments: [
        { id: 'att-3', name: 'meta_webhook_timeout.log', type: 'log', size: '86 KB', uploadedBy: 'Samuel Lai', at: 'Today 09:38', url: '' },
        { id: 'att-4', name: 'coexistence_pending_ui.png', type: 'image', size: '194 KB', uploadedBy: 'Crufex HK', at: 'Today 09:31', url: cxMakeReceiptSvg('Meta Coexistence Status', 'WABA: 1048829103821', 'Status: PENDING_META_SYNC (18h+)', '#d97706') }
      ],
      comments: [
        { id: 'cm-3', author: 'Samuel Lai', time: 'Today 09:35', text: '已將最新 webhook log 上傳至 Meta Partner Support #META-77821，暫時請保持 Business App 在線切勿重新登出。' },
        { id: 'cm-4', author: 'Samuel Lai', time: 'Today 10:15', text: 'Meta 工程師回覆正檢視 message_echoes 訂閱權限，有新進展會即時同步。' }
      ],
      remarks: [
        { id: 'rm-3', author: 'Mia Chan', time: 'Today 09:48', text: '我重試咗 webhook endpoint 3 次，Cloud API 200 OK，但 echo payload 喺 Meta 嗰邊排隊約 280 秒。' },
        { id: 'rm-4', author: 'Samuel Lai', time: 'Today 10:12', text: '@Mia Chan 如果下晝 2 點未清，我直接開 Zoom 同 Meta Technical Account Manager 追進度。' }
      ],
      history: [
        { actor: 'Samuel Lai', time: 'Today 10:15', text: '更新 Status: Open → In Progress · Sub-status: Waiting Internal' },
        { actor: 'Samuel Lai', time: 'Today 09:38', text: '新增附件 meta_webhook_timeout.log (86 KB)' },
        { actor: 'Samuel Lai', time: '30 Dec 16:40', text: '建立工單 CASE-20261231-0104（關聯 DEAL-20261230-0302）' }
      ]
    },
    {
      id: 'CASE-20261230-0103', mode: 'support',
      subject: 'FPS payment dispatch check', category: 'Payment / FPS',
      contactId: 'c-miu', status: 'Waiting Customer', subStatus: 'Waiting Customer', priority: 'P2',
      creator: 'John Lai', createdAt: '30 Dec 2026 16:25', owner: 'John Lai',
      watchers: ['John Lai', 'Karen Wong'],
      slaPolicy: 'P2 High (4h Resolution)', dueDate: '2026-12-31 15:00', slaPaused: true,
      slaLabel: '01h 48m left', slaOverdue: false, updated: 'Yesterday',
      isOrphan: false, sourceChannel: 'WhatsApp', orphanReason: '', isComplaint: false,
      linkedLogs: ['LOG-9039'], linkedDeals: ['DEAL-20261228-0304'],
      customFields: { orderId: 'ORD-2026-8920', paymentRef: 'FPS-261230-88', storeCode: 'HK-CWB-03', affectedChannel: 'WhatsApp + FPS', customNote: '已暫停 SLA 計時，等待客戶補發完整 Reference 編號截圖。' },
      description: 'Samuel Miu 已透過轉數快 FPS 支付 HK$68,000 企業年費（對應商機 DEAL-20261228-0304），但所附截圖裁走咗 FPS Reference No. 最後 4 位數字，財務未能自動配對。',
      attachments: [
        { id: 'att-5', name: 'fps_receipt.png', type: 'image', size: '310 KB', uploadedBy: 'Samuel Miu', at: 'Yesterday 16:21', url: cxMakeReceiptSvg('FPS Transfer Receipt', 'Amount: HK$68,000.00', 'Ref: FPS-261230-XXXX (Cropped)', '#16a34a') }
      ],
      comments: [
        { id: 'cm-5', author: 'John Lai', time: 'Yesterday 16:28', text: 'Samuel 你好！財務收到金額通知，麻煩補一張顯示完整 FPS Reference 編號嘅截圖方便我哋即時安排開通。' }
      ],
      remarks: [
        { id: 'rm-5', author: 'Karen Wong', time: 'Yesterday 16:40', text: '銀行戶口已見 HK$68,000 入帳但無註明 Invoice 號碼，等客戶補圖核對即可放行。' },
        { id: 'rm-6', author: 'John Lai', time: 'Yesterday 16:42', text: '已將 Sub-status 轉為 Waiting Customer，SLA 自動進入 Paused 狀態。' }
      ],
      history: [
        { actor: 'John Lai', time: 'Yesterday 16:42', text: 'SLA 狀態：Active → Paused（Waiting Customer 補充 FPS 截圖）' },
        { actor: 'John Lai', time: 'Yesterday 16:28', text: '新增附件 fps_receipt.png (310 KB)' },
        { actor: 'John Lai', time: 'Yesterday 16:25', text: '建立工單 CASE-20261230-0103 · 指派給 John Lai' }
      ]
    },
    {
      id: 'CASE-20261228-0102', mode: 'support',
      subject: 'Template allowlist test (#131030)', category: 'Template Allowlist',
      contactId: 'c-qa', status: 'Resolved', subStatus: '', priority: 'P3',
      creator: 'Samuel Lai', createdAt: '28 Dec 2026 10:06', owner: 'Samuel Lai',
      watchers: ['Samuel Lai', 'Mia Chan'],
      slaPolicy: 'P3 Standard (1d Resolution)', dueDate: '2026-12-29 10:00', slaPaused: false,
      slaLabel: 'Met (14m FRT)', slaOverdue: false, updated: '28 Dec',
      isOrphan: false, sourceChannel: 'WhatsApp', orphanReason: '', isComplaint: false,
      linkedLogs: ['LOG-9034'], linkedDeals: [],
      customFields: { orderId: 'QA-DB11-20261228', paymentRef: 'SANDBOX-FREE', storeCode: 'QA-US-TEST', affectedChannel: 'WhatsApp Sandbox', customNote: '已驗證 +1 555-010-7998 白名單並清除 #131030 錯誤。' },
      description: 'QA DB11 retest 20261228：Sandbox 號碼 +1 555-010-7998 發送測試範本時返回錯誤碼 #131030（Recipient phone number not in allowed list）。已重新加入 Meta Developer Console 白名單並通過端到端測試。',
      attachments: [
        { id: 'att-6', name: 'allowlist_131030_trace.json', type: 'log', size: '18 KB', uploadedBy: 'Samuel Lai', at: '28 Dec 10:12', url: '' }
      ],
      comments: [
        { id: 'cm-6', author: 'Samuel Lai', time: '28 Dec 10:19', text: 'Sandbox 號碼已完成白名單更新並收到測試回覆，Broadcast QA DB11 retest 正常送達。' }
      ],
      remarks: [
        { id: 'rm-7', author: 'Mia Chan', time: '28 Dec 10:22', text: 'Double check 過 Webhook Delivery Status: 12/12 Delivered，可以安心標記 Resolved。' }
      ],
      history: [
        { actor: 'Samuel Lai', time: '28 Dec 10:24', text: '更新 Status: In Progress → Resolved（SLA 達成）' },
        { actor: 'Samuel Lai', time: '28 Dec 10:12', text: '新增附件 allowlist_131030_trace.json (18 KB)' },
        { actor: 'Samuel Lai', time: '28 Dec 10:06', text: '建立工單 CASE-20261228-0102' }
      ]
    },
    {
      id: 'CASE-20261230-0106', mode: 'support',
      subject: 'Unlinked phone inquiry — missing CRM contact', category: 'Order Dispatch',
      contactId: '', orphanLabel: '+852 9111 1111 (Unknown)',
      status: 'Open', subStatus: 'On Hold', priority: 'P3',
      creator: 'Mia Chan', createdAt: '31 Dec 2026 08:40', owner: 'Mia Chan',
      watchers: ['Mia Chan', 'John Lai'],
      slaPolicy: 'P3 Standard (1d Resolution)', dueDate: '2026-12-31 18:00', slaPaused: false,
      slaLabel: '03h 15m left', slaOverdue: false, updated: 'Today 08:40',
      isOrphan: true, sourceChannel: 'Web Chat', orphanReason: '匿名訪客只提供訂單尾號 8842，未驗證手機或電郵身份', isComplaint: false,
      linkedLogs: ['LOG-9036'], linkedDeals: [],
      customFields: { orderId: 'ORD-????-8842', paymentRef: 'PENDING_VERIFY', storeCode: 'UNKNOWN', affectedChannel: 'Web Chat Widget', customNote: '未關聯工單需先核實身份再合併至正式 Contact。' },
      description: 'Web Chat 匿名訪客（聲稱電話 +852 9111 1111）查詢訂單尾號 8842 送貨時間，因未能核對 CRM 紀錄，按規定以未關聯工單 `is_orphan = true` 開立並暫停揭露任何個人或地址資訊。',
      attachments: [
        { id: 'att-7', name: 'webchat_session_8842.png', type: 'image', size: '126 KB', uploadedBy: 'Mia Chan', at: 'Today 08:41', url: cxMakeReceiptSvg('Unlinked Web Chat Capture', 'Claimed Phone: +852 9111 1111', 'Order Suffix: 8842 (Unverified)', '#7c3aed') }
      ],
      comments: [
        { id: 'cm-7', author: 'Mia Chan', time: 'Today 08:45', text: '您好！為保障個人資料安全，請提供下單電郵或完整訂單編號，核實後我們立即為您跟進物流進度。' }
      ],
      remarks: [
        { id: 'rm-8', author: 'Mia Chan', time: 'Today 08:46', text: '已查 ERP 有兩張尾號 8842 訂單，切勿未驗證前直接講送貨地址。' },
        { id: 'rm-9', author: 'John Lai', time: 'Today 09:05', text: '@Mia Chan 若 24 小時內未回覆驗證，可自動標記 Closed-Unverified。' }
      ],
      history: [
        { actor: 'Mia Chan', time: 'Today 08:41', text: '新增附件 webchat_session_8842.png (126 KB)' },
        { actor: 'Mia Chan', time: 'Today 08:40', text: 'No matching contacts，已Create as unlinked CASE-20261230-0106 (is_orphan=true · Web Chat)' }
      ]
    },
    {
      id: 'CASE-20261229-0107', mode: 'support',
      subject: 'Multi-store webhook timeout retry alert', category: 'API Webhook',
      contactId: 'c-hrg', status: 'Closed', subStatus: '', priority: 'P4',
      creator: 'Mia Chan', createdAt: '29 Dec 2026 17:04', owner: 'Mia Chan',
      watchers: ['Mia Chan', 'Samuel Lai'],
      slaPolicy: 'P4 Low (3d Resolution)', dueDate: '2026-12-30 17:00', slaPaused: false,
      slaLabel: 'Met (09m FRT)', slaOverdue: false, updated: '29 Dec',
      isOrphan: false, sourceChannel: 'Email', orphanReason: '', isComplaint: false,
      linkedLogs: ['LOG-9035'], linkedDeals: ['DEAL-20261224-0306'],
      customFields: { orderId: 'POS-SYNC-BATCH-19', paymentRef: 'N/A', storeCode: 'HK-MULTI-09', affectedChannel: 'Email + Webhook API', customNote: '已驗證死信隊列零遺失，並完成 9 間分店對帳。' },
      description: 'Harbour Retail Group IT 團隊通報 29 Dec 17:00 期間訂單同步 webhook 出現間歇性 HTTP 504 timeout。\n\n排查結果：上游 gateway 短暫重啟 45 秒，CRFX Exponential Backoff retry queue 已自動補發全部 14 個事件，無訂單遺失。',
      attachments: [
        { id: 'att-8', name: 'harbour_pos_retry.log', type: 'log', size: '54 KB', uploadedBy: 'Mia Chan', at: '29 Dec 17:18', url: '' }
      ],
      comments: [
        { id: 'cm-8', author: 'Mia Chan', time: '29 Dec 17:11', text: '確認所有 14 個 retry events 已全部返回 200 OK，9 間分店訂單總數對齊無誤。' },
        { id: 'cm-9', author: 'Harbour Retail IT', time: '29 Dec 17:29', text: 'Confirmed on our side as well, thanks for the quick RCA!' }
      ],
      remarks: [
        { id: 'rm-10', author: 'Samuel Lai', time: '29 Dec 17:32', text: '已順手將呢個 RCA 加入續約商機 DEAL-20261224-0306 備註，展現我哋 Retry 穩定性。' }
      ],
      history: [
        { actor: 'Mia Chan', time: '29 Dec 17:35', text: '更新 Status: Resolved → Closed（客戶確認完成）' },
        { actor: 'Mia Chan', time: '29 Dec 17:18', text: '新增附件 harbour_pos_retry.log (54 KB)' },
        { actor: 'Mia Chan', time: '29 Dec 17:04', text: '建立工單 CASE-20261229-0107' }
      ]
    }
  ],

  serviceLogs: [
    {
      id: 'LOG-9042', contactId: 'c-sml', channel: 'WhatsApp',
      inboundAt: 'Today 09:58', pickupAt: 'Today 09:58', frtAt: 'Today 10:00',
      lastActivityAt: 'Today 10:16', closedAt: '', idleLabel: 'Idle 14m left',
      totalDuration: '18m 22s', frt: '02m 14s', status: 'IDLE_WARNING',
      window24h: { open: true, label: 'Open', remaining: '23h 42m left' },
      pickedUpBy: 'Samuel Lai', assignee: 'Samuel Lai',
      assignmentHistory: [
        { actor: 'System', time: 'Today 09:58', text: 'Auto-assigned to Samuel Lai (Round-Robin · VIP Queue)' },
        { actor: 'Mia Chan', time: 'Today 09:59', text: 'Joined as Watcher & linked P1 ticket CASE-20261231-0105' },
        { actor: 'John Lai', time: 'Today 10:06', text: 'Finance verification note added (no Idle reset)' }
      ],
      aiCategory: 'Refund / Complaint', aiConf: 0.91, confState: 'AI_AUTO',
      aiSentiment: 'Escalation Risk',
      sentimentNote: '客戶由焦急質疑重複扣款 → 10:08 收到釋放預授權回覆後明顯緩和，但仍關注下週 30 間分店採購。',
      detectedLang: 'Cantonese / English',
      keyTopics: ['Duplicate Charge', 'Stripe Pre-Auth', 'VIP Renewal', 'ORD-2026-8841'],
      linkedTickets: ['CASE-20261231-0105'], linkedDeals: ['DEAL-20261229-0301'],
      openTasks: 0,
      calls: [
        { id: 'CALL-4201', direction: 'Inbound', status: 'Missed', at: '10:02', duration: '00m 00s', agent: 'Samuel Lai', summary: '客戶於等候財務核對期間撥入，系統轉至語音信箱並發出即時回電提示。', recordingName: '' },
        { id: 'CALL-4202', direction: 'Outbound', status: 'Answered', at: '10:09', duration: '04m 18s', agent: 'Samuel Lai', summary: '口頭確認 Stripe 預授權將於 1–2 工作日自動釋放，客戶確認無需即時取消下週訂單。', recordingName: 'call_4202_sml_refund.mp3' }
      ],
      internalNotes: [
        { id: 'ln-1', author: 'Mia Chan', time: 'Today 09:59', text: '已開立 P1 投訴工單 CASE-20261231-0105，觸發 Open Complaint Pause 護欄（此內部 Note 不重置 Idle 計時）' },
        { id: 'ln-2', author: 'John Lai', time: 'Today 10:06', text: '@Samuel Lai HSBC Payout 確認只有一筆 $8,100 入帳，另一筆預授權已提交釋放申請。' }
      ],
      comments: [
        { id: 'lc-1', author: 'Samuel Lai', time: 'Today 10:14', text: '已電聯 SML-MUI 解釋預授權釋放時程，客戶滿意處理進度，承諾明早再覆確認結單狀態。' }
      ],
      messages: [
        { role: 'in', sender: 'SML-MUI', time: '09:58', text: 'Welcome and congratulations!! This message confirms our sandbox reply — 另外想查返我 24 號張單 ORD-2026-8841 係咪扣咗兩次錢？' },
        { role: 'sys', sender: 'System', time: '09:58', text: 'Session opened · Picked up by Samuel Lai (Round-Robin · VIP Queue) · 24h Window OPEN' },
        { role: 'in', sender: 'SML-MUI', time: '09:59', text: '銀行 SMS 彈咗兩次 HK$8,100，可唔可以幫我確認下？', attachment: 'stripe_double_charge.png' },
        { role: 'internal', sender: 'Mia Chan', time: '09:59', text: '已開立 P1 投訴工單 CASE-20261231-0105，觸發 Open Complaint Pause 護欄（此內部 Note 不重置 Idle 計時）' },
        { role: 'out', sender: 'Samuel Lai', time: '10:00', read: true, text: 'Received SML-MUI! 我哋即刻幫你對返銀行同 Stripe 紀錄，有結果第一時間通知你。' },
        { role: 'in', sender: 'SML-MUI', time: '10:01', text: '好呀，唔該儘快覆我，下星期仲想加購 30 間分店套餐，唔想呢單影響財務審批。' },
        { role: 'call', callId: 'CALL-4201', time: '10:02' },
        { role: 'out', sender: 'Samuel Lai', time: '10:04', read: true, text: '明白晒！剛剛喺 Stripe 睇到第一筆係 Pending Pre-Authorization，我已叫財務部即時核實入帳紀錄。' },
        { role: 'internal', sender: 'John Lai', time: '10:06', text: 'HSBC Payout 確認只有一筆 $8,100，另一筆會自動 release（內部備註不重置 Idle 計時）' },
        { role: 'out', sender: 'Samuel Lai', time: '10:08', read: true, text: '好消息：財務已確認只收到一筆正式入帳，另一筆預授權已提交即時釋放申請，一般 1–2 個工作日於銀行結單消失。' },
        { role: 'call', callId: 'CALL-4202', time: '10:09' },
        { role: 'in', sender: 'SML-MUI', time: '10:15', text: '收到！頭先電話講得好清楚，多謝你哋即刻跟進 👍' },
        { role: 'out', sender: 'Samuel Lai', time: '10:16', read: false, text: '唔客氣！我明早會再幫你 double check 釋放進度。' }
      ]
    },
    {
      id: 'LOG-9041', contactId: 'c-crfx', channel: 'WhatsApp',
      inboundAt: 'Today 09:30', pickupAt: 'Today 09:31', frtAt: 'Today 09:35',
      lastActivityAt: 'Today 10:15', closedAt: '', idleLabel: 'Idle 26m left',
      totalDuration: '45m 08s', frt: '04m 40s', status: 'ACTIVE',
      window24h: { open: true, label: 'Open', remaining: '23h 14m left' },
      pickedUpBy: 'Samuel Lai', assignee: 'Samuel Lai',
      assignmentHistory: [
        { actor: 'System', time: 'Today 09:30', text: 'Routed to Tech Support Queue (Coexistence tag)' },
        { actor: 'Samuel Lai', time: 'Today 09:31', text: 'Picked up session manually from Inbox' }
      ],
      aiCategory: 'Meta Coexistence', aiConf: 0.87, confState: 'AI_AUTO',
      aiSentiment: 'Frustrated',
      sentimentNote: '連續兩日同步卡喺 pending meta 令客戶感困擾，但經勸喻勿 logout 後已配合等候。',
      detectedLang: 'Cantonese / English',
      keyTopics: ['Coexistence Sync', 'Meta Partner Support', 'Webhook Queue'],
      linkedTickets: ['CASE-20261231-0104'], linkedDeals: ['DEAL-20261230-0302'],
      openTasks: 1,
      calls: [
        { id: 'CALL-4101', direction: 'Outbound', status: 'Answered', at: '09:50', duration: '06m 42s', agent: 'Samuel Lai', summary: '與 Crufex HK 技術負責人 screen-share 核對 Business Suite 權限與 webhook retry 狀態。', recordingName: 'call_4101_crfx_meta.mp3' }
      ],
      internalNotes: [
        { id: 'ln-3', author: 'Mia Chan', time: 'Today 09:48', text: 'Webhook endpoint 測試 200 OK，但 message_echoes queue 有約 280s 延遲（不重置 Idle 計時）' }
      ],
      comments: [
        { id: 'lc-2', author: 'Samuel Lai', time: 'Today 10:16', text: '已向 Meta Partner Support #META-77821 補交 HAR log，等待下午工程團隊回覆。' }
      ],
      messages: [
        { role: 'in', sender: 'Crufex HK', time: '09:30', text: 'Morning team! Coexistence sync 今朝又停咗喺 pending meta，可以幫我睇吓 status 嗎？' },
        { role: 'sys', sender: 'System', time: '09:31', text: 'Picked up by Samuel Lai · SLA timer started' },
        { role: 'in', sender: 'Crufex HK', time: '09:31', text: '附上一張 Business Suite 截圖畀你哋睇。', attachment: 'coexistence_pending_ui.png' },
        { role: 'sys', sender: 'System', time: '09:32', text: 'Linked to open case CASE-20261231-0104 · SLA Overdue Alert active' },
        { role: 'out', sender: 'Samuel Lai', time: '09:35', read: true, text: '收到！已開立 CASE-20261231-0104 並連同截圖提交畀 Meta Partner Support #META-77821。' },
        { role: 'in', sender: 'Crufex HK', time: '09:36', text: '我哋需唔需要重新 scan QR code 或者 logout Business App？' },
        { role: 'out', sender: 'Samuel Lai', time: '09:37', read: true, text: '千萬唔好 logout！保持在線就可以避免觸發冷卻鎖定。' },
        { role: 'internal', sender: 'Mia Chan', time: '09:48', text: 'Webhook endpoint 測試 200 OK，但 message_echoes queue 有約 280s 延遲（不重置 Idle 計時）', attachment: 'meta_webhook_timeout.log' },
        { role: 'call', callId: 'CALL-4101', time: '09:50' },
        { role: 'out', sender: 'Samuel Lai', time: '10:15', read: true, text: 'Meta 工程師回覆正檢查訂閱權限，預期下晝會有進一步消息，我會繼續追緊。' }
      ]
    },
    {
      id: 'LOG-9040', contactId: 'c-sml', channel: 'Instagram',
      inboundAt: 'Today 09:12', pickupAt: 'Today 09:13', frtAt: 'Today 09:14',
      lastActivityAt: 'Today 09:18', closedAt: 'Today 09:45', idleLabel: 'Closed 09:45',
      totalDuration: '33m 00s', frt: '01m 52s', status: 'CLOSED_IDLE',
      window24h: { open: true, label: 'Open', remaining: '22h 50m left' },
      pickedUpBy: 'Samuel Lai', assignee: 'Samuel Lai',
      assignmentHistory: [
        { actor: 'System', time: 'Today 09:12', text: 'IG DM received from Winter Catalog ad' },
        { actor: 'Samuel Lai', time: 'Today 09:13', text: 'Picked up session from IG Queue' }
      ],
      aiCategory: 'Product Inquiry', aiConf: 0.62, confState: 'AI_LOW_CONF',
      aiSentiment: 'Positive',
      sentimentNote: '客戶對 30 間分店年費套餐及 Onboarding Workshop 表現高度興趣。',
      detectedLang: 'Cantonese / English',
      keyTopics: ['Winter Catalog', 'Annual Bundle', 'Onboarding'],
      linkedTickets: [], linkedDeals: ['DEAL-20261229-0301'],
      openTasks: 0,
      calls: [],
      internalNotes: [
        { id: 'ln-4', author: 'Samuel Lai', time: 'Today 09:19', text: 'AI 分類信心度只有 0.62，建議人工確認歸類為 VIP Pricing / Sales Inquiry。' }
      ],
      comments: [
        { id: 'lc-3', author: 'Samuel Lai', time: 'Today 09:20', text: '已將 PDF 價格表寄出至 sml@crufex.com，同步掛接商機 DEAL-20261229-0301。' }
      ],
      messages: [
        { role: 'in', sender: 'SML-MUI', time: '09:12', text: '喺 IG 睇到你哋 Winter Catalog，想問下 HK Retail 優惠幾時完？' },
        { role: 'sys', sender: 'System', time: '09:13', text: 'Picked up by Samuel Lai · Source Ref: IG_LEAD_RETAIL_Q4' },
        { role: 'out', sender: 'Samuel Lai', time: '09:14', read: true, text: 'Hi SML-MUI! 優惠做到 1 月 15 號，已將 PDF 價格表寄去 sml@crufex.com。' },
        { role: 'in', sender: 'SML-MUI', time: '09:15', text: '如果 30 間分店一齊開，有無包 Coexistence 教學？' },
        { role: 'out', sender: 'Samuel Lai', time: '09:17', read: true, text: '有呀！Annual Bundle 已包兩場專人 Onboarding Workshop 同 WhatsApp API 白名單設定。' },
        { role: 'in', sender: 'SML-MUI', time: '09:18', text: 'Sounds good，我睇完報價再 WhatsApp 你哋。' },
        { role: 'sys', sender: 'System', time: '09:45', text: 'Session CLOSED_IDLE after 27m inactivity · AI Category confidence 0.62 (AI_LOW_CONF)' }
      ]
    },
    {
      id: 'LOG-9039', contactId: 'c-miu', channel: 'WhatsApp',
      inboundAt: 'Yesterday 16:20', pickupAt: 'Yesterday 16:21', frtAt: 'Yesterday 16:23',
      lastActivityAt: 'Yesterday 16:49', closedAt: '', idleLabel: 'Idle 08m left',
      totalDuration: '29m 15s', frt: '03m 05s', status: 'IDLE_WARNING',
      window24h: { open: true, label: 'Open', remaining: '06h 18m left' },
      pickedUpBy: 'John Lai', assignee: 'John Lai',
      assignmentHistory: [
        { actor: 'System', time: 'Yesterday 16:20', text: 'Auto-routed to Billing & FPS Queue' },
        { actor: 'John Lai', time: 'Yesterday 16:21', text: 'Picked up session' },
        { actor: 'Karen Wong', time: 'Yesterday 16:30', text: 'Added Finance cross-check internal note' }
      ],
      aiCategory: 'Payment / FPS', aiConf: 0.94, confState: 'HUMAN_VERIFIED',
      aiSentiment: 'Neutral',
      sentimentNote: '客戶配合補交 FPS 完整參考編號，溝通順暢無不滿情緒。',
      detectedLang: 'Cantonese',
      keyTopics: ['FPS HK$68,000', 'Receipt Verification', 'ORD-2026-8920'],
      linkedTickets: ['CASE-20261230-0103'], linkedDeals: ['DEAL-20261228-0304'],
      openTasks: 1,
      calls: [
        { id: 'CALL-3901', direction: 'Inbound', status: 'Answered', at: '16:36', duration: '02m 55s', agent: 'John Lai', summary: '客戶確認款項由公司匯豐帳戶轉出，承諾返回公司補影完整尾號。', recordingName: 'call_3901_miu_fps.mp3' },
        { id: 'CALL-3902', direction: 'Inbound', status: 'Voicemail', at: '16:45', duration: '00m 42s', agent: 'John Lai', summary: '留言表示正搭車返回中環辦公室，15 分鐘內會補圖。', recordingName: 'vm_3902_miu_fps.mp3' }
      ],
      internalNotes: [
        { id: 'ln-5', author: 'Karen Wong', time: 'Yesterday 16:30', text: '銀行已收到 $68,000，只欠參考編號配對 Invoice ORD-2026-8920（內部 Note 不重置 Idle 計時）' }
      ],
      comments: [
        { id: 'lc-4', author: 'John Lai', time: 'Yesterday 16:50', text: '收到客戶語音留言，已設定 follow-up task 等待完整 FPS 截圖。' }
      ],
      messages: [
        { role: 'in', sender: 'Samuel Miu', time: '16:20', text: '我已經轉咗 FPS HK$68,000，請幫我核實並安排開通企業年費。' },
        { role: 'in', sender: 'Samuel Miu', time: '16:21', text: '轉數快入數紙截圖。', attachment: 'fps_receipt.png' },
        { role: 'out', sender: 'John Lai', time: '16:23', read: true, text: '收到 Samuel Miu！不過截圖底部 FPS Reference No. 有少少裁切，方便補一張完整編號截圖嗎？' },
        { role: 'internal', sender: 'Karen Wong', time: '16:30', text: '銀行已收到 $68,000，只欠參考編號配對 Invoice ORD-2026-8920（內部 Note 不重置 Idle 計時）' },
        { role: 'out', sender: 'John Lai', time: '16:32', read: true, text: '一收到完整截圖我哋財務可以 15 分鐘內放行開通！' },
        { role: 'call', callId: 'CALL-3901', time: '16:36' },
        { role: 'sys', sender: 'System', time: '16:42', text: 'Sub-status set to Waiting Customer · SLA Paused' },
        { role: 'call', callId: 'CALL-3902', time: '16:45' },
        { role: 'in', sender: 'Samuel Miu', time: '16:49', text: 'OK 我返到辦公室就叫同事影埋尾號發畀你。' }
      ]
    },
    {
      id: 'LOG-9038', contactId: 'c-sml', channel: 'Email',
      inboundAt: 'Yesterday 14:05', pickupAt: 'Yesterday 14:09', frtAt: 'Yesterday 14:16',
      lastActivityAt: 'Yesterday 14:28', closedAt: 'Yesterday 15:20', idleLabel: 'Closed 15:20',
      totalDuration: '1h 15m', frt: '11m 18s', status: 'CLOSED_MANUAL',
      window24h: { open: false, label: 'Closed', remaining: 'Email Thread Ended' },
      pickedUpBy: 'Mia Chan', assignee: 'Samuel Lai',
      assignmentHistory: [
        { actor: 'System', time: 'Yesterday 14:05', text: 'Inbound Email linked to SML-MUI' },
        { actor: 'Mia Chan', time: 'Yesterday 14:09', text: 'Picked up Email thread' },
        { actor: 'Mia Chan', time: 'Yesterday 14:35', text: 'Reassigned to Samuel Lai & merged with CASE-20261231-0105' }
      ],
      aiCategory: 'VIP Pricing', aiConf: 0.89, confState: 'AI_AUTO',
      aiSentiment: 'Frustrated',
      sentimentNote: '客戶以英文正式電郵要求盡快對帳兩筆 Visa 預授權，並提示翌日出差需同步 WhatsApp。',
      detectedLang: 'English',
      keyTopics: ['Invoice INV-2026-441', 'Corporate Visa', 'Travel Follow-up'],
      linkedTickets: ['CASE-20261231-0105'], linkedDeals: [],
      openTasks: 0,
      calls: [],
      internalNotes: [
        { id: 'ln-6', author: 'Samuel Lai', time: 'Yesterday 14:35', text: '已於今日朝早轉併至 CASE-20261231-0105 統一處理，避免重複回覆。' }
      ],
      comments: [
        { id: 'lc-5', author: 'Mia Chan', time: 'Yesterday 14:29', text: '已將客戶 WhatsApp Profile 連同此 Email thread 綁定。' }
      ],
      messages: [
        { role: 'in', sender: 'SML-MUI', time: '14:05', text: 'Attached invoice #INV-2026-441 shows two pending authorizations on our corporate Visa.', attachment: 'invoice_INV-2026-441.pdf' },
        { role: 'out', sender: 'Mia Chan', time: '14:16', read: true, text: 'Thanks for flagging — escalated to our finance team for instant reconciliation.' },
        { role: 'in', sender: 'SML-MUI', time: '14:22', text: 'Please keep me posted via WhatsApp as well since I am travelling tomorrow.' },
        { role: 'out', sender: 'Mia Chan', time: '14:28', read: true, text: 'Noted! We have linked this thread with your WhatsApp profile and VIP ticket queue.' },
        { role: 'internal', sender: 'Samuel Lai', time: '14:35', text: '已於今日朝早轉併至 CASE-20261231-0105 統一處理。' },
        { role: 'sys', sender: 'System', time: '15:20', text: 'CLOSED_MANUAL · Linked to CASE-20261231-0105' }
      ]
    },
    {
      id: 'LOG-9037', contactId: 'c-hrg', channel: 'Facebook',
      inboundAt: 'Yesterday 11:10', pickupAt: 'Yesterday 11:11', frtAt: 'Yesterday 11:12',
      lastActivityAt: 'Yesterday 11:16', closedAt: 'Yesterday 12:00', idleLabel: 'Closed 12:00',
      totalDuration: '50m 00s', frt: '02m 30s', status: 'CLOSED_IDLE',
      window24h: { open: false, label: 'Closed', remaining: '24h Window Expired' },
      pickedUpBy: 'Mia Chan', assignee: 'Mia Chan',
      assignmentHistory: [
        { actor: 'Mia Chan', time: 'Yesterday 11:11', text: 'Picked up Facebook Messenger inquiry' }
      ],
      aiCategory: 'Order Dispatch', aiConf: 0.58, confState: 'AI_LOW_CONF',
      aiSentiment: 'Positive',
      sentimentNote: '客戶計劃下星期加單 50 套並關心群組相容性，語氣積極合作。',
      detectedLang: 'Cantonese',
      keyTopics: ['Add-on 50 Units', 'TST Branch', 'WhatsApp Groups'],
      linkedTickets: ['CASE-20261231-0104'], linkedDeals: ['DEAL-20261226-0305'],
      openTasks: 0,
      calls: [],
      internalNotes: [
        { id: 'ln-7', author: 'Samuel Lai', time: 'Yesterday 11:20', text: '已同步關聯至 CASE-20261231-0104 追蹤整體 Coexistence 狀態。' }
      ],
      comments: [
        { id: 'lc-6', author: 'Mia Chan', time: 'Yesterday 11:22', text: '已通知倉庫預留尖沙咀分店 50 套庫存。' }
      ],
      messages: [
        { role: 'in', sender: 'Harbour Retail', time: '11:10', text: '下星期一尖沙咀分店可唔可以加單 50 套？' },
        { role: 'out', sender: 'Mia Chan', time: '11:12', read: true, text: '可以呀！已通知倉庫為你預留庫存並確認送貨時段。' },
        { role: 'in', sender: 'Harbour Retail', time: '11:14', text: '另外 Coexistence 啟用後原有 WhatsApp Group 對話會唔會受影響？' },
        { role: 'out', sender: 'Mia Chan', time: '11:16', read: true, text: '放心，1-on-1 客戶對話會同步至 CRFX Console，原有群組依然會喺手機 App 保留。' },
        { role: 'internal', sender: 'Samuel Lai', time: '11:20', text: '已同步關聯至 CASE-20261231-0104 追蹤整體 Coexistence 狀態。' },
        { role: 'sys', sender: 'System', time: '12:00', text: 'Session CLOSED_IDLE · 24h Window expired' }
      ]
    },
    {
      id: 'LOG-9036', contactId: '', orphanLabel: '+852 9111 1111', channel: 'Web Chat',
      inboundAt: 'Today 08:38', pickupAt: 'Today 08:40', frtAt: 'Today 08:44',
      lastActivityAt: 'Today 08:48', closedAt: '', idleLabel: 'Idle 19m left',
      totalDuration: '10m 14s', frt: '06m 12s', status: 'ACTIVE',
      window24h: { open: true, label: 'Open', remaining: '22h 08m left' },
      pickedUpBy: 'Mia Chan', assignee: 'Mia Chan',
      assignmentHistory: [
        { actor: 'System', time: 'Today 08:38', text: 'Unlinked Web Chat session created (no matching CRM contact)' },
        { actor: 'Mia Chan', time: 'Today 08:40', text: 'Picked up & created unlinked ticket CASE-20261230-0106' }
      ],
      aiCategory: 'Order Dispatch', aiConf: 0.83, confState: 'AI_AUTO',
      aiSentiment: 'Neutral',
      sentimentNote: '匿名訪客查詢訂單尾號 8842，願意補問同事提供電郵核實。',
      detectedLang: 'Cantonese',
      keyTopics: ['Unlinked Contact', 'Order Suffix 8842', 'Identity Verification'],
      linkedTickets: ['CASE-20261230-0106'], linkedDeals: [],
      openTasks: 0,
      calls: [
        { id: 'CALL-3601', direction: 'Outbound', status: 'Missed', at: '08:43', duration: '00m 00s', agent: 'Mia Chan', summary: '嘗試致電聲稱電話 +852 9111 1111 核對身份，無人接聽。', recordingName: '' }
      ],
      internalNotes: [
        { id: 'ln-8', author: 'Mia Chan', time: 'Today 08:40', text: 'No matching contacts，已Create as unlinked CASE-20261230-0106（不重置 Idle 計時）' }
      ],
      comments: [
        { id: 'lc-7', author: 'Mia Chan', time: 'Today 08:49', text: '暫緩披露任何地址與收件資料，待訪客提供完整訂單編號或電郵。' }
      ],
      messages: [
        { role: 'in', sender: 'Anonymous Visitor', time: '08:38', text: '請問尾號 8842 張單幾時送到？' },
        { role: 'in', sender: 'Anonymous Visitor', time: '08:39', text: '我電話係 +852 9111 1111，昨日落咗單。' },
        { role: 'internal', sender: 'Mia Chan', time: '08:40', text: 'No matching contacts，已Create as unlinked CASE-20261230-0106（不重置 Idle 計時）' },
        { role: 'call', callId: 'CALL-3601', time: '08:43' },
        { role: 'out', sender: 'Mia Chan', time: '08:44', read: true, text: '您好！為保障資料安全，麻煩提供落單時使用嘅電郵地址或完整訂單編號，核實後我們立即查詢送貨時間。' },
        { role: 'in', sender: 'Anonymous Visitor', time: '08:46', text: '我同事落嘅單，我要問返佢拎電郵，陣間覆你。' },
        { role: 'out', sender: 'Mia Chan', time: '08:48', read: false, text: '好無問題！準備好直接喺呢個對話回覆就可以。' }
      ]
    },
    {
      id: 'LOG-9035', contactId: 'c-hrg', channel: 'Email',
      inboundAt: '29 Dec 17:02', pickupAt: '29 Dec 17:04', frtAt: '29 Dec 17:11',
      lastActivityAt: '29 Dec 17:24', closedAt: '29 Dec 18:10', idleLabel: 'Closed 18:10',
      totalDuration: '1h 08m', frt: '09m 10s', status: 'CLOSED_MANUAL',
      window24h: { open: false, label: 'Closed', remaining: 'Resolved & Verified' },
      pickedUpBy: 'Mia Chan', assignee: 'Mia Chan',
      assignmentHistory: [
        { actor: 'System', time: '29 Dec 17:02', text: 'Auto-routed webhook incident email to API Ops' },
        { actor: 'Mia Chan', time: '29 Dec 17:04', text: 'Picked up & verified retry queue cleared' }
      ],
      aiCategory: 'API Webhook', aiConf: 0.96, confState: 'HUMAN_VERIFIED',
      aiSentiment: 'Positive',
      sentimentNote: '技術排查迅速透明，客戶確認 14 筆訂單零遺失後滿意結案。',
      detectedLang: 'English',
      keyTopics: ['HTTP 504', 'Backoff Retry', 'POS Reconciliation'],
      linkedTickets: ['CASE-20261229-0107'], linkedDeals: [],
      openTasks: 0,
      calls: [],
      internalNotes: [
        { id: 'ln-9', author: 'Mia Chan', time: '29 Dec 17:05', text: '檢查 gateway metrics 發現 45s restart，14 events 進入 Exponential Backoff queue。' }
      ],
      comments: [
        { id: 'lc-8', author: 'Mia Chan', time: '29 Dec 18:11', text: '已完成全部 9 間分店 POS 對帳，附 log 檔備查。' }
      ],
      messages: [
        { role: 'in', sender: 'Harbour IT', time: '17:02', text: 'Seeing intermittent HTTP 504 on order webhook endpoint between 16:58 and 17:00 HKT.' },
        { role: 'internal', sender: 'Mia Chan', time: '17:05', text: '檢查 gateway metrics 發現 45s restart，14 events 進入 Exponential Backoff queue。' },
        { role: 'out', sender: 'Mia Chan', time: '17:11', read: true, text: 'Verified retry queue cleared with zero lost events. Attaching full trace log.', attachment: 'harbour_pos_retry.log' },
        { role: 'in', sender: 'Harbour IT', time: '17:20', text: 'Checked our DB — all 14 orders reconciled cleanly!' },
        { role: 'out', sender: 'Mia Chan', time: '17:24', read: true, text: 'Awesome, closing CASE-20261229-0107 as confirmed.' },
        { role: 'sys', sender: 'System', time: '18:10', text: 'CLOSED_MANUAL · HUMAN_VERIFIED' }
      ]
    },
    {
      id: 'LOG-9034', contactId: 'c-qa', channel: 'WhatsApp',
      inboundAt: '28 Dec 10:05', pickupAt: '28 Dec 10:05', frtAt: '28 Dec 10:06',
      lastActivityAt: '28 Dec 10:19', closedAt: '28 Dec 10:40', idleLabel: 'Closed 10:40',
      totalDuration: '35m 00s', frt: '01m 05s', status: 'CLOSED_IDLE',
      window24h: { open: false, label: 'Closed', remaining: '24h Window Expired' },
      pickedUpBy: 'Samuel Lai', assignee: 'Samuel Lai',
      assignmentHistory: [
        { actor: 'Samuel Lai', time: '28 Dec 10:05', text: 'Picked up QA allowlist verification thread' }
      ],
      aiCategory: 'Template Allowlist', aiConf: 0.92, confState: 'HUMAN_VERIFIED',
      aiSentiment: 'Positive',
      sentimentNote: '內部 QA 測試順利通過，#131030 錯誤已確認消除。',
      detectedLang: 'English',
      keyTopics: ['QA DB11', 'Error #131030', 'Allowlist'],
      linkedTickets: ['CASE-20261228-0102'], linkedDeals: [],
      openTasks: 0,
      calls: [],
      internalNotes: [
        { id: 'ln-10', author: 'Mia Chan', time: '28 Dec 10:12', text: '附 JSON 追蹤檔備查：allowlist_131030_trace.json' }
      ],
      comments: [
        { id: 'lc-9', author: 'Samuel Lai', time: '28 Dec 10:20', text: '全部 12 組 QA 測試號碼已確認送達。' }
      ],
      messages: [
        { role: 'in', sender: 'Samuel Lai (QA)', time: '10:05', text: 'QA DB11 retest 20261228 — testing template allowlist (#131030)' },
        { role: 'out', sender: 'Samuel Lai', time: '10:06', read: true, text: 'Added +1 555-010-7998 to Developer Console allowlist. Please re-verify.' },
        { role: 'in', sender: 'Samuel Lai (QA)', time: '10:08', text: 'Received template message cleanly with status delivered!' },
        { role: 'internal', sender: 'Mia Chan', time: '10:12', text: '附 JSON 追蹤檔備查：allowlist_131030_trace.json', attachment: 'allowlist_131030_trace.json' },
        { role: 'out', sender: 'Samuel Lai', time: '10:19', read: true, text: 'All 12 QA allowlist numbers confirmed delivered. Marking resolved.' },
        { role: 'sys', sender: 'System', time: '10:40', text: 'CLOSED_IDLE · Verified #131030 eliminated' }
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
      calls: [{ time: '30 Dec 15:20', outcome: 'Callback', note: '客戶要求比較年付折扣，約定今日 16:00 再確認。', by: 'Samuel Lai' }],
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
      calls: [{ time: '29 Dec 11:05', outcome: 'Answered', note: '財務部確認 FPS 額度，等待正式 PO。', by: 'John Lai' }],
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
      calls: [{ time: '28 Dec 14:40', outcome: 'Missed', note: '已留 WhatsApp 語音跟進。', by: 'Mia Chan' }],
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
      calls: [{ time: '30 Dec 10:15', outcome: 'Answered', note: '法務正在審閱 SLA 附錄條款。', by: 'Mia Chan' }],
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
    { id: 'tl-sml-7', contactId: 'c-sml', type: 'Calls', channel: 'Phone', title: 'Outbound Call · Callback', time: '30 Dec 15:20', body: 'Samuel Lai 致電 SML-MUI：客戶要求比較年付折扣，約定今日 16:00 再確認。', meta: {}, isSystem: false },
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
        <p class="page-sub">Post-sales and support ticket management (SLA / FRT / CSAT), tracked separately from Sales deals.</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-amber" onclick="cxOpenConflictModal('CASE-20261231-0105','c-sml')">Simulate 409 Conflict</button>
        <button class="btn btn-primary" onclick="cxOpenCreateTicketModal()">+ Create Ticket</button>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label"><span>Open Tickets</span><span class="badge b-blue">Support SLA</span></div>
        <div class="kpi-val">${openCnt}</div>
        <div class="kpi-foot">New, awaiting triage</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>In Progress</span></div>
        <div class="kpi-val amber">${progCnt}</div>
        <div class="kpi-foot">In progress internally</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>Waiting Customer</span></div>
        <div class="kpi-val">${waitCnt}</div>
        <div class="kpi-foot">Awaiting customer info</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>Overdue SLA</span><span class="badge b-red">Alert</span></div>
        <div class="kpi-val red">${overdueCnt}</div>
        <div class="kpi-foot">Overdue — escalate now</div>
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
          ${CXTEAM.map(o => `<option ${CRMXS.tktOwner===o?'selected':''} value="${cxEsc(o)}">${cxEsc(o)}</option>`).join('')}
        </select>
        <label class="switch-wrap">
          <input type="checkbox" ${CRMXS.tktExcludeOrphan?'checked':''} onchange="CRMXS.tktExcludeOrphan=this.checked;cxRender()" />
          <span class="switch"></span>
          <span>Hide unlinked</span>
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
            <th class="r">View</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.length ? filtered.map(t => {
            const c = cxGetContact(t.contactId);
            const attCnt = (t.attachments || []).length;
            const commCnt = (t.comments || []).length + (t.remarks || []).length;
            return `
              <tr class="clickable" onclick="cxOpenDrawer('ticket','${t.id}')">
                <td>
                  <button class="mono-id btn-ghost" style="padding:0" onclick="event.stopPropagation();cxOpenTicketFull('${t.id}')" title="Open full-screen ticket workspace">${cxEsc(t.id)}</button>
                  ${t.isOrphan ? '<div><span class="badge b-amber" style="margin-top:3px">Unlinked</span></div>' : ''}
                </td>
                <td>
                  <div class="cell-title">${cxEsc(t.subject)}</div>
                  <div class="cell-sub">
                    ${cxEsc(t.category)}${t.isComplaint ? ' · <span style="color:var(--red);font-weight:600">Complaint</span>' : ''}
                    · ${attCnt} attachments · ${commCnt} comments
                  </div>
                </td>
                <td>${c ? `<span style="font-weight:500;color:var(--text)">${cxEsc(c.name)}</span><div class="cell-sub">${cxEsc(c.phone)}</div>` : `<span style="color:var(--amber);font-weight:600">${cxEsc(t.orphanLabel || 'Unlinked')}</span><div class="cell-sub">${cxEsc(t.sourceChannel)}</div>`}</td>
                <td><span class="badge ${t.mode==='sales_lead'?'b-purple':'b-blue'}">${t.mode==='sales_lead'?'Sales Lead':'Support SLA'}</span></td>
                <td>
                  <span class="badge ${cxStatusBadgeClass(t.status)}">${cxEsc(t.status)}</span>
                  ${t.subStatus ? `<div class="cell-sub">${cxEsc(t.subStatus)}</div>` : ''}
                </td>
                <td><span class="badge ${cxPriBadgeClass(t.priority)}">${cxEsc(t.priority)}</span></td>
                <td>${cxEsc(t.owner)}</td>
                <td><span class="num" style="font-weight:600;color:${t.slaPaused ? 'var(--amber)' : t.slaOverdue && t.status!=='Resolved' && t.status!=='Closed' ? 'var(--red)' : 'var(--text-2)'}">${t.slaPaused ? 'Paused · ' : ''}${cxEsc(t.slaLabel)}</span></td>
                <td class="r"><span class="badge b-gray num">${t.linkedLogs.length}</span></td>
                <td class="r" style="white-space:nowrap">
                  <button class="btn btn-xs btn-secondary" onclick="event.stopPropagation();cxOpenTicketFull('${t.id}')" title="Full-screen workspace">${CXIC.expandFull} Expand</button>
                </td>
              </tr>
            `;
          }).join('') : `<tr><td colspan="10" style="text-align:center;padding:28px;color:var(--muted)">No tickets match the current filters.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

const CXSCROLL_MEM = { route: '', ticketId: '' };
let CX_RTE_SAVED_RANGE = null;

function cxLogHistory(ticket, actor, text) {
  if (!ticket.history) ticket.history = [];
  ticket.history.unshift({ actor: actor || CXCURRENT_USER, time: 'Today ' + cxNowTime(), text });
  ticket.updated = 'Just now';
}

function cxSanitizeRichHtml(raw) {
  const html = String(raw || '');
  if (!html.trim()) return '';
  if (typeof DOMParser === 'undefined') {
    return html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son\w+="[^"]*"/gi, '').replace(/\son\w+='[^']*'/gi, '');
  }
  const allowed = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'BR', 'P', 'DIV', 'UL', 'OL', 'LI', 'CODE', 'PRE', 'BLOCKQUOTE', 'A', 'SPAN']);
  const doc = new DOMParser().parseFromString(html, 'text/html');
  function cleanNode(node) {
    if (node.nodeType === 3) return cxEsc(node.nodeValue || '');
    if (node.nodeType !== 1) return '';
    const tag = node.tagName.toUpperCase();
    const inner = Array.from(node.childNodes).map(cleanNode).join('');
    if (!allowed.has(tag)) return inner;
    if (tag === 'BR') return '<br />';
    if (tag === 'A') {
      const href = String(node.getAttribute('href') || '').trim();
      const safeHref = /^(https?:\/\/|mailto:)/i.test(href) ? href : '';
      return safeHref ? `<a href="${cxEsc(safeHref)}" target="_blank" rel="noopener noreferrer">${inner || cxEsc(safeHref)}</a>` : inner;
    }
    if (tag === 'SPAN') {
      const cls = node.getAttribute('class') === 'mention-tag' ? ' class="mention-tag"' : '';
      return `<span${cls}>${inner}</span>`;
    }
    const low = tag.toLowerCase();
    return `<${low}>${inner}</${low}>`;
  }
  return Array.from(doc.body.childNodes).map(cleanNode).join('');
}

function cxPlainToRichHtml(text) {
  const raw = String(text || '').trim();
  if (!raw) return '';
  const lines = raw.split(/\r?\n/);
  let out = '';
  let inList = false;
  const formatInline = (s) => {
    let h = cxEsc(s);
    h = h.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
    CXTEAM.forEach(o => { h = h.replaceAll('@' + o, `<span class="mention-tag">@${cxEsc(o)}</span>`); });
    return h;
  };
  lines.forEach(line => {
    const trimmed = line.trim();
    if (/^[•\-\*]\s+/.test(trimmed)) {
      if (!inList) { out += '<ul>'; inList = true; }
      out += `<li>${formatInline(trimmed.replace(/^[•\-\*]\s+/, ''))}</li>`;
    } else {
      if (inList) { out += '</ul>'; inList = false; }
      if (trimmed) out += `<p>${formatInline(trimmed)}</p>`;
    }
  });
  if (inList) out += '</ul>';
  return out;
}

function cxRichHtmlToPlain(html) {
  if (typeof DOMParser === 'undefined') return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
  return (doc.body.innerText || doc.body.textContent || '').trim();
}

function cxGetTicketDescHtml(t) {
  if (t.descriptionHtml && t.descriptionHtml.trim()) return cxSanitizeRichHtml(t.descriptionHtml);
  return cxPlainToRichHtml(t.description);
}

function cxHighlightMentions(text) {
  let out = cxEsc(text);
  CXTEAM.forEach(o => {
    out = out.replaceAll('@' + o, `<span class="mention-tag">@${cxEsc(o)}</span>`);
  });
  return out;
}

function cxHighlightQuery(text, q) {
  const safe = cxEsc(text);
  const term = (q || '').trim();
  if (!term) return safe;
  const rx = new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
  return safe.replace(rx, '<mark class="hl">$1</mark>');
}

function cxInitialsOf(name) {
  return String(name || '?').split(' ').map(s => s[0]).join('').slice(0,2).toUpperCase();
}

function cxMakeReceiptSvg(title, line1, line2, accent = '#2f72f6') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="240"><rect width="420" height="240" fill="#f8fafc"/><rect x="18" y="18" width="384" height="204" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/><rect x="18" y="18" width="384" height="44" rx="10" fill="${accent}"/><text x="36" y="46" fill="#ffffff" font-family="sans-serif" font-size="16" font-weight="700">${title}</text><text x="36" y="102" fill="#0f172a" font-family="monospace" font-size="14" font-weight="700">${line1}</text><text x="36" y="132" fill="#475569" font-family="monospace" font-size="13">${line2}</text><line x1="36" y1="158" x2="384" y2="158" stroke="#e2e8f0" stroke-dasharray="4 4"/><text x="36" y="188" fill="#64748b" font-family="sans-serif" font-size="12">CRFX WP Console · Verified Attachment Preview</text></svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function cxFmtBytes(bytes) {
  if (!bytes) return '—';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1048576).toFixed(2) + ' MB';
}

function cxCaptureJiraScroll() {
  const jm = document.querySelector('.jira-main');
  const js = document.querySelector('.jira-side');
  const jt = document.getElementById('crmx-jira-transcript-scroll');
  return {
    main: jm ? jm.scrollTop : 0,
    side: js ? js.scrollTop : 0,
    transcript: jt ? jt.scrollTop : 0
  };
}

function cxRestoreJiraScroll(snap) {
  if (!snap) return;
  const jm = document.querySelector('.jira-main');
  const js = document.querySelector('.jira-side');
  const jt = document.getElementById('crmx-jira-transcript-scroll');
  if (jm) jm.scrollTop = snap.main;
  if (js) js.scrollTop = snap.side;
  if (jt) jt.scrollTop = snap.transcript;
}

function cxSentimentBadgeHtml(sent) {
  const map = {
    'Positive': 'b-green',
    'Neutral': 'b-gray',
    'Frustrated': 'b-amber',
    'Escalation Risk': 'b-red'
  };
  return `<span class="badge ${map[sent] || 'b-gray'}">${cxEsc(sent || 'Neutral')}</span>`;
}

function cxSentimentBoxClass(sent) {
  if (sent === 'Escalation Risk') return 'risk';
  if (sent === 'Frustrated') return 'frust';
  if (sent === 'Positive') return 'pos';
  return '';
}

function cxGetLogCallStats(l) {
  const calls = l.calls || [];
  const answered = calls.filter(c => c.status === 'Answered').length;
  const missed = calls.filter(c => c.status === 'Missed').length;
  const voicemail = calls.filter(c => c.status === 'Voicemail').length;
  return { total: calls.length, answered, missed, voicemail };
}

function cxGetLogAttachments(l) {
  const list = [];
  (l.messages || []).forEach(m => { if (m.attachment) list.push(m.attachment); });
  (l.calls || []).forEach(c => { if (c.recordingName) list.push(c.recordingName); });
  return list;
}

function cxRenderLogsView() {
  const total = CRMXS.serviceLogs.length;
  const idleClosed = CRMXS.serviceLogs.filter(l => l.status === 'CLOSED_IDLE').length;
  const totalCalls = CRMXS.serviceLogs.reduce((s, l) => s + (l.calls || []).length, 0);
  const missedCalls = CRMXS.serviceLogs.reduce((s, l) => s + cxGetLogCallStats(l).missed, 0);
  const riskCnt = CRMXS.serviceLogs.filter(l => l.aiSentiment === 'Escalation Risk' || l.aiSentiment === 'Frustrated').length;
  const noTicket = CRMXS.serviceLogs.filter(l => l.linkedTickets.length === 0);
  const noTicketAiPct = total ? Math.round((noTicket.length / total) * 100) : 0;

  const filtered = CRMXS.serviceLogs.filter(l => {
    if (CRMXS.logChannel !== 'All' && l.channel !== CRMXS.logChannel) return false;
    if (CRMXS.logStatus !== 'All' && l.status !== CRMXS.logStatus) return false;
    if (CRMXS.logLinked === 'with' && l.linkedTickets.length === 0) return false;
    if (CRMXS.logLinked === 'without' && l.linkedTickets.length > 0) return false;
    if (CRMXS.logConf !== 'All' && l.confState !== CRMXS.logConf) return false;
    if (CRMXS.logSentiment !== 'All' && l.aiSentiment !== CRMXS.logSentiment) return false;
    if (CRMXS.logHasExtra === 'calls' && !(l.calls || []).length) return false;
    if (CRMXS.logHasExtra === 'notes' && !(l.internalNotes || []).length && !(l.comments || []).length) return false;
    if (CRMXS.logHasExtra === 'attachments' && !cxGetLogAttachments(l).length) return false;
    return true;
  });

  return `
    <div class="page-head">
      <div>
        <div class="page-kicker">Omnichannel Session Workbench</div>
        <h1 class="page-title">Service Logs</h1>
        <p class="page-sub">Full timeline of a single contact session — 24h Window, Voice Call recordings, Pickup owner, Internal Notes / Comments and AI Sentiment. Click ⤢ to open the full-screen workbench.</p>
      </div>
      <div class="head-actions">
        <button type="button" class="btn btn-primary" onclick="cxOpenLogFull('${cxEsc((filtered[0] || CRMXS.serviceLogs[0]).id)}')">⤢ Open Full-Screen Workbench</button>
      </div>
    </div>

    <div class="kpi-grid kpi-grid-5">
      <div class="kpi-card">
        <div class="kpi-label">Total Sessions</div>
        <div class="kpi-val">${total}</div>
        <div class="kpi-foot">Across WA / IG / FB / Web / Email</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Avg FRT (First Response)</div>
        <div class="kpi-val blue">04m 38s</div>
        <div class="kpi-foot">10m under SLA target</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Voice Calls</div>
        <div class="kpi-val">${totalCalls}</div>
        <div class="kpi-foot">${missedCalls ? `<span style="color:var(--red);font-weight:600">${missedCalls} Missed</span> · ` : ''}incl. recordings & summaries</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Frustrated / Risk</div>
        <div class="kpi-val red">${riskCnt}</div>
        <div class="kpi-foot">AI Sentiment Alerts</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">AI-classified, no ticket</div>
        <div class="kpi-val green">${noTicketAiPct}%</div>
        <div class="kpi-foot">Idle Auto-Close: ${idleClosed} cases</div>
      </div>
    </div>

    <div class="filter-bar">
      <div class="filter-left">
        <select class="select" onchange="CRMXS.logChannel=this.value;cxRender()">
          <option value="All">Channel: All</option>
          ${['WhatsApp','Instagram','Facebook','Web Chat','Email'].map(ch => `<option ${CRMXS.logChannel===ch?'selected':''} value="${ch}">${ch}</option>`).join('')}
        </select>
        <select class="select" onchange="CRMXS.logStatus=this.value;cxRender()">
          <option value="All">Status: All</option>
          ${['ACTIVE','IDLE_WARNING','CLOSED_IDLE','CLOSED_MANUAL'].map(st => `<option ${CRMXS.logStatus===st?'selected':''} value="${st}">${st}</option>`).join('')}
        </select>
        <select class="select" onchange="CRMXS.logLinked=this.value;cxRender()">
          <option value="All">Linked Ticket: All</option>
          <option value="with" ${CRMXS.logLinked==='with'?'selected':''}>With linked Ticket</option>
          <option value="without" ${CRMXS.logLinked==='without'?'selected':''}>No linked Ticket</option>
        </select>
        <select class="select" onchange="CRMXS.logConf=this.value;cxRender()">
          <option value="All">AI Confidence: All</option>
          <option value="AI_AUTO" ${CRMXS.logConf==='AI_AUTO'?'selected':''}>AI_AUTO (>=0.80)</option>
          <option value="AI_LOW_CONF" ${CRMXS.logConf==='AI_LOW_CONF'?'selected':''}>AI_LOW_CONF (<0.80)</option>
          <option value="HUMAN_VERIFIED" ${CRMXS.logConf==='HUMAN_VERIFIED'?'selected':''}>HUMAN_VERIFIED</option>
        </select>
        <select class="select" onchange="CRMXS.logSentiment=this.value;cxRender()">
          <option value="All">Sentiment: All</option>
          ${['Positive','Neutral','Frustrated','Escalation Risk'].map(s => `<option ${CRMXS.logSentiment===s?'selected':''} value="${s}">${s}</option>`).join('')}
        </select>
        <select class="select" onchange="CRMXS.logHasExtra=this.value;cxRender()">
          <option value="All">Detail filter: All</option>
          <option value="calls" ${CRMXS.logHasExtra==='calls'?'selected':''}>Has Voice Calls</option>
          <option value="notes" ${CRMXS.logHasExtra==='notes'?'selected':''}>Has Notes / Comments</option>
          <option value="attachments" ${CRMXS.logHasExtra==='attachments'?'selected':''}>Has Audio / Files</option>
        </select>
      </div>
      <div class="filter-right cell-sub">Showing ${filtered.length} / ${total}</div>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Log ID</th>
            <th>Contact</th>
            <th>Channel / Window</th>
            <th>Inbound / FRT</th>
            <th>Duration / Calls</th>
            <th>Idle / Closed At</th>
            <th>Pickup / Assignee</th>
            <th>AI Category + Conf</th>
            <th>AI Sentiment</th>
            <th>Notes / Comments</th>
            <th>Linked</th>
            <th>Status</th>
            <th class="r">View</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.length ? filtered.map(l => {
            const c = cxGetContact(l.contactId);
            const cs = cxGetLogCallStats(l);
            const nCnt = (l.internalNotes || []).length;
            const cmCnt = (l.comments || []).length;
            const w = l.window24h || { open: false, label: 'Closed' };
            return `
              <tr class="clickable" onclick="cxOpenDrawer('log','${l.id}')">
                <td><button type="button" class="mono-id btn-ghost" style="padding:0" onclick="event.stopPropagation();cxOpenLogFull('${l.id}')" title="Open full-screen session workspace">${cxEsc(l.id)}</button></td>
                <td>${c ? `<span style="font-weight:600;color:var(--text)">${cxEsc(c.name)}</span><div class="cell-sub">${cxEsc(c.phone)}</div>` : `<span style="color:var(--amber);font-weight:600">${cxEsc(l.orphanLabel || 'Unlinked')}</span><div class="cell-sub">Unlinked</div>`}</td>
                <td>
                  <span class="badge b-gray">${cxEsc(l.channel)}</span>
                  <div style="margin-top:3px"><span class="badge ${w.open ? 'b-green' : 'b-gray'}" style="font-size:10px">${w.open ? '24h Open' : '24h Closed'}</span></div>
                </td>
                <td class="num">
                  <div style="font-weight:600;color:var(--text)">${cxEsc(l.inboundAt)}</div>
                  <div class="cell-sub">FRT ${cxEsc(l.frt)}</div>
                </td>
                <td class="num">
                  <div style="font-weight:600;color:var(--text)">${cxEsc(l.totalDuration || '—')}</div>
                  <div class="cell-sub">${cs.total ? `${cs.total} call${cs.total>1?'s':''}${cs.missed ? ` · <span style="color:var(--red);font-weight:600">${cs.missed} missed</span>` : ''}` : 'No calls'}</div>
                </td>
                <td class="num" style="color:${l.status==='IDLE_WARNING'?'var(--amber)':'var(--text-2)'};font-weight:${l.status==='IDLE_WARNING'?'600':'400'}">
                  <div>${cxEsc(l.idleLabel)}</div>
                  <div class="cell-sub">Last ${cxEsc((l.lastActivityAt || '').split(' ').pop() || '—')}</div>
                </td>
                <td>
                  <div style="font-weight:600;color:var(--text)">${cxEsc(l.assignee || '—')}</div>
                  <div class="cell-sub">Pickup: ${cxEsc(l.pickedUpBy || '—')}</div>
                </td>
                <td>
                  <div style="font-weight:600;color:var(--text);margin-bottom:2px">${cxEsc(l.aiCategory)}</div>
                  ${cxConfBadgeHtml(l.confState, l.aiConf)}
                </td>
                <td>${cxSentimentBadgeHtml(l.aiSentiment)}</td>
                <td>
                  <div class="num" style="font-size:11.5px;color:var(--text-2)"><b>${nCnt}</b> Note${nCnt>1?'s':''}</div>
                  <div class="cell-sub num">${cmCnt} Comment${cmCnt>1?'s':''}</div>
                </td>
                <td>
                  ${l.linkedTickets.map(tid => `<span class="badge b-blue" style="margin-right:3px;margin-bottom:2px">${cxEsc(tid.slice(-4))}</span>`).join('')}
                  ${l.linkedDeals.map(did => `<span class="badge b-purple" style="margin-right:3px;margin-bottom:2px">D-${cxEsc(did.slice(-4))}</span>`).join('')}
                  ${!l.linkedTickets.length && !l.linkedDeals.length ? '<span style="color:var(--subtle);font-size:11.5px">No Ticket</span>' : ''}
                </td>
                <td><span class="badge ${cxStatusBadgeClass(l.status)}">${cxEsc(l.status)}</span></td>
                <td class="r"><button type="button" class="btn btn-xs btn-secondary" onclick="event.stopPropagation();cxOpenLogFull('${l.id}')" title="Full screen">⤢</button></td>
              </tr>
            `;
          }).join('') : `<tr><td colspan="13" style="text-align:center;color:var(--muted);padding:26px">No Service Logs match — try widening the filters.</td></tr>`}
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
            <th>Salesperson</th>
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
  const preset = CRMXS.contactPreset || 'neutral'; // 'neutral' | 'sales' | 'support'
  const activeTab = (CRMXS.contactTab === 'profile' || CRMXS.contactTab === 'channels') ? 'profile-consent' : (CRMXS.contactTab || 'service-record');
  const openComplaint = cxGetOpenComplaintForContact(c.id);

  // Scoped datasets for separated tabs (zero duplication)
  const contactLogs = CRMXS.serviceLogs.filter(l => l.contactId === c.id);
  const contactTickets = CRMXS.tickets.filter(t => t.contactId === c.id);
  const contactDealsAll = CRMXS.deals.filter(d => d.contactId === c.id);
  const activeDeals = contactDealsAll.filter(d => d.stage !== 'Closed-Lost' && d.stage !== 'Closed-Won');
  const openSupportCnt = contactTickets.filter(t => t.mode !== 'sales_lead' && t.status !== 'Resolved' && t.status !== 'Closed').length;
  const openLeadCnt = contactTickets.filter(t => t.mode === 'sales_lead' && t.status !== 'Resolved' && t.status !== 'Closed').length + activeDeals.length;
  const openTaskCnt = contactLogs.reduce((s, l) => s + (l.openTasks || 0), 0) + contactDealsAll.reduce((s, d) => s + (d.tasks || []).filter(tk => !tk.done).length, 0);
  const contactOrders = c.orders || [];
  const contactSurveys = c.surveys || [];
  const contactLoyalty = c.loyaltyHistory || [];
  const contactNotes = CRMXS.timeline.filter(item => item.contactId === c.id && item.type === 'Notes');
  const allOptOk = c.optIn.wa || c.optIn.email;
  const hasCommerce = (c.ltv > 0) || (c.ordersCompleted > 0) || (c.ordersProcessing > 0) || (c.points > 0) || contactOrders.length > 0;
  const showCommercial = preset === 'sales' || (preset === 'neutral' && hasCommerce);

  // Relationship Pulse derived metrics
  const latestLog = contactLogs[0] || null;
  const chCounts = {};
  contactLogs.forEach(l => { chCounts[l.channel] = (chCounts[l.channel] || 0) + 1; });
  const primaryChannel = Object.entries(chCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || (c.channels.wa ? 'WhatsApp' : c.channels.email ? 'Email' : '—');
  const openWinLog = contactLogs.find(l => l.window24h && l.window24h.open);
  const win24Open = !!openWinLog;

  // Session-only filter for Service Records tab (collapsed by default)
  const filteredLogs = contactLogs.filter(l => CRMXS.tlChannel === 'All' || l.channel === CRMXS.tlChannel);
  const logStatusLabel = { ACTIVE: 'Active', IDLE_WARNING: 'Idle Warning', CLOSED_IDLE: 'Closed · Idle', CLOSED_MANUAL: 'Closed · Manual' };
  const getTagSource = (tag) => (c.tagSources && c.tagSources[tag]) || 'Manual';

  const tabs = [
    { id: 'service-record', label: `Service Records (${contactLogs.length})` },
    { id: 'tickets', label: `Tickets (${contactTickets.length})` },
    { id: 'orders', label: `Orders (${contactOrders.length})` },
    { id: 'loyalty', label: 'Loyalty & Points' },
    { id: 'surveys', label: `Surveys (${contactSurveys.length})` },
    { id: 'profile-consent', label: 'Profile & Consent' }
  ];

  let midBody = '';
  if (activeTab === 'service-record') {
    midBody = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px;padding-bottom:9px;border-bottom:1px solid var(--border-soft)">
        <div>
          <div style="font-size:12.5px;font-weight:700;color:var(--text)">Session-level contact records (collapsed by default)</div>
          <div class="cell-sub">Only LOG-xxxx conversation Sessions are listed here, to avoid duplicating the Tickets / Deals tabs. Click a row to expand details.</div>
        </div>
        <select class="select" onchange="CRMXS.tlChannel=this.value;cxRender()">
          <option value="All">Channel: All Channels</option>
          ${['WhatsApp','Instagram','Facebook','Email','Phone'].map(ch => `<option ${CRMXS.tlChannel===ch?'selected':''} value="${ch}">${ch}</option>`).join('')}
        </select>
      </div>

      ${filteredLogs.length ? filteredLogs.map(l => {
        const exp = !!CRMXS.expandedTlIds[l.id];
        const callCnt = (l.calls || []).length;
        const noteCnt = (l.internalNotes || []).length;
        const firstIn = (l.messages || []).find(m => m.role === 'in');
        const summary = firstIn ? firstIn.text : (l.sentimentNote || '');
        return `
          <div class="tl-item" style="margin-bottom:8px">
            <div class="tl-head" onclick="cxToggleTlExpand('${l.id}')" style="cursor:pointer">
              <div class="tl-type" style="flex-wrap:wrap">
                <span class="mono-id" style="font-weight:700">${cxEsc(l.id)}</span>
                <span class="badge b-gray">${cxEsc(l.channel)}</span>
                <span class="badge ${cxStatusBadgeClass(l.status)}">${cxEsc(logStatusLabel[l.status] || l.status)}</span>
                ${callCnt ? `<span class="badge b-purple">${callCnt} Call${callCnt>1?'s':''}</span>` : ''}
                ${l.aiSentiment ? cxSentimentBadgeHtml(l.aiSentiment) : ''}
              </div>
              <div class="tl-time" style="white-space:nowrap">${cxEsc(l.lastActivityAt || l.inboundAt || '—')} <span style="margin-left:4px">${exp ? '▾' : '▸'}</span></div>
            </div>
            <div class="tl-body" style="color:var(--text-2);font-size:12px">${cxEsc(summary)}</div>
            ${exp ? `
              <div class="tl-expand">
                <div style="display:flex;flex-wrap:wrap;gap:12px;font-size:11.5px;color:var(--text-2)">
                  <span><b>Inbound:</b> <span class="num">${cxEsc(l.inboundAt || '—')}</span></span>
                  <span><b>FRT:</b> <span class="num">${cxEsc(l.frt || '—')}</span></span>
                  <span><b>Picked Up:</b> ${cxEsc(l.pickedUpBy || '—')}</span>
                  <span><b>AI Category:</b> ${cxEsc(l.aiCategory)} <span class="cell-sub">(${Math.round((l.aiConf||0)*100)}% · ${cxEsc(l.confState)})</span></span>
                  <span><b>Internal Notes:</b> ${noteCnt}</span>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
                  <button type="button" class="btn btn-xs btn-primary" onclick="event.stopPropagation();cxOpenLogFull('${l.id}')">⤢ Full-Screen Session</button>
                  <button type="button" class="btn btn-xs btn-secondary" onclick="event.stopPropagation();cxOpenDrawer('log','${l.id}')">View in Drawer</button>
                </div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('') : `<div style="padding:22px;text-align:center;color:var(--muted);border:1px dashed var(--border);border-radius:7px">No Session records under the current channel filter.</div>`}

      <div class="divider" style="margin:14px 0"></div>
      <div style="font-size:12.5px;font-weight:700;margin-bottom:8px">Internal Notes (${contactNotes.length})</div>
      <div style="display:flex;gap:8px;margin-bottom:10px;align-items:flex-end">
        <textarea id="inline-note-input" class="textarea" rows="2" style="flex:1" placeholder="Add Internal Note (does not reset the Service Log idle timer)..."></textarea>
        <button type="button" class="btn btn-primary btn-sm" onclick="cxAddInlineNote('${c.id}')">Add Note</button>
      </div>
      ${contactNotes.map(n => `
        <div class="c360-row-card" style="background:#fffdf5;border-color:var(--amber-border)">
          <div class="c360-row-head" style="margin-bottom:3px">
            <span style="font-size:12px;font-weight:600;color:#92400e">${CXIC.lock} ${cxEsc(n.title)}</span>
            <span class="cell-sub num">${cxEsc(n.time)}</span>
          </div>
          <div style="font-size:12px;color:var(--text-2)">${cxEsc(n.body)}</div>
        </div>
      `).join('')}
    `;
  } else if (activeTab === 'tickets') {
    midBody = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap">
        <div>
          <div style="font-size:13px;font-weight:700;color:var(--text)">Linked Tickets (${contactTickets.length})</div>
          <div class="cell-sub">Support SLA and Sales Lead tickets are kept strictly separate, with one-click full-screen Jira workbench access.</div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" onclick="cxOpenCreateTicketModal('${c.id}')">+ Create Ticket</button>
      </div>
      ${contactTickets.length ? contactTickets.map(t => `
        <div class="c360-row-card">
          <div class="c360-row-head">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <span class="mono-id" style="font-weight:700">${cxEsc(t.id)}</span>
              <span class="badge ${t.mode==='sales_lead'?'b-purple':'b-blue'}">${t.mode==='sales_lead'?'Sales Lead':'Support SLA'}</span>
              <span class="badge ${cxPriBadgeClass(t.priority)}">${cxEsc(t.priority)}</span>
              <span class="badge ${cxStatusBadgeClass(t.status)}">${cxEsc(t.status)}</span>
              ${t.isComplaint ? '<span class="badge b-red">Complaint</span>' : ''}
            </div>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn btn-xs btn-primary" onclick="cxOpenTicketFull('${t.id}')">⤢ Full-Screen</button>
              <button type="button" class="btn btn-xs btn-secondary" onclick="cxOpenDrawer('ticket','${t.id}')">Drawer</button>
            </div>
          </div>
          <div style="font-size:13px;font-weight:600;color:var(--text);margin-top:6px">${cxEsc(t.subject)}</div>
          <div class="cell-sub" style="margin-top:3px;display:flex;gap:12px;flex-wrap:wrap">
            <span>Category: ${cxEsc(t.category)}</span>
            <span>Assignee: ${cxEsc(t.owner)}</span>
            <span style="color:${t.slaOverdue?'var(--red)':'var(--muted)'}">SLA: ${cxEsc(t.slaLabel)}</span>
            <span>Logs: ${(t.linkedLogs||[]).length}</span>
          </div>
        </div>
      `).join('') : `<div style="padding:26px;text-align:center;color:var(--muted);border:1px dashed var(--border);border-radius:7px">No tickets linked to this contact yet.</div>`}
    `;
  } else if (activeTab === 'orders') {
    midBody = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap">
        <div>
          <div style="font-size:13px;font-weight:700;color:var(--text)">Orders (${contactOrders.length})</div>
          <div class="cell-sub">Click any order row to expand SKU, unit price, discount, payment method and tracking number, or open the right-side Drawer.</div>
        </div>
      </div>
      ${contactOrders.length ? contactOrders.map(o => {
        const exp = !!CRMXS.expandedOrderIds[o.id];
        return `
          <div class="c360-row-card">
            <div class="c360-row-head" style="cursor:pointer" onclick="cxToggleOrderExpand('${o.id}')">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="mono-id" style="font-weight:700">${cxEsc(o.id)}</span>
                <span class="badge ${o.status==='Completed'?'b-green':o.status==='Processing'?'b-blue':'b-amber'}">${cxEsc(o.status)}</span>
                <span class="cell-sub num">${cxEsc(o.date)}</span>
              </div>
              <div style="display:flex;align-items:center;gap:10px">
                <span class="num" style="font-size:14px;font-weight:700">${cxFmtMoney(o.total)}</span>
                <button type="button" class="btn btn-xs btn-secondary" onclick="event.stopPropagation();cxOpenDrawer('order','${c.id}::${o.id}')">Details Drawer</button>
                <span class="cell-sub">${exp ? '▾' : '▸'}</span>
              </div>
            </div>
            <div class="cell-sub" style="margin-top:4px">${cxEsc(o.items.map(it => `${it.name} ×${it.qty}`).join(' · '))}</div>
            ${exp ? `
              <div class="c360-order-detail">
                <table class="c360-sku-table">
                  <thead><tr><th>SKU</th><th>Item</th><th style="text-align:right">Qty</th><th style="text-align:right">Unit Price</th><th style="text-align:right">Subtotal</th></tr></thead>
                  <tbody>
                    ${o.items.map(it => `
                      <tr>
                        <td class="mono-id">${cxEsc(it.sku)}</td>
                        <td style="color:var(--text)">${cxEsc(it.name)}</td>
                        <td style="text-align:right" class="num">${it.qty}</td>
                        <td style="text-align:right" class="num">${cxFmtMoney(it.unitPrice)}</td>
                        <td style="text-align:right" class="num"><b>${cxFmtMoney(it.qty * it.unitPrice)}</b></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
                <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-top:4px;font-size:11.5px;color:var(--text-2)">
                  <span><b>Payment method:</b> ${cxEsc(o.paymentMethod)} · <span class="mono-id">${cxEsc(o.paymentRef)}</span></span>
                  <span><b>Discount:</b> <span class="num">${o.discount ? '-' + cxFmtMoney(o.discount) : '—'}</span></span>
                  <span><b>Tracking:</b> ${cxEsc(o.carrier)} · <span class="mono-id">${cxEsc(o.trackingNo)}</span></span>
                </div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('') : `<div style="padding:26px;text-align:center;color:var(--muted);border:1px dashed var(--border);border-radius:7px">No orders for this contact yet.</div>`}
    `;
  } else if (activeTab === 'loyalty') {
    midBody = hasCommerce || contactLoyalty.length ? `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;border:1px solid var(--border);border-radius:7px;background:var(--bg);margin-bottom:14px;flex-wrap:wrap;gap:10px">
        <div>
          <div style="font-size:12px;color:var(--muted)">Available Balance</div>
          <div class="kpi-val blue">${c.points.toLocaleString()} pts</div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" onclick="cxAdjustPointsPrompt('${c.id}')">Adjust Points</button>
      </div>
      <div style="font-size:12.5px;font-weight:700;margin-bottom:6px">Points Ledger</div>
      ${contactLoyalty.length ? contactLoyalty.map(row => `
        <div class="c360-pt-row">
          <div>
            <div style="font-weight:600;color:var(--text)">${cxEsc(row.event)}</div>
            <div class="cell-sub">${cxEsc(row.date)} · by ${cxEsc(row.by)}</div>
          </div>
          <div style="text-align:right">
            <div class="num" style="font-weight:700;color:${row.delta.startsWith('+')?'var(--green)':'var(--red)'}">${cxEsc(row.delta)}</div>
            <div class="cell-sub num">Balance ${cxEsc(row.balance)}</div>
          </div>
        </div>
      `).join('') : '<div class="cell-sub">No points activity yet.</div>'}
    ` : `<div style="padding:26px;text-align:center;color:var(--muted);border:1px dashed var(--border);border-radius:7px">This contact has no transactions or points history yet — no empty points account is created automatically.</div>`;
  } else if (activeTab === 'surveys') {
    midBody = `
      <div class="c360-survey-kpi">
        <div class="c360-survey-box">
          <div class="cell-sub">CSAT Score</div>
          <div class="kpi-val" style="color:var(--green);margin-top:4px">${cxEsc(c.csat)}</div>
          <div class="cell-sub">Consolidated here — no longer repeated in the right rail.</div>
        </div>
        <div class="c360-survey-box">
          <div class="cell-sub">NPS Score</div>
          <div class="kpi-val" style="color:var(--primary);margin-top:4px">${cxEsc(c.nps)}</div>
          <div class="cell-sub">Net Promoter Score</div>
        </div>
      </div>
      <div style="font-size:12.5px;font-weight:700;margin-bottom:8px">Survey Responses (${contactSurveys.length})</div>
      ${contactSurveys.length ? contactSurveys.map(sv => `
        <div class="c360-row-card">
          <div class="c360-row-head" style="margin-bottom:5px">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <span class="mono-id">${cxEsc(sv.id)}</span>
              <span class="badge ${sv.type==='CSAT'?'b-green':'b-blue'}">${cxEsc(sv.type)} ${cxEsc(sv.score)}</span>
              <span class="badge b-gray">${cxEsc(sv.channel)}</span>
              <span class="cell-sub">Ref: <span class="mono-id">${cxEsc(sv.ref)}</span></span>
            </div>
            <span class="cell-sub num">${cxEsc(sv.date)}</span>
          </div>
          <div style="font-size:12.5px;color:var(--text-2)">"${cxEsc(sv.comment)}"</div>
        </div>
      `).join('') : '<div class="cell-sub">No survey responses yet.</div>'}
    `;
  } else {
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
        <div class="field"><label>Salesperson</label><input class="input" value="${cxEsc(c.owner)}" readonly /></div>
        <div class="field"><label>Store</label><input class="input" value="${cxEsc(c.store)}" readonly /></div>
        <div class="field"><label>Joined</label><input class="input" value="${cxEsc(c.joined)}" readonly /></div>
      </div>
      <button type="button" class="btn btn-primary btn-sm" onclick="cxSaveProfileEdits('${c.id}')">Save Changes</button>

      <div class="divider" style="margin:16px 0"></div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap">
        <div>
          <h3 style="font-size:13.5px;font-weight:700">Consent & Marketing Opt-in Channels</h3>
          <div class="cell-sub">Toggling a switch syncs instantly with the Opt-in Quick Status on the left and Compliance & Guardrails on the right.</div>
        </div>
      </div>
      <div class="table-wrap" style="min-width:0">
        <table style="min-width:0">
          <thead><tr><th>Channel</th><th>Opt-in Status</th><th style="width:120px">On / Off</th><th>Updated</th><th>Source</th></tr></thead>
          <tbody>
            ${[
              { key: 'wa', label: 'WhatsApp', updated: 'Today 09:58', source: c.firstTouch.sourceRef },
              { key: 'email', label: 'Email', updated: '24 Dec 2026', source: 'Order Checkout' },
              { key: 'sms', label: 'SMS Marketing', updated: '12 Aug 2026', source: 'Default Guardrail' },
              { key: 'ig', label: 'Instagram DM', updated: '31 Dec 2026', source: 'IG Lead Form' }
            ].map(ch => {
              const on = !!c.optIn[ch.key];
              return `
                <tr>
                  <td style="font-weight:600;color:var(--text)">${ch.label}</td>
                  <td><span class="badge ${on?'b-green':'b-amber'}" style="font-weight:700">${on?'OPTED_IN':'OPTED_OUT'}</span></td>
                  <td>
                    <label class="switch-wrap opt-in-sw" aria-label="${ch.label} opt-in toggle">
                      <input type="checkbox" ${on?'checked':''} onchange="cxToggleOptIn('${c.id}','${ch.key}')" />
                      <span class="switch"></span>
                      <span style="font-weight:700;font-size:11px;color:${on?'#15803d':'var(--muted)'}">${on?'ON':'OFF'}</span>
                    </label>
                  </td>
                  <td class="num">${ch.updated}</td>
                  <td>${cxEsc(ch.source)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>

      <div class="divider" style="margin:16px 0"></div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <h3 style="font-size:13.5px;font-weight:700">Custom CRM Fields & Saved Addresses</h3>
        <button type="button" class="btn btn-secondary btn-xs" onclick="cxCopyText('segment=${(c.segments||[]).join(',')};store=${c.store}','Copied CRM fields')">Copy</button>
      </div>
      <div style="padding:12px 14px;background:var(--bg);border:1px solid var(--border);border-radius:7px;font-size:12px;color:var(--text-2);display:flex;flex-direction:column;gap:6px">
        <div style="display:flex;gap:16px;flex-wrap:wrap">
          <span><b>First Source Ref:</b> ${cxEsc(c.firstTouch.sourceRef)}</span>
          <span><b>Last Ad ID:</b> ${cxEsc(c.lastTouch.adId)}</span>
          <span><b>Tier:</b> ${cxEsc(c.tier)}</span>
        </div>
        <div class="cell-sub">Default Shipping: Unit 1208, Harbour Centre, Tsim Sha Tsui, Kowloon, Hong Kong</div>
      </div>
    `;
  }

  return `
    <div class="c360-top">
      <div class="c360-head">
        <div class="c360-id">
          <button type="button" class="btn btn-secondary btn-sm" onclick="cxNavigate('contacts')">← Back to Contacts</button>
          <div class="c-avatar">${cxEsc(c.initials)}<span class="dot dot-green"></span></div>
          <div>
            <div class="c360-name-row">
              <span class="c360-name">${cxEsc(c.name)}</span>
              <span class="badge b-blue">Tier ${cxEsc(c.tier)}</span>
              <span class="badge ${c.lifecycle==='Customer'?'b-green':c.lifecycle==='Hot Lead'?'b-amber':'b-gray'}">${cxEsc(c.lifecycle)}</span>
              <button type="button" class="lock-btn ${c.lifecycleLocked?'locked':''}" onclick="cxToggleLifecycleLock('${c.id}')" title="Manual Override Lock: prevents automation scripts from overwriting the Lifecycle Stage">
                ${c.lifecycleLocked ? CXIC.lock : CXIC.unlock}
                <span>${c.lifecycleLocked ? 'Manual Override Lock' : 'Auto Unlocked'}</span>
              </button>
            </div>
            <div class="cell-sub num">${cxEsc(c.code)}</div>
          </div>
        </div>
        <div class="head-actions">
          <button type="button" class="btn btn-primary btn-sm" onclick="CRMXS.selectedInboxContactId='${c.id}';cxNavigate('inbox')">Open in Inbox</button>
          <button type="button" class="btn btn-secondary btn-sm" onclick="CRMXS.contactTab='profile-consent';cxRender()">Edit Profile</button>
          <button type="button" class="btn btn-secondary btn-sm" onclick="CRMXS.contactTab='service-record';cxRender();setTimeout(()=>document.getElementById('inline-note-input')?.focus(),50)">Add Note</button>
          <button type="button" class="btn btn-secondary btn-sm" onclick="cxAdjustPointsPrompt('${c.id}')">Adjust Points</button>
          <button type="button" class="btn btn-secondary btn-sm" onclick="cxToast('Merge contacts tool opened (Merge Demo)')">Merge</button>
          <button type="button" class="btn btn-danger-outline btn-sm" onclick="cxToast('Block confirmation opened (demo mode — not actually blocked)','amber')">Block</button>
        </div>
      </div>
      <div class="c360-meta" style="justify-content:space-between">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
          <span>Store <b style="color:var(--text)">${cxEsc(c.store)}</b></span>
          <span>Joined <b style="color:var(--text)">${cxEsc(c.joined)}</b></span>
          <span>Opt-in <b style="color:${c.optIn.wa?'var(--green)':'var(--amber)'}">${c.optIn.wa?'WhatsApp Active':'WhatsApp Off'}</b></span>
          ${c.lifecycleLocked ? `<span style="color:var(--purple)">${CXIC.lock} Locked by ${cxEsc(c.lifecycleLockBy)}</span>` : ''}
        </div>
        <div style="display:flex;align-items:center;gap:7px">
          <span class="cell-sub" style="font-weight:600">Profile Preset:</span>
          <div class="preset-switch" role="group" aria-label="Contact 360 profile preset">
            ${[
              { id: 'neutral', label: 'Neutral' },
              { id: 'sales', label: 'Sales & Retail' },
              { id: 'support', label: 'Support' }
            ].map(p => `<button type="button" class="preset-btn ${preset===p.id?'active':''}" onclick="cxSetContactPreset('${p.id}')">${p.label}</button>`).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="c360-grid">
      <!-- Left Column: Salesperson, Channels, Tags, Segments & Attribution -->
      <div class="c360-col">
        <div class="side-card">
          <div class="side-title" style="margin-bottom:2px"><span>Salesperson</span></div>
          <select class="select" style="width:100%;margin-top:5px;margin-bottom:10px" onchange="cxChangeContactOwner('${c.id}',this.value)">
            ${CXOWNERS.map(o => `<option ${c.owner===o?'selected':''} value="${cxEsc(o)}">${cxEsc(o)}</option>`).join('')}
          </select>
          <div class="kv"><span class="kv-k">Phone</span><span class="kv-v num">${cxEsc(c.phone)}</span></div>
          <div class="kv"><span class="kv-k">Email</span><span class="kv-v">${cxEsc(c.email)}</span></div>
          <div class="kv"><span class="kv-k">Country</span><span class="kv-v">${cxEsc(c.country)}</span></div>
          <div class="kv"><span class="kv-k">Language</span><span class="kv-v">${cxEsc(c.language)}</span></div>
          <div class="kv"><span class="kv-k">Birthday</span><span class="kv-v">${cxEsc(c.birthday)}</span></div>
          <div class="kv"><span class="kv-k">Gender</span><span class="kv-v">${cxEsc(c.gender)}</span></div>

          <div class="divider"></div>
          <div class="side-title"><span>Connected Channels</span><button type="button" class="btn-ghost" style="font-size:11.5px" onclick="CRMXS.contactTab='profile-consent';cxRender()">Manage</button></div>
          <div class="kv"><span class="kv-k">WhatsApp<div class="cell-sub num">${cxEsc(c.channels.wa||'—')}</div></span><span class="badge ${c.channels.wa?'b-blue':'b-gray'}">${c.channels.wa?'Linked':'Not linked'}</span></div>
          <div class="kv"><span class="kv-k">Facebook<div class="cell-sub">${cxEsc(c.channels.fb||'—')}</div></span><span class="badge ${c.channels.fb?'b-blue':'b-gray'}">${c.channels.fb?'Linked':'Not linked'}</span></div>
          <div class="kv"><span class="kv-k">Instagram<div class="cell-sub">${cxEsc(c.channels.ig||'—')}</div></span><span class="badge ${c.channels.ig?'b-blue':'b-gray'}">${c.channels.ig?'Linked':'Not linked'}</span></div>
          <div class="kv"><span class="kv-k">Email<div class="cell-sub">${cxEsc(c.channels.email||'—')}</div></span><span class="badge ${c.channels.email?'b-blue':'b-gray'}">${c.channels.email?'Linked':'Not linked'}</span></div>
          <div class="kv"><span class="kv-k">SMS<div class="cell-sub">${cxEsc(c.channels.sms||'—')}</div></span><span class="badge ${c.channels.sms?'b-blue':'b-gray'}">${c.channels.sms?'Linked':'Not linked'}</span></div>

          <div class="divider"></div>
          <div class="side-title"><span>Opt-in Quick Status</span></div>
          <div class="opt-grid">
            <button type="button" class="opt-btn ${c.optIn.wa?'in':'out'}" onclick="cxToggleOptIn('${c.id}','wa')">● WA ${c.optIn.wa?'IN':'OUT'}</button>
            <button type="button" class="opt-btn ${c.optIn.email?'in':'out'}" onclick="cxToggleOptIn('${c.id}','email')">● Email ${c.optIn.email?'IN':'OUT'}</button>
            <button type="button" class="opt-btn ${c.optIn.sms?'in':'out'}" onclick="cxToggleOptIn('${c.id}','sms')">● SMS ${c.optIn.sms?'IN':'OUT'}</button>
            <button type="button" class="opt-btn ${c.optIn.ig?'in':'out'}" onclick="cxToggleOptIn('${c.id}','ig')">● IG ${c.optIn.ig?'IN':'OUT'}</button>
          </div>
          <div class="cell-sub" style="margin-top:6px">Toggles sync instantly with Profile & Consent and Compliance & Guardrails.</div>

          <div class="divider"></div>
          <div class="side-title"><span>Tags</span><span class="cell-sub" style="font-weight:500">Manual / AI</span></div>
          <div class="tag-list">
            ${c.tags.map((tg, idx) => {
              const src = getTagSource(tg);
              return `<span class="tag-chip">${cxEsc(tg)} <span class="tag-src ${src==='AI'?'ai':'manual'}" title="Tag source: ${src}">${src}</span> <button type="button" onclick="cxRemoveContactTag('${c.id}',${idx})" title="Remove">×</button></span>`;
            }).join('')}
          </div>
          <div style="display:flex;gap:5px;margin-top:6px">
            <input id="new-tag-input" class="input" style="flex:1;min-width:0" placeholder="Add tag..." onkeydown="if(event.key==='Enter') cxAddContactTag('${c.id}')" />
            <select class="select" style="width:74px;padding:0 5px;font-size:11px" onchange="CRMXS.newTagSource=this.value" title="Tag source">
              <option value="Manual" ${CRMXS.newTagSource==='Manual'?'selected':''}>Manual</option>
              <option value="AI" ${CRMXS.newTagSource==='AI'?'selected':''}>AI</option>
            </select>
            <button type="button" class="btn btn-secondary btn-sm" onclick="cxAddContactTag('${c.id}')">Add</button>
          </div>

          <div class="divider"></div>
          <div class="side-title"><span>Segments</span><span class="badge b-gray">Read-only</span></div>
          <div class="seg-list">
            ${(c.segments && c.segments.length) ? c.segments.map(seg => `<span class="seg-badge">${cxEsc(seg)}</span>`).join('') : '<span class="cell-sub">Not in any Segment yet</span>'}
          </div>
        </div>

        <!-- Attribution (Read-Only) -->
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
      </div>

      <!-- Middle Column: Separated Tabs (Zero Duplication) -->
      <div class="c360-col">
        <div class="card" style="overflow:hidden">
          <div class="c-tabs-scroll" role="tablist" aria-label="Contact 360 sections">
            ${tabs.map(t => `<button type="button" role="tab" aria-selected="${activeTab===t.id}" class="c-tab ${activeTab===t.id?'active':''}" onclick="CRMXS.contactTab='${t.id}';cxRender()">${cxEsc(t.label)}</button>`).join('')}
          </div>
          <div class="c-tab-body">${midBody}</div>
        </div>
      </div>

      <!-- Right Column: Neutral + Conditional Summary -->
      <div class="c360-col">
        <div class="side-card">
          <div class="side-title"><span>Relationship Pulse</span><span class="badge ${win24Open?'b-green':'b-gray'}">${win24Open?'24h Open':'24h Closed'}</span></div>
          <div class="kv"><span class="kv-k">Last interaction</span><span class="kv-v num">${cxEsc(latestLog ? (latestLog.lastActivityAt || latestLog.inboundAt) : '—')}</span></div>
          <div class="kv"><span class="kv-k">Primary channel</span><span class="kv-v">${cxEsc(primaryChannel)}</span></div>
          <div class="kv"><span class="kv-k">Total Sessions</span><span class="kv-v num">${contactLogs.length}</span></div>
          <div class="kv"><span class="kv-k">24h window</span><span class="kv-v">${win24Open ? `<span style="color:var(--green);font-weight:600">${cxEsc(openWinLog.window24h.remaining || 'Reply instantly')}</span>` : '<span style="color:var(--muted)">Template message required</span>'}</span></div>
          <div class="divider"></div>
          <div class="side-title" style="margin-bottom:5px"><span>Lifecycle Stage</span>${c.lifecycleLocked ? `<span class="badge b-purple">${CXIC.lock} Locked</span>` : ''}</div>
          <select class="select" style="width:100%" onchange="cxChangeLifecycleStage('${c.id}',this.value)">
            ${['Subscriber','Qualified','Active Lead','Hot Lead','Customer','Churned'].map(st => `<option ${c.lifecycle===st?'selected':''} value="${st}">${st}</option>`).join('')}
          </select>
          <div class="cell-sub" style="margin-top:5px">Manual changes auto-enable the Manual Override Lock, so automation cannot overwrite it.</div>
        </div>

        <div class="side-card">
          <div class="side-title"><span>Open Work Summary</span></div>
          <button type="button" class="c360-work-row" onclick="CRMXS.contactTab='tickets';cxRender()">
            <span>Support Tickets</span>
            <b class="num">${openSupportCnt || '—'}</b>
          </button>
          <button type="button" class="c360-work-row" onclick="cxNavigate('deals')">
            <span>Sales Lead / Deals</span>
            <b class="num">${openLeadCnt || '—'}</b>
          </button>
          <button type="button" class="c360-work-row" onclick="CRMXS.contactTab='service-record';cxRender()">
            <span>Open Tasks</span>
            <b class="num">${openTaskCnt || '—'}</b>
          </button>
        </div>

        <div class="side-card">
          <div class="side-title"><span>Compliance & Guardrails</span></div>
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
              <b>Promotional broadcasts paused</b>
              <span>Due to an open complaint ticket ${cxEsc(openComplaint.id)}.</span>
              <button type="button" class="btn btn-xs btn-secondary" style="align-self:flex-start;margin-top:2px" onclick="cxOpenTicketFull('${openComplaint.id}')">View Complaint Ticket</button>
            </div>
          ` : ''}
        </div>

        ${showCommercial ? `
          <div class="side-card">
            <div class="side-title"><span>Commercial Summary</span><span class="badge ${preset==='sales'?'b-blue':'b-gray'}">${preset==='sales'?'Sales & Retail':'Conditional'}</span></div>
            <div class="kv"><span class="kv-k">Total Spend (LTV)</span><span class="kv-v num" style="font-size:14px;font-weight:700">${cxFmtMoney(c.ltv)}</span></div>
            <div class="kv"><span class="kv-k">YoY / AOV</span><span class="kv-v num">${cxEsc(c.yoy)} · ${cxFmtMoney(c.aov)}</span></div>
            <div class="kv"><span class="kv-k">Orders</span><span class="kv-v num"><span>${c.ordersCompleted} Completed</span> / <span>${c.ordersProcessing} Processing</span></span></div>
            <div class="kv"><span class="kv-k">Loyalty Points</span><span class="kv-v num" style="font-weight:700;color:var(--primary)">${c.points.toLocaleString()} pts</span></div>
            <div class="kv"><span class="kv-k">Last Order Date</span><span class="kv-v num">${cxEsc(c.lastOrderDate)}</span></div>
            ${preset === 'sales' ? `
              <div class="divider"></div>
              <div class="side-title" style="margin-bottom:5px"><span>Lead Score</span><span class="num" style="font-size:13px;font-weight:700;color:${cxScoreColor(c.leadScore)}">${c.leadScore} / 100</span></div>
              <div class="score-bar"><div class="score-fill" style="width:${c.leadScore}%;background:${cxScoreColor(c.leadScore)}"></div></div>
            ` : ''}
          </div>
        ` : `
          <div class="c360-hint">
            ${preset === 'support'
              ? '<b>Support view</b>: commercial and points cards are hidden automatically, so the focus stays on contact context, open work and compliance guardrails. All data is preserved.'
              : 'This contact has no transactions or points history, so <b>Commercial Summary</b> is hidden automatically to avoid empty deal or points boxes.'}
          </div>
        `}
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
          <button class="active" onclick="cxNavigate('deals')">List view</button>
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
            <button onclick="cxNavigate('deals')">List view</button>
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
              ` : '<div class="cell-sub" style="margin-bottom:8px">No linked logs</div>'}
              <div style="display:flex;gap:6px;margin-bottom:6px;flex-wrap:wrap">
                <select id="call-outcome" class="select" style="height:27px">
                  <option value="Answered">Answered</option>
                  <option value="Missed">Missed</option>
                  <option value="Callback">Callback</option>
                </select>
                <input id="call-note" class="input" style="flex:1;height:27px;min-width:120px" placeholder="Call summary (goes into the Service Record)..." />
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
                <button class="btn btn-secondary btn-xs" style="height:27px;padding:0 10px" onclick="cxVerifyDealAi('${selDeal.id}')">Confirm HUMAN_VERIFIED</button>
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
                <button class="btn btn-secondary btn-xs" style="height:27px" onclick="cxQuickAddDealTask('${selDeal.id}')">+ Create follow-up Task</button>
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
    const firstLog = t.linkedLogs.length ? CRMXS.serviceLogs.find(l => l.id === t.linkedLogs[0]) : null;
    el.innerHTML = `
      <div class="drawer-head">
        <div style="min-width:0">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;flex-wrap:wrap">
            <span class="mono-id">${cxEsc(t.id)}</span>
            <span class="badge ${t.mode==='sales_lead'?'b-purple':'b-blue'}">${t.mode==='sales_lead'?'Sales Lead':'Support SLA'}</span>
            <span class="badge ${cxPriBadgeClass(t.priority)}">${cxEsc(t.priority)}</span>
            ${t.isOrphan ? '<span class="badge b-amber">Unlinked</span>' : ''}
          </div>
          <h2 style="font-size:16px;font-weight:700">${cxEsc(t.subject)}</h2>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
          <button class="btn btn-primary btn-xs" style="height:30px" onclick="cxOpenTicketFull('${t.id}')" title="Full-screen ticket workspace">${CXIC.expandFull} Full screen</button>
          <button class="icon-btn" onclick="cxCloseDrawer()" aria-label="Close">${CXIC.close}</button>
        </div>
      </div>
      <div class="drawer-body">
        ${t.isComplaint && t.status !== 'Resolved' && t.status !== 'Closed' ? `
          <div class="alert alert-red"><b>Open Complaint Pause Active</b><span>This ticket is pausing promotional broadcasts for this contact. It lifts automatically once Resolved / Closed.</span></div>
        ` : ''}
        <div class="section-box">
          <div class="section-box-title">Status flow (Open → In Progress → Resolved → Closed)</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
            ${transitions.map(st => `<button class="btn btn-sm ${t.status===st?'btn-primary':'btn-secondary'}" onclick="cxSetTicketStatus('${t.id}','${st}')">${st}</button>`).join('')}
          </div>
          <div class="field">
            <label>Sub-status</label>
            <select class="select" onchange="cxSetTicketSubStatus('${t.id}',this.value)">
              ${subStatuses.map(ss => `<option ${t.subStatus===ss?'selected':''} value="${cxEsc(ss)}">${ss || '— (None)'}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="section-box">
          <div class="section-box-title"><span>Ticket summary & people</span><span class="num" style="color:${t.slaPaused?'var(--amber)':t.slaOverdue?'var(--red)':'var(--text-2)'};font-size:12px">${t.slaPaused?'Paused · ':''}${cxEsc(t.slaLabel)}</span></div>
          <p style="color:var(--text-2);margin-bottom:8px;white-space:pre-wrap">${cxEsc(t.description)}</p>
          <div class="kv"><span class="kv-k">Contact</span><span class="kv-v">${c ? `<button class="btn-ghost" onclick="cxCloseDrawer();cxNavigate('contact-profile',{contactId:'${c.id}'})">${cxEsc(c.name)} (${cxEsc(c.phone)})</button>` : cxEsc(t.orphanLabel)}</span></div>
          <div class="kv"><span class="kv-k">Creator / Reporter</span><span class="kv-v">${cxEsc(t.creator || CXCURRENT_USER)} · ${cxEsc(t.createdAt || '')}</span></div>
          <div class="kv"><span class="kv-k">Assignee</span><span class="kv-v">${cxEsc(t.owner)}</span></div>
          <div class="kv"><span class="kv-k">Watchers</span><span class="kv-v">${cxEsc((t.watchers || []).join(', ') || '—')}</span></div>
          <div class="kv"><span class="kv-k">Order / Store</span><span class="kv-v mono-id">${cxEsc(t.customFields?.orderId || '—')} · ${cxEsc(t.customFields?.storeCode || '—')}</span></div>
          ${t.isOrphan ? `<div class="kv"><span class="kv-k">Unlinked Reason</span><span class="kv-v" style="color:var(--amber)">${cxEsc(t.orphanReason)}</span></div>` : ''}
        </div>

        <div class="section-box">
          <div class="section-box-title"><span>Linked conversation preview (${firstLog ? firstLog.messages.length + ' messages' : '0'})</span><button class="btn-ghost" style="font-size:11.5px" onclick="cxOpenTicketFull('${t.id}')">Expand full Transcript →</button></div>
          ${firstLog ? `
            <div class="transcript-scroll" style="max-height:190px">
              ${firstLog.messages.slice(-4).map(m => `
                <div class="t-msg ${m.role}">
                  <div class="t-msg-head"><span>${cxEsc(m.sender || m.role)}</span><span>${cxEsc(m.time)}</span></div>
                  <div>${cxEsc(m.text)}</div>
                </div>
              `).join('')}
            </div>
          ` : '<div class="cell-sub">No linked logs</div>'}
        </div>

        <div class="section-box" style="background:#fafbfc">
          <div class="section-box-title"><span>Attachments (${(t.attachments||[]).length}) & Activity (${(t.comments||[]).length + (t.remarks||[]).length})</span></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" onclick="cxOpenTicketFull('${t.id}')">${CXIC.expandFull} Open Full-Screen comments / edit fields</button>
            <button class="btn btn-amber btn-sm" onclick="cxOpenConflictModal('${t.id}','${t.contactId || 'c-sml'}')">Test 409 Conflict</button>
          </div>
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn btn-secondary" onclick="cxCloseDrawer()">Close</button>
        <button class="btn btn-primary" onclick="cxOpenTicketFull('${t.id}')">${CXIC.expandFull} Full-Screen</button>
      </div>
    `;
    return;
  }

  if (type === 'log') {
    const l = CRMXS.serviceLogs.find(x => x.id === id);
    if (!l) return cxCloseDrawer();
    const c = cxGetContact(l.contactId);
    const cs = cxGetLogCallStats(l);
    const w = l.window24h || { open: false, label: 'Closed', remaining: '—' };
    const openTkts = cxGetOpenTicketsForIds(l.linkedTickets);
    const tpl = CXCLOSING_TEMPLATES[CRMXS.drawerClosingTpl];
    const previewMsg = tpl.body
      .replace('{{owner}}', c ? c.owner : (l.assignee || 'Samuel Lai'))
      .replace('{{phone}}', c ? c.phone : (l.orphanLabel || '+852 9111 1111'))
      + (openTkts.length ? `\n\n[Note: You still have active ticket(s) ${openTkts.map(x=>x.id).join(', ')} in progress. This message will not close them.]` : '');
    const promiseBlocked = CRMXS.drawerClosingTpl === 'FOLLOW_UP_PROMISE' && l.openTasks === 0;

    el.innerHTML = `
      <div class="drawer-head">
        <div style="min-width:0">
          <div style="display:flex;align-items:center;gap:5px;margin-bottom:4px;flex-wrap:wrap">
            <span class="mono-id">${cxEsc(l.id)}</span>
            <span class="badge b-gray">${cxEsc(l.channel)}</span>
            <span class="badge ${w.open ? 'b-green' : 'b-gray'}">${w.open ? '24h Open' : '24h Closed'}</span>
            <span class="badge ${cxStatusBadgeClass(l.status)}">${cxEsc(l.status)}</span>
          </div>
          <h2 style="font-size:15.5px;font-weight:700">${c ? cxEsc(c.name) : cxEsc(l.orphanLabel || 'Unlinked')} · Session</h2>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
          <button type="button" class="btn btn-primary btn-xs" onclick="cxOpenLogFull('${l.id}')">⤢ Full-Screen</button>
          <button type="button" class="icon-btn" onclick="cxCloseDrawer()" aria-label="Close">${CXIC.close}</button>
        </div>
      </div>
      <div class="drawer-body">
        <div class="alert alert-blue">
          <b>FRT: ${cxEsc(l.frt)} · Duration: ${cxEsc(l.totalDuration || '—')} · ${cxEsc(l.idleLabel)}</b>
          <span>Internal actions (Internal Note / reassign) <b>do not reset the idle timer</b>；24h Window：${cxEsc(w.remaining)}</span>
        </div>

        <div class="section-box">
          <div class="section-box-title"><span>Session Lifecycle & Pickup</span><span class="num">${cs.total ? `${cs.total} Calls (${cs.missed} Missed)` : '0 Calls'}</span></div>
          <div class="kv"><span class="kv-k">Inbound → Pickup</span><span class="kv-v num">${cxEsc(l.inboundAt)} → ${cxEsc(l.pickupAt || '—')}</span></div>
          <div class="kv"><span class="kv-k">Picked Up By</span><span class="kv-v">${cxEsc(l.pickedUpBy || '—')}</span></div>
          <div class="kv"><span class="kv-k">Current Assignee</span><span class="kv-v">${cxEsc(l.assignee || '—')}</span></div>
          <div class="kv"><span class="kv-k">Last Activity</span><span class="kv-v num">${cxEsc(l.lastActivityAt || '—')}</span></div>
          ${l.closedAt ? `<div class="kv"><span class="kv-k">Closed At</span><span class="kv-v num">${cxEsc(l.closedAt)}</span></div>` : ''}
        </div>

        <div class="section-box">
          <div class="section-box-title"><span>Conversation & calls preview (${l.messages.length})</span><button type="button" class="btn-ghost" style="font-size:11px" onclick="cxOpenLogFull('${l.id}')">Expand Full-Screen Workbench →</button></div>
          <div class="msg-list">
            ${l.messages.map(m => {
              if (m.role === 'call') {
                const call = (l.calls || []).find(x => x.id === m.callId);
                if (!call) return '';
                return `<div class="msg sys" style="display:flex;justify-content:space-between;align-items:center;gap:8px;background:${call.status==='Missed'?'var(--red-soft)':'var(--green-soft)'};border-color:${call.status==='Missed'?'var(--red-border)':'var(--green-border)'};color:${call.status==='Missed'?'var(--red)':'#166534'}"><span>📞 ${cxEsc(call.direction)} Call · <b>${cxEsc(call.status)}</b> (${cxEsc(call.duration)})</span><span class="num">${cxEsc(call.at)}</span></div>`;
              }
              return `<div class="msg ${m.role === 'internal' ? 'sys' : m.role}">${cxEsc(m.text)}<div class="msg-meta"><span>${cxEsc(m.time)}</span><span>${m.role==='sys'?'System':m.role==='internal'?'Internal Note (No Idle Reset)':m.role==='in'?'Customer':'Agent'}${m.role==='out' && m.read ? ' · ✓✓ Read' : ''}</span></div></div>`;
            }).join('')}
          </div>
          <div style="display:flex;gap:6px;margin-top:10px">
            <input id="crmx-log-internal-note" class="input" style="flex:1" placeholder="Add an internal note (no idle reset)..." />
            <button type="button" class="btn btn-secondary btn-sm" onclick="cxAddLogInternalNote('${l.id}')">Add Note</button>
          </div>
        </div>

        <div class="section-box">
          <div class="section-box-title"><span>AI Intelligence</span>${cxSentimentBadgeHtml(l.aiSentiment)}</div>
          <div class="sl-sent-box ${cxSentimentBoxClass(l.aiSentiment)}" style="margin-top:0;margin-bottom:8px">${cxEsc(l.sentimentNote || '')}</div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px">
            <span style="font-size:11.5px;font-weight:600;color:var(--muted)">Quick-fix AI Category</span>
            ${cxConfBadgeHtml(l.confState, l.aiConf)}
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <select id="crmx-log-ai-cat" class="select" style="flex:1">
              ${CXCATEGORIES.map(cat => `<option ${l.aiCategory===cat?'selected':''} value="${cxEsc(cat)}">${cxEsc(cat)}</option>`).join('')}
            </select>
            <button type="button" class="btn btn-primary btn-sm" onclick="cxVerifyLogAi('${l.id}','drawer')">Mark Verified</button>
          </div>
        </div>

        <div class="section-box">
          <div class="section-box-title"><span>Closing Msg & Promise Guard</span><span class="badge ${l.openTasks>0?'b-green':'b-gray'}">Open Tasks: ${l.openTasks}</span></div>
          <div class="field" style="margin-bottom:8px">
            <label>Closing message template</label>
            <select class="select" onchange="CRMXS.drawerClosingTpl=this.value;cxRenderDrawer()">
              ${Object.entries(CXCLOSING_TEMPLATES).map(([k,v]) => `<option ${CRMXS.drawerClosingTpl===k?'selected':''} value="${k}">${cxEsc(v.label)}</option>`).join('')}
            </select>
          </div>
          ${openTkts.length ? `
            <div class="alert alert-blue" style="margin-bottom:8px">
              <b>Anti-confusion note: auto-filled {{open_ticket_ids}}</b>
              <span>Open tickets linked to this conversation: ${openTkts.map(x=>cxEsc(x.id)).join(', ')}</span>
            </div>
          ` : ''}
          ${promiseBlocked ? `
            <div class="alert alert-amber" style="margin-bottom:8px">
              <b>PROMISE_GUARD_TASK_REQUIRED (422)</b>
              <span>FOLLOW_UP_PROMISE selected but no open Task — closing blocked.</span>
              <button type="button" class="btn btn-secondary btn-xs" style="align-self:flex-start;margin-top:4px" onclick="cxCreateTaskForLog('${l.id}')">+ Add Task to Unlock</button>
            </div>
          ` : CRMXS.drawerClosingTpl === 'FOLLOW_UP_PROMISE' ? `
            <div class="alert alert-green" style="margin-bottom:8px"><b>Promise Guard passed</b><span>${l.openTasks} open follow-up Task(s) linked — safe to close.</span></div>
          ` : ''}
          <textarea class="textarea" rows="4" style="width:100%;background:var(--bg)" readonly>${cxEsc(previewMsg)}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px">
            <button type="button" class="btn btn-primary btn-sm" ${promiseBlocked?'disabled':''} onclick="cxCloseLogWithMsg('${l.id}')">Send & Close</button>
          </div>
        </div>
      </div>
      <div class="drawer-foot" style="justify-content:space-between">
        <button type="button" class="btn btn-secondary" onclick="cxCloseDrawer()">Close</button>
        <button type="button" class="btn btn-primary" onclick="cxOpenLogFull('${l.id}')">⤢ Full-Screen Workbench</button>
      </div>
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
          <div class="section-box-title"><span>Follow-up Tasks (${d.tasks.length})</span><button class="btn btn-xs btn-secondary" onclick="quickAddDealTask('${d.id}')">+ Add Task</button></div>
          ${d.tasks.length ? d.tasks.map((tk, i) => `
            <label style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-soft);cursor:pointer">
              <input type="checkbox" ${tk.done?'checked':''} onchange="toggleDealTask('${d.id}',${i})" />
              <span style="flex:1;text-decoration:${tk.done?'line-through':'none'};color:${tk.done?'var(--subtle)':'var(--text)'}">${cxEsc(tk.text)}</span>
              <span class="cell-sub num">${cxEsc(tk.due)}</span>
            </label>
          `).join('') : '<div class="cell-sub">No follow-up Task yet.</div>'}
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

  if (type === 'order') {
    const parts = String(id).split('::');
    const oc = cxGetContact(parts[0]);
    const o = oc && (oc.orders || []).find(x => x.id === parts[1]);
    if (!oc || !o) return cxCloseDrawer();
    const subTotal = o.items.reduce((s, it) => s + it.qty * it.unitPrice, 0);
    el.innerHTML = `
      <div class="drawer-head">
        <div style="min-width:0">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;flex-wrap:wrap">
            <span class="mono-id">${cxEsc(o.id)}</span>
            <span class="badge ${o.status==='Completed'?'b-green':o.status==='Processing'?'b-blue':'b-amber'}">${cxEsc(o.status)}</span>
          </div>
          <h2 style="font-size:16px;font-weight:700">Order Details · ${cxEsc(oc.name)}</h2>
        </div>
        <button class="icon-btn" onclick="cxCloseDrawer()" aria-label="Close">${CXIC.close}</button>
      </div>
      <div class="drawer-body">
        <div class="section-box">
          <div class="section-box-title">Line Items (SKU Breakdown)</div>
          <table class="c360-sku-table">
            <thead><tr><th>SKU</th><th>Item</th><th style="text-align:right">Qty</th><th style="text-align:right">Unit Price</th><th style="text-align:right">Subtotal</th></tr></thead>
            <tbody>
              ${o.items.map(it => `
                <tr>
                  <td class="mono-id">${cxEsc(it.sku)}</td>
                  <td style="color:var(--text)">${cxEsc(it.name)}</td>
                  <td style="text-align:right" class="num">${it.qty}</td>
                  <td style="text-align:right" class="num">${cxFmtMoney(it.unitPrice)}</td>
                  <td style="text-align:right" class="num"><b>${cxFmtMoney(it.qty * it.unitPrice)}</b></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div class="divider"></div>
          <div class="kv"><span class="kv-k">Subtotal</span><span class="kv-v num">${cxFmtMoney(subTotal)}</span></div>
          <div class="kv"><span class="kv-k">Discount</span><span class="kv-v num">${o.discount ? '-' + cxFmtMoney(o.discount) : '—'}</span></div>
          <div class="kv"><span class="kv-k"><b>Order Total</b></span><span class="kv-v num" style="font-size:15px;font-weight:700">${cxFmtMoney(o.total)}</span></div>
        </div>
        <div class="section-box">
          <div class="section-box-title">Payment & Fulfillment</div>
          <div class="kv"><span class="kv-k">Order Date</span><span class="kv-v num">${cxEsc(o.date)}</span></div>
          <div class="kv"><span class="kv-k">Payment Method</span><span class="kv-v">${cxEsc(o.paymentMethod)}</span></div>
          <div class="kv"><span class="kv-k">Payment Ref</span><span class="kv-v mono-id">${cxEsc(o.paymentRef)}</span></div>
          <div class="kv"><span class="kv-k">Carrier</span><span class="kv-v">${cxEsc(o.carrier)}</span></div>
          <div class="kv"><span class="kv-k">Tracking No.</span><span class="kv-v mono-id">${cxEsc(o.trackingNo)}</span></div>
          <div class="kv"><span class="kv-k">Shipping</span><span class="kv-v" style="text-align:right">${cxEsc(o.shippingAddr || '—')}</span></div>
        </div>
      </div>
      <div class="drawer-foot">
        <button class="btn btn-secondary" onclick="cxCopyText('${cxEsc(o.trackingNo)}','Tracking number copied')">Copy Tracking No.</button>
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
  cxCloseContactSearchPopup();
  CRMXS.createDraft = null;
  document.getElementById('crmx-modal-box').classList.remove('modal-lg');
  document.getElementById('crmx-modal-backdrop').classList.remove('open');
}
function cxOpenCreateTicketModal(presetContactId = 'c-sml', fromConflict = false) {
  CRMXS.createDraft = {
    mode: 'support',
    subject: '',
    category: 'Payment / FPS',
    priority: 'P2',
    contactId: presetContactId || 'c-sml',
    contactQuery: '',
    isOrphan: false,
    orphanChannel: 'WhatsApp',
    orphanReason: '',
    creator: CXCURRENT_USER,
    owner: 'Samuel Lai',
    assigneeQuery: '',
    watchers: [CXCURRENT_USER],
    slaPolicy: 'P2 High (4h Resolution)',
    dueDate: '2027-01-01 18:00',
    isComplaint: false,
    orderId: '',
    paymentRef: '',
    storeCode: 'HK-TST-01',
    affectedChannel: 'WhatsApp',
    customNote: '',
    customOpen: true,
    description: '',
    attachments: [],
    fromConflict: !!fromConflict,
    openFullAfter: true
  };
  document.getElementById('crmx-modal-box').classList.add('modal-lg');
  cxRenderCreateTicketModal();
  document.getElementById('crmx-modal-backdrop').classList.add('open');
}

function cxRenderCreateTicketModal() {
  const d = CRMXS.createDraft;
  if (!d) return;
  const selC = d.contactId ? cxGetContact(d.contactId) : null;
  const aq = (d.assigneeQuery || '').trim().toLowerCase();
  const matchedOwners = CXTEAM.filter(o => !aq || o.toLowerCase().includes(aq));

  document.getElementById('crmx-modal-box').innerHTML = `
    <div class="modal-head">
      <div style="min-width:0">
        <h3 style="font-size:15.5px;font-weight:700">${d.fromConflict ? '+ Force new Ticket (confirmed different issue)' : '+ Create Ticket'}</h3>
        <div class="cell-sub">Pick a contact in the Search Contact popup · Core & Custom Fields, Watchers and drag-and-drop attachments supported.</div>
      </div>
      <button type="button" class="icon-btn" onclick="CRMXS.createDraft=null;document.getElementById('crmx-modal-box').classList.remove('modal-lg');cxCloseModal()">${CXIC.close}</button>
    </div>
    <form id="crmx-create-ticket-form" onsubmit="cxSubmitCreateTicket(event)" style="display:flex;flex-direction:column;min-height:0;overflow:hidden;flex:1">
      <div class="modal-body" style="flex:1;overflow-y:auto">
        <div class="modal-body-grid">
          <!-- Left Column: Subject, Contact Picker Popup, Description, Attachments, Custom Fields -->
          <div class="modal-section">
            <div class="modal-section-title">Primary Details</div>
            <div class="field-row" style="grid-template-columns:138px minmax(0,1fr)">
              <div class="field">
                <label>Issue Mode</label>
                <select class="select" onchange="CRMXS.createDraft.mode=this.value">
                  <option value="support" ${d.mode==='support'?'selected':''}>support (SLA)</option>
                  <option value="sales_lead" ${d.mode==='sales_lead'?'selected':''}>sales_lead</option>
                </select>
              </div>
              <div class="field">
                <label>Subject *</label>
                <input class="input" id="crmx-nt-subject" required value="${cxEsc(d.subject)}" oninput="CRMXS.createDraft.subject=this.value" placeholder="e.g. Stripe refund receipt mismatch" />
              </div>
            </div>

            <!-- Contact Field -> Independent Search Contact Popup -->
            <div class="field">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                <label>Contact</label>
                <label style="display:inline-flex;align-items:center;gap:5px;font-weight:600;color:#92400e;font-size:11.5px;cursor:pointer">
                  <input type="checkbox" ${d.isOrphan?'checked':''} onchange="CRMXS.createDraft.isOrphan=this.checked;cxRenderCreateTicketModal()" />
                  Create as unlinked
                </label>
              </div>
              ${d.isOrphan ? `
                <div style="display:flex;flex-direction:column;gap:8px;padding:10px 12px;background:var(--amber-soft);border:1px solid var(--amber-border);border-radius:8px">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                    <div style="font-size:11.5px;color:#92400e"><b>Unlinked mode (no Contact bound)</b> — Source channel and reason are required.</div>
                    <button type="button" class="btn btn-xs btn-secondary" onclick="cxOpenContactSearchPopup()">${CXIC.search} Search contacts</button>
                  </div>
                  <div class="field-row">
                    <div class="field"><label>source_channel *</label><select class="select" id="crmx-nt-orphan-ch" onchange="CRMXS.createDraft.orphanChannel=this.value">${['WhatsApp','Web Chat','Instagram','Facebook','Email'].map(ch => `<option ${d.orphanChannel===ch?'selected':''}>${ch}</option>`).join('')}</select></div>
                    <div class="field"><label>Unlinked Reason *</label><input class="input" id="crmx-nt-orphan-reason" value="${cxEsc(d.orphanReason)}" oninput="CRMXS.createDraft.orphanReason=this.value" placeholder="e.g. anonymous visitor, identity not verified" /></div>
                  </div>
                </div>
              ` : selC ? `
                <div class="contact-picker-trigger">
                  <div class="cp-card-left">
                    <div class="c-avatar" style="width:34px;height:34px;font-size:12px">${cxEsc(selC.initials)}</div>
                    <div style="min-width:0">
                      <div style="font-weight:700;color:var(--text);display:flex;align-items:center;gap:5px;flex-wrap:wrap">
                        <span>${cxEsc(selC.name)}</span>
                        <span style="font-weight:400;color:var(--subtle);font-size:11.5px">${cxEsc(selC.code)}</span>
                        <span class="badge b-blue">${cxEsc(selC.lifecycle)}</span>
                      </div>
                      <div class="cp-card-meta">
                        <span class="num">${cxEsc(selC.phone)}</span>
                        <span>${cxEsc(selC.email)}</span>
                        <span>${cxEsc(selC.lastTouch.channel)} · Last interaction ${cxEsc(selC.lastTouch.at)}</span>
                      </div>
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
                    <button type="button" class="btn btn-sm btn-primary" onclick="cxOpenContactSearchPopup()">${CXIC.search} Change</button>
                  </div>
                </div>
              ` : `
                <div class="contact-picker-trigger empty">
                  <div class="cell-sub">No contact selected — use the button to search by Name / Phone / Email.</div>
                  <button type="button" class="btn btn-sm btn-primary" onclick="cxOpenContactSearchPopup()">${CXIC.search} Search / select Contact</button>
                </div>
              `}
            </div>

            <!-- Rich Description -->
            <div class="field">
              <label>Description</label>
              <div class="rich-toolbar">
                <button type="button" onclick="cxWrapDesc('**','**')" title="Bold"><b>B</b></button>
                <button type="button" onclick="cxWrapDesc('\n• ','')" title="Bullet">• List</button>
                <button type="button" onclick="cxWrapDesc('\`','\`')" title="Code">&lt;/&gt;</button>
                <button type="button" onclick="cxInsertDescTemplate()" style="margin-left:auto;color:var(--primary)">+ Insert triage template</button>
              </div>
              <textarea class="textarea rich-area" id="crmx-nt-desc" rows="4" oninput="CRMXS.createDraft.description=this.value" placeholder="Describe the issue, repro steps, affected orders and first assessment...">${cxEsc(d.description)}</textarea>
            </div>

            <!-- Attachments Drag & Drop -->
            <div class="field">
              <label>Attachments (drag & drop or pick files · images / PDF / Log)</label>
              <div class="dropzone" id="crmx-nt-dropzone" onclick="document.getElementById('crmx-nt-file-input').click()" ondragover="event.preventDefault();this.classList.add('over')" ondragleave="this.classList.remove('over')" ondrop="cxHandleDraftDrop(event)">
                ${CXIC.paperclip} Drop files here or <b>click to choose</b>（PNG / PDF / LOG / JSON）
                <input id="crmx-nt-file-input" type="file" multiple style="display:none" onchange="cxHandleDraftFiles(this.files)" />
              </div>
              ${d.attachments.length ? `
                <div class="att-grid">
                  ${d.attachments.map((att, idx) => `
                    <div class="att-card">
                      <div class="att-thumb" onclick="cxPreviewAttachmentObj('${cxEsc(att.name)}','${cxEsc(att.size)}','${cxEsc(att.url||'')}')">${att.url ? `<img src="${att.url}" alt="${cxEsc(att.name)}" />` : cxEsc((att.name.split('.').pop()||'FILE').toUpperCase().slice(0,4))}</div>
                      <div class="att-meta"><div class="att-name">${cxEsc(att.name)}</div><div class="att-size">${cxEsc(att.size)}</div></div>
                      <div class="att-actions"><button type="button" onclick="CRMXS.createDraft.attachments.splice(${idx},1);cxRenderCreateTicketModal()" title="Remove">×</button></div>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>

            <!-- Collapsible Custom Fields -->
            <div class="section-box" style="background:#fafbfc;padding:10px 12px">
              <button type="button" style="display:flex;align-items:center;justify-content:space-between;width:100%;font-size:12px;font-weight:700;color:var(--text)" onclick="CRMXS.createDraft.customOpen=!CRMXS.createDraft.customOpen;cxRenderCreateTicketModal()">
                <span>Custom Fields (tenant fields)</span>
                <span>${d.customOpen ? '▾' : '▸'}</span>
              </button>
              ${d.customOpen ? `
                <div class="field-row" style="margin-top:9px">
                  <div class="field"><label>Order ID</label><input class="input" value="${cxEsc(d.orderId)}" oninput="CRMXS.createDraft.orderId=this.value" placeholder="ORD-2026-XXXX" /></div>
                  <div class="field"><label>Payment Ref</label><input class="input" value="${cxEsc(d.paymentRef)}" oninput="CRMXS.createDraft.paymentRef=this.value" placeholder="FPS / Stripe Ref" /></div>
                  <div class="field"><label>Store / Branch</label><input class="input" value="${cxEsc(d.storeCode)}" oninput="CRMXS.createDraft.storeCode=this.value" placeholder="HK-TST-01" /></div>
                  <div class="field"><label>Affected Channel</label><input class="input" value="${cxEsc(d.affectedChannel)}" oninput="CRMXS.createDraft.affectedChannel=this.value" placeholder="WhatsApp / Email" /></div>
                </div>
              ` : ''}
            </div>
          </div>

          <!-- Right Column: Core Metadata (People, SLA, Flags) -->
          <div class="modal-section">
            <div class="modal-section-title">People & Core Metadata</div>
            <div class="field-row">
              <div class="field">
                <label>Category</label>
                <select class="select" onchange="CRMXS.createDraft.category=this.value">${CXCATEGORIES.map(c => `<option ${d.category===c?'selected':''} value="${cxEsc(c)}">${cxEsc(c)}</option>`).join('')}</select>
              </div>
              <div class="field">
                <label>Priority</label>
                <select class="select" onchange="CRMXS.createDraft.priority=this.value">${['P1','P2','P3','P4'].map(p => `<option ${d.priority===p?'selected':''} value="${p}">${p}</option>`).join('')}</select>
              </div>
            </div>
            <div class="field">
              <label>Creator / Reporter (defaults to you)</label>
              <input class="input" value="${cxEsc(d.creator)}" readonly style="background:var(--bg);color:var(--muted)" />
            </div>
            <div class="field">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <label>Assignee (searchable)</label>
                <button type="button" class="btn-ghost" style="font-size:11px" onclick="CRMXS.createDraft.owner=CXCURRENT_USER;CRMXS.createDraft.assigneeQuery='';cxRenderCreateTicketModal()">Assign to me</button>
              </div>
              <input class="input" placeholder="Filter teammates..." value="${cxEsc(d.assigneeQuery)}" oninput="cxFilterAssigneeSelect(this.value)" style="margin-bottom:4px" />
              <select class="select" id="crmx-nt-assignee-sel" onchange="CRMXS.createDraft.owner=this.value">
                ${matchedOwners.map(o => `<option ${d.owner===o?'selected':''} value="${cxEsc(o)}">${cxEsc(o)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Followers / Watchers (multi-select)</label>
              <div class="chip-picker">
                ${CXTEAM.map(o => {
                  const on = d.watchers.includes(o);
                  return `<button type="button" class="chip-toggle ${on?'on':''}" onclick="cxToggleDraftWatcher('${cxEsc(o)}')">${on?'✓ ':''}${cxEsc(o)}</button>`;
                }).join('')}
              </div>
            </div>
            <div class="field">
              <label>SLA Policy</label>
              <select class="select" onchange="CRMXS.createDraft.slaPolicy=this.value">${CXSLA_POLICIES.map(s => `<option ${d.slaPolicy===s?'selected':''} value="${cxEsc(s)}">${cxEsc(s)}</option>`).join('')}</select>
            </div>
            <div class="field">
              <label>Due Date</label>
              <input class="input" value="${cxEsc(d.dueDate)}" oninput="CRMXS.createDraft.dueDate=this.value" />
            </div>
            <label style="display:flex;align-items:flex-start;gap:8px;padding:9px 10px;background:var(--red-soft);border:1px solid var(--red-border);border-radius:7px;font-size:12px;cursor:pointer;color:#991b1b">
              <input type="checkbox" style="margin-top:2px" ${d.isComplaint?'checked':''} onchange="CRMXS.createDraft.isComplaint=this.checked" />
              <span><b>Complaint Flag</b><div style="font-size:11px;opacity:.85">When on, triggers the Open Complaint Pause guard and pauses promotional broadcasts.</div></span>
            </label>
          </div>
        </div>
      </div>
      <div class="modal-foot" style="justify-content:space-between;flex-wrap:wrap">
        <button type="button" class="btn btn-secondary" onclick="CRMXS.createDraft=null;document.getElementById('crmx-modal-box').classList.remove('modal-lg');cxCloseModal()">Cancel</button>
        <div style="display:flex;gap:8px">
          <button type="submit" class="btn btn-secondary" onclick="CRMXS.createDraft.openFullAfter=false">Create & Stay</button>
          <button type="submit" class="btn btn-primary" onclick="CRMXS.createDraft.openFullAfter=true">Create & Open Full View</button>
        </div>
      </div>
    </form>
  `;
}

function cxOpenContactSearchPopup() {
  if (!CRMXS.createDraft) return;
  cxRenderContactSearchPopup();
  document.getElementById('crmx-contact-popup-backdrop').classList.add('open');
  setTimeout(() => document.getElementById('crmx-cp-q-name')?.focus(), 40);
}

function cxCloseContactSearchPopup() {
  document.getElementById('crmx-contact-popup-backdrop')?.classList.remove('open');
}

function cxGetFilteredPopupContacts() {
  const f = CRMXS.cpFilter || { name: '', phone: '', email: '', idOrTag: '' };
  const n = (f.name || '').trim().toLowerCase();
  const p = (f.phone || '').trim().replace(/\s+/g, '').toLowerCase();
  const em = (f.email || '').trim().toLowerCase();
  const idt = (f.idOrTag || '').trim().toLowerCase();
  return CRMXS.contacts.filter(c => {
    if (n && !c.name.toLowerCase().includes(n)) return false;
    if (p && !c.phone.replace(/\s+/g, '').toLowerCase().includes(p)) return false;
    if (em && !c.email.toLowerCase().includes(em)) return false;
    if (idt && !(c.id + ' ' + c.code + ' ' + (c.tags || []).join(' ')).toLowerCase().includes(idt)) return false;
    return true;
  });
}

function cxRenderContactPopupResultsHtml() {
  const list = cxGetFilteredPopupContacts();
  const curId = CRMXS.createDraft?.contactId || '';
  if (!list.length) {
    return `
      <div style="padding:26px 16px;text-align:center;border:1px dashed var(--border);border-radius:8px;background:#fafbfc">
        <div style="font-weight:600;color:var(--text);margin-bottom:4px">No matching contacts</div>
        <div class="cell-sub" style="margin-bottom:10px">No matching contacts. Widen the Name / Phone / Email criteria, or create as unlinked.</div>
        <div style="display:flex;justify-content:center;gap:8px">
          <button type="button" class="btn btn-sm btn-secondary" onclick="cxResetContactPopupFilters()">Clear</button>
          <button type="button" class="btn btn-sm btn-amber" onclick="cxSwitchOrphanFromPopup()">Create as unlinked</button>
        </div>
      </div>
    `;
  }
  return list.map(c => {
    const sel = c.id === curId && !CRMXS.createDraft?.isOrphan;
    return `
      <button type="button" class="cp-card ${sel ? 'selected' : ''}" onclick="cxPickPopupContact('${c.id}')">
        <div class="cp-card-left">
          <div class="c-avatar" style="width:36px;height:36px;font-size:12px">${cxEsc(c.initials)}</div>
          <div style="min-width:0">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <span style="font-weight:700;color:var(--text);font-size:13px">${cxEsc(c.name)}</span>
              <span style="color:var(--subtle);font-size:11.5px">${cxEsc(c.code)}</span>
              <span class="badge b-gray">${cxEsc(c.lastTouch.channel)}</span>
            </div>
            <div class="cp-card-meta">
              <span class="num">${cxEsc(c.phone)}</span>
              <span>${cxEsc(c.email)}</span>
            </div>
            <div class="cp-card-meta">
              <span>Last interaction: ${cxEsc(c.lastTouch.at)}</span>
              ${(c.tags||[]).length ? `<span>Tags: ${cxEsc(c.tags.join(', '))}</span>` : ''}
            </div>
          </div>
        </div>
        <div class="cp-card-right">
          <span class="badge b-blue">${cxEsc(c.lifecycle)}</span>
          <span class="cell-sub num">${sel ? '✓ Selected' : 'Click to select'}</span>
        </div>
      </button>
    `;
  }).join('');
}

function cxRenderContactSearchPopup() {
  const f = CRMXS.cpFilter || { name: '', phone: '', email: '', idOrTag: '' };
  const list = cxGetFilteredPopupContacts();
  const box = document.getElementById('crmx-contact-popup-box');
  if (!box) return;
  box.innerHTML = `
    <div class="modal-head">
      <div>
        <h3 style="font-size:15.5px;font-weight:700">Search Contact</h3>
        <div class="cell-sub">Enter Name, Mobile/Phone, Email, Contact ID / Tag together or separately; click a card to fill the ticket form.</div>
      </div>
      <button type="button" class="icon-btn" onclick="cxCloseContactSearchPopup()">${CXIC.close}</button>
    </div>
    <div class="modal-body" style="flex:1;overflow-y:auto">
      <div class="cp-criteria-grid">
        <div class="field">
          <label>Name / Company</label>
          <input class="input" id="crmx-cp-q-name" value="${cxEsc(f.name)}" oninput="cxFilterContactPopup('name',this.value)" placeholder="e.g. SML-MUI / Samuel" />
        </div>
        <div class="field">
          <label>Mobile / Phone</label>
          <input class="input" id="crmx-cp-q-phone" value="${cxEsc(f.phone)}" oninput="cxFilterContactPopup('phone',this.value)" placeholder="e.g. +852 9531" />
        </div>
        <div class="field">
          <label>Email</label>
          <input class="input" id="crmx-cp-q-email" value="${cxEsc(f.email)}" oninput="cxFilterContactPopup('email',this.value)" placeholder="e.g. @crufex.com" />
        </div>
        <div class="field">
          <label>Contact ID / Tag</label>
          <input class="input" id="crmx-cp-q-id" value="${cxEsc(f.idOrTag)}" oninput="cxFilterContactPopup('idOrTag',this.value)" placeholder="e.g. vip / 612259810" />
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
        <span class="cell-sub" id="crmx-cp-count">Showing ${list.length} / ${CRMXS.contacts.length} contacts</span>
        <div style="display:flex;gap:7px">
          <button type="button" class="btn btn-xs btn-secondary" onclick="cxResetContactPopupFilters()">Clear / Reset</button>
          <button type="button" class="btn btn-xs btn-amber" onclick="cxSwitchOrphanFromPopup()">Create as unlinked</button>
        </div>
      </div>
      <div class="crmx-cp-results" id="crmx-cp-results">${cxRenderContactPopupResultsHtml()}</div>
    </div>
    <div class="modal-foot">
      <button type="button" class="btn btn-secondary" onclick="cxCloseContactSearchPopup()">Cancel</button>
    </div>
  `;
}

function cxFilterContactPopup(key, val) {
  if (!CRMXS.cpFilter) CRMXS.cpFilter = { name: '', phone: '', email: '', idOrTag: '' };
  CRMXS.cpFilter[key] = val;
  const res = document.getElementById('crmx-cp-results');
  const cnt = document.getElementById('crmx-cp-count');
  if (res) res.innerHTML = cxRenderContactPopupResultsHtml();
  if (cnt) cnt.textContent = `Showing ${cxGetFilteredPopupContacts().length} / ${CRMXS.contacts.length} contacts`;
}

function cxResetContactPopupFilters() {
  CRMXS.cpFilter = { name: '', phone: '', email: '', idOrTag: '' };
  cxRenderContactSearchPopup();
  document.getElementById('crmx-cp-q-name')?.focus();
}

function cxPickPopupContact(contactId) {
  if (!CRMXS.createDraft) return;
  CRMXS.createDraft.contactId = contactId;
  CRMXS.createDraft.isOrphan = false;
  cxCloseContactSearchPopup();
  cxRenderCreateTicketModal();
  const c = cxGetContact(contactId);
  if (c) cxToast(`Selected contact: ${c.name}`, 'green');
}

function cxSwitchOrphanFromPopup() {
  if (!CRMXS.createDraft) return;
  CRMXS.createDraft.isOrphan = true;
  cxCloseContactSearchPopup();
  cxRenderCreateTicketModal();
}

function cxSelectCreateContact(contactId) {
  cxPickPopupContact(contactId);
}

function cxFilterAssigneeSelect(val) {
  CRMXS.createDraft.assigneeQuery = val;
  const sel = document.getElementById('crmx-nt-assignee-sel');
  if (!sel) return;
  const q = val.trim().toLowerCase();
  const list = CXTEAM.filter(o => !q || o.toLowerCase().includes(q));
  sel.innerHTML = list.map(o => `<option ${CRMXS.createDraft.owner===o?'selected':''} value="${cxEsc(o)}">${cxEsc(o)}</option>`).join('') || `<option value="${cxEsc(CRMXS.createDraft.owner)}">${cxEsc(CRMXS.createDraft.owner)}</option>`;
  if (list.length && !list.includes(CRMXS.createDraft.owner)) CRMXS.createDraft.owner = list[0];
}

function cxToggleDraftWatcher(name) {
  const arr = CRMXS.createDraft.watchers;
  const idx = arr.indexOf(name);
  if (idx >= 0) arr.splice(idx, 1); else arr.push(name);
  cxRenderCreateTicketModal();
}

function cxWrapDesc(prefix, suffix) {
  const ta = document.getElementById('crmx-nt-desc');
  if (!ta) return;
  const s = ta.selectionStart || 0, e = ta.selectionEnd || 0;
  const sel = ta.value.slice(s, e) || 'Key point';
  ta.value = ta.value.slice(0, s) + prefix + sel + suffix + ta.value.slice(e);
  CRMXS.createDraft.description = ta.value;
  ta.focus();
}

function cxInsertDescTemplate() {
  const tpl = '[Issue background]\n\n[Repro steps]\n• Channel:\n• Order / transaction ID:\n\n[Expected next step]\n';
  CRMXS.createDraft.description = (CRMXS.createDraft.description ? CRMXS.createDraft.description + '\n' : '') + tpl;
  cxRenderCreateTicketModal();
}

function cxHandleDraftDrop(e) {
  e.preventDefault();
  e.currentTarget.classList.remove('over');
  cxHandleDraftFiles(e.dataTransfer.files);
}

function cxHandleDraftFiles(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;
  files.forEach(f => {
    const isImg = f.type.startsWith('image/');
    const item = { id: 'att-' + Date.now() + '-' + Math.random().toString(36).slice(2,6), name: f.name, type: isImg ? 'image' : (f.name.endsWith('.pdf') ? 'pdf' : 'log'), size: cxFmtBytes(f.size), uploadedBy: CXCURRENT_USER, at: 'Just now', url: '' };
    CRMXS.createDraft.attachments.push(item);
    if (isImg) {
      const r = new FileReader();
      r.onload = () => { item.url = String(r.result || ''); if (CRMXS.createDraft) cxRenderCreateTicketModal(); };
      r.readAsDataURL(f);
    }
  });
  cxRenderCreateTicketModal();
}

function cxSubmitCreateTicket(e) {
  e.preventDefault();
  const d = CRMXS.createDraft;
  if (!d) return;
  const subject = (d.subject || document.getElementById('crmx-nt-subject')?.value || '').trim();
  if (!subject) return cxToast('Enter a ticket Subject', 'amber');
  if (d.isOrphan && !(d.orphanReason || '').trim()) {
    cxToast('Unlinked tickets require a reason', 'amber');
    return;
  }
  const newId = 'CASE-' + cxTodayStamp() + '-' + String(108 + CRMXS.tickets.length).padStart(4, '0');
  const tkt = {
    id: newId,
    mode: d.mode,
    subject,
    category: d.category,
    contactId: d.isOrphan ? '' : d.contactId,
    orphanLabel: d.isOrphan ? 'Unlinked (' + d.orphanChannel + ')' : '',
    status: 'Open', subStatus: '',
    priority: d.priority,
    creator: d.creator, createdAt: '31 Dec 2026 ' + cxNowTime(),
    owner: d.owner,
    watchers: d.watchers.length ? [...d.watchers] : [CXCURRENT_USER],
    slaPolicy: d.slaPolicy, dueDate: d.dueDate, slaPaused: false,
    slaLabel: '04h 00m left', slaOverdue: false, updated: 'Just now',
    isOrphan: d.isOrphan, sourceChannel: d.orphanChannel, orphanReason: d.orphanReason.trim(),
    isComplaint: d.isComplaint,
    linkedLogs: [], linkedDeals: [],
    customFields: { orderId: d.orderId || '—', paymentRef: d.paymentRef || '—', storeCode: d.storeCode || '—', affectedChannel: d.affectedChannel || d.orphanChannel, customNote: d.customNote || '' },
    description: d.description.trim() || 'New ticket — pending triage and further records.',
    descriptionHtml: cxPlainToRichHtml(d.description.trim() || 'New ticket — pending triage and further records.'),
    attachments: [...d.attachments],
    comments: [],
    remarks: [],
    history: [
      { actor: CXCURRENT_USER, time: 'Today ' + cxNowTime(), text: `Created ticket ${newId} · Mode: ${d.mode} · Priority: ${d.priority} · Assignee: ${d.owner}${d.isOrphan?' (Unlinked)':''}` }
    ]
  };
  CRMXS.tickets.unshift(tkt);
  if (!d.isOrphan) {
    CRMXS.timeline.unshift({
      id: 'tl-' + Date.now(), contactId: tkt.contactId, type: 'Tickets', channel: tkt.sourceChannel,
      title: `Support Ticket ${tkt.id} · Opened`, time: 'Today ' + cxNowTime(),
      body: tkt.subject, meta: { ticketId: tkt.id }, isSystem: false
    });
  }
  const openFull = d.openFullAfter;
  CRMXS.createDraft = null;
  document.getElementById('crmx-modal-box').classList.remove('modal-lg');
  cxCloseModal();
  cxToast(tkt.isOrphan ? `No matching contacts — created as unlinked ${tkt.id}` : `Ticket ${tkt.id} created`, 'green');
  if (openFull) {
    cxOpenTicketFull(tkt.id);
  } else {
    CRMXS.route = 'cases';
    cxRender();
  }
}
function cxOpenConflictModal(existingTicketId, contactId) {
  const existing = CRMXS.tickets.find(t => t.id === existingTicketId) || CRMXS.tickets[0];
  const c = cxGetContact(existing.contactId || contactId);
  document.getElementById('crmx-modal-box').classList.remove('modal-lg');
  cxOpenModal(`
    <div class="modal-head" style="background:var(--amber-soft);border-color:var(--amber-border)">
      <div style="display:flex;align-items:center;gap:8px">
        <span class="badge b-amber">HTTP 409 Conflict</span>
        <h3 style="font-size:15px;font-weight:700;color:#92400e">Duplicate-ticket guard triggered</h3>
      </div>
      <button class="icon-btn" onclick="cxCloseModal()">${CXIC.close}</button>
    </div>
    <div class="modal-body">
      <p style="color:var(--text-2);font-size:12.5px"><b>${c ? cxEsc(c.name) : 'this contact'}</b> already has an open ticket. Open the existing ticket instead to avoid duplicate assignment and double SLA counting.</p>
      <div class="section-box" style="background:#fafbfc">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;flex-wrap:wrap;gap:6px">
          <span class="mono-id">${cxEsc(existing.id)}</span>
          <div style="display:flex;gap:5px">
            <span class="badge ${cxPriBadgeClass(existing.priority)}">${cxEsc(existing.priority)}</span>
            <span class="badge ${cxStatusBadgeClass(existing.status)}">${cxEsc(existing.status)}</span>
          </div>
        </div>
        <div style="font-weight:700;color:var(--text);margin-bottom:6px;font-size:13.5px">${cxEsc(existing.subject)}</div>
        <div class="kv"><span class="kv-k">Created</span><span class="kv-v num">${cxEsc(existing.createdAt || existing.updated)}</span></div>
        <div class="kv"><span class="kv-k">Assignee</span><span class="kv-v">${cxEsc(existing.owner)}</span></div>
        <div class="kv"><span class="kv-k">SLA status</span><span class="kv-v num" style="color:${existing.slaOverdue?'var(--red)':'var(--text)'}">${cxEsc(existing.slaLabel)}</span></div>
      </div>
    </div>
    <div class="modal-foot" style="justify-content:space-between;flex-wrap:wrap">
      <button class="btn btn-secondary" onclick="cxOpenCreateTicketModal('${cxEsc(existing.contactId || contactId)}', true)">+ Force new ticket</button>
      <div style="display:flex;gap:7px">
        <button class="btn btn-secondary" onclick="cxCloseModal();cxOpenDrawer('ticket','${cxEsc(existing.id)}')">Quick Drawer</button>
        <button class="btn btn-primary" onclick="cxCloseModal();cxOpenTicketFull('${cxEsc(existing.id)}')">${CXIC.expandFull} Open existing ticket</button>
      </div>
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
  if (!t || t.status === st) return;
  const old = t.status;
  t.status = st;
  if (st === 'Resolved' || st === 'Closed') {
    t.slaOverdue = false;
    t.slaPaused = false;
    t.slaLabel = 'Met (' + st + ')';
    t.subStatus = '';
  }
  cxLogHistory(t, CXCURRENT_USER, `Status updated: ${old} → ${st}`);
  cxToast(`${t.id} status updated to ${st}`, 'green');
  cxRender();
  if (CRMXS.drawer) cxRenderDrawer();
}

function cxSetTicketSubStatus(id, ss) {
  const t = CRMXS.tickets.find(x => x.id === id);
  if (!t) return;
  const old = t.subStatus || 'None';
  t.subStatus = ss;
  if (ss === 'Waiting Customer') t.slaPaused = true;
  cxLogHistory(t, CXCURRENT_USER, `Sub-status updated: ${old} → ${ss || 'None'}${ss==='Waiting Customer'?' (SLA auto-paused)':''}`);
  cxToast(`${t.id} Sub-status: ${ss || 'None'}`);
  cxRender();
}

function cxAddLogInternalNote(logId) {
  const input = document.getElementById('crmx-log-internal-note');
  const txt = (input?.value || '').trim();
  if (!txt) return;
  const l = CRMXS.serviceLogs.find(x => x.id === logId);
  if (!l) return;
  if (!l.internalNotes) l.internalNotes = [];
  l.internalNotes.unshift({ id: 'ln-' + Date.now(), author: CXCURRENT_USER, time: 'Today ' + cxNowTime(), text: txt });
  l.messages.push({ role: 'internal', sender: CXCURRENT_USER, time: cxNowTime(), text: txt + ' (No idle reset)' });
  cxToast('Internal Note posted — idle timer unchanged', 'amber');
  if (CRMXS.route === 'log-detail' && CRMXS.logViewId === logId) {
    cxRenderLogTranscriptSectionOnly(logId);
    cxRenderLogActivitySectionOnly(logId);
  }
  if (CRMXS.drawer && CRMXS.drawer.type === 'log' && CRMXS.drawer.id === logId) cxRenderDrawer();
  if (CRMXS.route === 'logs') cxRender();
}

function cxVerifyLogAi(logId, src) {
  const l = CRMXS.serviceLogs.find(x => x.id === logId);
  if (!l) return;
  const sel = document.getElementById(src === 'full' ? 'crmx-log-full-ai-cat' : 'crmx-log-ai-cat') || document.getElementById('crmx-log-ai-cat');
  if (sel) l.aiCategory = sel.value;
  l.confState = 'HUMAN_VERIFIED';
  l.aiConf = 1.00;
  if (!l.assignmentHistory) l.assignmentHistory = [];
  l.assignmentHistory.unshift({ actor: CXCURRENT_USER, time: 'Today ' + cxNowTime(), text: `AI category corrected to ${l.aiCategory} (HUMAN_VERIFIED)` });
  cxToast(`${l.id} AI category corrected and marked HUMAN_VERIFIED`, 'green');
  if (CRMXS.route === 'log-detail' && CRMXS.logViewId === logId) {
    cxRenderLogSideSectionOnly(logId);
    cxRenderLogActivitySectionOnly(logId);
  } else {
    cxRender();
  }
  if (CRMXS.drawer && CRMXS.drawer.type === 'log' && CRMXS.drawer.id === logId) cxRenderDrawer();
}

function cxCreateTaskForLog(logId) {
  const l = CRMXS.serviceLogs.find(x => x.id === logId);
  if (!l) return;
  l.openTasks += 1;
  if (!l.assignmentHistory) l.assignmentHistory = [];
  l.assignmentHistory.unshift({ actor: CXCURRENT_USER, time: 'Today ' + cxNowTime(), text: `Follow-up Task created (Open Tasks: ${l.openTasks}) · Promise Guard lifted` });
  cxToast('Follow-up Task created — Promise Guard unblocked', 'green');
  if (CRMXS.route === 'log-detail' && CRMXS.logViewId === logId) {
    cxRenderLogSideSectionOnly(logId);
    cxRenderLogActivitySectionOnly(logId);
  }
  if (CRMXS.drawer && CRMXS.drawer.type === 'log' && CRMXS.drawer.id === logId) cxRenderDrawer();
}

function cxCloseLogWithMsg(logId) {
  const l = CRMXS.serviceLogs.find(x => x.id === logId);
  if (!l) return;
  if (CRMXS.drawerClosingTpl === 'FOLLOW_UP_PROMISE' && l.openTasks === 0) {
    cxToast('PROMISE_GUARD_TASK_REQUIRED (422) — Create a Follow-up Task first', 'red');
    return;
  }
  const ts = cxNowTime();
  l.status = 'CLOSED_MANUAL';
  l.closedAt = 'Today ' + ts;
  l.lastActivityAt = 'Today ' + ts;
  l.idleLabel = 'Closed ' + ts;
  l.messages.push({ role: 'out', sender: CXCURRENT_USER, time: ts, read: false, text: '[Closing Msg · ' + CRMXS.drawerClosingTpl + '] Closing message sent; session ended.' });
  l.messages.push({ role: 'sys', sender: 'System', time: ts, text: 'Session CLOSED_MANUAL by ' + CXCURRENT_USER });
  if (!l.assignmentHistory) l.assignmentHistory = [];
  l.assignmentHistory.unshift({ actor: CXCURRENT_USER, time: 'Today ' + ts, text: `Closing Msg sent (${CRMXS.drawerClosingTpl}); marked CLOSED_MANUAL` });
  cxToast(`${l.id} closing message sent; marked CLOSED_MANUAL`, 'green');
  if (CRMXS.route === 'log-detail' && CRMXS.logViewId === logId) cxRender();
  else cxRender();
  if (CRMXS.drawer && CRMXS.drawer.type === 'log' && CRMXS.drawer.id === logId) cxRenderDrawer();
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
  cxToast('Internal Note added to Service Records', 'green');
  cxRender();
}
function cxToggleOptIn(contactId, ch) {
  const c = cxGetContact(contactId);
  if (!c) return;
  c.optIn[ch] = !c.optIn[ch];
  cxToast(`${ch.toUpperCase()} opt-in is now ${c.optIn[ch] ? 'IN' : 'OUT'} (synced with Compliance & Guardrails)`);
  cxRender();
}
function cxChangeContactOwner(contactId, owner) {
  const c = cxGetContact(contactId);
  if (!c) return;
  c.owner = owner;
  CRMXS.timeline.unshift({
    id: 'tl-' + Date.now(), contactId, type: 'System', channel: 'System',
    title: 'system · Salesperson Reassigned', time: 'Today ' + cxNowTime(),
    body: `Salesperson changed to ${owner} (does not reset the idle timer)`, meta: {}, isSystem: true
  });
  cxToast(`Salesperson reassigned to ${owner}`);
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
    body: 'Manual change triggered the Manual Override Lock to prevent automation overwrites.', meta: {}, isSystem: false
  });
  cxToast(`Lifecycle updated to ${stage} and Manual Override Lock enabled`, 'green');
  cxRender();
}
function cxToggleLifecycleLock(contactId) {
  const c = cxGetContact(contactId);
  if (!c) return;
  c.lifecycleLocked = !c.lifecycleLocked;
  c.lifecycleLockBy = c.lifecycleLocked ? 'Samuel Lai · Today ' + cxNowTime() : '';
  cxToast(c.lifecycleLocked ? 'Manual Override Lock enabled' : 'Manual Override Lock released — automation may update again');
  cxRender();
}
function cxAddContactTag(contactId) {
  const inp = document.getElementById('new-tag-input');
  const val = (inp?.value || '').trim();
  if (!val) return;
  const c = cxGetContact(contactId);
  if (!c) return;
  if (!c.tagSources) c.tagSources = {};
  if (!c.tags.includes(val)) {
    c.tags.push(val);
    c.tagSources[val] = CRMXS.newTagSource || 'Manual';
  }
  cxRender();
}
function cxRemoveContactTag(contactId, idx) {
  const c = cxGetContact(contactId);
  if (!c) return;
  const removed = c.tags.splice(idx, 1)[0];
  if (removed && c.tagSources) delete c.tagSources[removed];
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
  cxToast('Contact profile saved', 'green');
  cxRender();
}
function cxAdjustPointsPrompt(contactId) {
  const c = cxGetContact(contactId);
  if (!c) return;
  cxOpenModal(`
    <div class="modal-head"><h3 style="font-size:15px;font-weight:700">Adjust Loyalty Points</h3><button class="icon-btn" onclick="cxCloseModal()">${CXIC.close}</button></div>
    <form onsubmit="event.preventDefault();const delta=Number(document.getElementById('pts-delta').value||0);const c=cxGetContact('${c.id}');c.points=Math.max(0,c.points+delta);if(!c.loyaltyHistory)c.loyaltyHistory=[];c.loyaltyHistory.unshift({date:'Today',event:'Manual points adjustment',delta:(delta>=0?'+':'')+delta.toLocaleString()+' pts',balance:c.points.toLocaleString()+' pts',by:CXCURRENT_USER});cxCloseModal();cxToast('Points adjusted: '+(delta>=0?'+':'')+delta.toLocaleString()+' pts','green');cxRender();">
      <div class="modal-body">
        <div class="cell-sub">Current balance: <b class="num">${c.points.toLocaleString()} pts</b></div>
        <div class="field"><label>Adjustment (positive or negative number)</label><input id="pts-delta" class="input" type="number" value="500" /></div>
      </div>
      <div class="modal-foot"><button type="button" class="btn btn-secondary" onclick="cxCloseModal()">Cancel</button><button type="submit" class="btn btn-primary">Apply</button></div>
    </form>
  `);
}

function cxSetContactPreset(preset) {
  CRMXS.contactPreset = preset;
  const label = preset === 'sales' ? 'Sales & Retail' : preset === 'support' ? 'Support' : 'Neutral';
  cxToast(`Contact 360 view switched to ${label} (data unchanged)`);
  cxRender();
}
function cxToggleOrderExpand(id) {
  CRMXS.expandedOrderIds[id] = !CRMXS.expandedOrderIds[id];
  cxRender();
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
  d.nextAction = outcome === 'Callback' ? 'Callback Scheduled' : 'Followed Up';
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
  cxToast(`${d.id} AI suggestion marked verified`, 'green');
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

// ========== Ticket Detail (Jira Workbench) — ported from v2 ==========
function cxOpenTicketFull(id) {
  cxCloseDrawer();
  CRMXS.jiraTicketId = id;
  CRMXS.jiraLogTab = 'merged';
  CRMXS.jiraLogQuery = '';
  CRMXS.jiraLogsExpanded = false;
  CRMXS.jiraEditingDesc = false;
  CRMXS.jiraDescPreview = false;
  CRMXS.jiraDescDraftHtml = '';
  CRMXS.jiraEditingFields = false;
  CRMXS.route = 'ticket-detail';
  CXSCROLL_MEM.route = 'ticket-detail';
  CXSCROLL_MEM.ticketId = id;
  cxRender();
  const jm = document.querySelector('.jira-main');
  const js = document.querySelector('.jira-side');
  if (jm) jm.scrollTop = 0;
  if (js) js.scrollTop = 0;
}

function cxPreviewAttachmentObj(name, size, url) {
  document.getElementById('crmx-modal-box').classList.remove('modal-lg');
  cxOpenModal(`
    <div class="modal-head">
      <div>
        <h3 style="font-size:14.5px;font-weight:700">${cxEsc(name)}</h3>
        <div class="cell-sub">${cxEsc(size)} · Attachment Preview</div>
      </div>
      <button class="icon-btn" onclick="cxCloseModal()">${CXIC.close}</button>
    </div>
    <div class="modal-body" style="align-items:center">
      ${url ? `<img src="${url}" alt="${cxEsc(name)}" style="max-width:100%;border:1px solid var(--border);border-radius:7px" />` : `
        <div style="width:100%;padding:28px 16px;text-align:center;background:var(--bg);border:1px dashed var(--border);border-radius:7px;font-family:monospace;font-size:12px;color:var(--text-2)">
          [Document / Log Preview]<br/><br/>
          <b>${cxEsc(name)}</b> (${cxEsc(size)})<br/>
          Sample content verified & linked to ticket audit log.
        </div>
      `}
    </div>
    <div class="modal-foot">
      <button class="btn btn-secondary" onclick="cxToast('Downloaded file ${cxEsc(name)} (demo)','green')">${CXIC.download} Download</button>
      <button class="btn btn-primary" onclick="cxCloseModal()">Close</button>
    </div>
  `);
}

function cxGetTicketLogsMeta(t) {
  const logs = (t.linkedLogs || []).map(lid => CRMXS.serviceLogs.find(l => l.id === lid)).filter(Boolean);
  let totalMsgs = 0;
  let latestTime = '';
  const chSet = new Set();
  logs.forEach(l => {
    chSet.add(l.channel);
    const msgs = l.messages || [];
    totalMsgs += msgs.length;
    if (msgs.length) {
      const last = msgs[msgs.length - 1];
      if (last && last.time) latestTime = last.time;
    }
  });
  return { logs, totalMsgs, channels: Array.from(chSet), latestTime };
}

function cxBuildJiraDescInnerHtml(t) {
  const previewHtml = cxSanitizeRichHtml(CRMXS.jiraDescDraftHtml || cxGetTicketDescHtml(t));
  return `
    <div style="margin-bottom:10px">
      <div class="cell-sub" style="margin-bottom:3px">${cxEsc(t.category)} · Updated <span id="crmx-jira-updated-label">${cxEsc(t.updated)}</span></div>
      <h1 class="jira-subject">${cxEsc(t.subject)}</h1>
    </div>
    <div class="jira-card-head" style="margin-bottom:8px;padding-top:9px;border-top:1px solid var(--border-soft)">
      <span class="jira-card-title">Description ${CRMXS.jiraEditingDesc ? '<span class="badge b-blue">Rich Editor</span>' : ''}</span>
      ${CRMXS.jiraEditingDesc ? `
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <div class="seg" role="tablist" aria-label="Editor mode">
            <button type="button" class="${!CRMXS.jiraDescPreview ? 'active' : ''}" onclick="cxRteSetPreview(false,'${t.id}',event)">Edit</button>
            <button type="button" class="${CRMXS.jiraDescPreview ? 'active' : ''}" onclick="cxRteSetPreview(true,'${t.id}',event)">Preview</button>
          </div>
          <button type="button" class="btn btn-xs btn-secondary" onclick="cxCancelJiraDescEditor('${t.id}',event)">Cancel</button>
          <button type="button" class="btn btn-xs btn-primary" onclick="cxSaveJiraDescription('${t.id}',event)">Save</button>
        </div>
      ` : `<button type="button" class="btn btn-xs btn-secondary" onclick="cxOpenJiraDescEditor('${t.id}',event)">Edit Description</button>`}
    </div>
    ${CRMXS.jiraEditingDesc ? `
      <div class="rte-wrap">
        ${!CRMXS.jiraDescPreview ? `
          <div class="rte-toolbar" role="toolbar" aria-label="Rich text formatting">
            <div class="rte-tools">
              <button type="button" class="rte-btn" onmousedown="event.preventDefault()" onclick="cxRteExec('bold',null,event)" title="Bold"><b>B</b></button>
              <button type="button" class="rte-btn" onmousedown="event.preventDefault()" onclick="cxRteExec('italic',null,event)" title="Italic"><i>I</i></button>
              <button type="button" class="rte-btn" onmousedown="event.preventDefault()" onclick="cxRteExec('underline',null,event)" title="Underline"><u>U</u></button>
              <span class="rte-sep"></span>
              <button type="button" class="rte-btn" onmousedown="event.preventDefault()" onclick="cxRteExec('insertUnorderedList',null,event)" title="Bullet List">• List</button>
              <button type="button" class="rte-btn" onmousedown="event.preventDefault()" onclick="cxRteExec('insertOrderedList',null,event)" title="Numbered List">1. List</button>
              <span class="rte-sep"></span>
              <button type="button" class="rte-btn" onmousedown="event.preventDefault()" onclick="cxRteInsertCode(event)" title="Inline Code">&lt;/&gt; Code</button>
              <button type="button" class="rte-btn" onmousedown="event.preventDefault()" onclick="cxRteExec('formatBlock','blockquote',event)" title="Quote">❝ Quote</button>
              <button type="button" class="rte-btn" onmousedown="event.preventDefault()" onclick="cxRteToggleLinkBar(event)" title="Insert Link">🔗 Link</button>
              <span class="rte-sep"></span>
              <button type="button" class="rte-btn" onmousedown="event.preventDefault()" onclick="cxRteExec('undo',null,event)" title="Undo">↶</button>
              <button type="button" class="rte-btn" onmousedown="event.preventDefault()" onclick="cxRteExec('redo',null,event)" title="Redo">↷</button>
            </div>
            <span class="cell-sub" style="font-size:11px">HTML sanitised for safety</span>
          </div>
          <div class="crmx-rte-link-bar" id="crmx-rte-link-bar">
            <input class="input" id="crmx-rte-link-url" style="flex:1;min-width:180px;height:26px" placeholder="https://example.com or mailto:..." />
            <input class="input" id="crmx-rte-link-text" style="width:140px;height:26px" placeholder="Display text (optional)" />
            <button type="button" class="btn btn-xs btn-primary" onclick="cxRteApplyLink(event)">Insert link</button>
            <button type="button" class="btn btn-xs btn-secondary" onclick="cxRteToggleLinkBar(event)">Cancel</button>
          </div>
          <div id="crmx-jira-desc-editor" class="rte-editor" contenteditable="true" data-placeholder="Enter ticket details, repro steps or screenshot notes..." oninput="CRMXS.jiraDescDraftHtml=this.innerHTML">${CRMXS.jiraDescDraftHtml || cxGetTicketDescHtml(t)}</div>
        ` : `
          <div class="rte-toolbar">
            <span class="cell-sub"><b>Preview mode</b> — After saving, it will appear like this on the ticket detail</span>
          </div>
          <div class="rte-preview jira-desc-body">${previewHtml || '<span style="color:var(--subtle)">(Nothing entered yet)</span>'}</div>
        `}
      </div>
    ` : `<div class="jira-desc-body">${cxGetTicketDescHtml(t) || '<span style="color:var(--subtle)">No description yet</span>'}</div>`}
  `;
}

function cxBuildJiraLogsInnerHtml(t, c) {
  const { logs, totalMsgs, channels, latestTime } = cxGetTicketLogsMeta(t);
  let rawMsgs = [];
  if (CRMXS.jiraLogTab === 'merged') {
    logs.forEach(l => l.messages.forEach(m => rawMsgs.push({ ...m, logId: l.id, channel: l.channel })));
  } else {
    const activeLog = logs.find(l => l.id === CRMXS.jiraLogTab);
    if (activeLog) activeLog.messages.forEach(m => rawMsgs.push({ ...m, logId: activeLog.id, channel: activeLog.channel }));
  }
  const q = (CRMXS.jiraLogQuery || '').trim().toLowerCase();
  const filteredMsgs = q ? rawMsgs.filter(m => (m.text + (m.sender||'') + (m.attachment||'')).toLowerCase().includes(q)) : rawMsgs;

  return `
    <div class="logs-collapse-bar">
      <div style="min-width:0;display:flex;flex-direction:column;gap:4px">
        <div class="jira-card-title">
          <span>Linked Service Logs (${logs.length})</span>
          <span class="badge b-gray num">${totalMsgs} messages</span>
          ${channels.map(ch => `<span class="badge b-blue">${cxEsc(ch)}</span>`).join('')}
        </div>
        <div class="logs-collapse-meta">
          ${logs.length ? `
            <span>Latest:<b class="num" style="color:var(--text-2)">${cxEsc(latestTime || '—')}</b></span>
            <span>·</span>
            <span>When expanded: paged by LOG-xxxx, keyword search, and Internal Notes (No idle reset).</span>
          ` : '<span>No linked Service Logs for this ticket yet.</span>'}
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
        ${c && CRMXS.jiraLogsExpanded ? `<button type="button" class="btn btn-xs btn-secondary" onclick="CRMXS.selectedInboxContactId='${c.id}';cxNavigate('inbox')">Open in Inbox →</button>` : ''}
        <button type="button" class="btn btn-xs ${CRMXS.jiraLogsExpanded ? 'btn-secondary' : 'btn-primary'}" onclick="cxToggleJiraLogsExpanded('${t.id}',event)" ${!logs.length ? 'disabled' : ''}>
          ${CRMXS.jiraLogsExpanded ? 'Collapse Transcript ▴' : 'Expand Transcript ▾'}
        </button>
      </div>
    </div>
    ${CRMXS.jiraLogsExpanded && logs.length ? `
      <div class="logs-expanded-body">
        <div class="transcript-toolbar">
          <div class="tabs">
            <button type="button" class="tab-btn ${CRMXS.jiraLogTab==='merged'?'active':''}" onclick="cxSwitchJiraLogTab('merged','${t.id}',event)">All combined (${totalMsgs})</button>
            ${logs.map(l => `<button type="button" class="tab-btn ${CRMXS.jiraLogTab===l.id?'active':''}" onclick="cxSwitchJiraLogTab('${l.id}','${t.id}',event)">${cxEsc(l.id)} · ${cxEsc(l.channel)} (${l.messages.length})</button>`).join('')}
          </div>
          <input class="input" style="width:190px;height:27px" placeholder="Search messages..." value="${cxEsc(CRMXS.jiraLogQuery)}" oninput="CRMXS.jiraLogQuery=this.value;cxRenderJiraTranscriptOnly('${t.id}')" />
        </div>
        <div class="transcript-scroll" id="crmx-jira-transcript-scroll">
          ${filteredMsgs.length ? filteredMsgs.map(m => `
            <div class="t-msg ${m.role}">
              <div class="t-msg-head">
                <span>${cxEsc(m.sender || (m.role==='in'?'Customer':m.role==='out'?'Agent':m.role==='internal'?'Internal Note':'System'))} ${CRMXS.jiraLogTab==='merged' ? `· ${cxEsc(m.logId)} (${cxEsc(m.channel)})` : ''}</span>
                <span class="num">${cxEsc(m.time)}${m.role==='internal' ? ' · 🔒 No idle reset' : ''}</span>
              </div>
              <div>${cxHighlightQuery(m.text, CRMXS.jiraLogQuery)}</div>
              ${m.attachment ? `<button type="button" class="t-att" onclick="cxPreviewAttachmentObj('${cxEsc(m.attachment)}','Linked File','${cxEsc((t.attachments.find(a=>a.name===m.attachment)||{}).url||'')}')">${CXIC.paperclip} ${cxEsc(m.attachment)}</button>` : ''}
            </div>
          `).join('') : '<div style="text-align:center;color:var(--muted);padding:18px;font-size:12px">No messages match this keyword.</div>'}
        </div>
      </div>
    ` : ''}
  `;
}

function cxBuildJiraActivityInnerHtml(t) {
  const comments = t.comments || [];
  const remarks = t.remarks || [];
  const history = t.history || [];
  const isRemarkTab = CRMXS.jiraActivityTab === 'remarks';
  return `
    <div class="activity-tabs-bar">
      <div class="tabs" role="tablist" aria-label="Ticket activity">
        <button type="button" role="tab" aria-selected="${CRMXS.jiraActivityTab==='comments'}" class="tab-btn ${CRMXS.jiraActivityTab==='comments'?'active':''}" onclick="cxSwitchJiraActivityTab('comments','${t.id}',event)">Comments (${comments.length})</button>
        <button type="button" role="tab" aria-selected="${CRMXS.jiraActivityTab==='remarks'}" class="tab-btn ${CRMXS.jiraActivityTab==='remarks'?'active':''}" onclick="cxSwitchJiraActivityTab('remarks','${t.id}',event)">Internal Notes (${remarks.length})</button>
        <button type="button" role="tab" aria-selected="${CRMXS.jiraActivityTab==='history'}" class="tab-btn ${CRMXS.jiraActivityTab==='history'?'active':''}" onclick="cxSwitchJiraActivityTab('history','${t.id}',event)">History / Audit Log (${history.length})</button>
      </div>
    </div>

    <div class="activity-list">
      ${CRMXS.jiraActivityTab === 'comments' ? `
        ${comments.length ? comments.map(cm => `
          <div class="act-item">
            <div class="act-head">
              <span class="act-author"><span class="act-av">${cxInitialsOf(cm.author)}</span>${cxEsc(cm.author)} <span class="badge b-blue">Customer Visible</span></span>
              <span class="cell-sub num">${cxEsc(cm.time)}</span>
            </div>
            <div class="act-body">${cxHighlightMentions(cm.text)}</div>
          </div>
        `).join('') : '<div class="cell-sub">No customer replies yet.</div>'}
      ` : CRMXS.jiraActivityTab === 'remarks' ? `
        ${remarks.length ? remarks.map(rm => `
          <div class="act-item remark">
            <div class="act-head">
              <span class="act-author"><span class="act-av amber">${cxInitialsOf(rm.author)}</span>${cxEsc(rm.author)} <span class="badge b-amber">${CXIC.lock} Internal Only</span></span>
              <span class="cell-sub num">${cxEsc(rm.time)}</span>
            </div>
            <div class="act-body">${cxHighlightMentions(rm.text)}</div>
          </div>
        `).join('') : '<div class="cell-sub">No internal notes yet.</div>'}
      ` : `
        <div>
          ${history.length ? history.map(h => `
            <div class="hist-row">
              <span class="hist-dot"></span>
              <div style="flex:1;min-width:0;overflow-wrap:anywhere">
                <b style="color:var(--text)">${cxEsc(h.actor)}</b>
                <span style="color:var(--text-2)"> — ${cxEsc(h.text)}</span>
              </div>
              <span class="cell-sub num" style="flex-shrink:0">${cxEsc(h.time)}</span>
            </div>
          `).join('') : '<div class="cell-sub">No activity yet.</div>'}
        </div>
      `}
    </div>

    ${CRMXS.jiraActivityTab !== 'history' ? `
      <div class="composer-box ${isRemarkTab?'remark-mode':''}" style="margin-top:2px">
        <div class="crmx-mention-dd" id="crmx-mention-dd">
          ${CXTEAM.map(o => `<button type="button" onclick="cxInsertMention('${cxEsc(o)}')"><span>@${cxEsc(o)}</span><span class="cell-sub">Team</span></button>`).join('')}
        </div>
        <textarea id="crmx-jira-composer-input" placeholder="${isRemarkTab ? 'Write an internal note (@ to mention a teammate)...' : 'Write a customer-visible comment (@ to mention a teammate)...'}" oninput="cxHandleComposerInput(this.value)">${cxEsc(CRMXS.jiraComposerDraft)}</textarea>
        <div class="composer-foot">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn btn-xs btn-secondary" onclick="document.getElementById('crmx-mention-dd').classList.toggle('open')">@ Mention</button>
            <select class="select" style="height:24px;font-size:11px" onchange="if(this.value){cxInsertCannedReply(this.value);this.value=''}">
              <option value="">Insert canned reply...</option>
              ${CXCANNED_REPLIES.map((r, i) => `<option value="${i}">${cxEsc(r.label)}</option>`).join('')}
            </select>
            <button type="button" class="btn btn-xs btn-secondary" onclick="document.getElementById('crmx-jira-att-input').click()">${CXIC.paperclip} Attachment</button>
            <button type="button" class="btn btn-xs btn-secondary" onclick="cxToast('Draft saved locally')">Save draft</button>
          </div>
          <button type="button" class="btn btn-sm ${isRemarkTab?'btn-amber':'btn-primary'}" onclick="cxSubmitJiraActivity('${t.id}')">
            ${isRemarkTab ? 'Add Internal Note' : 'Send Comment'}
          </button>
        </div>
      </div>
    ` : ''}
  `;
}

function cxRenderTicketDetailView() {
  const t = CRMXS.tickets.find(x => x.id === CRMXS.jiraTicketId) || CRMXS.tickets[0];
  if (!t) return cxRenderCasesView();
  const c = cxGetContact(t.contactId);
  const transitions = ['Open', 'In Progress', 'Resolved', 'Closed'];
  const stepIdx = transitions.indexOf(t.status);
  const subStatuses = ['', 'Waiting Customer', 'Waiting Internal', 'On Hold', 'Escalated'];
  const linkedDeals = (t.linkedDeals || []).map(did => CRMXS.deals.find(d => d.id === did)).filter(Boolean);

  return `
    <div class="jira-wrap">
      <!-- Sticky Top Workbench Bar -->
      <div class="jira-topbar">
        <div class="jira-top-left">
          <button type="button" class="btn btn-secondary btn-sm" onclick="cxNavigate('cases')">← Back to Tickets</button>
          <span class="mono-id" style="font-size:13.5px">${cxEsc(t.id)}</span>
          <span class="badge ${t.mode==='sales_lead'?'b-purple':'b-blue'}">${t.mode==='sales_lead'?'Sales Lead':'Support SLA'}</span>
          <select class="select" style="height:28px;font-weight:600" onchange="cxUpdateTicketField('${t.id}','priority',this.value)">
            ${['P1','P2','P3','P4'].map(p => `<option ${t.priority===p?'selected':''} value="${p}">${p}</option>`).join('')}
          </select>
          ${t.isOrphan ? '<span class="badge b-amber">Unlinked</span>' : ''}
          ${t.isComplaint ? '<span class="badge b-red">Complaint</span>' : ''}
        </div>
        <div class="jira-top-right">
          <div class="status-stepper" aria-label="Ticket status workflow">
            ${transitions.map((st, idx) => `<button type="button" class="step-btn ${t.status===st?'active':(idx<stepIdx?'done':'')}" onclick="cxSetTicketStatus('${t.id}','${st}')">${st}</button>`).join('')}
          </div>
          <select class="select" style="height:28px" onchange="cxSetTicketSubStatus('${t.id}',this.value)" title="Sub-status">
            ${subStatuses.map(ss => `<option ${t.subStatus===ss?'selected':''} value="${cxEsc(ss)}">${ss ? ss : 'Sub-status: None'}</option>`).join('')}
          </select>
          <button type="button" class="btn btn-secondary btn-sm" onclick="cxCopyText('https://console.crufex.com/#/cases/${cxEsc(t.id)}','Ticket link copied')">Copy Link</button>
          <button type="button" class="btn btn-amber btn-sm" onclick="cxOpenConflictModal('${t.id}','${t.contactId || 'c-sml'}')">409 Conflict Demo</button>
        </div>
      </div>

      <!-- 2-Column Independent Scroll Jira Grid (Fixed order: 1.Header/Desc 2.Attachments 3.Logs Collapsed 4.Activity Workbench) -->
      <div class="jira-grid">
        <div class="jira-main">
          ${t.isComplaint && t.status !== 'Resolved' && t.status !== 'Closed' ? `
            <div class="alert alert-red" style="flex-shrink:0"><b>Open Complaint Pause Active</b><span>This ticket has a Complaint Flag. Promotional broadcasts to ${c ? cxEsc(c.name) : 'this contact'} are paused until the ticket is Resolved / Closed.</span></div>
          ` : ''}

          <!-- 1. Header & Rich Text Description -->
          <div class="jira-card" id="crmx-jira-desc-card">${cxBuildJiraDescInnerHtml(t)}</div>

          <!-- 2. Attachments Gallery & Live Upload -->
          <div class="jira-card">
            <div class="jira-card-head">
              <span class="jira-card-title">${CXIC.paperclip} Attachments (${(t.attachments||[]).length})</span>
              <div style="display:flex;gap:6px">
                <button type="button" class="btn btn-xs btn-secondary" onclick="document.getElementById('crmx-jira-att-input').click()">+ Upload Attachment</button>
                <input id="crmx-jira-att-input" type="file" multiple style="display:none" onchange="cxUploadTicketAttachment('${t.id}', this.files)" />
              </div>
            </div>
            ${(t.attachments||[]).length ? `
              <div class="att-grid">
                ${t.attachments.map((att, idx) => `
                  <div class="att-card">
                    <div class="att-thumb" onclick="cxPreviewAttachmentObj('${cxEsc(att.name)}','${cxEsc(att.size)}','${cxEsc(att.url||'')}')">${att.url ? `<img src="${att.url}" alt="${cxEsc(att.name)}" />` : cxEsc((att.name.split('.').pop()||'FILE').toUpperCase().slice(0,4))}</div>
                    <div class="att-meta">
                      <div class="att-name" title="${cxEsc(att.name)}">${cxEsc(att.name)}</div>
                      <div class="att-size">${cxEsc(att.size)} · ${cxEsc(att.uploadedBy || 'Team')}</div>
                    </div>
                    <div class="att-actions">
                      <button type="button" onclick="cxPreviewAttachmentObj('${cxEsc(att.name)}','${cxEsc(att.size)}','${cxEsc(att.url||'')}')" title="Preview">👁</button>
                      <button type="button" onclick="cxRemoveTicketAttachment('${t.id}',${idx})" title="Remove">×</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : '<div class="cell-sub">No attachments yet — use the button above to upload images, PDF or log files.</div>'}
          </div>

          <!-- 3. Linked Service Logs (Default Collapsed) -->
          <div class="jira-card" id="crmx-jira-logs-card">${cxBuildJiraLogsInnerHtml(t, c)}</div>

          <!-- 4. Activity Workbench (Comments / Internal Remarks / History + Bottom Composer) -->
          <div class="jira-card activity-card" id="crmx-jira-activity-card">${cxBuildJiraActivityInnerHtml(t)}</div>
        </div>

        <!-- Right Column: Details / People / Dates / Inline Edit (~32%) -->
        <div class="jira-side">
          <!-- SLA Countdown & Pause/Resume -->
          <div class="insp-sec">
            <div class="insp-sec-title"><span>SLA Countdown</span><span class="badge ${t.slaPaused?'b-amber':t.slaOverdue?'b-red':'b-green'}">${t.slaPaused?'Paused':t.slaOverdue?'Overdue':'Active'}</span></div>
            <div class="sla-banner ${t.slaPaused?'paused':t.slaOverdue?'overdue':(t.status==='Resolved'||t.status==='Closed')?'met':''}">
              <div>
                <div class="num" style="font-size:15px;font-weight:700">${cxEsc(t.slaLabel)}</div>
                <div style="font-size:11px;opacity:.85">${cxEsc(t.slaPolicy || 'Standard SLA')}</div>
              </div>
              <button class="btn btn-xs btn-secondary" onclick="cxToggleTicketSlaPause('${t.id}')">${t.slaPaused ? 'Resume' : 'Pause'}</button>
            </div>
            <div class="cell-sub" style="margin-top:6px">${t.slaPaused ? 'Timer paused (usually while awaiting customer reply).' : 'Timer running. Internal notes do not reset FRT/Idle.'}</div>
          </div>

          <!-- People: Assignee, Creator, Watchers -->
          <div class="insp-sec">
            <div class="insp-sec-title"><span>People</span><button class="btn-ghost" style="font-size:11px;text-transform:none" onclick="cxAssignTicketToMe('${t.id}')">Assign to me</button></div>
            <div class="field" style="margin-bottom:8px">
              <label style="font-size:11px;color:var(--muted)">Assignee</label>
              <select class="select" onchange="cxUpdateTicketField('${t.id}','owner',this.value)">
                ${CXTEAM.map(o => `<option ${t.owner===o?'selected':''} value="${cxEsc(o)}">${cxEsc(o)}</option>`).join('')}
              </select>
            </div>
            <div class="kv"><span class="kv-k">Creator / Reporter</span><span class="kv-v">${cxEsc(t.creator || CXCURRENT_USER)}</span></div>
            <div class="kv"><span class="kv-k">Created At</span><span class="kv-v num">${cxEsc(t.createdAt || '—')}</span></div>
            <div style="margin-top:8px">
              <div style="font-size:11px;font-weight:600;color:var(--muted);margin-bottom:5px">Watchers / Followers (${(t.watchers||[]).length})</div>
              <div class="chip-picker">
                ${CXTEAM.map(o => {
                  const on = (t.watchers||[]).includes(o);
                  return `<button class="chip-toggle ${on?'on':''}" onclick="cxToggleTicketWatcher('${t.id}','${cxEsc(o)}')">${on?'✓ ':''}${cxEsc(o)}</button>`;
                }).join('')}
              </div>
            </div>
          </div>

          <!-- Contact Summary Card -->
          <div class="insp-sec">
            <div class="insp-sec-title"><span>Contact Summary</span>${c ? `<button class="btn-ghost" style="font-size:11px;text-transform:none" onclick="cxNavigate('contact-profile',{contactId:'${c.id}'})">Contact 360 →</button>` : ''}</div>
            ${c ? `
              <div style="display:flex;align-items:center;gap:9px;margin-bottom:7px">
                <div class="c-avatar" style="width:34px;height:34px;font-size:12px">${cxEsc(c.initials)}</div>
                <div>
                  <div style="font-weight:700;color:var(--text)">${cxEsc(c.name)} <span class="badge b-blue">${cxEsc(c.tier)}</span></div>
                  <div class="cell-sub num">${cxEsc(c.phone)}</div>
                </div>
              </div>
              <div class="kv"><span class="kv-k">Lifecycle</span><span class="kv-v">${cxEsc(c.lifecycle)}${c.lifecycleLocked?' 🔒':''}</span></div>
              <div class="kv"><span class="kv-k">LTV</span><span class="kv-v num">${cxFmtMoney(c.ltv)}</span></div>
              <div class="kv"><span class="kv-k">Lead Score</span><span class="kv-v num" style="color:${cxScoreColor(c.leadScore)}">${c.leadScore} / 100</span></div>
            ` : `
              <div class="alert alert-amber" style="font-size:11.5px">
                <b>Unlinked (no linked contact)</b>
                <span>${cxEsc(t.orphanLabel || 'Unknown')} · ${cxEsc(t.sourceChannel)}</span>
                <span>Reason: ${cxEsc(t.orphanReason)}</span>
              </div>
            `}
          </div>

          <!-- Inline Edit Core + Custom Fields -->
          <div class="insp-sec">
            <div class="insp-sec-title">
              <span>Core & Custom Fields</span>
              ${CRMXS.jiraEditingFields ? `<button class="btn btn-xs btn-primary" onclick="cxSaveJiraFields('${t.id}')">Save</button>` : `<button class="btn-ghost" style="font-size:11px;text-transform:none" onclick="CRMXS.jiraEditingFields=true;cxRender()">Inline Edit</button>`}
            </div>
            ${CRMXS.jiraEditingFields ? `
              <div style="display:flex;flex-direction:column;gap:7px">
                <div class="field"><label style="font-size:11px">Category</label><select class="select" id="crmx-jf-cat">${CXCATEGORIES.map(cat => `<option ${t.category===cat?'selected':''} value="${cxEsc(cat)}">${cxEsc(cat)}</option>`).join('')}</select></div>
                <div class="field"><label style="font-size:11px">SLA Policy</label><select class="select" id="crmx-jf-sla">${CXSLA_POLICIES.map(s => `<option ${t.slaPolicy===s?'selected':''} value="${cxEsc(s)}">${cxEsc(s)}</option>`).join('')}</select></div>
                <div class="field"><label style="font-size:11px">Due Date</label><input class="input" id="crmx-jf-due" value="${cxEsc(t.dueDate || '')}" /></div>
                <div class="field"><label style="font-size:11px">Order ID</label><input class="input" id="crmx-jf-order" value="${cxEsc(t.customFields?.orderId || '')}" /></div>
                <div class="field"><label style="font-size:11px">Payment Ref</label><input class="input" id="crmx-jf-pay" value="${cxEsc(t.customFields?.paymentRef || '')}" /></div>
                <div class="field"><label style="font-size:11px">Store Code</label><input class="input" id="crmx-jf-store" value="${cxEsc(t.customFields?.storeCode || '')}" /></div>
                <div class="field"><label style="font-size:11px">Affected Channel</label><input class="input" id="crmx-jf-ch" value="${cxEsc(t.customFields?.affectedChannel || '')}" /></div>
                <div style="display:flex;gap:6px;justify-content:flex-end">
                  <button class="btn btn-xs btn-secondary" onclick="CRMXS.jiraEditingFields=false;cxRender()">Cancel</button>
                  <button class="btn btn-xs btn-primary" onclick="cxSaveJiraFields('${t.id}')">Save Fields</button>
                </div>
              </div>
            ` : `
              <div class="kv"><span class="kv-k">Category</span><span class="kv-v">${cxEsc(t.category)}</span></div>
              <div class="kv"><span class="kv-k">Due Date</span><span class="kv-v num">${cxEsc(t.dueDate || '—')}</span></div>
              <div class="kv"><span class="kv-k">Order ID</span><span class="kv-v mono-id">${cxEsc(t.customFields?.orderId || '—')}</span></div>
              <div class="kv"><span class="kv-k">Payment Ref</span><span class="kv-v mono-id">${cxEsc(t.customFields?.paymentRef || '—')}</span></div>
              <div class="kv"><span class="kv-k">Store Code</span><span class="kv-v mono-id">${cxEsc(t.customFields?.storeCode || '—')}</span></div>
              <div class="kv"><span class="kv-k">Affected Channel</span><span class="kv-v">${cxEsc(t.customFields?.affectedChannel || '—')}</span></div>
              ${t.customFields?.customNote ? `<div class="cell-sub" style="margin-top:6px;padding-top:6px;border-top:1px solid var(--border-soft)">${cxEsc(t.customFields.customNote)}</div>` : ''}
            `}
          </div>

          <!-- Linked Deals -->
          <div class="insp-sec">
            <div class="insp-sec-title"><span>Linked Deals (${linkedDeals.length})</span><button class="btn-ghost" style="font-size:11px;text-transform:none" onclick="cxNavigate('pipeline')">Kanban →</button></div>
            ${linkedDeals.length ? linkedDeals.map(d => `
              <div style="padding:7px 9px;border:1px solid var(--border);border-radius:6px;margin-bottom:6px;cursor:pointer" onclick="cxOpenDrawer('deal','${d.id}')">
                <div style="display:flex;justify-content:space-between;align-items:center"><span class="mono-id" style="font-size:11px">${cxEsc(d.id.slice(-9))}</span><span class="badge ${cxStatusBadgeClass(d.stage)}">${cxEsc(d.stage)}</span></div>
                <div style="font-weight:600;color:var(--text);font-size:12px;margin-top:2px">${cxEsc(d.title)}</div>
                <div class="num" style="font-weight:700;color:var(--primary);font-size:12px">${cxFmtMoney(d.value)}</div>
              </div>
            `).join('') : '<div class="cell-sub">No linked Sales deal (Support counted separately)</div>'}
          </div>
        </div>
      </div>
    </div>
  `;
}

function cxRenderJiraTranscriptOnly(ticketId) {
  const t = CRMXS.tickets.find(x => x.id === ticketId);
  const box = document.getElementById('crmx-jira-transcript-scroll');
  if (!t || !box) return;
  const logs = (t.linkedLogs || []).map(lid => CRMXS.serviceLogs.find(l => l.id === lid)).filter(Boolean);
  let rawMsgs = [];
  if (CRMXS.jiraLogTab === 'merged') logs.forEach(l => l.messages.forEach(m => rawMsgs.push({ ...m, logId: l.id, channel: l.channel })));
  else {
    const al = logs.find(l => l.id === CRMXS.jiraLogTab);
    if (al) al.messages.forEach(m => rawMsgs.push({ ...m, logId: al.id, channel: al.channel }));
  }
  const q = (CRMXS.jiraLogQuery || '').trim().toLowerCase();
  const filteredMsgs = q ? rawMsgs.filter(m => (m.text + (m.sender||'') + (m.attachment||'')).toLowerCase().includes(q)) : rawMsgs;
  box.innerHTML = filteredMsgs.length ? filteredMsgs.map(m => `
    <div class="t-msg ${m.role}">
      <div class="t-msg-head">
        <span>${cxEsc(m.sender || m.role)} ${CRMXS.jiraLogTab==='merged' ? `· ${cxEsc(m.logId)} (${cxEsc(m.channel)})` : ''}</span>
        <span class="num">${cxEsc(m.time)}${m.role==='internal' ? ' · 🔒 No idle reset' : ''}</span>
      </div>
      <div>${cxHighlightQuery(m.text, CRMXS.jiraLogQuery)}</div>
      ${m.attachment ? `<button class="t-att" onclick="cxPreviewAttachmentObj('${cxEsc(m.attachment)}','Linked File','')">${CXIC.paperclip} ${cxEsc(m.attachment)}</button>` : ''}
    </div>
  `).join('') : '<div style="text-align:center;color:var(--muted);padding:18px;font-size:12px">No messages match this keyword.</div>';
}

function cxUpdateTicketField(id, field, val) {
  const t = CRMXS.tickets.find(x => x.id === id);
  if (!t) return;
  const old = t[field];
  t[field] = val;
  cxLogHistory(t, CXCURRENT_USER, `Updated ${field === 'owner' ? 'Assignee' : field}: ${old} → ${val}`);
  cxToast(`${field === 'owner' ? 'Assignee' : field} updated to ${val}`, 'green');
  cxRender();
}

function cxAssignTicketToMe(id) {
  cxUpdateTicketField(id, 'owner', CXCURRENT_USER);
}

function cxToggleTicketWatcher(id, name) {
  const t = CRMXS.tickets.find(x => x.id === id);
  if (!t) return;
  if (!t.watchers) t.watchers = [];
  const idx = t.watchers.indexOf(name);
  if (idx >= 0) {
    t.watchers.splice(idx, 1);
    cxLogHistory(t, CXCURRENT_USER, `Removed watcher: ${name}`);
  } else {
    t.watchers.push(name);
    cxLogHistory(t, CXCURRENT_USER, `Watcher added: ${name}`);
  }
  cxRender();
}

function cxToggleTicketSlaPause(id) {
  const t = CRMXS.tickets.find(x => x.id === id);
  if (!t) return;
  t.slaPaused = !t.slaPaused;
  cxLogHistory(t, CXCURRENT_USER, `SLA timer → ${t.slaPaused ? 'Paused' : 'Resumed'}`);
  cxToast(t.slaPaused ? 'SLA timer paused' : 'SLA timer resumed', 'amber');
  cxRender();
}

function cxRenderJiraDescSectionOnly(id) {
  const t = CRMXS.tickets.find(x => x.id === id);
  const el = document.getElementById('crmx-jira-desc-card');
  if (!t || !el) return;
  const snap = cxCaptureJiraScroll();
  el.innerHTML = cxBuildJiraDescInnerHtml(t);
  cxRestoreJiraScroll(snap);
}

function cxRenderJiraLogsSectionOnly(id) {
  const t = CRMXS.tickets.find(x => x.id === id);
  const el = document.getElementById('crmx-jira-logs-card');
  if (!t || !el) return;
  const snap = cxCaptureJiraScroll();
  el.innerHTML = cxBuildJiraLogsInnerHtml(t, cxGetContact(t.contactId));
  cxRestoreJiraScroll(snap);
}

function cxRenderJiraActivitySectionOnly(id) {
  const t = CRMXS.tickets.find(x => x.id === id);
  const el = document.getElementById('crmx-jira-activity-card');
  if (!t || !el) return;
  const snap = cxCaptureJiraScroll();
  el.innerHTML = cxBuildJiraActivityInnerHtml(t);
  const upd = document.getElementById('crmx-jira-updated-label');
  if (upd) upd.textContent = t.updated;
  cxRestoreJiraScroll(snap);
}

function cxToggleJiraLogsExpanded(id, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  CRMXS.jiraLogsExpanded = !CRMXS.jiraLogsExpanded;
  cxRenderJiraLogsSectionOnly(id);
}

function cxSwitchJiraLogTab(tab, id, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  CRMXS.jiraLogTab = tab;
  cxRenderJiraLogsSectionOnly(id);
}

function cxSwitchJiraActivityTab(tab, id, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  const ta = document.getElementById('crmx-jira-composer-input');
  if (ta) CRMXS.jiraComposerDraft = ta.value;
  CRMXS.jiraActivityTab = tab;
  cxRenderJiraActivitySectionOnly(id);
}

function cxOpenJiraDescEditor(id, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  const t = CRMXS.tickets.find(x => x.id === id);
  if (!t) return;
  CRMXS.jiraEditingDesc = true;
  CRMXS.jiraDescPreview = false;
  CRMXS.jiraDescDraftHtml = cxGetTicketDescHtml(t);
  cxRenderJiraDescSectionOnly(id);
  setTimeout(() => document.getElementById('crmx-jira-desc-editor')?.focus(), 20);
}

function cxCancelJiraDescEditor(id, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  CRMXS.jiraEditingDesc = false;
  CRMXS.jiraDescPreview = false;
  CRMXS.jiraDescDraftHtml = '';
  cxRenderJiraDescSectionOnly(id);
}

function cxRteExec(cmd, val, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  const ed = document.getElementById('crmx-jira-desc-editor');
  if (!ed) return;
  ed.focus();
  try {
    if (cmd === 'formatBlock') document.execCommand(cmd, false, val);
    else document.execCommand(cmd, false, val || null);
  } catch (err) {}
  CRMXS.jiraDescDraftHtml = ed.innerHTML;
}

function cxRteInsertCode(e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  const ed = document.getElementById('crmx-jira-desc-editor');
  if (!ed) return;
  ed.focus();
  const sel = window.getSelection ? window.getSelection() : null;
  const txt = sel ? sel.toString() : '';
  const codeHtml = `<code>${cxEsc(txt || 'code_snippet')}</code>&nbsp;`;
  try { document.execCommand('insertHTML', false, codeHtml); } catch (err) { ed.innerHTML += codeHtml; }
  CRMXS.jiraDescDraftHtml = ed.innerHTML;
}

function cxRteToggleLinkBar(e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  const bar = document.getElementById('crmx-rte-link-bar');
  if (!bar) return;
  const opening = !bar.classList.contains('open');
  if (opening) {
    const sel = window.getSelection ? window.getSelection() : null;
    if (sel && sel.rangeCount) CX_RTE_SAVED_RANGE = sel.getRangeAt(0).cloneRange();
    const txtInput = document.getElementById('crmx-rte-link-text');
    if (txtInput && sel && sel.toString()) txtInput.value = sel.toString();
    bar.classList.add('open');
    setTimeout(() => document.getElementById('crmx-rte-link-url')?.focus(), 20);
  } else {
    bar.classList.remove('open');
  }
}

function cxRteApplyLink(e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  const url = (document.getElementById('crmx-rte-link-url')?.value || '').trim();
  const label = (document.getElementById('crmx-rte-link-text')?.value || '').trim();
  if (!url) return cxToast('Enter a link URL', 'amber');
  const safeUrl = /^(https?:\/\/|mailto:)/i.test(url) ? url : 'https://' + url;
  const ed = document.getElementById('crmx-jira-desc-editor');
  if (!ed) return;
  ed.focus();
  if (CX_RTE_SAVED_RANGE && window.getSelection) {
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(CX_RTE_SAVED_RANGE);
  }
  const linkHtml = `<a href="${cxEsc(safeUrl)}" target="_blank" rel="noopener noreferrer">${cxEsc(label || safeUrl)}</a>&nbsp;`;
  try { document.execCommand('insertHTML', false, linkHtml); } catch (err) { ed.innerHTML += linkHtml; }
  CRMXS.jiraDescDraftHtml = ed.innerHTML;
  document.getElementById('crmx-rte-link-bar')?.classList.remove('open');
  cxToast('Link inserted', 'green');
}

function cxRteSetPreview(flag, id, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  const ed = document.getElementById('crmx-jira-desc-editor');
  if (ed) CRMXS.jiraDescDraftHtml = ed.innerHTML;
  CRMXS.jiraDescPreview = !!flag;
  cxRenderJiraDescSectionOnly(id);
}

function cxSaveJiraDescription(id, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  const t = CRMXS.tickets.find(x => x.id === id);
  if (!t) return;
  const ed = document.getElementById('crmx-jira-desc-editor');
  const rawHtml = ed ? ed.innerHTML : CRMXS.jiraDescDraftHtml;
  const cleanHtml = cxSanitizeRichHtml(rawHtml);
  t.descriptionHtml = cleanHtml;
  t.description = cxRichHtmlToPlain(cleanHtml) || '—';
  CRMXS.jiraEditingDesc = false;
  CRMXS.jiraDescPreview = false;
  CRMXS.jiraDescDraftHtml = '';
  cxLogHistory(t, CXCURRENT_USER, 'Updated ticket Description (Rich Editor)');
  cxToast('Description saved and logged to History', 'green');
  cxRenderJiraDescSectionOnly(id);
  cxRenderJiraActivitySectionOnly(id);
}

function cxSaveJiraFields(id) {
  const t = CRMXS.tickets.find(x => x.id === id);
  if (!t) return;
  if (!t.customFields) t.customFields = {};
  t.category = document.getElementById('crmx-jf-cat').value;
  t.slaPolicy = document.getElementById('crmx-jf-sla').value;
  t.dueDate = document.getElementById('crmx-jf-due').value.trim();
  t.customFields.orderId = document.getElementById('crmx-jf-order').value.trim();
  t.customFields.paymentRef = document.getElementById('crmx-jf-pay').value.trim();
  t.customFields.storeCode = document.getElementById('crmx-jf-store').value.trim();
  t.customFields.affectedChannel = document.getElementById('crmx-jf-ch').value.trim();
  CRMXS.jiraEditingFields = false;
  cxLogHistory(t, CXCURRENT_USER, `Inline Edit: fields updated (Order: ${t.customFields.orderId} · Store: ${t.customFields.storeCode})`);
  cxToast('Core & Custom Fields saved and logged to History', 'green');
  cxRender();
}

function cxUploadTicketAttachment(id, fileList) {
  const t = CRMXS.tickets.find(x => x.id === id);
  const files = Array.from(fileList || []);
  if (!t || !files.length) return;
  if (!t.attachments) t.attachments = [];
  files.forEach(f => {
    const isImg = f.type.startsWith('image/');
    const att = { id: 'att-' + Date.now() + Math.random().toString(36).slice(2,5), name: f.name, type: isImg ? 'image' : (f.name.endsWith('.pdf')?'pdf':'log'), size: cxFmtBytes(f.size), uploadedBy: CXCURRENT_USER, at: 'Today ' + cxNowTime(), url: '' };
    t.attachments.push(att);
    cxLogHistory(t, CXCURRENT_USER, `Attachment added: ${f.name} (${att.size})`);
    if (isImg) {
      const r = new FileReader();
      r.onload = () => { att.url = String(r.result || ''); cxRender(); };
      r.readAsDataURL(f);
    }
  });
  cxToast(`${files.length} attachment(s) uploaded and logged to History`, 'green');
  cxRender();
}

function cxRemoveTicketAttachment(id, idx) {
  const t = CRMXS.tickets.find(x => x.id === id);
  if (!t || !t.attachments[idx]) return;
  const removed = t.attachments.splice(idx, 1)[0];
  cxLogHistory(t, CXCURRENT_USER, `Removed attachment ${removed.name}`);
  cxToast(`Removed attachment ${removed.name}`, 'amber');
  cxRender();
}

function cxHandleComposerInput(val) {
  CRMXS.jiraComposerDraft = val;
  const dd = document.getElementById('crmx-mention-dd');
  if (!dd) return;
  if (val.endsWith('@')) dd.classList.add('open');
  else if (val.includes(' ')) dd.classList.remove('open');
}

function cxInsertMention(name) {
  const ta = document.getElementById('crmx-jira-composer-input');
  if (!ta) return;
  const cur = ta.value.endsWith('@') ? ta.value.slice(0, -1) : ta.value + (ta.value && !ta.value.endsWith(' ') ? ' ' : '');
  ta.value = cur + '@' + name + ' ';
  CRMXS.jiraComposerDraft = ta.value;
  document.getElementById('crmx-mention-dd')?.classList.remove('open');
  ta.focus();
}

function cxInsertCannedReply(idx) {
  const r = CXCANNED_REPLIES[Number(idx)];
  const ta = document.getElementById('crmx-jira-composer-input');
  if (!r || !ta) return;
  ta.value = (ta.value ? ta.value + '\n' : '') + r.text;
  CRMXS.jiraComposerDraft = ta.value;
  ta.focus();
}

function cxSubmitJiraActivity(id) {
  const t = CRMXS.tickets.find(x => x.id === id);
  const txt = (document.getElementById('crmx-jira-composer-input')?.value || CRMXS.jiraComposerDraft || '').trim();
  if (!t || !txt) return cxToast('Enter a comment or internal note first', 'amber');
  if (CRMXS.jiraActivityTab === 'remarks') {
    if (!t.remarks) t.remarks = [];
    t.remarks.push({ id: 'rm-' + Date.now(), author: CXCURRENT_USER, time: 'Today ' + cxNowTime(), text: txt });
    cxLogHistory(t, CXCURRENT_USER, 'Internal note added');
    cxToast('Internal Note added (team only)', 'green');
  } else {
    if (!t.comments) t.comments = [];
    t.comments.push({ id: 'cm-' + Date.now(), author: CXCURRENT_USER, time: 'Today ' + cxNowTime(), text: txt });
    cxLogHistory(t, CXCURRENT_USER, 'Added customer-visible comment');
    cxToast('Comment sent and logged to History', 'green');
  }
  CRMXS.jiraComposerDraft = '';
  if (document.getElementById('crmx-jira-activity-card')) cxRenderJiraActivitySectionOnly(id);
  else cxRender();
}

// ========== Service Log Detail (Session Workbench) — ported from v2 ==========
function cxOpenLogFull(id) {
  cxCloseDrawer();
  CRMXS.logViewId = id;
  CRMXS.logTranscriptFilter = 'All';
  CRMXS.logTranscriptQuery = '';
  CRMXS.logActTab = 'notes';
  CRMXS.logComposerDraft = '';
  CRMXS.playingCallId = '';
  CRMXS.drawerClosingTpl = 'STANDARD_RESOLVED';
  CRMXS.route = 'log-detail';
  CXSCROLL_MEM.route = 'log-detail';
  CXSCROLL_MEM.ticketId = id;
  cxRender();
  const jm = document.querySelector('.jira-main');
  const js = document.querySelector('.jira-side');
  if (jm) jm.scrollTop = 0;
  if (js) js.scrollTop = 0;
}

function cxStepLogFull(dir) {
  const idx = CRMXS.serviceLogs.findIndex(x => x.id === CRMXS.logViewId);
  if (idx < 0) return;
  const next = idx + dir;
  if (next < 0 || next >= CRMXS.serviceLogs.length) return;
  cxOpenLogFull(CRMXS.serviceLogs[next].id);
}

function cxBuildWaveBars(seed, active) {
  const heights = [38, 72, 54, 92, 46, 84, 62, 100, 44, 78, 60, 88, 52, 70, 42, 82, 64, 96, 48, 74, 58, 86, 40, 68];
  const off = String(seed || '').split('').reduce((s, ch) => s + ch.charCodeAt(0), 0) % 5;
  return heights.map((h, i) => `<span class="${active && i < 14 ? 'on' : ''}" style="height:${Math.max(24, (h + off * 7) % 100)}%"></span>`).join('');
}

function cxRenderCallCardHtml(call) {
  const isMissed = call.status === 'Missed';
  const isPlaying = CRMXS.playingCallId === call.id;
  const badgeCls = call.status === 'Answered' ? 'b-green' : call.status === 'Missed' ? 'b-red' : 'b-amber';
  return `
    <div class="sl-call-card ${isMissed ? 'missed' : ''}">
      <div class="sl-call-head">
        <div class="sl-call-title">
          <span>📞 ${cxEsc(call.direction)} Voice Call</span>
          <span class="badge ${badgeCls}">${cxEsc(call.status)}</span>
          <span class="num" style="font-weight:600;color:var(--text-2)">${cxEsc(call.duration)}</span>
        </div>
        <span class="cell-sub num">${cxEsc(call.at)} · Agent: ${cxEsc(call.agent || '—')}</span>
      </div>
      <div style="font-size:12px;color:var(--text-2);line-height:1.45">${cxEsc(call.summary || '')}</div>
      ${call.recordingName ? `
        <div class="sl-audio-bar">
          <button type="button" class="sl-play-btn ${isPlaying ? 'playing' : ''}" onclick="cxToggleCallAudio('${call.id}',event)" title="${isPlaying ? 'Pause' : 'Play'}">${isPlaying ? '❚❚' : '▶'}</button>
          <div class="sl-wave">${cxBuildWaveBars(call.id, isPlaying)}</div>
          <span class="num" style="font-size:11px;color:var(--muted);flex-shrink:0">${isPlaying ? 'Playing · ' : ''}${cxEsc(call.duration)}</span>
          <button type="button" class="btn btn-xs btn-secondary" onclick="cxToast('Downloaded call recording ${cxEsc(call.recordingName)} (demo)','green')">${CXIC.download} Download</button>
        </div>
      ` : `<div class="cell-sub">No recording file (Not connected / callback reminder sent)</div>`}
    </div>
  `;
}

function cxBuildLogTranscriptInnerHtml(l) {
  const w = l.window24h || { open: false, label: 'Closed', remaining: '—' };
  const f = CRMXS.logTranscriptFilter || 'All';
  const q = (CRMXS.logTranscriptQuery || '').trim().toLowerCase();
  const cs = cxGetLogCallStats(l);

  const items = (l.messages || []).filter(m => {
    if (f === 'Messages' && m.role !== 'in' && m.role !== 'out') return false;
    if (f === 'Calls' && m.role !== 'call') return false;
    if (f === 'Audio' && m.role !== 'call' && !m.attachment) return false;
    if (f === 'System' && m.role !== 'sys') return false;
    if (f === 'Internal' && m.role !== 'internal') return false;
    if (q) {
      if (m.role === 'call') {
        const call = (l.calls || []).find(x => x.id === m.callId);
        const hay = call ? `${call.direction} ${call.status} ${call.summary} ${call.recordingName}` : '';
        if (!hay.toLowerCase().includes(q)) return false;
      } else {
        const hay = `${m.text || ''} ${m.sender || ''} ${m.attachment || ''}`;
        if (!hay.toLowerCase().includes(q)) return false;
      }
    }
    return true;
  });

  const filters = [
    { id: 'All', label: `All (${(l.messages || []).length})` },
    { id: 'Messages', label: 'Messages' },
    { id: 'Calls', label: `Calls (${cs.total})` },
    { id: 'Audio', label: `Audio & Files (${cxGetLogAttachments(l).length})` },
    { id: 'Internal', label: `Internal Notes` },
    { id: 'System', label: 'System Events' }
  ];

  return `
    <div class="jira-card-head" style="margin-bottom:8px">
      <span class="jira-card-title">Conversation, calls & events transcript</span>
      <input class="input" style="width:210px;height:28px" placeholder="Search messages, call summaries or attachments..." value="${cxEsc(CRMXS.logTranscriptQuery)}" oninput="CRMXS.logTranscriptQuery=this.value;cxRenderLogTranscriptListOnly('${l.id}')" />
    </div>
    ${!w.open ? `
      <div class="sl-window-banner">
        <span><b>24h Messaging Window closed</b>（${cxEsc(w.remaining)}）— To reach out, use an approved WhatsApp Template message or email instead.</span>
        <span class="badge b-amber">Template Only</span>
      </div>
    ` : ''}
    <div class="sl-filter-pills" style="margin-bottom:10px">
      ${filters.map(fl => `<button type="button" class="sl-pill ${f===fl.id?'active':''}" onclick="cxSetLogTranscriptFilter('${fl.id}','${l.id}',event)">${cxEsc(fl.label)}</button>`).join('')}
    </div>
    <div class="transcript-scroll" id="crmx-log-transcript-scroll" style="max-height:420px">
      ${cxRenderLogTranscriptItemsHtml(l, items)}
    </div>
  `;
}

function cxRenderLogTranscriptItemsHtml(l, items) {
  if (!items.length) return '<div style="text-align:center;color:var(--muted);padding:20px;font-size:12px">No records match the current filters or keyword.</div>';
  return items.map(m => {
    if (m.role === 'call') {
      const call = (l.calls || []).find(x => x.id === m.callId);
      return call ? cxRenderCallCardHtml(call) : '';
    }
    return `
      <div class="t-msg ${m.role}">
        <div class="t-msg-head">
          <span>${cxEsc(m.sender || (m.role==='in'?'Customer':m.role==='out'?'Agent':m.role==='internal'?'Internal Note':'System'))}</span>
          <span class="num" style="display:inline-flex;align-items:center;gap:6px">
            ${m.role==='internal' ? '🔒 No idle reset · ' : ''}${cxEsc(m.time)}
            ${m.role==='out' ? `<span class="sl-read" style="color:${m.read?'var(--primary)':'var(--subtle)'}">${m.read ? '✓✓ Read' : '✓ Sent'}</span>` : ''}
          </span>
        </div>
        <div>${cxHighlightQuery(m.text, CRMXS.logTranscriptQuery)}</div>
        ${m.attachment ? `<button type="button" class="t-att" onclick="cxPreviewAttachmentObj('${cxEsc(m.attachment)}','Session Attachment','')">${CXIC.paperclip} ${cxEsc(m.attachment)}</button>` : ''}
      </div>
    `;
  }).join('');
}

function cxRenderLogTranscriptListOnly(id) {
  const l = CRMXS.serviceLogs.find(x => x.id === id);
  const box = document.getElementById('crmx-log-transcript-scroll');
  if (!l || !box) return;
  const f = CRMXS.logTranscriptFilter || 'All';
  const q = (CRMXS.logTranscriptQuery || '').trim().toLowerCase();
  const items = (l.messages || []).filter(m => {
    if (f === 'Messages' && m.role !== 'in' && m.role !== 'out') return false;
    if (f === 'Calls' && m.role !== 'call') return false;
    if (f === 'Audio' && m.role !== 'call' && !m.attachment) return false;
    if (f === 'System' && m.role !== 'sys') return false;
    if (f === 'Internal' && m.role !== 'internal') return false;
    if (q) {
      if (m.role === 'call') {
        const call = (l.calls || []).find(x => x.id === m.callId);
        return call ? `${call.direction} ${call.status} ${call.summary} ${call.recordingName}`.toLowerCase().includes(q) : false;
      }
      return `${m.text || ''} ${m.sender || ''} ${m.attachment || ''}`.toLowerCase().includes(q);
    }
    return true;
  });
  box.innerHTML = cxRenderLogTranscriptItemsHtml(l, items);
}

function cxBuildLogActivityInnerHtml(l) {
  const notes = l.internalNotes || [];
  const comments = l.comments || [];
  const hist = l.assignmentHistory || [];
  const tab = CRMXS.logActTab || 'notes';
  const isNote = tab === 'notes';

  return `
    <div class="activity-tabs-bar">
      <div class="tabs" role="tablist" aria-label="Session notes and activity">
        <button type="button" role="tab" aria-selected="${tab==='notes'}" class="tab-btn ${tab==='notes'?'active':''}" onclick="cxSwitchLogActTab('notes','${l.id}',event)">Internal Notes (${notes.length})</button>
        <button type="button" role="tab" aria-selected="${tab==='comments'}" class="tab-btn ${tab==='comments'?'active':''}" onclick="cxSwitchLogActTab('comments','${l.id}',event)">Comments / Follow-up (${comments.length})</button>
        <button type="button" role="tab" aria-selected="${tab==='history'}" class="tab-btn ${tab==='history'?'active':''}" onclick="cxSwitchLogActTab('history','${l.id}',event)">Assignment History (${hist.length})</button>
      </div>
      ${isNote ? '<span class="badge b-amber">🔒 No idle reset</span>' : ''}
    </div>

    <div class="activity-list">
      ${tab === 'notes' ? (
        notes.length ? notes.map(n => `
          <div class="act-item remark">
            <div class="act-head">
              <span class="act-author"><span class="act-av amber">${cxInitialsOf(n.author)}</span>${cxEsc(n.author)} <span class="badge b-amber">${CXIC.lock} Internal Note</span></span>
              <span class="cell-sub num">${cxEsc(n.time)}</span>
            </div>
            <div class="act-body">${cxHighlightMentions(n.text)}</div>
          </div>
        `).join('') : '<div class="cell-sub">No internal notes yet.</div>'
      ) : tab === 'comments' ? (
        comments.length ? comments.map(cm => `
          <div class="act-item">
            <div class="act-head">
              <span class="act-author"><span class="act-av">${cxInitialsOf(cm.author)}</span>${cxEsc(cm.author)} <span class="badge b-blue">Follow-up Comment</span></span>
              <span class="cell-sub num">${cxEsc(cm.time)}</span>
            </div>
            <div class="act-body">${cxHighlightMentions(cm.text)}</div>
          </div>
        `).join('') : '<div class="cell-sub">No follow-up comments yet.</div>'
      ) : `
        <div>
          ${hist.length ? hist.map(h => `
            <div class="hist-row">
              <span class="hist-dot"></span>
              <div style="flex:1;min-width:0;overflow-wrap:anywhere"><b style="color:var(--text)">${cxEsc(h.actor)}</b> <span style="color:var(--text-2)">— ${cxEsc(h.text)}</span></div>
              <span class="cell-sub num" style="flex-shrink:0">${cxEsc(h.time)}</span>
            </div>
          `).join('') : '<div class="cell-sub">No assignment history yet.</div>'}
        </div>
      `}
    </div>

    ${tab !== 'history' ? `
      <div class="composer-box ${isNote?'remark-mode':''}" style="margin-top:2px">
        <div class="crmx-mention-dd" id="crmx-log-mention-dd">
          ${CXTEAM.map(o => `<button type="button" onclick="cxInsertLogMention('${cxEsc(o)}')"><span>@${cxEsc(o)}</span><span class="cell-sub">Team</span></button>`).join('')}
        </div>
        <textarea id="crmx-log-composer-input" placeholder="${isNote ? 'Add an internal note (no idle reset, @ to mention)...' : 'Add a follow-up comment (@ to mention)...'}" oninput="cxHandleLogComposerInput(this.value)">${cxEsc(CRMXS.logComposerDraft)}</textarea>
        <div class="composer-foot">
          <div style="display:flex;align-items:center;gap:6px">
            <button type="button" class="btn btn-xs btn-secondary" onclick="document.getElementById('crmx-log-mention-dd').classList.toggle('open')">@ Mention</button>
            <span class="cell-sub">${isNote ? 'Idle timer unchanged after posting' : "Logged in this session's follow-up summary"}</span>
          </div>
          <button type="button" class="btn btn-sm ${isNote?'btn-amber':'btn-primary'}" onclick="cxSubmitLogActivity('${l.id}')">${isNote ? 'Add Internal Note' : 'Add Comment'}</button>
        </div>
      </div>
    ` : ''}
  `;
}

function cxBuildLogSideInnerHtml(l) {
  const c = cxGetContact(l.contactId);
  const openTkts = cxGetOpenTicketsForIds(l.linkedTickets);
  const linkedTkts = (l.linkedTickets || []).map(tid => CRMXS.tickets.find(x => x.id === tid)).filter(Boolean);
  const linkedDeals = (l.linkedDeals || []).map(did => CRMXS.deals.find(x => x.id === did)).filter(Boolean);
  const tpl = CXCLOSING_TEMPLATES[CRMXS.drawerClosingTpl];
  const previewMsg = tpl.body
    .replace('{{owner}}', c ? c.owner : (l.assignee || 'Samuel Lai'))
    .replace('{{phone}}', c ? c.phone : (l.orphanLabel || '+852 9111 1111'))
    + (openTkts.length ? `\n\n[Note: You still have active ticket(s) ${openTkts.map(x=>x.id).join(', ')} in progress. This message will not close them.]` : '');
  const promiseBlocked = CRMXS.drawerClosingTpl === 'FOLLOW_UP_PROMISE' && l.openTasks === 0;

  return `
    <!-- Pickup & Ownership -->
    <div class="insp-sec">
      <div class="insp-sec-title"><span>Pickup & Ownership</span><button type="button" class="btn-ghost" style="font-size:11px;text-transform:none" onclick="cxAssignLogOwner('${l.id}',CXCURRENT_USER)">Assign to me</button></div>
      <div class="kv"><span class="kv-k">Picked Up By</span><span class="kv-v">${cxEsc(l.pickedUpBy || '—')}</span></div>
      <div class="kv"><span class="kv-k">Pickup At</span><span class="kv-v num">${cxEsc(l.pickupAt || '—')}</span></div>
      <div class="field" style="margin-top:8px">
        <label style="font-size:11px;color:var(--muted)">Current Assignee</label>
        <select class="select" onchange="cxAssignLogOwner('${l.id}',this.value)">
          ${CXTEAM.map(o => `<option ${l.assignee===o?'selected':''} value="${cxEsc(o)}">${cxEsc(o)}</option>`).join('')}
        </select>
      </div>
      <div class="cell-sub" style="margin-top:6px">Reassigning does not reset the idle timer.</div>
    </div>

    <!-- AI Intelligence: Category + Sentiment -->
    <div class="insp-sec">
      <div class="insp-sec-title"><span>AI Intelligence</span>${cxSentimentBadgeHtml(l.aiSentiment)}</div>
      <div class="sl-sent-box ${cxSentimentBoxClass(l.aiSentiment)}" style="margin-top:0;margin-bottom:9px">
        <div style="font-size:10.5px;font-weight:700;text-transform:uppercase;margin-bottom:3px;opacity:.85">Sentiment Trajectory</div>
        ${cxEsc(l.sentimentNote || '—')}
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px">
        <span style="font-size:11px;font-weight:600;color:var(--muted)">AI Category</span>
        ${cxConfBadgeHtml(l.confState, l.aiConf)}
      </div>
      <select id="crmx-log-full-ai-cat" class="select" style="width:100%;margin-bottom:7px">
        ${CXCATEGORIES.map(cat => `<option ${l.aiCategory===cat?'selected':''} value="${cxEsc(cat)}">${cxEsc(cat)}</option>`).join('')}
      </select>
      <button type="button" class="btn btn-primary btn-sm" style="width:100%" onclick="cxVerifyLogAi('${l.id}','full')">Mark Verified</button>
      <div class="kv" style="margin-top:9px"><span class="kv-k">Detected Language</span><span class="kv-v">${cxEsc(l.detectedLang || '—')}</span></div>
      ${(l.keyTopics || []).length ? `<div class="sl-topics">${l.keyTopics.map(tp => `<span class="badge b-gray">${cxEsc(tp)}</span>`).join('')}</div>` : ''}
    </div>

    <!-- Linked Objects -->
    <div class="insp-sec">
      <div class="insp-sec-title"><span>Linked Objects</span>${c ? `<button type="button" class="btn-ghost" style="font-size:11px;text-transform:none" onclick="cxNavigate('contact-profile',{contactId:'${c.id}'})">Contact 360 →</button>` : ''}</div>
      ${linkedTkts.length ? linkedTkts.map(tk => `
        <div style="padding:7px 9px;border:1px solid var(--border);border-radius:6px;margin-bottom:6px;cursor:pointer" onclick="cxOpenTicketFull('${tk.id}')">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px">
            <span class="mono-id" style="font-size:11px">${cxEsc(tk.id.slice(-9))}</span>
            <span class="badge ${tk.mode==='sales_lead'?'b-purple':'b-blue'}">${tk.mode==='sales_lead'?'sales_lead':'support'}</span>
          </div>
          <div style="font-size:12px;font-weight:600;color:var(--text);margin-top:2px">${cxEsc(tk.subject)}</div>
        </div>
      `).join('') : '<div class="cell-sub" style="margin-bottom:6px">No linked ticket (simple inquiry)</div>'}
      ${linkedDeals.map(d => `
        <div style="padding:7px 9px;border:1px solid var(--purple-border);background:var(--purple-soft);border-radius:6px;margin-bottom:6px;cursor:pointer" onclick="cxOpenDrawer('deal','${d.id}')">
          <div style="display:flex;justify-content:space-between;align-items:center"><span class="mono-id" style="font-size:11px">${cxEsc(d.id.slice(-9))}</span><span class="badge ${cxStatusBadgeClass(d.stage)}">${cxEsc(d.stage)}</span></div>
          <div style="font-size:12px;font-weight:600;color:var(--text);margin-top:2px">${cxEsc(d.title)}</div>
        </div>
      `).join('')}
    </div>

    <!-- Closing Msg & Promise Guard -->
    <div class="insp-sec">
      <div class="insp-sec-title"><span>Closing Msg & Promise Guard</span><span class="badge ${l.openTasks>0?'b-green':'b-gray'}">Tasks: ${l.openTasks}</span></div>
      <div class="field" style="margin-bottom:7px">
        <label style="font-size:11px">Closing template</label>
        <select class="select" onchange="CRMXS.drawerClosingTpl=this.value;cxRenderLogSideSectionOnly('${l.id}')">
          ${Object.entries(CXCLOSING_TEMPLATES).map(([k,v]) => `<option ${CRMXS.drawerClosingTpl===k?'selected':''} value="${k}">${cxEsc(v.label)}</option>`).join('')}
        </select>
      </div>
      ${openTkts.length ? `<div class="alert alert-blue" style="margin-bottom:7px;font-size:11.5px"><b>Anti-confusion note</b><span>Auto-filled: ${openTkts.map(x=>cxEsc(x.id)).join(', ')}</span></div>` : ''}
      ${promiseBlocked ? `
        <div class="alert alert-amber" style="margin-bottom:7px;font-size:11.5px">
          <b>PROMISE_GUARD (422)</b>
          <span>FOLLOW_UP_PROMISE selected but no open Task — closing blocked.</span>
          <button type="button" class="btn btn-secondary btn-xs" style="align-self:flex-start;margin-top:3px" onclick="cxCreateTaskForLog('${l.id}')">+ Add Task to Unlock</button>
        </div>
      ` : CRMXS.drawerClosingTpl === 'FOLLOW_UP_PROMISE' ? `<div class="alert alert-green" style="margin-bottom:7px;font-size:11.5px"><b>Promise Guard passed</b><span>${l.openTasks} follow-up Task(s) on file.</span></div>` : ''}
      <textarea class="textarea" rows="3" style="width:100%;background:var(--bg);font-size:11.5px" readonly>${cxEsc(previewMsg)}</textarea>
      <button type="button" class="btn btn-primary btn-sm" style="width:100%;margin-top:8px" ${promiseBlocked?'disabled':''} onclick="cxCloseLogWithMsg('${l.id}')">Send & Close</button>
    </div>
  `;
}

function cxRenderLogDetailView() {
  const idx = CRMXS.serviceLogs.findIndex(x => x.id === CRMXS.logViewId);
  const l = CRMXS.serviceLogs[idx >= 0 ? idx : 0];
  if (!l) return cxRenderLogsView();
  const c = cxGetContact(l.contactId);
  const w = l.window24h || { open: false, label: 'Closed', remaining: '—' };
  const cs = cxGetLogCallStats(l);
  const hasPrev = idx > 0;
  const hasNext = idx >= 0 && idx < CRMXS.serviceLogs.length - 1;

  return `
    <div class="jira-wrap">
      <div class="jira-topbar">
        <div class="jira-top-left">
          <button type="button" class="btn btn-secondary btn-sm" onclick="cxNavigate('logs')">← Back to Service Logs</button>
          <span class="mono-id" style="font-size:13.5px">${cxEsc(l.id)}</span>
          <span class="badge b-gray">${cxEsc(l.channel)}</span>
          <span class="badge ${w.open ? 'b-green' : 'b-amber'}">${w.open ? `24h Window Open · ${cxEsc(w.remaining)}` : `24h Window Closed`}</span>
          <span class="badge ${cxStatusBadgeClass(l.status)}">${cxEsc(l.status)}</span>
        </div>
        <div class="jira-top-right">
          <button type="button" class="btn btn-secondary btn-sm" onclick="cxStepLogFull(-1)" ${!hasPrev?'disabled':''}>‹ Prev</button>
          <button type="button" class="btn btn-secondary btn-sm" onclick="cxStepLogFull(1)" ${!hasNext?'disabled':''}>Next ›</button>
          ${c ? `<button type="button" class="btn btn-primary btn-sm" onclick="CRMXS.selectedInboxContactId='${c.id}';cxNavigate('inbox')">Open in Inbox →</button>` : ''}
        </div>
      </div>

      <div class="jira-grid">
        <div class="jira-main">
          <!-- 1. Header & 6-Step Lifecycle Timeline -->
          <div class="jira-card">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:12px;flex-wrap:wrap">
              <div>
                <div class="cell-sub" style="margin-bottom:2px">${c ? `${cxEsc(c.phone)} · ${cxEsc(c.email)} · ${cxEsc(c.lifecycle)}` : `Unlinked contact · ${cxEsc(l.channel)}`}</div>
                <h1 class="jira-subject">${c ? cxEsc(c.name) : cxEsc(l.orphanLabel || 'Unlinked Visitor')} — Session Workbench</h1>
              </div>
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                ${cs.total ? `<span class="badge ${cs.missed?'b-red':'b-green'} num">📞 ${cs.total} Call${cs.total>1?'s':''}${cs.answered?` · ${cs.answered} Answered`:''}${cs.missed?` · ${cs.missed} Missed`:''}</span>` : '<span class="badge b-gray">0 Calls</span>'}
                ${cxSentimentBadgeHtml(l.aiSentiment)}
              </div>
            </div>
            <div class="sl-lifecycle">
              <div class="sl-lc-step">
                <span class="sl-lc-k">Inbound At</span>
                <span class="sl-lc-v">${cxEsc(l.inboundAt)}</span>
                <span class="sl-lc-s">Session start</span>
              </div>
              <div class="sl-lc-step">
                <span class="sl-lc-k">Pickup At</span>
                <span class="sl-lc-v">${cxEsc(l.pickupAt || '—')}</span>
                <span class="sl-lc-s">${cxEsc(l.pickedUpBy || '—')}</span>
              </div>
              <div class="sl-lc-step done">
                <span class="sl-lc-k">First Response</span>
                <span class="sl-lc-v">${cxEsc(l.frt)}</span>
                <span class="sl-lc-s">${cxEsc(l.frtAt || '—')}</span>
              </div>
              <div class="sl-lc-step">
                <span class="sl-lc-k">Last Activity</span>
                <span class="sl-lc-v">${cxEsc(l.lastActivityAt || '—')}</span>
                <span class="sl-lc-s">Last activity</span>
              </div>
              <div class="sl-lc-step ${l.status==='IDLE_WARNING'?'warn':(l.closedAt?'muted':'')}">
                <span class="sl-lc-k">Idle / Closed</span>
                <span class="sl-lc-v">${cxEsc(l.idleLabel)}</span>
                <span class="sl-lc-s">${l.closedAt ? cxEsc(l.closedAt) : 'Timer running'}</span>
              </div>
              <div class="sl-lc-step done">
                <span class="sl-lc-k">Total Duration</span>
                <span class="sl-lc-v">${cxEsc(l.totalDuration || '—')}</span>
                <span class="sl-lc-s">${cs.total} calls · ${(l.messages||[]).length} events</span>
              </div>
            </div>
          </div>

          <!-- 2. Transcript, Calls & Audio Card -->
          <div class="jira-card" id="crmx-log-transcript-card">${cxBuildLogTranscriptInnerHtml(l)}</div>

          <!-- 3. Internal Notes / Comments / Assignment History Card -->
          <div class="jira-card activity-card" id="crmx-log-activity-card">${cxBuildLogActivityInnerHtml(l)}</div>
        </div>

        <div class="jira-side" id="crmx-log-side-panel">${cxBuildLogSideInnerHtml(l)}</div>
      </div>
    </div>
  `;
}

function cxRenderLogTranscriptSectionOnly(id) {
  const l = CRMXS.serviceLogs.find(x => x.id === id);
  const el = document.getElementById('crmx-log-transcript-card');
  if (!l || !el) return;
  const snap = cxCaptureJiraScroll();
  el.innerHTML = cxBuildLogTranscriptInnerHtml(l);
  cxRestoreJiraScroll(snap);
}

function cxRenderLogActivitySectionOnly(id) {
  const l = CRMXS.serviceLogs.find(x => x.id === id);
  const el = document.getElementById('crmx-log-activity-card');
  if (!l || !el) return;
  const snap = cxCaptureJiraScroll();
  el.innerHTML = cxBuildLogActivityInnerHtml(l);
  cxRestoreJiraScroll(snap);
}

function cxRenderLogSideSectionOnly(id) {
  const l = CRMXS.serviceLogs.find(x => x.id === id);
  const el = document.getElementById('crmx-log-side-panel');
  if (!l || !el) return;
  const snap = cxCaptureJiraScroll();
  el.innerHTML = cxBuildLogSideInnerHtml(l);
  cxRestoreJiraScroll(snap);
}

function cxSetLogTranscriptFilter(filter, id, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  CRMXS.logTranscriptFilter = filter;
  cxRenderLogTranscriptSectionOnly(id);
}

function cxSwitchLogActTab(tab, id, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  const ta = document.getElementById('crmx-log-composer-input');
  if (ta) CRMXS.logComposerDraft = ta.value;
  CRMXS.logActTab = tab;
  cxRenderLogActivitySectionOnly(id);
}

function cxToggleCallAudio(callId, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  CRMXS.playingCallId = CRMXS.playingCallId === callId ? '' : callId;
  cxRenderLogTranscriptListOnly(CRMXS.logViewId);
}

function cxAssignLogOwner(id, owner) {
  const l = CRMXS.serviceLogs.find(x => x.id === id);
  if (!l) return;
  const old = l.assignee || 'Unassigned';
  l.assignee = owner;
  if (!l.assignmentHistory) l.assignmentHistory = [];
  l.assignmentHistory.unshift({ actor: CXCURRENT_USER, time: 'Today ' + cxNowTime(), text: `Reassigned: ${old} → ${owner} (No idle reset)` });
  l.messages.push({ role: 'sys', sender: 'System', time: cxNowTime(), text: `Assigned to ${owner} by ${CXCURRENT_USER} (internal reassign, No idle reset)` });
  cxToast(`Reassigned ${id} owner to ${owner} (idle timer unchanged)`, 'green');
  cxRenderLogSideSectionOnly(id);
  cxRenderLogActivitySectionOnly(id);
  cxRenderLogTranscriptSectionOnly(id);
}

function cxHandleLogComposerInput(val) {
  CRMXS.logComposerDraft = val;
  const dd = document.getElementById('crmx-log-mention-dd');
  if (!dd) return;
  if (val.endsWith('@')) dd.classList.add('open');
  else if (val.includes(' ')) dd.classList.remove('open');
}

function cxInsertLogMention(name) {
  const ta = document.getElementById('crmx-log-composer-input');
  if (!ta) return;
  const cur = ta.value.endsWith('@') ? ta.value.slice(0, -1) : ta.value + (ta.value && !ta.value.endsWith(' ') ? ' ' : '');
  ta.value = cur + '@' + name + ' ';
  CRMXS.logComposerDraft = ta.value;
  document.getElementById('crmx-log-mention-dd')?.classList.remove('open');
  ta.focus();
}

function cxSubmitLogActivity(id) {
  const l = CRMXS.serviceLogs.find(x => x.id === id);
  const txt = (document.getElementById('crmx-log-composer-input')?.value || CRMXS.logComposerDraft || '').trim();
  if (!l || !txt) return cxToast('Enter something first', 'amber');
  const ts = cxNowTime();
  if (CRMXS.logActTab === 'notes') {
    if (!l.internalNotes) l.internalNotes = [];
    l.internalNotes.unshift({ id: 'ln-' + Date.now(), author: CXCURRENT_USER, time: 'Today ' + ts, text: txt });
    l.messages.push({ role: 'internal', sender: CXCURRENT_USER, time: ts, text: txt + ' (No idle reset)' });
    cxToast('Internal Note added (no idle reset)', 'amber');
    cxRenderLogTranscriptSectionOnly(id);
  } else {
    if (!l.comments) l.comments = [];
    l.comments.unshift({ id: 'lc-' + Date.now(), author: CXCURRENT_USER, time: 'Today ' + ts, text: txt });
    cxToast('Follow-up Comment added', 'green');
  }
  CRMXS.logComposerDraft = '';
  cxRenderLogActivitySectionOnly(id);
}

// ---------- CRMX shell glue (v6 integration; not in reference) ----------
function cxNavigate(route, opts) {
  opts = opts || {};
  if (opts.contactId) CRMXS.selectedContactId = opts.contactId;
  if (opts.contactTab) CRMXS.contactTab = opts.contactTab;
  var internal = ['cases', 'logs', 'contacts', 'customers', 'contact-profile', 'deals', 'pipeline', 'ticket-detail', 'log-detail'];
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
    case 'ticket-detail': html = cxRenderTicketDetailView(); break;
    case 'log-detail': html = cxRenderLogDetailView(); break;
    case 'contacts': html = cxRenderContactsListView(false); break;
    case 'customers': html = cxRenderContactsListView(true); break;
    case 'contact-profile': html = cxRenderContactProfileView(); break;
    case 'deals': html = cxRenderDealsView(); break;
    case 'pipeline': html = cxRenderPipelineView(); break;
    default: html = cxRenderContactsListView(false);
  }
  if (root) root.classList.toggle('crmx-flush', CRMXS.route === 'pipeline' || CRMXS.route === 'ticket-detail' || CRMXS.route === 'log-detail');
  viewEl.innerHTML = html;
  cxLangSync();
}

// ---------- UI language (multi-language proof: Cases/Tickets + Service Logs + Contact 360) ----------
// Dictionary pairs were extracted from the zh original (commit 78f8716) against
// the English sweep (5204abb), aligned with the Haeta thread-102 short forms.
// PHRASE entries replace as substrings inside a text node (long, distinctive
// strings only); EXACT entries replace only when the whole trimmed text node
// equals the key — so seed content (transcripts, ticket bodies, history prose)
// that merely contains a word is never rewritten. Switching back to English
// needs no reverse pass: the render itself is English, translation is a
// post-render layer that only runs while uiLang === 'zh'.
var CX_I18N_PHRASE = [
  ['Post-sales and support ticket management (SLA / FRT / CSAT), tracked separately from Sales deals.', '售後與支援工單管理（SLA / FRT / CSAT），與 Sales 商機嚴格分表計數。'],
  ['No matching contacts. Widen the Name / Phone / Email criteria, or create as unlinked.', '找不到相符聯絡人，可放寬 Name / Phone / Email 條件，或直接建立未關聯工單。'],
  ['already has an open ticket. Open the existing ticket instead to avoid duplicate assignment and double SLA counting.', '已有進行中之工單。建議直接開啟現有工單合併跟進，避免重複派工及雙重計算 SLA。'],
  ['No contact selected — use the button to search by Name / Phone / Email.', '尚未選擇聯絡人，請點擊右側按鈕搜尋 Name / Phone / Email。'],
  ['This ticket is pausing promotional broadcasts for this contact. It lifts automatically once Resolved / Closed.', '此工單正在觸發聯絡人促銷廣播暫停護欄。結案（Resolved / Closed）後將自動解除。'],
  ['When on, triggers the Open Complaint Pause guard and pauses promotional broadcasts.', '啟用後將觸發 Open Complaint Pause 護欄，暫停促銷廣播。'],
  ['To reach out, use an approved WhatsApp Template message or email instead.', '如需主動聯絡客戶，請改用已審批 WhatsApp Template 訊息或電郵回覆。'],
  ['No attachments yet — use the button above to upload images, PDF or log files.', '暫無附件，可點擊上方按鈕上傳圖片、PDF 或 Log 檔。'],
  ['Timer running. Internal notes do not reset FRT/Idle.', '計時進行中，內部備註不會重置 FRT/Idle。'],
  ['Timer paused (usually while awaiting customer reply).', '已暫停計時（通常因等待客戶回覆）。'],
  ['New ticket — pending triage and further records.', '新建工單，待進一步排查與補充紀錄。'],
  ['No matching contacts — created as unlinked', '找不到相符聯絡人，已建立未關聯工單'],
  ['This ticket has a Complaint Flag. Promotional broadcasts to', '此工單設有 Complaint Flag，系統已暫停向'],
  ['are paused until the ticket is Resolved / Closed.', '發送促銷廣播，直至工單標記 Resolved / Closed。'],
  ['No Service Logs match — try widening the filters.', '找不到符合條件的 Service Logs，請放寬篩選條件。'],
  ['No records match the current filters or keyword.', '找不到符合目前篩選或關鍵字的紀錄。'],
  ['No linked Service Logs for this ticket yet.', '此工單暫未關聯 Service Log 對話紀錄。'],
  ['FOLLOW_UP_PROMISE selected but no open Task — closing blocked.', '選用 FOLLOW_UP_PROMISE 但無未完成 Task，已阻擋結案。'],
  ['PROMISE_GUARD_TASK_REQUIRED (422) — Create a Follow-up Task first', 'PROMISE_GUARD_TASK_REQUIRED (422) — 請先建立 Follow-up Task'],
  ['AI category corrected and marked HUMAN_VERIFIED', 'AI 分類已修正並標記為 HUMAN_VERIFIED'],
  ['Follow-up Task created — Promise Guard unblocked', '已建立 Follow-up Task — Promise Guard 阻擋已解除！'],
  ['Core & Custom Fields saved and logged to History', '已儲存 Core & Custom Fields 並寫入 History'],
  ['Internal Note posted — idle timer unchanged', '已寫入 Internal Note — Idle 計時器維持不變'],
  ['No tickets match the current filters.', '目前篩選條件下沒有符合的工單。'],
  ['No messages match this keyword.', '找不到包含此關鍵字的對話訊息。'],
  ['No linked Sales deal (Support counted separately)', '無關聯 Sales 商機（Support 獨立計數）'],
  ['Description saved and logged to History', '已儲存 Description 並寫入 History'],
  ['Updated ticket Description (Rich Editor)', '更新工單描述 Description（Rich Editor）'],
  ['Comment sent and logged to History', '已發送 Comment 並寫入 History'],
  ['No linked ticket (simple inquiry)', '無關聯工單（簡單查詢免開票）'],
  ['Open tickets linked to this conversation:', '偵測到此對話連住未結案工單：'],
  ['Anti-confusion note: auto-filled {{open_ticket_ids}}', '防誤導提示：自動帶入 {{open_ticket_ids}}'],
  ['Follow-up Task created (Open Tasks:', '已建立 Follow-up Task（Open Tasks:'],
  ['closing message sent; marked CLOSED_MANUAL', '已發送結案訊息並標記 CLOSED_MANUAL'],
  ['] Closing message sent; session ended.', '] 已發送結案訊息並結束本次 Session。'],
  ['attachment(s) uploaded and logged to History', '個附件並寫入 History'],
  ['Inline Edit: fields updated (Order:', 'Inline Edit 更新欄位（Order:'],
  ['Internal Note added (team only)', '已新增 Internal Remark（僅團隊可見）'],
  ['Enter a comment or internal note first', '請先輸入留言或內部備註內容'],
  ['open follow-up Task(s) linked — safe to close.', '個未完成 Task，可安全發送結案。'],
  ['Add Internal Note (does not reset the Service Log idle timer)...', '新增 Internal Note（內部備註不會重置 Service Log Idle 計時）...'],
  ['Describe the issue, repro steps, affected orders and first assessment...', '描述客戶問題、重現步驟、受影響訂單與初步判斷...'],
  ['Search messages, call summaries or attachments...', '搜尋對話、通話摘要或附件...'],
  ['Enter ticket details, repro steps or screenshot notes...', '輸入工單詳細描述、重現步驟或截圖說明...'],
  ['Add an internal note (no idle reset, @ to mention)...', '輸入內部備註（不重置 Idle 計時，輸入 @ 可 mention 隊友）...'],
  ['Add a follow-up comment (@ to mention)...', '輸入 Follow-up Comment（輸入 @ 可 mention 隊友）...'],
  ['Write an internal note (@ to mention a teammate)...', '輸入內部排查備註（輸入 @ 可 mention 隊友）...'],
  ['Write a customer-visible comment (@ to mention a teammate)...', '輸入對外回覆紀錄 Comment（輸入 @ 可 mention 隊友）...'],
  ['Add an internal note (no idle reset)...', '輸入內部備註（驗證不重置 Idle 計時）...'],
  ['Call summary (goes into the Service Record)...', '通話摘要（將寫入 Service Record）...'],
  ['in progress. This message will not close them.]', '正在跟進中，此訊息不會關閉上述工單。]'],
  ['[Note: You still have active ticket(s)', '[注意：您仍有進行中工單'],
  ['Added customer-visible comment', '新增對外回覆 Comment'],
  ['AI suggestion marked verified', 'AI 建議已標記 HUMAN_VERIFIED'],
  ['Unlinked tickets require a reason', '未關聯工單必須填寫原因'],
  ['Source channel and reason are required.', '必須填寫來源渠道及原因。'],
  ['No matching contacts', '找不到相符聯絡人'],
  ['AI category corrected to', 'AI 分類修正為'],
  ['Follow-up Comment added', '已新增 Follow-up Comment'],
  ['Internal Note added (no idle reset)', '已新增 Internal Note（不重置 Idle 計時）'],
  ['Comments (', 'Comments 對外回覆 ('],
  ['Internal Notes (', 'Internal Notes 內部備註 ('],
  ['Linked conversation preview (', '關聯對話預覽 ('],
  ['Conversation & calls preview (', '對話與通話預覽 ('],
  ['Unlinked contact ·', 'Unlinked 未綁定聯絡人 ·'],
  ['· 🔒 No idle reset', '· 🔒 不重置 Idle 計時'],
  ['🔒 No idle reset ·', '🔒 不重置 Idle 計時 ·'],
  ['(internal reassign, No idle reset)', '（內部轉派不重置 Idle 計時）'],
  ['(No idle reset)', '（不重置 Idle 計時）'],
  ['(idle timer unchanged)', '（Idle 計時不變）'],
  ['Status updated:', '更新 Status:'],
  ['Sub-status updated:', '更新 Sub-status:'],
  ['status updated to', '狀態已更新為'],
  ['Watcher added:', '加入 Watcher:'],
  ['Removed watcher:', '移除 Watcher:'],
  ['Attachment added:', '新增附件'],
  ['SLA timer →', 'SLA 計時狀態 →'],
  ['Downloaded call recording', '已下載通話錄音'],
  ['Downloaded file', '已下載檔案'],
  ['Removed attachment', '已移除附件'],
  ['Created ticket ', '建立工單 '],
  ['incl. recordings & summaries', '含通話錄音與摘要'],
  ['· Last interaction', '· 最近互動'],
  ['24h Messaging Window closed', '24h Messaging Window 已關閉'],
  ['When expanded: paged by', '展開後支援按'],
  ['keyword search, and', '分頁、關鍵字搜尋及檢視'],
  ['Latest:', '最新訊息：'],
  [' · Session', ' · 工作階段'],
  ['Outbound Call · Callback', 'Outbound Call · 約定回電'],
  [' attachments · ', ' 附件 · '],
  [' comments', ' 留言'],
  [' calls · ', ' 通話 · '],
  [' events', ' 事件'],
  ['(demo)', '（示範）'],
  ['Survey Responses (', '問卷回覆明細 ('],
  ['Contact 360 view switched to', 'Contact 360 視角已切換為'],
  ['(data unchanged)', '（不搬動資料）'],
  ['Salesperson reassigned to', '已重新指派跟進業務代表（Salesperson）為'],
  ['Lifecycle updated to', 'Lifecycle 已更新為'],
  ['and Manual Override Lock enabled', '並啟用 Manual Override Lock'],
  ['opt-in is now', 'Opt-in 已切換為'],
  ['(synced with Compliance & Guardrails)', '（已同步 Compliance & Guardrails）'],
  ['Points adjusted:', '已調整積分'],
  ['Due to an open complaint ticket', '因存在未結案投訴工單'],
  [': commercial and points cards are hidden automatically, so the focus stays on contact context, open work and compliance guardrails. All data is preserved.', '：已自動隱藏商務／積分卡，集中顯示聯絡脈絡、未完工作及合規護欄（資料完整保留）。'],
  ['This contact has no transactions or points history, so', '此聯絡人無交易或積分紀錄，已按條件自動隱藏'],
  ['is hidden automatically to avoid empty deal or points boxes.', '，避免出現空白商機或積分框。']
];
var CX_I18N_REGEX = [
  [/^Showing (\d+) \/ (\d+) contacts$/, '顯示 $1 / $2 位聯絡人'],
  [/^Showing (\d+) \/ (\d+)$/, '顯示 $1 / $2 宗'],
  [/^(\d+) messages$/, '$1 則訊息'],
  [/^(\d+) Completed$/, '$1 完成'],
  [/^(\d+) Processing$/, '$1 處理中']
];
var CX_I18N_EXACT = {
  'Hide unlinked': '隱藏未關聯工單',
  'Create as unlinked': '建立未關聯工單',
  'Simulate 409 Conflict': '模擬 409 Conflict 防重複',
  'Test 409 Conflict': '測試 409 Conflict',
  'New, awaiting triage': '新開立待處理工單',
  'In progress internally': '內部跟進處理中',
  'Awaiting customer info': '等待客戶補充資料',
  'Overdue — escalate now': '已超時需即時升級處理',
  'Expand': '展開',
  'Full screen': '全螢幕展開',
  'Send & Close': '發送 Closing Msg 並結案',
  '+ Add Task to Unlock': '+ 建立跟進 Task 解鎖',
  'Mark Verified': '標記 HUMAN_VERIFIED',
  'Confirm HUMAN_VERIFIED': '確認 HUMAN_VERIFIED',
  'Unlinked': 'Unlinked 未關聯工單',
  'Unlinked (no linked contact)': 'Unlinked 未關聯工單（未綁定聯絡人）',
  'Unlinked Reason': '未關聯原因',
  'Reason:': '原因：',
  'Answered': '已接通',
  'Missed': '未接',
  'Callback': '約定回電',
  'Callback Scheduled': '約定回電',
  'Total Sessions': '總接觸數 (Sessions)',
  'Across WA / IG / FB / Web / Email': '跨 WA / IG / FB / Web / Email',
  'Avg FRT (First Response)': '平均 FRT（首次回應）',
  '10m under SLA target': '低於目標 SLA 10 分鐘',
  'Voice Calls': 'Voice Calls 通話數',
  'AI Sentiment Alerts': 'AI Sentiment 情緒預警',
  'AI-classified, no ticket': '未開票已 AI 分類',
  'cases': '宗',
  'Channel:': '渠道:',
  'Status:': '狀態:',
  'Linked Ticket:': '關聯 Ticket:',
  'AI Confidence:': 'AI 信心:',
  'Detail filter:': '明細篩選:',
  'Channel: All': '渠道: All',
  'Status: All': '狀態: All',
  'Linked Ticket: All': '關聯 Ticket: All',
  'AI Confidence: All': 'AI 信心: All',
  'Detail filter: All': '明細篩選: All',
  'Session start': 'Session 開始',
  'With linked Ticket': '有關聯 Ticket',
  'No linked Ticket': '無關聯 Ticket',
  'Showing': '顯示',
  'contacts': '位聯絡人',
  'comments': '留言',
  'attachments ·': '附件 ·',
  'calls ·': '通話 ·',
  'events': '事件',
  '⤢ Open Full-Screen Workbench': '⤢ 開啟 Full-Screen 工作台',
  '⤢ Full-Screen Workbench': '⤢ Full-Screen 工作台',
  'Status flow (Open → In Progress → Resolved → Closed)': '狀態流轉 (Open → In Progress → Resolved → Closed)',
  'Sub-status': 'Sub-status 細項狀態',
  'Ticket summary & people': '工單摘要與人員',
  'Expand full Transcript →': '展開完整 Transcript →',
  'Expand Full-Screen Workbench →': '展開完整工作台 →',
  'Open Full-Screen comments / edit fields': '開啟 Full-Screen 留言／編輯欄位',
  'No linked logs': '暫無關聯 Service Log',
  'Internal actions (Internal Note / reassign)': '內部動作（Internal Note / 轉派負責人）',
  'do not reset the idle timer': '不會重置 Idle 計時器',
  'Quick-fix AI Category': 'AI Category 一鍵修正',
  'Closing message template': '選擇結案訊息模板',
  'Closing template': '結案模板',
  'Promise Guard passed': 'Promise Guard 已通過',
  'No follow-up Task yet.': '尚未建立跟進 Task。',
  'No internal notes yet.': '尚未有內部備註。',
  'No customer replies yet.': '尚未有對外回覆紀錄。',
  'No follow-up comments yet.': '尚未有 Follow-up Comment。',
  'No assignment history yet.': '暫無指派紀錄。',
  'No activity yet.': '暫無操作紀錄。',
  'No description yet': '暫無描述',
  '(Nothing entered yet)': '（尚未輸入內容）',
  'Anti-confusion note': '防誤導提示',
  'Idle / Closed:': 'Idle / 結案:',
  'Note:': '提醒:',
  '🔒 No idle reset': '🔒 不重置 Idle 計時',
  'Current Assignee': 'Current Assignee 負責人',
  'Reassigning does not reset the idle timer.': '轉派負責人不會重置 Idle 計時器。',
  'Reassigned:': '轉派負責人：',
  'Timer running': '計時進行中',
  'SLA timer paused': 'SLA 已暫停計時',
  'SLA timer resumed': 'SLA 已恢復計時',
  'Enter a link URL': '請輸入連結網址',
  'Link inserted': '已插入超連結',
  'Enter something first': '請先輸入內容',
  'Ticket link copied': '已複製工單連結',
  'Search contacts': '搜尋聯絡人',
  'Search Contact': '搜尋聯絡人（Search Contact）',
  'Search / select Contact': '搜尋聯絡人 / 選擇 Contact',
  'Search messages...': '搜尋對話關鍵字...',
  'Change': '更換',
  'Cancel': '取消',
  'Clear': '清除條件',
  'Clear / Reset': '清除／重設',
  'Selected contact:': '已選擇聯絡人：',
  '✓ Selected': '✓ 目前已選',
  'Click to select': '點擊選定',
  'Key point': '重點',
  'Last activity': '最近互動',
  'Last interaction': '最近互動',
  'Last interaction:': '最近互動：',
  'Name / Company': 'Name 姓名 / 公司',
  'Mobile / Phone': 'Mobile / Phone 電話',
  'Attachments (drag & drop or pick files · images / PDF / Log)': 'Attachments 附件（拖拉或揀檔 · 支援圖片 / PDF / Log）',
  'Drop files here or': '拖放檔案至此或',
  'click to choose': '點擊選擇檔案',
  'Custom Fields (tenant fields)': 'Custom Fields（Tenant 擴充欄位）',
  'Creator / Reporter (defaults to you)': 'Creator / Reporter（預設當前用戶）',
  'Assignee (searchable)': 'Assignee 負責人（可搜尋）',
  'Followers / Watchers (multi-select)': 'Followers / Watchers（可多選）',
  'Complaint Flag': 'Complaint Flag（投訴標記）',
  'Unlinked mode (no Contact bound)': '未關聯工單模式（未綁定 Contact）',
  '+ Insert triage template': '+ 插入排查模板',
  'Enter a ticket Subject': '請填寫工單主題 Subject',
  'Duplicate-ticket guard triggered': '防重複開票護欄觸發',
  'Open existing ticket': '開啟現有工單',
  'Force new ticket': '強制開新議題',
  'SLA status': 'SLA 狀態',
  'Expand Transcript ▾': '展開 Transcript ▾',
  'Collapse Transcript ▴': '收起 Transcript ▴',
  'Add Internal Note': '新增 Internal Note',
  'Add Comment': '新增 Comment',
  'Send Comment': '發送 Comment',
  'Conversation, calls & events transcript': '連串對話、通話與事件 Transcript',
  'Hide system auto-records': '隱藏系統自動紀錄',
  'Download': '下載',
  'Save draft': '儲存草稿',
  'Draft saved locally': '草稿已暫存於本地狀態',
  'Insert canned reply': '插入罐頭回覆',
  'Insert link': '插入連結',
  'Preview mode': '預覽模式',
  'Preview': '預覽',
  'Remove': '移除',
  'STANDARD_RESOLVED (Resolved)': 'STANDARD_RESOLVED（標準已解決結案）',
  'FOLLOW_UP_PROMISE (Follow-up + Task)': 'FOLLOW_UP_PROMISE（承諾跟進 — 需綁定 Task）',
  'CALLBACK_SCHEDULED (Callback)': 'CALLBACK_SCHEDULED（預約回電）',
  'QUICK_THANKS (Quick Thanks)': 'QUICK_THANKS（簡單查詢致謝）',
  'Escalated to Finance': '已升級財務核對',
  'Submitted to Meta': '已提交 Meta 跟進',
  'Request Verification': '索取身份驗證資料',
  'Confirm Resolution': '確認問題已解決',
  '‹ Prev': '‹ 上一筆',
  'Next ›': '下一筆 ›',
  'Full-screen ticket workspace': '全螢幕展開 Jira 工單工作台',
  'Full-screen workspace': '全螢幕 Jira 工作台',
  'Open full-screen ticket workspace': '開啟全螢幕工單工作台',
  'Open full-screen session workspace': '開啟全螢幕 Session 工作台',
  'Filter teammates...': '篩選隊友...',
  'Display text (optional)': '顯示文字（選填）',
  'https://example.com or mailto:...': 'https://example.com 或 mailto:...',
  'e.g. SML-MUI / Samuel': '例如：SML-MUI / Samuel',
  'e.g. +852 9531': '例如：+852 9531',
  'e.g. @crufex.com': '例如：@crufex.com',
  'e.g. vip / 612259810': '例如：vip / 612259810',
  'e.g. Stripe refund receipt mismatch': '例如：Stripe refund receipt mismatch',
  'e.g. anonymous visitor, identity not verified': '例如：匿名訪客未驗證身份',
  'Salesperson': '跟進業務代表（Salesperson）',
  'Primary channel': '常用渠道',
  '24h window': '24h 窗口',
  'Template message required': '需模板訊息',
  'Promotional broadcasts paused': '已暫停促銷廣播',
  'View Complaint Ticket': '檢視投訴 Ticket',
  'Support view': 'Support 視角',
  'Channel: All Channels': '渠道: All Channels',
  'Session-level contact records (collapsed by default)': 'Session 級接觸紀錄（預設收起）',
  'Only LOG-xxxx conversation Sessions are listed here, to avoid duplicating the Tickets / Deals tabs. Click a row to expand details.': '僅列 LOG-xxxx 對話 Session，避免與 Tickets / Deals 分頁重複；點擊列展開明細。',
  'No Session records under the current channel filter.': '目前渠道條件下沒有 Session 紀錄。',
  '⤢ Full-Screen Session': '⤢ 全螢幕開啟 Session',
  'View in Drawer': '右側 Drawer 檢視',
  'Support SLA and Sales Lead tickets are kept strictly separate, with one-click full-screen Jira workbench access.': '嚴格區分 Support SLA 與 Sales Lead，支援一鍵全螢幕開啟 Jira 工單。',
  'No tickets linked to this contact yet.': '此聯絡人目前沒有關聯工單。',
  'Click any order row to expand SKU, unit price, discount, payment method and tracking number, or open the right-side Drawer.': '點擊任何訂單列展開 SKU、單價、折扣、付款方式與物流單號，或開啟右側 Drawer。',
  'Details Drawer': '詳情 Drawer',
  'Item': '品項',
  'Qty': '數量',
  'Unit Price': '單價',
  'Subtotal': '小計',
  'Payment method:': '付款方式：',
  'Discount:': '折扣：',
  'Tracking:': '物流單號：',
  'No orders for this contact yet.': '此聯絡人目前沒有訂單紀錄。',
  'Balance': '結餘',
  'No points activity yet.': '暫無積分異動紀錄。',
  'This contact has no transactions or points history yet — no empty points account is created automatically.': '此聯絡人尚未有交易或會員積分紀錄（不自動建立空白積分帳戶）。',
  'Consolidated here — no longer repeated in the right rail.': '已收斂至此 Tab，右欄不再重複顯示',
  'No survey responses yet.': '暫無問卷回覆。',
  'Not in any Segment yet': '尚未歸入任何 Segment',
  'Toggling a switch syncs instantly with the Opt-in Quick Status on the left and Compliance & Guardrails on the right.': '開啟或關閉開關會與左欄 Opt-in Quick Status 及右欄 Compliance & Guardrails 雙向即時同步。',
  'Toggles sync instantly with Profile & Consent and Compliance & Guardrails.': '已與 Profile & Consent 分頁及右欄 Guardrails 雙向同步',
  'Manual changes auto-enable the Manual Override Lock, so automation cannot overwrite it.': '手動切換將自動啟用 Manual Override Lock 防自動化覆寫。',
  'Internal Note added to Service Records': '已新增 Internal Note 至 Service Records',
  'Contact profile saved': '聯絡人資料已儲存',
  'Manual Override Lock enabled': '已鎖定 Manual Override Lock',
  'Manual Override Lock released — automation may update again': '已解除鎖定，允許自動化更新',
  'Current balance:': '目前結餘：',
  'Adjustment (positive or negative number)': '調整數值（可輸入正數或負數）',
  'Copy Tracking No.': '複製物流單號',
  'Tracking number copied': '已複製物流單號',
  'Merge contacts tool opened (Merge Demo)': '已開啟重複聯絡人合併工具 (Merge Demo)',
  'Block confirmation opened (demo mode — not actually blocked)': '已開啟封鎖確認（示範模式未實際封鎖）',
  'Manual Override Lock: prevents automation scripts from overwriting the Lifecycle Stage': 'Manual Override Lock: 防止自動化腳本覆寫 Lifecycle Stage',
  'Tag source': '標籤來源',
  'Tag source: Manual': '標籤來源: Manual',
  'Tag source: AI': '標籤來源: AI'
};
CX_I18N_PHRASE.sort(function (a, b) { return b[0].length - a[0].length; });

function cxUiLang() {
  try { return (window.CRFX && window.CRFX.state && window.CRFX.state.settings && window.CRFX.state.settings.uiLang) || 'en'; }
  catch (_) { return 'en'; }
}
function cxTrPhraseStr(s) {
  var out = s;
  for (var i = 0; i < CX_I18N_PHRASE.length; i++) {
    if (out.indexOf(CX_I18N_PHRASE[i][0]) >= 0) out = out.split(CX_I18N_PHRASE[i][0]).join(CX_I18N_PHRASE[i][1]);
  }
  return out;
}
function cxTrAttrStr(val) {
  var t = val.trim();
  if (Object.prototype.hasOwnProperty.call(CX_I18N_EXACT, t)) return val.replace(t, CX_I18N_EXACT[t]);
  return cxTrPhraseStr(val);
}
function cxTranslateTree(rootEl) {
  if (!rootEl) return;
  var walker = document.createTreeWalker(rootEl, 4 /* NodeFilter.SHOW_TEXT */, {
    acceptNode: function (node) {
      var p = node.parentElement;
      if (p && p.closest && p.closest('[contenteditable="true"]')) return 2 /* NodeFilter.FILTER_REJECT */;
      return 1 /* NodeFilter.FILTER_ACCEPT */;
    }
  });
  var nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(function (n) {
    var v = n.nodeValue, trimmed = v.trim();
    if (!trimmed) return;
    var nv = null;
    for (var i = 0; i < CX_I18N_REGEX.length; i++) {
      if (CX_I18N_REGEX[i][0].test(trimmed)) { nv = v.replace(trimmed, trimmed.replace(CX_I18N_REGEX[i][0], CX_I18N_REGEX[i][1])); break; }
    }
    if (nv === null) {
      if (Object.prototype.hasOwnProperty.call(CX_I18N_EXACT, trimmed)) nv = v.replace(trimmed, CX_I18N_EXACT[trimmed]);
      else nv = cxTrPhraseStr(v);
    }
    if (nv !== v) n.nodeValue = nv;
  });
  rootEl.querySelectorAll('[placeholder], [title]').forEach(function (el) {
    ['placeholder', 'title'].forEach(function (attr) {
      var val = el.getAttribute(attr);
      if (!val) return;
      var nv = cxTrAttrStr(val);
      if (nv !== val) el.setAttribute(attr, nv);
    });
  });
}
var cxLangObserver = null;
function cxLangSync() {
  if (cxLangObserver) { cxLangObserver.disconnect(); cxLangObserver = null; }
  var root = document.querySelector('.crmx-root');
  var inScope = ['cases', 'logs', 'ticket-detail', 'log-detail', 'contact-profile'].indexOf(CRMXS.route) >= 0;
  if (!root || !inScope || cxUiLang() !== 'zh') return;
  cxTranslateTree(root);
  cxLangObserver = new MutationObserver(function () {
    if (cxLangObserver) cxLangObserver.disconnect();
    cxTranslateTree(root);
    if (cxLangObserver) cxLangObserver.observe(root, { childList: true, subtree: true, characterData: true });
  });
  cxLangObserver.observe(root, { childList: true, subtree: true, characterData: true });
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
    + '<div class="popup-backdrop" id="crmx-contact-popup-backdrop" onclick="if(event.target===this) cxCloseContactSearchPopup()"><div class="popup-box" id="crmx-contact-popup-box" role="dialog" aria-label="Search Contact Popup"></div></div>'
    + '<div class="toast-wrap" id="crmx-toast-wrap"></div>'
    + '</div>';
  cxRender();
}

window.CRMX = { mount: cxMount, S: CRMXS, render: cxRender, navigate: cxNavigate };

document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  var cp = document.getElementById('crmx-contact-popup-backdrop');
  if (cp && cp.classList.contains('open')) { cxCloseContactSearchPopup(); return; }
  if (document.getElementById('crmx-modal-backdrop')) cxCloseModal();
  if (document.getElementById('crmx-drawer')) cxCloseDrawer();
});
