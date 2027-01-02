/* =====================================================================
   Manager View — real-time omnichannel monitoring board.
   Ported 2027-01-01 from the Gemini/AI Studio build SML supplied
   (crfx-wp-console__1-bbb6fdc0.zip), feature-targeted: only this module
   was taken, the rest of that build was NOT ported (SML rule 2027-01-01).
   Data is seed data local to this module (masked numbers); wiring to the
   live assignment engine is a production-line package, not this demo.
   ===================================================================== */
const MGRV_S = {
  mvStatuses: [], mvSelectedChannels: [], mvSelectedAccounts: [], mvAccountQuery: '', mvSort: 'newest',
  mvSearch: '', mvSkillFilter: 'All', mvAgentFilter: 'All', mvOnlyAi: false,
  mvOnlySla: false, mvOpenPopover: '', mvPreviewId: '', mvLastSynced: '07:20:27',
  mvRefreshing: false
};
const MGRV_IC = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
  dispatch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M2 7h20"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
  sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/></svg>',
  sort: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="m21 8-4-4-4 4"/><path d="M17 4v16"/></svg>',
  userSm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>',
  arrowIn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>'
};
window.MGRV = {
  S: MGRV_S, IC: MGRV_IC, USER: 'Samuel Lai',
  nowTime: function () { const d = new Date(); return [d.getHours(), d.getMinutes()].map(n => String(n).padStart(2, '0')).join(':'); },
  copyText: function (t, msg) { if (navigator.clipboard) navigator.clipboard.writeText(t); window.CRFX['toast'](msg || 'Copied'); }
};

// ========== MODULE: Manager View (Real-Time Omnichannel Queue) ==========
const MV_CHANNEL_META = {
  whatsapp: {
    label: 'WhatsApp', short: 'WA',
    accounts: ['+852 9111 1111 (HK Flagship)', '+852 9111 2222 (VIP Support)', '+1 555 011 1111 (Sandbox)']
  },
  facebook: {
    label: 'Facebook', short: 'FB',
    accounts: ['Crufex HK Page', 'Harbour Retail FB']
  },
  instagram: {
    label: 'Instagram', short: 'IG',
    accounts: ['@crufex.hk', '@harbourretail.hk']
  },
  line: {
    label: 'LINE', short: 'LN',
    accounts: ['CRFX Retail JP', 'CRFX VIP TW']
  }
};

const MV_STATUS_META = {
  awaiting: { label: 'Awaiting', desc: 'Waiting for an agent to accept' },
  assigning: { label: 'Assigning', desc: 'Currently offered to an agent' },
  in_service: { label: 'In Service', desc: 'Actively handled by an agent' },
  chatbot: { label: 'Chatbot', desc: 'Handled by automated AI bot' }
};

const MV_AGENTS = [
  { id: 'ag-1', name: 'Samuel Lai', initials: 'SL', status: 'ready', role: 'Team Lead / Manager', skills: ['VIP Retail', 'Billing', 'Cantonese', 'English'] },
  { id: 'ag-2', name: 'John Lai', initials: 'JL', status: 'ready', role: 'Senior Specialist', skills: ['Billing', 'Technical', 'Cantonese'] },
  { id: 'ag-3', name: 'Mia Chan', initials: 'MC', status: 'ready', role: 'Support Agent', skills: ['Order Enquiry', 'Booking', 'Cantonese', 'English'] },
  { id: 'ag-4', name: 'Karen Wong', initials: 'KW', status: 'busy', role: 'Support Agent', skills: ['Order Enquiry', 'VIP Retail', 'Mandarin'] },
  { id: 'ag-5', name: 'Eric Lam', initials: 'EL', status: 'away', role: 'Technical Agent', skills: ['Technical', 'English'] }
];

// 14 seeded conversations sharing the console's existing contacts & agents (all phones masked +852 9111 1111 style)
const MV_CONVERSATIONS = [
  {
    id: 'CONV-4101', contactId: 'c-sml', contactName: 'SML-MUI', phone: '+852 9111 1111',
    channel: 'whatsapp', account: '+852 9111 2222 (VIP Support)', status: 'awaiting',
    incomingAt: '2027-01-01 07:02', updatedAt: '2027-01-01 07:18', sortTs: 1735715880, updTs: 1735716880,
    waitMins: 18, skills: ['VIP Retail', 'Billing'], assignedAgent: '', handlingAgent: '',
    lastMsg: 'Hi, my card was charged twice for order ORD-2026-8841. Can someone check urgently?',
    aiSuggestion: 'I can confirm one charge is a pending pre-authorization hold for ORD-2026-8841 and the second is the captured HK$8,100 payment. We have initiated an immediate void request and will send the Stripe receipt within 10 minutes.',
    messages: [
      { role: 'in', time: '07:02', text: 'Hi, my card was charged twice for order ORD-2026-8841. Can someone check urgently?' },
      { role: 'sys', time: '07:02', text: 'Queued in VIP Support · Skills: VIP Retail, Billing' },
      { role: 'in', time: '07:18', text: 'I attached my bank SMS screenshot earlier—please prioritize before noon.' }
    ],
    dispatchHistory: [
      { time: '07:02:11', dot: 'amber', title: 'Entered Awaiting queue', detail: 'Inbound WhatsApp message matched VIP Support routing rule.' },
      { time: '07:03:00', dot: 'blue', title: 'Offered to Karen Wong', detail: 'Auto-offer timed out after 45s (agent at capacity).' },
      { time: '07:03:48', dot: 'amber', title: 'Returned to Awaiting queue', detail: 'Escalated SLA flag raised after 15m wait.' }
    ]
  },
  {
    id: 'CONV-4102', contactId: '', contactName: 'Wing Lee Bakery', phone: '+852 6111 1111',
    channel: 'facebook', account: 'Crufex HK Page', status: 'awaiting',
    incomingAt: '2027-01-01 06:58', updatedAt: '2027-01-01 07:12', sortTs: 1735715500, updTs: 1735716500,
    waitMins: 22, skills: ['Order Enquiry', 'Cantonese'], assignedAgent: '', handlingAgent: '',
    lastMsg: 'Delivery driver left the boxes outside our Mong Kok branch during the rain!',
    aiSuggestion: 'We are very sorry about the Mong Kok delivery issue. Please share 1–2 photos of any damaged items and your order number so we can dispatch a free replacement batch today.',
    messages: [
      { role: 'in', time: '06:58', text: 'Delivery driver left the boxes outside our Mong Kok branch during the rain!' },
      { role: 'sys', time: '06:58', text: 'Detected delivery complaint · Priority boosted' },
      { role: 'in', time: '07:12', text: 'Two cartons of flour bags are soaked. We need a replacement before 2 PM.' }
    ],
    dispatchHistory: [
      { time: '06:58:04', dot: 'amber', title: 'Entered Awaiting queue', detail: 'Inbound Facebook Messenger enquiry from Crufex HK Page.' },
      { time: '07:05:10', dot: 'amber', title: 'SLA warning triggered', detail: 'No Ready agent matched Cantonese + Order Enquiry for 7m.' }
    ]
  },
  {
    id: 'CONV-4103', contactId: '', contactName: 'Harbour Café TST', phone: '+852 9111 3333',
    channel: 'instagram', account: '@harbourretail.hk', status: 'awaiting',
    incomingAt: '2027-01-01 07:11', updatedAt: '2027-01-01 07:17', sortTs: 1735716300, updTs: 1735716750,
    waitMins: 9, skills: ['Booking'], assignedAgent: '', handlingAgent: '',
    lastMsg: 'Can we move our showroom demo booking from Friday 3 PM to Thursday 11 AM?',
    aiSuggestion: 'Thursday 11:00 AM is available for our TST showroom demo. Would you like me to confirm the reschedule and send an updated calendar invite?',
    messages: [
      { role: 'in', time: '07:11', text: 'Hi! Saw your Instagram reel about POS sync.' },
      { role: 'in', time: '07:17', text: 'Can we move our showroom demo booking from Friday 3 PM to Thursday 11 AM?' }
    ],
    dispatchHistory: [
      { time: '07:11:20', dot: 'purple', title: 'Routed through IG Greeting Bot', detail: 'Bot collected booking intent.' },
      { time: '07:17:02', dot: 'amber', title: 'Transferred to Awaiting queue', detail: 'Customer requested schedule modification requiring human confirmation.' }
    ]
  },
  {
    id: 'CONV-4104', contactId: '', contactName: 'Sunny Pet Mart', phone: '+886 911 111 111',
    channel: 'line', account: 'CRFX VIP TW', status: 'awaiting',
    incomingAt: '2027-01-01 07:14', updatedAt: '2027-01-01 07:19', sortTs: 1735716450, updTs: 1735716900,
    waitMins: 6, skills: ['Billing', 'Mandarin'], assignedAgent: '', handlingAgent: '',
    lastMsg: 'Could you reissue invoice #INV-9021 with our updated Taiwan tax ID?',
    aiSuggestion: 'Happy to help update invoice #INV-9021. Please confirm your 8-digit uniform business number (Tax ID) and the email address for the revised PDF.',
    messages: [
      { role: 'in', time: '07:14', text: 'Could you reissue invoice #INV-9021 with our updated Taiwan tax ID?' }
    ],
    dispatchHistory: [
      { time: '07:14:33', dot: 'amber', title: 'Entered Awaiting queue', detail: 'Inbound LINE Official Account message matched Billing + Mandarin.' }
    ]
  },
  {
    id: 'CONV-4105', contactId: 'c-miu', contactName: 'Samuel Miu', phone: '+852 9111 4444',
    channel: 'whatsapp', account: '+852 9111 1111 (HK Flagship)', status: 'assigning',
    incomingAt: '2027-01-01 07:15', updatedAt: '2027-01-01 07:20', sortTs: 1735716520, updTs: 1735717000,
    waitMins: 5, skills: ['Billing', 'VIP Retail'], assignedAgent: 'John Lai', handlingAgent: '',
    lastMsg: 'Just transferred HK$68,000 via FPS — please confirm receipt and unlock seats.',
    aiSuggestion: 'Thanks for the FPS payment confirmation! Finance is verifying reference FPS-ENT-2910 now. Once cleared, we will activate your 10 additional agent seats immediately.',
    messages: [
      { role: 'in', time: '07:15', text: 'Just transferred HK$68,000 via FPS — please confirm receipt and unlock seats.' },
      { role: 'sys', time: '07:19', text: 'Offering conversation to John Lai (round-robin · 18s remaining)' }
    ],
    dispatchHistory: [
      { time: '07:15:10', dot: 'amber', title: 'Entered Awaiting queue', detail: 'Matched VIP account Samuel Miu.' },
      { time: '07:19:42', dot: 'blue', title: 'Offered to John Lai', detail: 'Sticky agent affinity rule matched prior FPS case owner.' }
    ]
  },
  {
    id: 'CONV-4106', contactId: '', contactName: 'Mei Lam Studio', phone: '+852 6111 2222',
    channel: 'instagram', account: '@crufex.hk', status: 'assigning',
    incomingAt: '2027-01-01 07:16', updatedAt: '2027-01-01 07:20', sortTs: 1735716580, updTs: 1735716980,
    waitMins: 4, skills: ['Order Enquiry'], assignedAgent: 'Mia Chan', handlingAgent: '',
    lastMsg: 'Do you still have the white ceramic counter display stand in stock?',
    aiSuggestion: 'Yes! The white ceramic counter display stand is currently in stock at our TST warehouse with 14 units left. Next-day SF Express delivery is available if ordered before 4 PM.',
    messages: [
      { role: 'in', time: '07:16', text: 'Do you still have the white ceramic counter display stand in stock?' },
      { role: 'sys', time: '07:20', text: 'Offering conversation to Mia Chan (24s remaining)' }
    ],
    dispatchHistory: [
      { time: '07:16:08', dot: 'amber', title: 'Entered Awaiting queue', detail: 'Instagram DM reply to Winter Catalog story.' },
      { time: '07:20:01', dot: 'blue', title: 'Offered to Mia Chan', detail: 'Least-busy Ready agent with Order Enquiry skill.' }
    ]
  },
  {
    id: 'CONV-4107', contactId: '', contactName: 'Peak Apparel HK', phone: '+852 9111 5555',
    channel: 'line', account: 'CRFX Retail JP', status: 'assigning',
    incomingAt: '2027-01-01 07:17', updatedAt: '2027-01-01 07:20', sortTs: 1735716650, updTs: 1735716960,
    waitMins: 3, skills: ['Technical'], assignedAgent: 'Samuel Lai', handlingAgent: '',
    lastMsg: 'Our webhook retry alerts spiked after upgrading the Tokyo store POS.',
    aiSuggestion: 'Could you share the failing endpoint timestamp and HTTP status code from the Tokyo POS logs? I can inspect the webhook queue and replay missed events.',
    messages: [
      { role: 'in', time: '07:17', text: 'Our webhook retry alerts spiked after upgrading the Tokyo store POS.' },
      { role: 'sys', time: '07:20', text: 'Offering conversation to Samuel Lai (31s remaining)' }
    ],
    dispatchHistory: [
      { time: '07:17:19', dot: 'amber', title: 'Entered Awaiting queue', detail: 'LINE technical escalation detected.' },
      { time: '07:20:05', dot: 'blue', title: 'Offered to Samuel Lai', detail: 'Backup lead offered because Eric Lam is currently Away.' }
    ]
  },
  {
    id: 'CONV-4108', contactId: 'c-crfx', contactName: 'Crufex HK', phone: '+852 2111 1111',
    channel: 'whatsapp', account: '+852 9111 1111 (HK Flagship)', status: 'in_service',
    incomingAt: '2027-01-01 06:40', updatedAt: '2027-01-01 07:16', sortTs: 1735714400, updTs: 1735716700,
    waitMins: 0, skills: ['Technical', 'English'], assignedAgent: '', handlingAgent: 'Samuel Lai',
    lastMsg: 'Meta case #77821 is still pending verification — I will send the screenshot shortly.',
    aiSuggestion: 'Once you share the Meta Business Manager screenshot, we will attach it to case #77821 and follow up directly with the partner engineering team.',
    messages: [
      { role: 'in', time: '06:40', text: 'Any update on our Coexistence WhatsApp Business onboarding?' },
      { role: 'out', time: '06:43', text: 'Checking Meta case #77821 now—it is waiting for final phone-number verification.' },
      { role: 'in', time: '07:16', text: 'Meta case #77821 is still pending verification — I will send the screenshot shortly.' }
    ],
    dispatchHistory: [
      { time: '06:40:12', dot: 'amber', title: 'Entered Awaiting queue', detail: 'Inbound WhatsApp message on HK Flagship.' },
      { time: '06:40:15', dot: 'blue', title: 'Offered to Samuel Lai', detail: 'Round-robin technical queue.' },
      { time: '06:41:08', dot: 'green', title: 'Accepted by Samuel Lai', detail: 'Moved to In Service (FRT: 56s).' }
    ]
  },
  {
    id: 'CONV-4109', contactId: 'c-hrg', contactName: 'Harbour Retail Group', phone: '+852 6111 3333',
    channel: 'whatsapp', account: '+852 9111 2222 (VIP Support)', status: 'in_service',
    incomingAt: '2027-01-01 06:32', updatedAt: '2027-01-01 07:14', sortTs: 1735713900, updTs: 1735716600,
    waitMins: 0, skills: ['VIP Retail', 'Order Enquiry'], assignedAgent: '', handlingAgent: 'Mia Chan',
    lastMsg: 'Thanks Mia, please send the revised annual quote for 12 Causeway Bay terminals.',
    aiSuggestion: 'Here is the updated annual quote covering 12 POS terminals at Causeway Bay with the 10% multi-store discount applied. Ready for e-signature whenever convenient.',
    messages: [
      { role: 'in', time: '06:32', text: 'We are adding 2 extra POS terminals at Causeway Bay next month.' },
      { role: 'out', time: '06:36', text: 'Got it! Updating the multi-store annual bundle from 10 to 12 terminals now.' },
      { role: 'in', time: '07:14', text: 'Thanks Mia, please send the revised annual quote for 12 Causeway Bay terminals.' }
    ],
    dispatchHistory: [
      { time: '06:32:05', dot: 'amber', title: 'Entered Awaiting queue', detail: 'VIP multi-store renewal inquiry.' },
      { time: '06:33:14', dot: 'green', title: 'Accepted by Mia Chan', detail: 'Assigned directly via VIP desk pool.' }
    ]
  },
  {
    id: 'CONV-4110', contactId: '', contactName: 'Kowloon Optical Co.', phone: '+852 9111 6666',
    channel: 'facebook', account: 'Harbour Retail FB', status: 'in_service',
    incomingAt: '2027-01-01 06:51', updatedAt: '2027-01-01 07:10', sortTs: 1735715060, updTs: 1735716250,
    waitMins: 0, skills: ['Order Enquiry', 'Cantonese'], assignedAgent: '', handlingAgent: 'John Lai',
    lastMsg: 'Received the SF Express tracking code—will verify delivery at 3 PM.',
    aiSuggestion: 'Great! If the parcel does not arrive by 3:30 PM, reply here and I will coordinate directly with the SF Express Kowloon depot.',
    messages: [
      { role: 'in', time: '06:51', text: 'Where is our replacement receipt printer order?' },
      { role: 'out', time: '06:54', text: 'It left the depot this morning—SF Express tracking SF1492803122HK.' },
      { role: 'in', time: '07:10', text: 'Received the SF Express tracking code—will verify delivery at 3 PM.' }
    ],
    dispatchHistory: [
      { time: '06:51:22', dot: 'amber', title: 'Entered Awaiting queue', detail: 'Facebook Messenger order follow-up.' },
      { time: '06:52:40', dot: 'green', title: 'Accepted by John Lai', detail: 'Agent claimed conversation manually.' }
    ]
  },
  {
    id: 'CONV-4111', contactId: '', contactName: 'Jade Wellness Spa', phone: '+852 6111 4444',
    channel: 'line', account: 'CRFX VIP TW', status: 'in_service',
    incomingAt: '2027-01-01 06:20', updatedAt: '2027-01-01 07:05', sortTs: 1735713200, updTs: 1735715950,
    waitMins: 0, skills: ['Booking', 'Mandarin'], assignedAgent: '', handlingAgent: 'Karen Wong',
    lastMsg: 'Confirmed for 4 therapists on Sunday afternoon—thank you!',
    aiSuggestion: 'Your Sunday booking for 4 therapists is confirmed. I will send an automated WhatsApp reminder 24 hours prior to your appointment.',
    messages: [
      { role: 'in', time: '06:20', text: 'Need to reserve our weekend staff training session for 4 therapists.' },
      { role: 'out', time: '06:26', text: 'Reserved Sunday 2:00 PM–4:00 PM. Does that work for your team?' },
      { role: 'in', time: '07:05', text: 'Confirmed for 4 therapists on Sunday afternoon—thank you!' }
    ],
    dispatchHistory: [
      { time: '06:20:09', dot: 'blue', title: 'Offered to Karen Wong', detail: 'Matched Mandarin + Booking skills.' },
      { time: '06:20:48', dot: 'green', title: 'Accepted by Karen Wong', detail: 'Conversation moved to In Service.' }
    ]
  },
  {
    id: 'CONV-4112', contactId: 'c-qa', contactName: 'Samuel Lai (Sandbox)', phone: '+1 555 011 1111',
    channel: 'whatsapp', account: '+1 555 011 1111 (Sandbox)', status: 'chatbot',
    incomingAt: '2027-01-01 07:08', updatedAt: '2027-01-01 07:19', sortTs: 1735716100, updTs: 1735716890,
    waitMins: 0, skills: ['Technical'], assignedAgent: '', handlingAgent: '',
    lastMsg: 'Bot: Template allowlist check #131030 passed. Reply "human" to escalate.',
    aiSuggestion: 'Automated flow is healthy. No agent action needed unless the tester requests manual escalation.',
    messages: [
      { role: 'in', time: '07:08', text: 'Run template allowlist verification for sandbox number.' },
      { role: 'bot', time: '07:08', text: 'Template allowlist check #131030 passed. Reply "human" to escalate.' }
    ],
    dispatchHistory: [
      { time: '07:08:01', dot: 'purple', title: 'Handled by CRFX AI Bot', detail: 'Matched automated QA allowlist workflow.' }
    ]
  },
  {
    id: 'CONV-4113', contactId: '', contactName: 'Pacific Auto Care', phone: '+852 9111 7777',
    channel: 'facebook', account: 'Crufex HK Page', status: 'chatbot',
    incomingAt: '2027-01-01 07:04', updatedAt: '2027-01-01 07:15', sortTs: 1735715800, updTs: 1735716650,
    waitMins: 0, skills: ['Order Enquiry'], assignedAgent: '', handlingAgent: '',
    lastMsg: 'Bot: Our Causeway Bay & Kwun Tong stores open 10 AM – 8 PM daily.',
    aiSuggestion: 'Store hours FAQ answered automatically with 0.96 confidence. Offer booking button if the customer replies again.',
    messages: [
      { role: 'in', time: '07:04', text: 'What are your opening hours on Saturday?' },
      { role: 'bot', time: '07:04', text: 'Our Causeway Bay & Kwun Tong stores open 10 AM – 8 PM daily.' },
      { role: 'in', time: '07:15', text: 'Awesome, do I need an appointment for pickup?' }
    ],
    dispatchHistory: [
      { time: '07:04:19', dot: 'purple', title: 'Handled by CRFX AI Bot', detail: 'FAQ auto-reply triggered (Confidence: 96%).' }
    ]
  },
  {
    id: 'CONV-4114', contactId: '', contactName: 'Metro Print Shop', phone: '+852 6111 5555',
    channel: 'instagram', account: '@crufex.hk', status: 'chatbot',
    incomingAt: '2027-01-01 07:09', updatedAt: '2027-01-01 07:18', sortTs: 1735716180, updTs: 1735716820,
    waitMins: 0, skills: ['Booking', 'Cantonese'], assignedAgent: '', handlingAgent: '',
    lastMsg: 'Bot: I shared our pricing PDF. Would you like to book a 15-min setup call?',
    aiSuggestion: 'Lead qualified automatically by AI Concierge. If the customer selects a time slot, auto-create a Booking task for Mia Chan.',
    messages: [
      { role: 'in', time: '07:09', text: 'How much is the Growth Plan for 2 print shops?' },
      { role: 'bot', time: '07:09', text: 'I shared our pricing PDF. Would you like to book a 15-min setup call?' }
    ],
    dispatchHistory: [
      { time: '07:09:30', dot: 'purple', title: 'Handled by CRFX AI Bot', detail: 'Pricing FAQ intent matched · PDF brochure dispatched.' }
    ]
  }
];

function mvGetConv(id) {
  return MV_CONVERSATIONS.find(c => c.id === id) || null;
}
function mvChannelBadge(ch, sm = false) {
  const m = MV_CHANNEL_META[ch] || { short: 'CH' };
  return `<span class="mv-ch-badge ${ch}${sm ? ' sm' : ''}" title="${window.CRFX.escapeHtml(m.label || ch)}">${m.short}</span>`;
}
function mvAgentLoad(name) {
  return MV_CONVERSATIONS.filter(c => c.status === 'in_service' && c.handlingAgent === name).length;
}
function mvFilteredConvs() {
  const q = (MGRV_S.mvSearch || '').trim().toLowerCase();
  const list = MV_CONVERSATIONS.filter(c => {
    if (MGRV_S.mvStatuses.length && !MGRV_S.mvStatuses.includes(c.status)) return false;
    if (MGRV_S.mvSelectedChannels.length && !MGRV_S.mvSelectedChannels.includes(c.channel)) return false;
    if (MGRV_S.mvSelectedAccounts.length && !MGRV_S.mvSelectedAccounts.includes(c.account)) return false;
    if (MGRV_S.mvSkillFilter !== 'All' && !(c.skills || []).includes(MGRV_S.mvSkillFilter)) return false;
    if (MGRV_S.mvAgentFilter !== 'All') {
      const target = MGRV_S.mvAgentFilter;
      if (target === 'Unassigned') {
        if (c.handlingAgent || c.assignedAgent) return false;
      } else if (c.handlingAgent !== target && c.assignedAgent !== target) {
        return false;
      }
    }
    if (MGRV_S.mvOnlyAi && !c.aiSuggestion) return false;
    if (MGRV_S.mvOnlySla && c.waitMins < 15) return false;
    if (q) {
      const hay = [c.contactName, c.phone, c.account, c.lastMsg, c.handlingAgent, c.assignedAgent, (c.skills || []).join(' ')].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  return list.slice().sort((a, b) => {
    if (MGRV_S.mvSort === 'oldest') return a.sortTs - b.sortTs;
    if (MGRV_S.mvSort === 'updated') return b.updTs - a.updTs;
    return b.sortTs - a.sortTs;
  });
}

function mvBuildChannelPopoverHtml() {
  const types = Object.keys(MV_CHANNEL_META);
  const allSelected = MGRV_S.mvSelectedChannels.length === 0;
  return `
    <div class="mv-pop-label">Filter by Channel</div>
    <button type="button" class="mv-check-row ${allSelected ? 'active' : ''}" style="width:100%;text-align:left" onclick="mvClearChannelFilter(event)">
      <span style="flex:1">All Channels</span>
      <span style="font-size:11px;color:${allSelected ? '#1d4ed8' : '#64748b'};font-variant-numeric:tabular-nums">${MV_CONVERSATIONS.length}</span>
    </button>
    <div class="mv-pop-divider"></div>
    ${types.map(t => {
      const checked = MGRV_S.mvSelectedChannels.includes(t);
      const cnt = MV_CONVERSATIONS.filter(c => c.channel === t).length;
      return `
        <label class="mv-check-row ${checked ? 'active' : ''}">
          <input type="checkbox" ${checked ? 'checked' : ''} onchange="mvToggleChannel('${t}',event)" />
          ${mvChannelBadge(t, true)}
          <span style="flex:1;min-width:0">${MV_CHANNEL_META[t].label}</span>
          <span style="font-size:11px;color:#64748b;font-variant-numeric:tabular-nums">${cnt}</span>
        </label>
      `;
    }).join('')}
    <div class="mv-pop-foot" style="margin:6px -8px -8px;border-radius:0 0 10px 10px">
      <button type="button" class="btn btn-xs btn-secondary" onclick="mvClearChannelFilter(event)">All</button>
      <button type="button" class="btn btn-xs btn-primary" onclick="mvClosePopovers()">Done</button>
    </div>
  `;
}

function mvBuildAccountListHtml() {
  const activeTypes = MGRV_S.mvSelectedChannels.length ? MGRV_S.mvSelectedChannels : Object.keys(MV_CHANNEL_META);
  const q = (MGRV_S.mvAccountQuery || '').trim().toLowerCase();
  const accts = activeTypes
    .flatMap(t => (MV_CHANNEL_META[t]?.accounts || []).map(name => ({ type: t, name })))
    .filter(a => !q || a.name.toLowerCase().includes(q) || MV_CHANNEL_META[a.type].label.toLowerCase().includes(q));
  if (!accts.length) {
    return `<div style="padding:14px 8px;text-align:center;font-size:11.5px;color:#94a3b8">No matching business account or line</div>`;
  }
  return accts.map(a => {
    const checked = MGRV_S.mvSelectedAccounts.includes(a.name);
    const cnt = MV_CONVERSATIONS.filter(c => c.account === a.name).length;
    return `
      <label class="mv-check-row" style="padding:5px 6px;font-size:12px">
        <input type="checkbox" ${checked ? 'checked' : ''} onchange="mvToggleAccount('${window.CRFX.escapeHtml(a.name)}',event)" />
        ${mvChannelBadge(a.type, true)}
        <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${window.CRFX.escapeHtml(a.name)}">${window.CRFX.escapeHtml(a.name)}</span>
        <span style="font-size:10.5px;color:#64748b;font-variant-numeric:tabular-nums">${cnt}</span>
      </label>
    `;
  }).join('');
}

function mvBuildActiveBarHtml(list, advCount) {
  const chips = [];
  MGRV_S.mvSelectedChannels.forEach(ch => {
    chips.push(`<span class="mv-fchip">${window.CRFX.escapeHtml(MV_CHANNEL_META[ch]?.label || ch)} <button type="button" onclick="mvToggleChannel('${ch}',event)" aria-label="Remove channel">×</button></span>`);
  });
  MGRV_S.mvStatuses.forEach(st => {
    chips.push(`<span class="mv-fchip">${window.CRFX.escapeHtml(MV_STATUS_META[st]?.label || st)} <button type="button" onclick="mvToggleStatus('${st}',event)" aria-label="Remove status">×</button></span>`);
  });
  MGRV_S.mvSelectedAccounts.forEach(acct => {
    chips.push(`<span class="mv-fchip" title="${window.CRFX.escapeHtml(acct)}">Line: ${window.CRFX.escapeHtml(acct)} <button type="button" onclick="mvToggleAccount('${window.CRFX.escapeHtml(acct)}',event)" aria-label="Remove account">×</button></span>`);
  });
  const hasAny = MGRV_S.mvStatuses.length || MGRV_S.mvSelectedChannels.length || MGRV_S.mvSelectedAccounts.length || MGRV_S.mvSearch || advCount;
  return `
    <div class="mv-active-left">
      <span>Showing <b style="color:#0f172a">${list.length}</b> of ${MV_CONVERSATIONS.length} conversations</span>
      ${chips.join('')}
    </div>
    ${hasAny ? `<button type="button" class="btn-ghost" style="font-size:12px;color:#2f72f6;font-weight:600" onclick="mvResetAllFilters()">Clear all filters</button>` : ''}
  `;
}

function renderManagerCardsHtml(list) {
  if (!list.length) {
    return `<div style="grid-column:1/-1;background:#fff;border:1px dashed #cbd5e1;border-radius:10px;padding:38px 20px;text-align:center;color:#64748b">
      <div style="font-weight:600;color:#0f172a;margin-bottom:4px">No conversations match your filters</div>
      <div style="font-size:12.5px;margin-bottom:12px">Try clearing status, channel, or search criteria.</div>
      <button type="button" class="btn btn-secondary btn-sm" onclick="mvResetAllFilters()">Reset All Filters</button>
    </div>`;
  }
  return list.map(c => {
    const sm = MV_STATUS_META[c.status];
    const selected = MGRV_S.mvPreviewId === c.id;
    const isUrgent = c.status === 'awaiting' && c.waitMins >= 15;
    let agentLine = '';
    if (c.status === 'assigning') {
      agentLine = `<div class="mv-meta-row">${MGRV_IC.userSm}<span>Assigned Agent: <b>${window.CRFX.escapeHtml(c.assignedAgent)}</b></span></div>`;
    } else if (c.status === 'in_service') {
      agentLine = `<div class="mv-meta-row">${MGRV_IC.userSm}<span>Agent: <b>${window.CRFX.escapeHtml(c.handlingAgent)}</b></span></div>`;
    } else if (c.status === 'chatbot') {
      agentLine = `<div class="mv-meta-row">${MGRV_IC.userSm}<span>Handled by: <b>CRFX AI Bot</b></span></div>`;
    } else {
      agentLine = `<div class="mv-meta-row">${MGRV_IC.userSm}<span>Assigned Agent: <span style="color:#94a3b8;font-style:italic">Unassigned</span></span></div>`;
    }

    return `
      <article class="mv-card ${selected ? 'selected' : ''}" data-conv-id="${c.id}">
        <div class="mv-card-top">
          ${mvChannelBadge(c.channel)}
          <div class="mv-card-id">
            <div class="mv-contact-name" title="${window.CRFX.escapeHtml(c.contactName)}">${window.CRFX.escapeHtml(c.contactName)}</div>
            <div class="mv-contact-phone">${window.CRFX.escapeHtml(c.phone)}</div>
          </div>
        </div>

        <div class="mv-status-row">
          <span class="mv-status ${c.status}"><span class="mv-sdot ${c.status}"></span>${sm.label}</span>
          ${c.status === 'awaiting' || c.status === 'assigning' ? `<span class="mv-wait-tag ${isUrgent ? 'urgent' : ''}">Wait ${c.waitMins}m</span>` : `<span style="font-size:11px;color:#94a3b8;font-variant-numeric:tabular-nums">${window.CRFX.escapeHtml(c.id)}</span>`}
        </div>

        <div class="mv-preview-line" title="${window.CRFX.escapeHtml(c.lastMsg)}">${window.CRFX.escapeHtml(c.lastMsg)}</div>

        <div class="mv-meta">
          <div class="mv-meta-row">${MGRV_IC.arrowIn}<span>Incoming: <b>${window.CRFX.escapeHtml(c.incomingAt)}</b></span></div>
          <div class="mv-meta-row">${MGRV_IC.clock}<span>Updated: <b>${window.CRFX.escapeHtml(c.updatedAt)}</b></span></div>
          <div class="mv-meta-row">${MGRV_IC.store}<span title="${window.CRFX.escapeHtml(c.account)}">${window.CRFX.escapeHtml(c.account)}</span></div>
          ${agentLine}
        </div>

        <div class="mv-skills">
          ${(c.skills || []).map(sk => `<span class="mv-skill">${window.CRFX.escapeHtml(sk)}</span>`).join('')}
        </div>

        <div class="mv-card-foot">
          <div class="mv-foot-left">
            <button type="button" class="mv-icon-action" onclick="openMvPreview('${c.id}')" title="Preview conversation">
              ${MGRV_IC.eye}<span>Preview</span>
            </button>
            <button type="button" class="mv-icon-action" onclick="openMvDispatchModal('${c.id}')" title="Dispatch Record">
              ${MGRV_IC.dispatch}<span>Dispatch</span>
            </button>
          </div>
          ${c.status === 'awaiting' ? `<button type="button" class="mv-support-btn" onclick="mvTakeConversation('${c.id}')">Support</button>` : ''}
          ${c.status === 'in_service' ? `<button type="button" class="mv-reassign-btn" onclick="openMvReassignModal('${c.id}')">Reassign</button>` : ''}
        </div>
      </article>
    `;
  }).join('');
}

function renderManagerView() {
  const counts = {
    awaiting: MV_CONVERSATIONS.filter(c => c.status === 'awaiting').length,
    assigning: MV_CONVERSATIONS.filter(c => c.status === 'assigning').length,
    in_service: MV_CONVERSATIONS.filter(c => c.status === 'in_service').length,
    chatbot: MV_CONVERSATIONS.filter(c => c.status === 'chatbot').length
  };
  const readyCount = MV_AGENTS.filter(a => a.status === 'ready').length;
  const list = mvFilteredConvs();
  const allSkills = Array.from(new Set(MV_CONVERSATIONS.flatMap(c => c.skills || []))).sort();
  const advCount = (MGRV_S.mvSelectedAccounts.length ? 1 : 0) + (MGRV_S.mvSkillFilter !== 'All' ? 1 : 0) + (MGRV_S.mvAgentFilter !== 'All' ? 1 : 0) + (MGRV_S.mvOnlyAi ? 1 : 0) + (MGRV_S.mvOnlySla ? 1 : 0);
  const sortLabels = { newest: 'Creation Time (Newest)', oldest: 'Creation Time (Oldest)', updated: 'Last Updated' };
  const channelBtnChip = MGRV_S.mvSelectedChannels.length === 1
    ? MV_CHANNEL_META[MGRV_S.mvSelectedChannels[0]].label
    : MGRV_S.mvSelectedChannels.length > 1
      ? `${MGRV_S.mvSelectedChannels.length} selected`
      : '';

  return `
    <div class="mv-head">
      <div>
        <div class="mv-head-left">
          <h1 class="mv-title">Live Board</h1>
          <span class="mv-live-chip"><span class="mv-live-dot"></span>Live Monitor</span>
        </div>
        <p class="mv-sub">Monitor every team conversation across WhatsApp, Facebook, Instagram, and LINE in real time.</p>
      </div>
      <div style="display:flex;align-items:center;gap:10px;font-size:12px;color:#64748b">
        <span>Synced <b style="color:#334155;font-variant-numeric:tabular-nums">${window.CRFX.escapeHtml(MGRV_S.mvLastSynced)}</b></span>
        <button type="button" class="btn btn-secondary btn-sm" onclick="window.CRFX.go('inbox')">Open Inbox</button>
      </div>
    </div>

    <!-- Top Summary Strip -->
    <div class="mv-summary">
      ${['awaiting', 'assigning', 'in_service', 'chatbot'].map(st => {
        const sm = MV_STATUS_META[st];
        const active = MGRV_S.mvStatuses.includes(st);
        return `
          <button type="button" class="mv-kpi ${active ? 'active' : ''}" onclick="mvQuickStatus('${st}')" aria-pressed="${active}">
            <div class="mv-kpi-top">
              <span class="mv-kpi-label"><span class="mv-sdot ${st}"></span>${sm.label}</span>
              ${active ? '<span style="font-size:10.5px;color:#2f72f6;font-weight:700">FILTERED</span>' : ''}
            </div>
            <div class="mv-kpi-num">${counts[st]}</div>
            <div class="mv-kpi-sub">${sm.desc}</div>
          </button>
        `;
      }).join('')}

      <div class="mv-agents-card">
        <div class="mv-agents-head">
          <span>Team Availability</span>
          <span class="mv-agents-ready"><span>${readyCount}</span> of ${MV_AGENTS.length} agents Ready</span>
        </div>
        <div class="mv-agent-row">
          ${MV_AGENTS.map(ag => `
            <span class="mv-agent-pill" title="${window.CRFX.escapeHtml(ag.name)} · ${ag.status.toUpperCase()} · ${mvAgentLoad(ag.name)} active">
              <span class="mv-agent-av">${ag.initials}<i class="${ag.status}"></i></span>
              ${window.CRFX.escapeHtml(ag.name.split(' ')[0])}
            </span>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Filter Bar -->
    <div class="mv-toolbar" id="mv-toolbar">
      <!-- Channel Filter (by channel type) -->
      <div class="mv-fbtn-wrap">
        <button type="button" class="mv-fbtn ${MGRV_S.mvSelectedChannels.length ? 'active' : ''}" onclick="mvTogglePopover('channel',event)">
          ${MGRV_IC.filter}<span>Channel</span>
          ${channelBtnChip ? `<span class="mv-chip-inline">${window.CRFX.escapeHtml(channelBtnChip)}</span>` : ''}
        </button>
        <div class="mv-pop mv-ch-pop ${MGRV_S.mvOpenPopover==='channel'?'open':''}" id="mv-pop-channel" onclick="event.stopPropagation()">
          ${mvBuildChannelPopoverHtml()}
        </div>
      </div>

      <!-- Assignment Status Multi-Select -->
      <div class="mv-fbtn-wrap">
        <button type="button" class="mv-fbtn ${MGRV_S.mvStatuses.length ? 'active' : ''}" onclick="mvTogglePopover('status',event)">
          ${MGRV_IC.sliders}<span>Assignment Status</span>
          ${MGRV_S.mvStatuses.length ? `<span class="mv-chip-inline">${MGRV_S.mvStatuses.length === 1 ? MV_STATUS_META[MGRV_S.mvStatuses[0]].label : MGRV_S.mvStatuses.length + ' selected'}</span>` : ''}
        </button>
        <div class="mv-pop mv-ms-pop ${MGRV_S.mvOpenPopover==='status'?'open':''}" id="mv-pop-status" onclick="event.stopPropagation()">
          ${['awaiting', 'assigning', 'in_service', 'chatbot'].map(st => `
            <label class="mv-check-row">
              <input type="checkbox" ${MGRV_S.mvStatuses.includes(st)?'checked':''} onchange="mvToggleStatus('${st}',event)" />
              <span class="mv-sdot ${st}"></span>
              <span style="flex:1">${MV_STATUS_META[st].label}</span>
              <span style="font-size:11px;color:#64748b;font-variant-numeric:tabular-nums">${counts[st]}</span>
            </label>
          `).join('')}
          <div class="mv-pop-foot" style="margin:6px -8px -8px;border-radius:0 0 10px 10px">
            <button type="button" class="btn btn-xs btn-secondary" onclick="MGRV_S.mvStatuses=[];window.CRFX.renderScreen()">Clear</button>
            <button type="button" class="btn btn-xs btn-primary" onclick="mvClosePopovers()">Done</button>
          </div>
        </div>
      </div>

      <!-- Sort by Creation Time -->
      <div class="mv-fbtn-wrap">
        <button type="button" class="mv-fbtn" onclick="mvTogglePopover('sort',event)">
          ${MGRV_IC.sort}<span>${sortLabels[MGRV_S.mvSort]}</span>
        </button>
        <div class="mv-pop mv-ms-pop ${MGRV_S.mvOpenPopover==='sort'?'open':''}" id="mv-pop-sort" onclick="event.stopPropagation()">
          ${Object.entries(sortLabels).map(([k, lbl]) => `
            <button type="button" class="mv-check-row" style="width:100%;text-align:left;${MGRV_S.mvSort===k?'background:#eff6ff;color:#1d4ed8;font-weight:600':''}" onclick="MGRV_S.mvSort='${k}';mvClosePopovers();window.CRFX.renderScreen()">
              <span style="flex:1">${lbl}</span>${MGRV_S.mvSort===k ? '✓' : ''}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Search by Contact -->
      <div class="mv-search-wrap">
        ${MGRV_IC.search}
        <input id="mv-search-input" type="text" placeholder="Search contact, masked phone, or message..." value="${window.CRFX.escapeHtml(MGRV_S.mvSearch)}" oninput="mvSetSearch(this.value)" />
      </div>

      <div class="mv-toolbar-right">
        <!-- Advanced Filter -->
        <div class="mv-fbtn-wrap">
          <button type="button" class="mv-fbtn ${advCount ? 'active' : ''}" onclick="mvTogglePopover('advanced',event)">
            ${MGRV_IC.sliders}<span>Advanced</span>
            ${advCount ? `<span class="mv-chip-inline">${advCount}</span>` : ''}
          </button>
          <div class="mv-pop right mv-adv-pop ${MGRV_S.mvOpenPopover==='advanced'?'open':''}" id="mv-pop-advanced" onclick="event.stopPropagation()">
            <div style="font-size:12.5px;font-weight:700;color:#0f172a;margin-bottom:10px">Advanced Filters</div>
            <div class="field" style="margin-bottom:10px">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                <label style="font-size:11.5px;color:#475569;font-weight:600">Business Account / Line${MGRV_S.mvSelectedAccounts.length ? ` <span class="mv-chip-inline" style="margin-left:3px">${MGRV_S.mvSelectedAccounts.length}</span>` : ''}</label>
                ${MGRV_S.mvSelectedAccounts.length ? `<button type="button" style="font-size:11px;color:#2f72f6;font-weight:600" onclick="mvClearAccounts(event)">Clear</button>` : ''}
              </div>
              <div class="mv-acct-box">
                <div class="mv-acct-search-wrap">
                  ${MGRV_IC.search}
                  <input type="text" class="mv-acct-search" id="mv-acct-search" placeholder="Search line name or number..." value="${window.CRFX.escapeHtml(MGRV_S.mvAccountQuery)}" oninput="mvSetAccountQuery(this.value)" />
                </div>
                <div class="mv-acct-scroll" id="mv-acct-list">
                  ${mvBuildAccountListHtml()}
                </div>
              </div>
            </div>
            <div class="field" style="margin-bottom:9px">
              <label style="font-size:11.5px;color:#475569;font-weight:600">Required Skill</label>
              <select class="select" style="width:100%;margin-top:4px" onchange="MGRV_S.mvSkillFilter=this.value;window.CRFX.renderScreen()">
                <option value="All">All Skills</option>
                ${allSkills.map(sk => `<option value="${window.CRFX.escapeHtml(sk)}" ${MGRV_S.mvSkillFilter===sk?'selected':''}>${window.CRFX.escapeHtml(sk)}</option>`).join('')}
              </select>
            </div>
            <div class="field" style="margin-bottom:10px">
              <label style="font-size:11.5px;color:#475569;font-weight:600">Agent</label>
              <select class="select" style="width:100%;margin-top:4px" onchange="MGRV_S.mvAgentFilter=this.value;window.CRFX.renderScreen()">
                <option value="All">All Agents</option>
                <option value="Unassigned" ${MGRV_S.mvAgentFilter==='Unassigned'?'selected':''}>Unassigned</option>
                ${MV_AGENTS.map(ag => `<option value="${window.CRFX.escapeHtml(ag.name)}" ${MGRV_S.mvAgentFilter===ag.name?'selected':''}>${window.CRFX.escapeHtml(ag.name)}</option>`).join('')}
              </select>
            </div>
            <label class="mv-check-row"><input type="checkbox" ${MGRV_S.mvOnlyAi?'checked':''} onchange="MGRV_S.mvOnlyAi=this.checked;window.CRFX.renderScreen()" /><span>Has AI Suggested Reply</span></label>
            <label class="mv-check-row"><input type="checkbox" ${MGRV_S.mvOnlySla?'checked':''} onchange="MGRV_S.mvOnlySla=this.checked;window.CRFX.renderScreen()" /><span>Waiting 15+ minutes (SLA watch)</span></label>
            <div class="mv-pop-foot" style="margin:10px -12px -12px;border-radius:0 0 10px 10px">
              <button type="button" class="btn btn-xs btn-secondary" onclick="mvResetAllFilters()">Reset All</button>
              <button type="button" class="btn btn-xs btn-primary" onclick="mvClosePopovers()">Apply</button>
            </div>
          </div>
        </div>

        <!-- Refresh -->
        <button type="button" class="mv-icon-sq ${MGRV_S.mvRefreshing ? 'mv-spin' : ''}" onclick="mvRefresh()" title="Refresh conversations" aria-label="Refresh">
          ${MGRV_IC.refresh}
        </button>
      </div>
    </div>

    <div class="mv-active-bar" id="mv-active-bar">
      ${mvBuildActiveBarHtml(list, advCount)}
    </div>

    <!-- Responsive Conversation Card Grid -->
    <div class="mv-grid" id="mv-grid">
      ${renderManagerCardsHtml(list)}
    </div>
  `;
}

// Manager View interactions
function mvTogglePopover(name, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  MGRV_S.mvOpenPopover = MGRV_S.mvOpenPopover === name ? '' : name;
  window.CRFX.renderScreen();
}
function mvClosePopovers() {
  if (!MGRV_S.mvOpenPopover) return;
  MGRV_S.mvOpenPopover = '';
  document.querySelectorAll('.mv-pop').forEach(p => p.classList.remove('open'));
}
function mvQuickStatus(st) {
  if (MGRV_S.mvStatuses.length === 1 && MGRV_S.mvStatuses[0] === st) {
    MGRV_S.mvStatuses = [];
  } else {
    MGRV_S.mvStatuses = [st];
  }
  window.CRFX.renderScreen();
}
function mvToggleStatus(st, e) {
  if (e) e.stopPropagation();
  const idx = MGRV_S.mvStatuses.indexOf(st);
  if (idx >= 0) MGRV_S.mvStatuses.splice(idx, 1);
  else MGRV_S.mvStatuses.push(st);
  window.CRFX.renderScreen();
}
function mvToggleChannel(ch, e) {
  if (e) e.stopPropagation();
  const idx = MGRV_S.mvSelectedChannels.indexOf(ch);
  if (idx >= 0) MGRV_S.mvSelectedChannels.splice(idx, 1);
  else MGRV_S.mvSelectedChannels.push(ch);
  // Drop selected business accounts that no longer belong to the active channel filter
  if (MGRV_S.mvSelectedChannels.length) {
    const allowed = new Set(MGRV_S.mvSelectedChannels.flatMap(t => MV_CHANNEL_META[t]?.accounts || []));
    MGRV_S.mvSelectedAccounts = MGRV_S.mvSelectedAccounts.filter(a => allowed.has(a));
  }
  window.CRFX.renderScreen();
}
function mvClearChannelFilter(e) {
  if (e) e.stopPropagation();
  MGRV_S.mvSelectedChannels = [];
  window.CRFX.renderScreen();
}
function mvSetAccountQuery(val) {
  MGRV_S.mvAccountQuery = val;
  const box = document.getElementById('mv-acct-list');
  if (box) box.innerHTML = mvBuildAccountListHtml();
}
function mvToggleAccount(acct, e) {
  if (e) e.stopPropagation();
  const idx = MGRV_S.mvSelectedAccounts.indexOf(acct);
  if (idx >= 0) MGRV_S.mvSelectedAccounts.splice(idx, 1);
  else MGRV_S.mvSelectedAccounts.push(acct);
  window.CRFX.renderScreen();
}
function mvClearAccounts(e) {
  if (e) e.stopPropagation();
  MGRV_S.mvSelectedAccounts = [];
  MGRV_S.mvAccountQuery = '';
  window.CRFX.renderScreen();
}
function mvAdvCount() {
  return (MGRV_S.mvSelectedAccounts.length ? 1 : 0) + (MGRV_S.mvSkillFilter !== 'All' ? 1 : 0) + (MGRV_S.mvAgentFilter !== 'All' ? 1 : 0) + (MGRV_S.mvOnlyAi ? 1 : 0) + (MGRV_S.mvOnlySla ? 1 : 0);
}
function mvSetSearch(val) {
  MGRV_S.mvSearch = val;
  const list = mvFilteredConvs();
  const grid = document.getElementById('mv-grid');
  if (grid) grid.innerHTML = renderManagerCardsHtml(list);
  const bar = document.getElementById('mv-active-bar');
  if (bar) bar.innerHTML = mvBuildActiveBarHtml(list, mvAdvCount());
}
function mvResetAllFilters() {
  MGRV_S.mvStatuses = [];
  MGRV_S.mvSelectedChannels = [];
  MGRV_S.mvSelectedAccounts = [];
  MGRV_S.mvAccountQuery = '';
  MGRV_S.mvSearch = '';
  MGRV_S.mvSkillFilter = 'All';
  MGRV_S.mvAgentFilter = 'All';
  MGRV_S.mvOnlyAi = false;
  MGRV_S.mvOnlySla = false;
  MGRV_S.mvOpenPopover = '';
  window.CRFX.renderScreen();
}
function mvRefresh() {
  MGRV_S.mvRefreshing = true;
  window.CRFX.renderScreen();
  setTimeout(() => {
    MGRV_S.mvRefreshing = false;
    const d = new Date();
    MGRV_S.mvLastSynced = [d.getHours(), d.getMinutes(), d.getSeconds()].map(n => String(n).padStart(2, '0')).join(':');
    window.CRFX.toast('Queue refreshed — all channels synced', 'green');
    window.CRFX.renderScreen();
  }, 550);
}
function mvTakeConversation(id) {
  const c = mvGetConv(id);
  if (!c) return;
  const ts = MGRV.nowTime();
  c.status = 'in_service';
  c.handlingAgent = MGRV.USER;
  c.assignedAgent = '';
  c.waitMins = 0;
  c.updatedAt = '2027-01-01 ' + ts;
  c.updTs = Date.now();
  c.messages.push({ role: 'sys', time: ts, text: `${MGRV.USER} took over this conversation from Awaiting queue` });
  c.dispatchHistory.push({ time: ts + ':00', dot: 'green', title: `Taken over by ${MGRV.USER}`, detail: 'Manager clicked Support on Awaiting card — moved directly to In Service.' });
  window.CRFX.toast(`${c.contactName} assigned to ${MGRV.USER} (In Service)`, 'green');
  window.CRFX.renderScreen();
  if (MGRV_S.mvPreviewId === id) renderMvPreviewPanel(id);
}
function copyMvAiHint(id) {
  const c = mvGetConv(id);
  if (c && c.aiSuggestion) MGRV.copyText(c.aiSuggestion, 'AI suggested reply copied');
}
function openMvPreview(id) {
  const c = mvGetConv(id);
  if (!c) return;
  MGRV_S.mvPreviewId = id;
  renderMvPreviewPanel(id);
  document.getElementById('mv-preview-backdrop')?.classList.add('open');
  document.getElementById('mv-preview-panel')?.classList.add('open');
  document.querySelectorAll('.mv-card').forEach(el => el.classList.toggle('selected', el.dataset.convId === id));
}
function closeMvPreview() {
  MGRV_S.mvPreviewId = '';
  document.getElementById('mv-preview-backdrop')?.classList.remove('open');
  document.getElementById('mv-preview-panel')?.classList.remove('open');
  document.querySelectorAll('.mv-card').forEach(el => el.classList.remove('selected'));
}
function renderMvPreviewPanel(id) {
  const c = mvGetConv(id);
  const el = document.getElementById('mv-preview-panel');
  if (!c || !el) return;
  const sm = MV_STATUS_META[c.status];
  el.innerHTML = `
    <div class="mv-pv-head">
      <div style="display:flex;align-items:center;gap:10px;min-width:0">
        ${mvChannelBadge(c.channel)}
        <div style="min-width:0">
          <div style="font-size:15px;font-weight:700;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${window.CRFX.escapeHtml(c.contactName)}</div>
          <div style="display:flex;align-items:center;gap:7px;margin-top:3px;flex-wrap:wrap">
            <span style="font-size:11.5px;color:#64748b;font-variant-numeric:tabular-nums">${window.CRFX.escapeHtml(c.phone)}</span>
            <span class="mv-status ${c.status}"><span class="mv-sdot ${c.status}"></span>${sm.label}</span>
          </div>
        </div>
      </div>
      <button type="button" class="icon-btn" onclick="closeMvPreview()" aria-label="Close preview">${MGRV_IC.close}</button>
    </div>

    <div class="mv-pv-body">
      <div class="mv-pv-meta">
        <div><span>Channel Account</span><b>${window.CRFX.escapeHtml(c.account)}</b></div>
        <div><span>${c.status==='assigning'?'Assigned Agent':c.status==='in_service'?'Agent':'Owner'}</span><b>${window.CRFX.escapeHtml(c.handlingAgent || c.assignedAgent || (c.status==='chatbot'?'CRFX AI Bot':'Unassigned'))}</b></div>
        <div><span>Incoming</span><b style="font-variant-numeric:tabular-nums">${window.CRFX.escapeHtml(c.incomingAt)}</b></div>
        <div><span>Last Update</span><b style="font-variant-numeric:tabular-nums">${window.CRFX.escapeHtml(c.updatedAt)}</b></div>
      </div>

      ${c.skills && c.skills.length ? `
        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">
          <span style="font-size:11px;color:#64748b;font-weight:600;margin-right:2px">Required Skills:</span>
          ${c.skills.map(sk => `<span class="mv-skill">${window.CRFX.escapeHtml(sk)}</span>`).join('')}
        </div>
      ` : ''}

      <div class="mv-pv-msgs">
        ${c.messages.map(m => `
          <div class="mv-msg ${m.role}">
            <div>${window.CRFX.escapeHtml(m.text)}</div>
            ${m.role !== 'sys' ? `<div class="mv-msg-time"><span>${m.role==='in'?window.CRFX.escapeHtml(c.contactName):m.role==='bot'?'CRFX AI Bot':window.CRFX.escapeHtml(c.handlingAgent||MGRV.USER)}</span><span>${window.CRFX.escapeHtml(m.time)}</span></div>` : ''}
          </div>
        `).join('')}
      </div>

      ${c.aiSuggestion ? `
        <div class="mv-ai-hint">
          <div class="mv-ai-hint-head">
            <span>AI Suggested Reply · Internal Hint</span>
            <button type="button" class="btn btn-xs btn-secondary" onclick="copyMvAiHint('${c.id}')">Copy</button>
          </div>
          <div class="mv-ai-hint-text">${window.CRFX.escapeHtml(c.aiSuggestion)}</div>
        </div>
      ` : ''}
    </div>

    <div class="mv-pv-foot">
      <div style="display:flex;gap:6px">
        <button type="button" class="btn btn-secondary btn-sm" onclick="openMvDispatchModal('${c.id}')">Dispatch Record</button>
        ${c.contactId ? `<button type="button" class="btn btn-secondary btn-sm" onclick="closeMvPreview();MGRV_S.mvSelectedInboxContactId='${c.contactId}';window.CRFX.go('inbox')">Open in Inbox</button>` : ''}
      </div>
      ${c.status === 'awaiting' ? `<button type="button" class="mv-support-btn" onclick="mvTakeConversation('${c.id}')">Support</button>` : ''}
      ${c.status === 'in_service' ? `<button type="button" class="mv-reassign-btn" onclick="openMvReassignModal('${c.id}')">Reassign</button>` : ''}
    </div>
  `;
}
function mvConfirmReassign(id, newAgent) {
  const c = mvGetConv(id);
  if (!c) return;
  const old = c.handlingAgent || 'Unassigned';
  if (old === newAgent) { window.CRFX.closeModal(); return; }
  const ts = MGRV.nowTime();
  c.handlingAgent = newAgent;
  c.updatedAt = '2027-01-01 ' + ts;
  c.updTs = Date.now();
  c.messages.push({ role: 'sys', time: ts, text: `Manager reassigned conversation from ${old} to ${newAgent}` });
  c.dispatchHistory.push({ time: ts + ':00', dot: 'blue', title: `Reassigned: ${old} → ${newAgent}`, detail: `Manual reassignment by ${MGRV.USER} from Live Board.` });
  window.CRFX.closeModal();
  window.CRFX.toast(`Reassigned ${c.contactName} to ${newAgent}`, 'green');
  window.CRFX.renderScreen();
  if (MGRV_S.mvPreviewId === id) renderMvPreviewPanel(id);
}

// Click-away close for Manager View popovers
document.addEventListener('click', (e) => {
  if (MGRV_S.mvOpenPopover && !e.target.closest('.mv-fbtn-wrap')) {
    mvClosePopovers();
  }
});


// Dispatch / Reassign modals — adapted to the v6 modal shell (window.CRFX.openModal)
function openMvDispatchModal(id) {
  const c = mvGetConv(id);
  if (!c) return;
  window.CRFX.openModal({
    title: 'Dispatch Record',
    bodyHtml: `
      <div style="font-size:15.5px;font-weight:700;color:#0f172a;margin-bottom:12px">${window.CRFX.escapeHtml(c.contactName)} · ${window.CRFX.escapeHtml(c.id)}</div>
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px;padding:8px 10px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;font-size:12px">
        ${mvChannelBadge(c.channel, true)}
        <b style="color:#0f172a">${window.CRFX.escapeHtml(c.account)}</b>
        <span style="color:#94a3b8">·</span>
        <span style="color:#64748b">${window.CRFX.escapeHtml(c.phone)}</span>
        <span style="margin-left:auto" class="mv-status ${c.status}"><span class="mv-sdot ${c.status}"></span>${MV_STATUS_META[c.status].label}</span>
      </div>
      <div class="mv-dispatch-tl">
        ${(c.dispatchHistory || []).map(ev => `
          <div class="mv-dp-row">
            <span class="mv-dp-dot ${ev.dot || 'blue'}"></span>
            <div class="mv-dp-body">
              <div style="display:flex;justify-content:space-between;gap:10px">
                <span class="mv-dp-title">${window.CRFX.escapeHtml(ev.title)}</span>
                <span style="font-size:11px;color:#64748b;font-variant-numeric:tabular-nums;white-space:nowrap">${window.CRFX.escapeHtml(ev.time)}</span>
              </div>
              <div class="mv-dp-sub">${window.CRFX.escapeHtml(ev.detail)}</div>
            </div>
          </div>
        `).join('')}
      </div>`,
    footHtml: `<button class="btn btn-primary" onclick="window.CRFX.closeModal()">Close</button>`
  });
}
function openMvReassignModal(id) {
  const c = mvGetConv(id);
  if (!c) return;
  window.CRFX.openModal({
    title: 'Reassign Conversation',
    bodyHtml: `
      <div style="font-size:15.5px;font-weight:700;color:#0f172a;margin-bottom:6px">${window.CRFX.escapeHtml(c.contactName)} (${window.CRFX.escapeHtml(c.id)})</div>
      <div style="font-size:12px;color:#64748b;margin-bottom:10px">Currently handled by <b style="color:#0f172a">${window.CRFX.escapeHtml(c.handlingAgent || 'Unassigned')}</b>. Select a new agent below:</div>
      <div class="mv-ra-list">
        ${MV_AGENTS.map(ag => {
          const isCur = c.handlingAgent === ag.name;
          return `
            <button type="button" class="mv-ra-item ${isCur ? 'current' : ''}" onclick="mvConfirmReassign('${c.id}','${window.CRFX.escapeHtml(ag.name)}')">
              <div style="display:flex;align-items:center;gap:10px">
                <span class="mv-agent-av" style="width:28px;height:28px;font-size:11px">${ag.initials}<i class="${ag.status}" style="width:8px;height:8px"></i></span>
                <div>
                  <div style="font-size:13px;font-weight:600;color:#0f172a">${window.CRFX.escapeHtml(ag.name)} ${isCur ? '<span style="font-size:10.5px;color:#15803d;font-weight:700">(Current)</span>' : ''}</div>
                  <div style="font-size:11px;color:#64748b">${window.CRFX.escapeHtml(ag.role)} · ${ag.status.toUpperCase()}</div>
                </div>
              </div>
              <span style="font-size:11.5px;color:#475569;font-variant-numeric:tabular-nums">${mvAgentLoad(ag.name)} active</span>
            </button>
          `;
        }).join('')}
      </div>`,
    footHtml: `<button class="btn" onclick="window.CRFX.closeModal()">Cancel</button>`
  });
}


// Screen registration (v6 router) + preview panel restore after re-render
window.CRFX_SCREENS = window.CRFX_SCREENS || {};
window.CRFX_SCREENS.manager = function (root) {
  root.innerHTML = '<div class="mgrv-root">' + renderManagerView()
    + '<div class="mv-pv-backdrop" id="mv-preview-backdrop" onclick="closeMvPreview()"></div>'
    + '<aside class="mv-pv-panel" id="mv-preview-panel" aria-label="Conversation Preview Panel"></aside></div>';
  if (MGRV_S.mvPreviewId) {
    renderMvPreviewPanel(MGRV_S.mvPreviewId);
    document.getElementById('mv-preview-backdrop')?.classList.add('open');
    document.getElementById('mv-preview-panel')?.classList.add('open');
  }
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && MGRV_S.mvPreviewId) closeMvPreview();
});
Object.assign(window, {
  mvTogglePopover, mvClosePopovers, mvQuickStatus, mvToggleStatus, mvToggleChannel,
  mvClearChannelFilter, mvSetAccountQuery, mvToggleAccount, mvClearAccounts, mvSetSearch, mvResetAllFilters, mvRefresh,
  mvTakeConversation, copyMvAiHint, openMvPreview, closeMvPreview,
  openMvDispatchModal, openMvReassignModal, mvConfirmReassign
});
