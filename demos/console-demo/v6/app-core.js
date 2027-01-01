/* CRFX WP Console — Core Shell, Router, State Store, Shared Modals, Authentic Logo */

(function () {
  // Authentic CRFX square logo mark cropped losslessly from live cap-live-login screenshot
  const CRFX_LOGO_DATA_URI =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAPdSURBVEhLbZVpKOxrHMfHvhdzKFnmUojshBLG+uJg7qHOfWWNsmbLUkheeUGpc9+hlCLOLVvE3LneoHMtmUuDc+Odw2iushxbsvW9/X7n/v9m5n+nvvJ/nuf3eX7Pb3keGf773d3dobm5GUqlEgkJCRIlJiayzMdJKSkpqK2txe3trYCDjP5otVqEhobCwsJCImdnZ/zy8SOmp6cxNzeH6upquLi4SNaRAgICsLq6+gNMngYHB0sWkdzc3DA5OYmry0u8vr6yrr9/x8jICNzd3SXrBfjNzQ1kTU1NkkmSk5MTJiYmRODLywtL+B4dHeWNze1IZWVlkGVlZUkmXF1dMTg4KEJOTk7Q3t6O7u5uHBwciBsMDQ1BLpdL7KOioiBLTU01GbS1tUVaWhp6e3vR2dnJ8c/Py4ODgwPs7e1RXl6Oo6MjBj8+PqKqqoptjBmULxOwh4cHxsfHRU9PT09RWlrKCbSysmIRpL+/HzqdDs/Pz1hYWEBxcbFJWEzAPykUWFxcFKHG6urq4phbW1tDpVJhf38ffX192N7eRmNjI/b29niDyMhIWFpavoHfyeVcSgKIjvjnly+4NKqGiooKREREQK/X8/fZ2RkyMjLQ0dEhrlleXoanp+cPcHp6uskkJSrvwwf2sL6+Hufn57i+vmaPqIbX19c5ebOzs/D390dMTAw2NjbEhP766RM7ICsqKsLV1ZUILiwshJ2dHceT4JUVFZiZmcE/BgN729raiuHhYXh5eXFobGxsoExJwcPDA9vf398jNzcXsuzsbHGQRCegxQQmw7CwMFRWVsJgMODp6QlTU1MoKCiAo6OjmFCFQsFAgcHgzMxMqNVqcXB+fh6xsbEMzc3JweHhIVZWVrj0CPr3168cGmosgnt7e3N3CqFYW1vj8HDyKFa7u7sinP7PycnB1tYWf5MRbZifn4+Liwseo7YtKSkxcYrKMzk5+a0qqETo5qKyERZpNBquaTo+JcrPz4/ruaGhgeG/q9UYGxt7g+r1XIoUGpM6JjhdIDs7O7yQgH9oNOjp6RETJSSU2vu3z5/F3BwfH/PxiSFpEEGULIqTGBadjo9HHUfwwMBA/KXVivMEzX7/XtrS5pcQeRUeHs7FLhhTp/2sUiFVqcTS0pKYqG9HRyB7qiJjRnR0NGRtbW0mg4J8fHy4GQQ4yfjapETFx8dL7EhUnjKqP/LQfJLiRTubwwUoJUqIqbFCQkL4meOniY5KbWi+iAx9fX0xMDDAiSKPqX3j4uL+FxoUFITNzc23N49+5HlLSwvfxUlJSSaiB7ampobbnTrTfJ5s6urqTB7TfwFcbHEcueHvXgAAAABJRU5ErkJggg==';

  // Crisp outline SVGs (15px / 16px, zero emojis in headings!)
  const ICONS = {
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>',
    monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><path d="M4 4h16v16H4z"/><path d="M4 13h4l2 3h4l2-3h4"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    template: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    fileText: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>',
    dollar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.5-1.5-3-1.5-2 0-3 1-3 2s1 1.7 3 2 3 1 3 2-1.2 2-3 2c-1.5 0-2.5-.5-3-1.5"/><path d="M12 6v2m0 8v2"/></svg>',
    kanban: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="10" rx="1"/><rect x="17" y="4" width="4" height="13" rx="1"/></svg>',
    broadcast: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><path d="M3 11l18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    workflow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><rect x="3" y="5" width="6" height="6" rx="1"/><rect x="15" y="5" width="6" height="6" rx="1"/><rect x="15" y="13" width="6" height="6" rx="1"/><path d="M9 8h6M12 8v8h3"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><path d="M12 3l1.9 4.1L18 9l-4.1 1.9L12 15l-1.9-4.1L6 9l4.1-1.9z"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><path d="M3 3v18h18"/><path d="M7 14l4-4 3 3 5-6"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="14" height="14"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="14" height="14"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.81.37 1.6.72 2.34a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.74.35 1.53.6 2.34.72A2 2 0 0 1 22 16.92z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    collapse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="14" height="14"><polyline points="11 17 6 12 11 7"/><polyline points="18 17 13 12 18 7"/></svg>',
    userPlus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="14" height="14"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="17" y1="11" x2="23" y2="11"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" width="13" height="13"><polyline points="20 6 9 17 4 12"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="13" height="13"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="14" height="14"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="14" height="14"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
    paperclip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="14" height="14"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="14" height="14"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>',
    smile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="14" height="14"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>',
    chevLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="15 18 9 12 15 6"/></svg>',
    chevRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="9 18 15 12 9 6"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>'
  };

  // Left Rail items matching locked HTML & live screenshots in exact order
  const NAV_ITEMS = [
    { key: 'dashboard', label: 'Dashboard', icon: 'grid', page: 'dashboard' },
    { key: 'inbox', label: 'Inbox', icon: 'inbox', page: 'inbox', badgeFn: () => unreadOpenCount() },
    { key: 'manager', label: 'Live Board', icon: 'monitor', page: 'manager' },
    { key: 'contacts', label: 'Contacts', icon: 'users', page: 'contacts' },
    { key: 'customers', label: 'Customers (Ordered)', icon: 'user', page: 'contacts', sub: 'customers-ordered', alias: 'contacts' },
    { key: 'tickets', label: 'Cases / Tickets', icon: 'briefcase', page: 'tickets' },
    { key: 'logs', label: 'Service Logs', icon: 'fileText', page: 'logs' },
    { key: 'deals', label: 'Deals / Leads', icon: 'dollar', page: 'deals' },
    { key: 'pipeline', label: 'Sales Pipeline', icon: 'kanban', page: 'pipeline' },
    { key: 'templates', label: 'Templates', icon: 'template', page: 'broadcasts', sub: 'templates' },
    { key: 'cases', label: 'Case Studies', icon: 'book', page: 'academy', sub: 'cases' },
    { key: 'broadcasts', label: 'Broadcast', icon: 'broadcast', page: 'broadcasts', sub: 'list' },
    { key: 'automation', label: 'Automation', icon: 'bolt', page: 'workflows', sub: 'rules' },
    { key: 'workflows', label: 'Workflows', icon: 'workflow', page: 'workflows', sub: 'builder' },
    { key: 'kb', label: 'Knowledge Base', icon: 'book', page: 'kb' },
    { key: 'ai', label: 'AI Agents', icon: 'spark', page: 'ai', sub: 'main' },
    { key: 'analytics', label: 'Usage & Costs', icon: 'chart', page: 'analytics', sub: 'kpi' },
    { key: 'settings', label: 'Settings', icon: 'sliders', page: 'settings', sub: 'org' },
    { key: 'security', label: 'Security', icon: 'shield', page: 'settings', sub: 'security' },
    { key: 'admin', label: 'Admin', icon: 'lock', page: 'settings', sub: 'admin' }
  ];

  // Supporting pages reachable via Workspace / Channels / Flow Bar / Help
  const EXTRA_ROUTES = [
    { key: 'channels', label: 'Channels', icon: 'globe', page: 'channels' },
    { key: 'catalog', label: 'Catalog', icon: 'bag', page: 'catalog' },
    { key: 'calls-ads', label: 'Calls & Ads', icon: 'phone', page: 'calls-ads' },
    { key: 'onboarding', label: 'Onboarding', icon: 'check', page: 'onboarding' },
    { key: 'academy', label: 'Academy', icon: 'book', page: 'academy', sub: 'academy' },
    { key: 'public', label: 'Public Site', icon: 'globe', page: 'public' }
  ];

  // Shared application state
  const state = {
    page: 'dashboard',
    navKey: 'dashboard',
    sub: '',
    searchQuery: '',
    leftCollapsed: false,
    leftAutoCollapsed: false,
    leftAutoCollapsedWf: false,
    flowStep: 10, // Default to step 10 (Dashboard all set) matching live screenshot
    showFnRefs: false,
    dashVariant: 'done', // 'done' (DEFAULT per spec) | 'getting-started'
    authTab: 'login',
    impersonating: null,

    // Inbox v2.1 state (matches cap-live-inbox.png)
    inbox: {
      subCollapsed: false,
      filterType: 'queue', // queue | lifecycle | team | custom
      filterValue: 'all',
      listTab: 'chats', // chats | calls
      sortBy: 'all-newest', // all-newest | open-newest | oldest | longest-open | shortest-open | unread
      unrepliedOnly: false,
      lifecycleExpanded: true,
      selectedId: 'c1',
      drawerMode: 'auto-collapse-left', // DEFAULT: auto-collapse-left | overlay | push
      drawerOpen: false,
      drawerTab: null, // contact | calls | history | new-contact
      recentOrderFilter: 'all', // all | active | excluded
      recentOrderSearch: '',
      noteMode: false,
      assignMode: 'manual', // manual | auto | round-robin
      agentPresence: 'online', // online | away | offline
      filterDrawerOpen: false,
      callRawLogs: false,
      callRecords: [],
      teamInboxes: [{ id: 'mkt', name: 'Mkt Team', unread: 2 }],
      customInboxes: [{ id: 'vip_open', name: 'VIP Open', filter: 'vip', visibility: 'Team', unread: 1 }],
      conversations: [
        {
          id: 'c1', contactId: '612259723', name: '+15550107998', initials: '?', tone: 'green',
          phone: '+15550107998', email: '', country: 'United States', language: 'English',
          channel: 'WhatsApp', stage: 'New Lead', assignee: 'Unassigned', status: 'open',
          windowClosed: true, collaborators: [], tags: ['qa-test'], unread: 0, replied: false,
          lastTime: '10:05', lastTs: 8, openSinceHrs: 26, workflow: { name: 'Delivery Update WF', status: 'Completed' },
          messages: [
            { type: 'date', text: '28 Dec 2026' },
            { type: 'sys', text: 'Conversation opened via <strong>WhatsApp Cloud API</strong>' },
            { type: 'out', text: 'Your order has been delivered. Thank you for shopping with us!', time: '10:05', status: 'Failed', error: 'Send failed — (#131030) Recipient phone number not in allowed list' }
          ],
          activities: [{ group: 'Broadcast', text: 'Send failed (#131030) test allowlist', time: '28 Dec, 10:05' }]
        },
        {
          id: 'c2', contactId: '612259810', name: 'SML-MUI', initials: 'SM', tone: 'green',
          phone: '+852 9111 1111', email: 'sml@crufex.com', country: 'Hong Kong', language: 'Cantonese',
          channel: 'WhatsApp', stage: 'Hot Lead', assignee: 'Samuel Lai', status: 'open',
          windowClosed: false, collaborators: ['John Lai'], tags: ['vip', 'hk-retail'], unread: 0, replied: true,
          lastTime: '10:01', lastTs: 7, openSinceHrs: 4, workflow: { name: 'Lead Routing WF', status: 'Running' },
          messages: [
            { type: 'date', text: 'Today' },
            { type: 'in', text: 'Welcome and congratulations!! This message confirms our sandbox reply.', time: '09:58' },
            { type: 'sys', text: 'Auto-assigned to <strong>Samuel Lai</strong> (Round-Robin)' },
            { type: 'out', text: 'Received! Let me know which template you want to test next.', time: '10:01', status: 'Read' }
          ],
          activities: [{ group: 'Assignment', text: 'Auto-assigned to Samuel Lai', time: 'Today, 09:58' }]
        },
        {
          id: 'c3', contactId: '612259822', name: '+15550107992', initials: '?', tone: 'green',
          phone: '+15550107992', email: '', country: 'United States', language: 'English',
          channel: 'WhatsApp', stage: 'New Lead', assignee: 'Unassigned', status: 'open',
          windowClosed: true, collaborators: [], tags: ['qa-test'], unread: 0, replied: false,
          lastTime: '09:26', lastTs: 6, openSinceHrs: 18, workflow: { name: 'QA Broadcast', status: 'Completed' },
          messages: [
            { type: 'date', text: 'Today' },
            { type: 'out', text: 'Your order has been delivered. Thank you for shopping with us!', time: '09:26', status: 'Sent' }
          ],
          activities: [{ group: 'Broadcast', text: 'Delivered template order_delivered_hk', time: 'Today, 09:26' }]
        },
        {
          id: 'c4', contactId: '612259823', name: '+15550107991', initials: '?', tone: 'green',
          phone: '+15550107991', email: '', country: 'United States', language: 'English',
          channel: 'WhatsApp', stage: 'Qualified', assignee: 'Unassigned', status: 'open',
          windowClosed: true, collaborators: [], tags: ['follow-up'], unread: 0, replied: false,
          lastTime: '09:26', lastTs: 5, openSinceHrs: 32, workflow: { name: 'Follow-up Engine', status: 'Idle' },
          messages: [
            { type: 'date', text: 'Today' },
            { type: 'out', text: 'Your order has been delivered. Thank you for shopping with us!', time: '09:26', status: 'Sent' }
          ],
          activities: [{ group: 'Lifecycle', text: 'Stage set to Qualified by John Lai', time: 'Yesterday' }]
        },
        {
          id: 'c5', contactId: '612259944', name: 'Samuel Miu', initials: 'SM', tone: 'green',
          phone: '+852 9730 6513', email: 'samuel.lai@crufex.com', country: 'Hong Kong', language: 'Cantonese',
          channel: 'WhatsApp', stage: 'Payment', assignee: 'John Lai', status: 'open',
          windowClosed: false, collaborators: ['Samuel Lai'], tags: ['vip', 'hk-retail'], unread: 0, replied: true,
          lastTime: 'Yesterday', lastTs: 4, openSinceHrs: 22, workflow: { name: 'FPS Verification', status: 'Running' },
          messages: [
            { type: 'date', text: 'Yesterday' },
            { type: 'in', text: 'I sent the FPS payment. When will the order ship?', time: '17:40' },
            { type: 'note', author: 'John Lai', text: 'Payment screenshot verified. Waiting for the warehouse to confirm Monday dispatch.', time: '17:42' }
          ],
          activities: [{ group: 'Lifecycle', text: 'Stage updated to Payment', time: 'Yesterday, 17:35' }]
        },
        {
          id: 'c6', contactId: '612259950', name: 'Samuel Lai', initials: 'SL', tone: 'dark',
          phone: '+852 9021 4507', email: 'samuel.lai@crufex.com', country: 'Hong Kong', language: 'Cantonese / English',
          channel: 'Instagram', stage: 'Customer', assignee: 'Sample Agent 1', status: 'open',
          windowClosed: false, collaborators: [], tags: ['livefire-test', 'vip'], unread: 3, replied: false,
          lastTime: 'Thu', lastTs: 3, openSinceHrs: 50, workflow: { name: 'LiveFire WF Test', status: 'Completed' },
          crmProfile: {
            isTest: true,
            channels: [
              { channel: 'whatsapp', handle: '+852 9021 4507', status: 'Linked', marketingConsent: 'opted_in', consentUpdatedAt: '2026-12-28T14:12:00+08:00' },
              { channel: 'facebook', handle: '', status: 'Not linked', marketingConsent: 'unknown', consentUpdatedAt: null },
              { channel: 'instagram', handle: '@sml.crfx', status: 'Linked', marketingConsent: 'unknown', consentUpdatedAt: null },
              { channel: 'email', handle: 'samuel.lai@crufex.com', status: 'Linked', marketingConsent: 'opted_out', consentUpdatedAt: '2026-12-29T10:30:00+08:00' },
              { channel: 'sms', handle: '+852 9021 4507', status: 'API pending', marketingConsent: 'opted_out', consentUpdatedAt: null },
              { channel: 'phone', handle: '+852 9021 4507', status: 'Linked', marketingConsent: 'unknown', consentUpdatedAt: null }
            ],
            addresses: [
              { id: 'addr-sml-home', label: 'Home', addressType: 'Shipping', recipientName: 'Samuel Lai', phone: '+852 9021 4507', line1: '12/F Test Tower', line2: '88 Nathan Road', district: 'Tsim Sha Tsui', city: 'Hong Kong', region: 'Kowloon', postalCode: '', country: 'HK', isDefault: true, isBillingDefault: true },
              { id: 'addr-sml-pickup', label: 'Studio Pickup', addressType: 'Pickup', recipientName: 'Samuel Lai', phone: '+852 9021 4507', line1: 'Test Studio Counter', line2: 'Tsim Sha Tsui', district: 'Yau Tsim Mong', city: 'Hong Kong', region: 'Kowloon', postalCode: '', country: 'HK', isDefault: false, isBillingDefault: false }
            ],
            chineseName: '測試會員',
            storeName: 'CRFX Demo Store',
            joinedAt: '2026-12-01',
            birthday: '',
            gender: '',
            owner: 'Sample Agent 1',
            customFields: [
              { id: 'preferred_pickup', label: 'Preferred pickup', value: 'Tsim Sha Tsui' },
              { id: 'member_source', label: 'Member source', value: 'Demo fixture' }
            ],
            consentAudit: [
              { at: '2026-12-29T10:30:00+08:00', channel: 'Email', action: 'Opted out', source: 'Fixture audit' },
              { at: '2026-12-28T14:12:00+08:00', channel: 'WhatsApp', action: 'Opted in', source: 'Fixture audit' }
            ],
            loyalty: {
              isFixture: true, points: 840, tier: 'Silver', nextTier: 'Gold', pointsToNextTier: 160,
              expiresAt: '2027-06-30', status: 'Demo / Mock',
              ledger: [
                { id: 'lp-1', date: '2026-12-28', type: 'Earned', description: 'Demo order CRFX-20481', points: 124 },
                { id: 'lp-2', date: '2026-12-20', type: 'Redeemed', description: 'Fixture redemption', points: -200 },
                { id: 'lp-3', date: '2026-12-01', type: 'Bonus', description: 'Demo welcome bonus', points: 300 }
              ]
            },
            surveys: [
              { id: 'survey-sml-1', title: 'Demo pickup satisfaction survey', at: '2026-12-29', status: 'Fixture', orderId: 'ord-20481', type: 'CSAT', questions: [
                { question: 'Was pickup information clear?', answer: 'Demo response — not a live survey result' }
              ] }
            ],
            csat: { scale: 3, lastScore: null, lastRatedAt: null }
          },
          messages: [
            { type: 'date', text: 'Thu' },
            { type: 'in', text: '[image] Do you have weekend pickup at TST?', time: '14:12' }
          ],
          activities: [{ group: 'Channel', text: 'Instagram mock message recorded', time: 'Thu, 14:12' }]
        },
        {
          id: 'c7', contactId: '612259960', name: '295636...6868', initials: '?', tone: 'blue',
          phone: '+852 2956 3686', email: '', country: 'Hong Kong', language: 'Cantonese',
          channel: 'Facebook', stage: 'Cold Lead', assignee: 'Mia Chan', status: 'open',
          windowClosed: false, collaborators: ['John Lai'], tags: ['promo-dec'], unread: 2, replied: false,
          lastTime: 'Thu', lastTs: 2, openSinceHrs: 72, workflow: { name: 'Idle Follow-up', status: 'Idle' },
          messages: [
            { type: 'date', text: 'Thu' },
            { type: 'in', text: '[image] How much is this item?', time: '11:20' }
          ],
          activities: [{ group: 'Lifecycle', text: 'Moved to Cold Lead', time: 'Thu, 11:25' }]
        },
        {
          id: 'c8', contactId: '612259990', name: '+85270000099', initials: '?', tone: 'green',
          phone: '+852 7000 0099', email: '', country: 'Hong Kong', language: 'Cantonese',
          channel: 'WhatsApp', stage: 'New Lead', assignee: 'Unassigned', status: 'open',
          windowClosed: false, collaborators: [], tags: ['qa-test'], unread: 1, replied: false,
          lastTime: 'Thu', lastTs: 1, openSinceHrs: 96, workflow: { name: 'QA Timeout Check', status: 'Running' },
          messages: [
            { type: 'date', text: 'Thu' },
            { type: 'in', text: '[QA test data] A3 unanswered-timeout probe', time: '09:10' }
          ],
          activities: [{ group: 'QA', text: 'Unanswered timeout timer started', time: 'Thu, 09:10' }]
        }
      ]
    },

    // Shared Contact draft (reused between Inbox & Contacts!)
    newContactDraft: {
      assignee: 'John Lai', firstName: '', lastName: '', dialCode: '+852', phone: '',
      email: '', lifecycle: 'New Lead', collaborators: [], tags: [], firstNameError: false
    },

    // Contacts unified model tabs (shares Inbox conversations array — no duplicate Customers model!)
    contacts: {
      tab: 'directory', // directory | customers-ordered | order-lookup | segments | fields | lifecycle | crm
      view: 'list', // list | profile
      selectedContactId: null,
      profileTab: 'timeline', // timeline | orders | addresses | channels | loyalty | surveys
      expandedOrderIds: [],
      expandedSurveyIds: [],
      timelineFilter: 'all', // all | messages | orders | lifecycle | notes | calls | system
      loyaltyTypeFilter: 'all',
      surveyTypeFilter: 'all',
      orderStatusFilter: 'all',
      orderSearch: '',
      timelineNoteDraft: '',
      profileTagDraft: '',
      summaryHidden: (() => {
        try {
          const saved = localStorage.getItem('crfx.crm.summaryHidden');
          return saved === null ? window.innerWidth <= 1024 : saved === 'true';
        } catch (_) { return window.innerWidth <= 1024; }
      })(),
      orderFilters: { orderId: '', customer: '', phone: '', channel: 'all', status: 'all' },
      orderSort: { key: 'placedAt', direction: 'desc' },
      selectedOrderId: '',
      orderDrawerOpen: false,
      selectedIds: [],
      search: '',
      segmentFilter: 'all',
      segmentRules: [{ field: 'lifecycle', op: 'equals', val: 'Hot Lead' }],
      customFields: window.CRFX_SEED.defaultAttributes.slice(),
      lifecycles: window.CRFX_SEED.lifecycles.slice(),
      labels: window.CRFX_SEED.labels.slice(),
      blockedPhones: []
    },

    // Broadcasts 4 views + integrated Templates section (D-07)
    broadcasts: {
      view: 'list', // list | edit | templates
      mode: 'table', // table | calendar
      statusFilter: 'All',
      search: '',
      selectedId: null, // opens 360px Record Drawer when set
      editDraft: {
        name: 'New Year VIP Follow-up',
        channel: 'WhatsApp Cloud API',
        segment: 'VIP · hk-retail (240)',
        templateId: 't3',
        pace: 'Gradual (50 msg / min)',
        schedule: 'Immediate',
        var1: 'Samuel',
        var2: 'CRFXDEC26',
        testPhone: '+1 555-148-5530'
      },
      records: [
        {
          id: 'b1', status: 'Completed', time: '28 Dec 2026 10:05', day: 28,
          name: 'QA DB11 retest 20261228', labels: ['qa-test'], channel: 'WhatsApp',
          segment: 'QA Allowlist', recipients: 12, totalMsgs: 12,
          pace: 'Standard', sentBy: 'Sample Agent 1',
          deliveries: [
            { name: '+15550107998', status: 'Failed', reason: '#131030 Not in allowed list' },
            { name: 'SML-MUI', status: 'Read', reason: '—' },
            { name: '+15550107992', status: 'Delivered', reason: '—' },
            { name: '+15550107991', status: 'Delivered', reason: '—' },
            { name: 'Sample Customer 1', status: 'Failed', reason: '#131026 Undeliverable' }
          ]
        },
        {
          id: 'b2', status: 'Completed', time: '24 Dec 2026 14:30', day: 24,
          name: 'Year-End VIP Preview', labels: ['vip', 'promo-dec'], channel: 'WhatsApp',
          segment: 'VIP · hk-retail', recipients: 240, totalMsgs: 240,
          pace: 'Gradual (50/min)', sentBy: 'Sample Agent 2',
          deliveries: [
            { name: 'SML-MUI', status: 'Read', reason: '—' },
            { name: 'Sample Customer 1', status: 'Read', reason: '—' },
            { name: 'Sample Customer 2', status: 'Delivered', reason: '—' }
          ]
        },
        {
          id: 'b3', status: 'Scheduled', time: '30 Dec 2026 09:30', day: 30,
          name: 'TST Weekend Pickup Notice', labels: ['hk-retail'], channel: 'WhatsApp',
          segment: 'Payment Stage', recipients: 86, totalMsgs: 86,
          pace: 'Gradual (30/min)', sentBy: 'Sample Agent 3',
          deliveries: []
        },
        {
          id: 'b4', status: 'In Progress', time: '28 Dec 2026 14:15', day: 28,
          name: 'Winter Catalog Teaser', labels: ['promo-dec'], channel: 'WhatsApp',
          segment: 'All Opted-in', recipients: 410, totalMsgs: 410,
          pace: 'Gradual (40/min)', sentBy: 'Sample Agent 1',
          deliveries: [
            { name: '+85270000099', status: 'Sent', reason: 'Awaiting receipt' }
          ]
        },
        {
          id: 'b5', status: 'Draft', time: '—', day: 29,
          name: 'Abandoned Browse Follow-up', labels: ['follow-up'], channel: 'WhatsApp',
          segment: 'Browse Event (Pending)', recipients: 0, totalMsgs: 0,
          pace: 'Standard', sentBy: 'Sample Agent 1',
          deliveries: []
        },
        {
          id: 'b6', status: 'Failed', time: '21 Dec 2026 18:00', day: 21,
          name: 'Legacy Promo Test', labels: ['qa-test'], channel: 'WhatsApp',
          segment: 'Internal QA', recipients: 5, totalMsgs: 5,
          pace: 'Standard', sentBy: 'Sample Agent 2',
          deliveries: [
            { name: '+852 9000 0001', status: 'Failed', reason: '#132001 Template missing approval' }
          ]
        }
      ],
      templateSub: 'library', // library | editor
      selectedTplId: 't3',
      carouselCount: 3
    },

    // AI Chatbot / Agents 7-step flow state
    ai: {
      view: 'main', // main | template | build | kb
      buildTab: 'instructions', // instructions | knowledge | skills
      rightTab: 'test', // test | review
      activeAgentId: 'a1',
      defaultAgentId: 'a1',
      waitBeforeReplySec: 4,
      testMessages: [
        { from: 'user', text: 'Can I pick up in Tsim Sha Tsui this weekend?' },
        { from: 'ai', text: 'Yes. Weekend pickup is available Saturday and Sunday, 11:00 AM–8:00 PM, at our Tsim Sha Tsui studio.', src: 'KB: shipping_policy_hk.pdf' }
      ],
      agents: [
        { id: 'a1', name: 'HK Receptionist Agent', role: 'Receptionist', status: 'Published', enabled: true, desc: 'Greets leads, answers shipping/pickup FAQ, escalates payment checks.', instructions: '# Role\nYou are a helpful Cantonese & English receptionist for CruFex HK.\n# Boundaries\n- Never promise WhatsApp coexistence is live (Meta case 30106467712370246).\n- Escalate FPS payment verification to a human agent.\n# Tone\nConcise, warm, practical.' },
        { id: 'a2', name: 'Sales Qualifier Bot', role: 'Sales', status: 'Draft', enabled: false, desc: 'Asks 3 qualification questions and updates Lifecycle stage draft.', instructions: '# Role\nQualify inbound leads by industry, team size, and monthly message volume.' },
        { id: 'a3', name: 'After-Hours Support', role: 'Support', status: 'Draft', enabled: false, desc: 'Collects order ID and logs internal note for morning follow-up.', instructions: '# Role\nAcknowledge inquiries outside 09:30–18:30 HKT and gather contact details.' },
        { id: 'a4', name: 'Jizo Test Agent', role: 'QA Sandbox', status: 'Published', enabled: true, desc: 'Internal sandbox agent for routing & handoff QA verification.', instructions: '# Role\nInternal QA test responder.' }
      ],
      kbSources: [
        { id: 'k1', type: 'File', name: 'shipping_policy_hk.pdf', size: '1.2 MB', status: 'Indexed', priority: 1 },
        { id: 'k2', type: 'File', name: 'faq_general_2026.docx', size: '0.8 MB', status: 'Indexed', priority: 2 },
        { id: 'k3', type: 'Website', name: 'https://crufex.com', size: '55 chunks', status: 'Indexed', priority: 3 }
      ],
      skills: [
        { id: 's1', name: 'Escalate FPS Payment', rule: 'When a customer mentions FPS or bank transfer, assign to John Lai and add an internal note.', on: true },
        { id: 's2', name: 'TST Pickup Hours', rule: 'Answer weekend pickup inquiries using shipping_policy_hk.pdf.', on: true },
        { id: 's3', name: 'Assign Lifecycle Stage', rule: 'Suggest moving qualified buyers to Hot Lead (manual confirm).', on: false }
      ]
    },

    // Workflows & Automation
    workflows: {
      tab: 'rules', // rules | builder | chatbot | hours | log
      selectedNode: 'n2',
      rules: [
        { id: 'r1', name: 'Welcome New Lead', type: 'Built-in', match: 'First inbound', on: true, pri: 1, note: 'Template seeded' },
        { id: 'r2', name: 'STOP Unsubscribe Guard', type: 'Built-in', match: 'Exact: STOP', on: true, pri: 2, note: 'Live opt-out guard' },
        { id: 'r3', name: 'FPS Payment Keyword', type: 'Keyword (Contains)', match: 'FPS, bank transfer, pay', on: true, pri: 3, note: 'Assign John Lai + note' },
        { id: 'r4', name: 'Out-of-Hours Auto Reply', type: 'Business Hours', match: 'Outside 09:30–18:30', on: false, pri: 4, note: 'Template seeded; auto-rule not armed yet' },
        { id: 'r5', name: 'AI Purchase Intent', type: 'AI Intent (Credits)', match: 'Confidence ≥ 0.78', on: false, pri: 5, note: 'AI credits are not connected' }
      ],
      hours: [
        { day: 'Monday', on: true, slots: '09:30 – 13:00, 14:00 – 18:30' },
        { day: 'Tuesday', on: true, slots: '09:30 – 13:00, 14:00 – 18:30' },
        { day: 'Wednesday', on: true, slots: '09:30 – 13:00, 14:00 – 18:30' },
        { day: 'Thursday', on: true, slots: '09:30 – 13:00, 14:00 – 18:30' },
        { day: 'Friday', on: true, slots: '09:30 – 13:00, 14:00 – 18:30' },
        { day: 'Saturday', on: true, slots: '11:00 – 20:00 (TST Pickup)' },
        { day: 'Sunday', on: false, slots: 'Closed' }
      ],
      holidayMode: false
    },

    // Analytics
    analytics: {
      reportKey: 'kpi',
      comparePrev: true,
      sampleMode: true
    },

    // Settings
    settings: {
      tab: 'org', // org | billing | users | roles | teams | notifications | profile | developer | webhooks | integrations | widgets | export | files | security | admin
      uiLang: (() => {
        try { return localStorage.getItem('crfx.uiLang') === 'zh' ? 'zh' : 'en'; } catch (_) { return 'en'; }
      })() // personal display language: 'en' | 'zh'
    },

    // Other tabs
    catalog: { tab: 'products' },
    callsAds: { tab: 'calls', minutes: 120 },
    academy: { tab: 'academy' },
    publicTab: 'home',
    onboardingStep: 4
  };

  function unreadOpenCount() {
    return state.inbox.conversations.reduce((sum, c) => sum + (c.status === 'open' ? c.unread : 0), 0);
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function dotHtml(status) {
    const map = { live: 'green', '已 live': 'green', Connected: 'green', Completed: 'green', Published: 'green', Indexed: 'green', partial: 'amber', '部分': 'amber', Scheduled: 'blue', 'In Progress': 'blue', missing: 'gray', '未有': 'gray', Draft: 'gray', Failed: 'red', 'Not live': 'gray' };
    return `<span class="dot ${map[status] || 'gray'}"></span>`;
  }

  function statusLabel(status) {
    if (status === 'live') return `${dotHtml('live')} <span>Available</span>`;
    if (status === 'partial') return `${dotHtml('partial')} <span>Partial</span>`;
    if (status === 'missing') return `${dotHtml('missing')} <span>Not connected</span>`;
    return `${dotHtml(status)} <span>${escapeHtml(status)}</span>`;
  }

  function fnTag(id) {
    return `<span class="fn-ref">#${id}</span>`;
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window.__crfxToast);
    window.__crfxToast = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function downloadCsv(filename, cols, rows) {
    const csv = [cols, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast(`Downloaded ${filename}`);
  }

  function openModal({ title, bodyHtml, footHtml, wide }) {
    const bg = document.getElementById('modalBg');
    const card = document.getElementById('modalCard');
    card.classList.toggle('wide', Boolean(wide));
    document.getElementById('modalTitle').textContent = title || 'Dialog';
    document.getElementById('modalBody').innerHTML = bodyHtml || '';
    document.getElementById('modalFoot').innerHTML = footHtml || `<button class="btn" onclick="window.CRFX.closeModal()">Close</button>`;
    bg.classList.add('open');
  }

  function closeModal() {
    document.getElementById('modalBg').classList.remove('open');
  }

  function confirmAction({ title, message, confirmText, danger, onConfirm }) {
    window.__crfxConfirmCb = onConfirm;
    openModal({
      title,
      bodyHtml: `<div style="color:var(--text-secondary);font-size:12.5px;line-height:1.5;">${escapeHtml(message)}</div>`,
      footHtml: `
        <button class="btn" onclick="window.CRFX.closeModal()">Cancel</button>
        <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" onclick="window.CRFX._runConfirm()">${escapeHtml(confirmText || 'Confirm')}</button>
      `
    });
  }

  function _runConfirm() {
    const cb = window.__crfxConfirmCb;
    window.__crfxConfirmCb = null;
    closeModal();
    if (typeof cb === 'function') cb();
  }

  function openConnectionModal() {
    openModal({
      title: 'WhatsApp Cloud API Status',
      bodyHtml: `
        <div class="notice-bar">
          <div>
            <div style="font-weight:600;color:var(--text-primary);display:flex;align-items:center;gap:6px;">${dotHtml('green')} +1 555-148-5530 (Test Number) · Connected</div>
            <div class="muted" style="font-size:11.5px;margin-top:2px;">Webhook: Active &amp; Listening · Quality: GREEN · WABA review: APPROVED</div>
          </div>
        </div>
        <div class="notice-bar">
          <div>
            <div style="font-weight:600;color:var(--text-primary);display:flex;align-items:center;gap:6px;">${dotHtml('amber')} +852 5615 9914 (Company Number) · Coexistence Pending</div>
            <div class="muted" style="font-size:11.5px;margin-top:2px;">Meta case 30106467712370246 is in progress (error 133010). Use a new number for the API setup; do not migrate the existing app number.</div>
          </div>
        </div>`,
      footHtml: `
        <button class="btn" onclick="window.CRFX.closeModal();window.CRFX.go('channels')">Manage Channels</button>
        <button class="btn btn-primary" onclick="window.CRFX.toast('Webhook ping OK (200ms)');window.CRFX.closeModal()">Test Connection</button>
      `
    });
  }

  function openHelpModal() {
    openModal({
      title: 'CRFX WP Console — Quick Directory (15 Pages)',
      wide: true,
      bodyHtml: `
        <div class="muted" style="font-size:12px;">Jump to any of the 15 pages. Open the function registry or spec references for implementation status details.</div>
        <div class="grid-3" style="margin-top:4px;">
          ${[
            ['Auth / Login', 'auth'], ['Onboarding (10 steps)', 'onboarding'], ['Dashboard (Default ALL SET)', 'dashboard'],
            ['Inbox (Locked v2.1)', 'inbox'], ['Contacts (Unified Model)', 'contacts'], ['Broadcasts + Templates', 'broadcasts'],
            ['Flow Builder & Automation', 'workflows'], ['AI Chatbot / Agents', 'ai'], ['Analytics (11 Reports)', 'analytics'],
            ['Channels (LINE Standalone)', 'channels'], ['Catalog & Ecommerce', 'catalog'], ['Calls & Ads', 'calls-ads'],
            ['Settings / Security / Admin', 'settings'], ['Cases & Academy', 'academy'], ['Public Site', 'public']
          ].map(([label, pg]) => `<button class="btn" style="justify-content:flex-start;" onclick="window.CRFX.closeModal();window.CRFX.go('${pg}')">${label}</button>`).join('')}
        </div>`,
      footHtml: `<button class="btn" onclick="window.CRFX.closeModal()">Close</button>`
    });
  }

  // Left Rail render — exact order matching live screenshots & locked HTMLs
  function renderLeftRail() {
    const q = (state.searchQuery || '').trim().toLowerCase();
    const navHtml = NAV_ITEMS.map(item => {
      const isActive = state.navKey === item.key || (item.alias && state.page === item.alias && state.navKey === item.key);
      const badge = item.badgeFn ? item.badgeFn() : 0;
      const hidden = q && !item.label.toLowerCase().includes(q) && item.key !== 'dashboard';
      return `<button class="nav-btn ${isActive ? 'active' : ''} ${hidden ? 'filtered-out' : ''}" onclick="window.CRFX.navClick('${item.key}')" data-tooltip="${escapeHtml(item.label)}" aria-label="${escapeHtml(item.label)}">
        <span class="nav-btn-left">${ICONS[item.icon] || ICONS.grid}<span class="nav-label">${escapeHtml(item.label)}</span></span>
        ${badge > 0 ? `<span class="nav-badge">${badge}</span>` : ''}
      </button>`;
    }).join('');

    // Bottom channel section (WhatsApp/Facebook/Instagram with status dots, LINE coming soon)
    const channelsHtml = `
      <div class="rail-section-label">Channels</div>
      <div class="ch-row" role="button" tabindex="0" aria-label="WhatsApp Live" data-tooltip="WhatsApp Live" onclick="window.CRFX.go('channels')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();window.CRFX.go('channels')}">
        <span class="ch-left"><span class="dot green"></span><span class="ch-name">WhatsApp</span></span>
        <span class="ch-status" style="color:var(--success-text);">Connected</span>
      </div>
      <div class="ch-row" role="button" tabindex="0" aria-label="Facebook Pending" data-tooltip="Facebook Pending" onclick="window.CRFX.go('channels')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();window.CRFX.go('channels')}">
        <span class="ch-left"><span class="dot green"></span><span class="ch-name">Facebook</span></span>
        <span class="ch-status" style="color:var(--success-text);">Connected</span>
      </div>
      <div class="ch-row" role="button" tabindex="0" aria-label="Instagram Pending" data-tooltip="Instagram Pending" onclick="window.CRFX.go('channels')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();window.CRFX.go('channels')}">
        <span class="ch-left"><span class="dot green"></span><span class="ch-name">Instagram</span></span>
        <span class="ch-status" style="color:var(--success-text);">Connected</span>
      </div>
      <div class="ch-row" role="button" tabindex="0" aria-label="LINE Soon" data-tooltip="LINE Soon" onclick="window.CRFX.go('channels')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();window.CRFX.go('channels')}">
        <span class="ch-left"><span class="dot off"></span><span class="ch-name">LINE</span></span>
        <span class="ch-status">Coming soon</span>
      </div>
    `;

    document.getElementById('railNav').innerHTML = navHtml + channelsHtml;
    document.getElementById('leftRail').classList.toggle('collapsed', state.leftCollapsed);
    const collapseButton = document.getElementById('railCollapseBtn');
    collapseButton.dataset.tooltip = state.leftCollapsed ? 'Expand' : 'Collapse';
    collapseButton.setAttribute('aria-label', state.leftCollapsed ? 'Expand sidebar' : 'Collapse sidebar');
    const tooltip = document.getElementById('appTooltip');
    if (collapseButton.matches(':hover') && tooltip.classList.contains('is-visible')) {
      tooltip.textContent = collapseButton.dataset.tooltip;
    }
  }

  function navClick(key) {
    const item = NAV_ITEMS.find(x => x.key === key);
    if (!item) return;
    state.navKey = key;
    if (key === 'templates') state.broadcasts.view = 'templates';
    if (key === 'broadcasts') state.broadcasts.view = 'list';
    if (key === 'automation') state.workflows.tab = 'rules';
    if (key === 'workflows') state.workflows.tab = 'builder';
    if (key === 'kb') state.ai.view = 'kb';
    if (key === 'ai') state.ai.view = 'main';
    if (key === 'settings') state.settings.tab = 'org';
    if (key === 'security') state.settings.tab = 'security';
    if (key === 'admin') state.settings.tab = 'admin';
    if (key === 'contacts') {
      state.contacts.view = 'list';
      state.contacts.tab = 'directory';
    }
    if (key === 'cases') state.academy.tab = 'cases';
    if (key === 'customers') state.contacts.tab = 'customers-ordered';
    go(item.page, item.sub || '');
  }

  function go(page, sub) {
    if (page === 'ai' && sub === 'kb') { page = 'kb'; sub = ''; } // KB is a standalone page (#/kb) since 2027-01-02; old links redirect
    state.page = page;
    if (sub) state.sub = sub;
    if (page === 'contacts' && sub === 'profile') state.contacts.view = 'profile';
    if (page === 'dashboard') state.navKey = 'dashboard';
    else if (page === 'inbox') state.navKey = 'inbox';
    else if (page === 'contacts') state.navKey = state.navKey === 'customers' ? 'customers' : 'contacts';
    else if (page === 'tickets') state.navKey = 'tickets';
    else if (page === 'logs') state.navKey = 'logs';
    else if (page === 'deals') state.navKey = 'deals';
    else if (page === 'pipeline') state.navKey = 'pipeline';
    else if (page === 'catalog') state.navKey = 'catalog';
    else if (page === 'broadcasts') {
      if (sub === 'templates') { state.broadcasts.view = 'templates'; state.navKey = 'templates'; }
      else if (sub === 'edit') { state.broadcasts.view = 'edit'; state.navKey = 'broadcasts'; }
      else if (sub === 'list') { state.broadcasts.view = 'list'; state.navKey = 'broadcasts'; }
      else if (state.navKey !== 'templates') state.navKey = 'broadcasts';
    } else if (page === 'workflows') {
      if (sub === 'rules') { state.workflows.tab = 'rules'; state.navKey = 'automation'; }
      else if (sub === 'hours') { state.workflows.tab = 'hours'; state.navKey = 'automation'; }
      else if (sub === 'builder') { state.workflows.tab = 'builder'; state.navKey = 'workflows'; }
      else if (state.navKey !== 'automation') state.navKey = 'workflows';
    } else if (page === 'kb') state.navKey = 'kb';
    else if (page === 'ai') {
      if (sub === 'create') { state.ai.view = 'template'; state.navKey = 'ai'; }
      else if (state.navKey !== 'kb') state.navKey = 'ai';
    } else if (page === 'analytics') {
      state.navKey = 'analytics';
      if (sub && window.CRFX_SEED.analyticsReports11.some(r => r.key === sub)) state.analytics.reportKey = sub;
    } else if (page === 'settings') {
      if (sub) state.settings.tab = sub;
      if (state.settings.tab === 'security') state.navKey = 'security';
      else if (state.settings.tab === 'admin') state.navKey = 'admin';
      else state.navKey = 'settings';
    } else if (page === 'academy') {
      if (sub) state.academy.tab = sub;
      state.navKey = state.academy.tab === 'cases' ? 'cases' : state.navKey;
    } else if (page === 'auth' && sub === 'signup') {
      state.authTab = 'signup';
    }

    // Restore left rail if leaving inbox while auto-collapsed
    if (page !== 'inbox' && state.leftAutoCollapsed) {
      state.leftCollapsed = false;
      state.leftAutoCollapsed = false;
    }

    // Auto-collapse left rail on workflows (canvas needs the room); restore on leave
    if (page !== 'workflows' && state.leftAutoCollapsedWf) {
      state.leftCollapsed = false;
      state.leftAutoCollapsedWf = false;
    }
    if (page === 'workflows' && !state.leftCollapsed) {
      state.leftCollapsed = true;
      state.leftAutoCollapsedWf = true;
    }

    const shell = document.getElementById('appShell');
    const isFull = page === 'auth' || page === 'public';
    shell.classList.toggle('fullscreen-mode', isFull);

    const crumbMap = {
      dashboard: 'Home', inbox: 'Inbox', contacts: 'Contacts', tickets: 'Cases / Tickets', logs: 'Service Logs', deals: 'Deals / Leads', pipeline: 'Sales Pipeline', broadcasts: state.broadcasts.view === 'templates' ? 'Templates' : 'Broadcasts',
      workflows: state.workflows.tab === 'rules' ? 'Automation' : 'Workflows',
      ai: 'AI Agents', kb: 'Knowledge Base',
      analytics: 'Analytics & Reports', channels: 'Channels', catalog: 'Catalog & Ecommerce',
      'calls-ads': 'Calls & Ads', onboarding: 'Onboarding',
      settings: state.settings.tab === 'security' ? 'Security' : (state.settings.tab === 'admin' ? 'Admin' : 'Settings'),
      academy: state.academy.tab === 'cases' ? 'Case Studies' : 'Academy & Help',
      auth: 'Sign in', public: 'Public Site'
    };
    document.getElementById('crumbActive').textContent = crumbMap[page] || page;

    renderLeftRail();
    renderScreen();
    try { location.hash = `#/${page}`; } catch (_) {}
  }

  function renderScreen() {
    const root = document.getElementById('screenRoot');
    const screens = window.CRFX_SCREENS || {};
    const fn = screens[state.page] || screens.dashboard;
    if (typeof fn === 'function') fn(root);
    else root.innerHTML = `<div class="page-scroll"><div class="card">Screen "${escapeHtml(state.page)}" not loaded.</div></div>`;
  }

  function setUiLang(lang) {
    state.settings.uiLang = lang === 'zh' ? 'zh' : 'en';
    try { localStorage.setItem('crfx.uiLang', state.settings.uiLang); } catch (_) {}
    renderScreen();
  }

  function toggleLeftRail() {
    state.leftCollapsed = !state.leftCollapsed;
    state.leftAutoCollapsed = false;
    state.leftAutoCollapsedWf = false;
    renderLeftRail();
  }

  // Flow Guide Bar
  function renderFlowBar() {
    const sel = document.getElementById('flowSelect');
    const steps = window.CRFX_FLOW_STEPS || [];
    const dailySteps = steps.filter(s => s.phase === 'Daily');
    const statusLabels = { live: 'Available', partial: 'Partial', missing: 'Pending' };
    sel.innerHTML = steps.map(s => `<option value="${s.step}" ${s.step === state.flowStep ? 'selected' : ''}>${s.phase} #${s.step <= 10 ? s.step : s.step - 10} — ${escapeHtml(s.label)} [${s.cat} · ${statusLabels[s.status] || 'Available'}]</option>`).join('');
    const cur = steps.find(s => s.step === state.flowStep) || steps[0];
    if (cur) {
      document.getElementById('flowPhasePill').textContent = cur.phase === 'Onboarding' ? `Onboarding ${cur.step}/10` : `Daily ${cur.step - 10}/${dailySteps.length}`;
      document.getElementById('flowSysHint').textContent = cur.sys;
    }
  }

  function jumpFlow(stepNum) {
    const steps = window.CRFX_FLOW_STEPS || [];
    const s = steps.find(x => x.step === stepNum);
    if (!s) return;
    state.flowStep = s.step;
    renderFlowBar();
    if (s.sub === 'done') state.dashVariant = 'done';
    if (s.sub === 'assign') { state.inbox.filterType = 'queue'; state.inbox.filterValue = 'unassigned'; }
    if (s.sub === 'lifecycle') { state.inbox.lifecycleExpanded = true; state.inbox.filterType = 'lifecycle'; state.inbox.filterValue = 'Hot Lead'; }
    if (s.sub === 'customers-ordered') state.contacts.tab = 'customers-ordered';
    if (s.sub === 'order-lookup') state.contacts.tab = 'order-lookup';
    if (s.sub === 'products') state.catalog.tab = 'products';
    if (s.sub === 'order-history') {
      state.inbox.listTab = 'chats';
      state.inbox.drawerOpen = true;
      state.inbox.drawerTab = 'contact';
    }
    go(s.page, s.sub);
  }

  function stepFlow(delta) {
    const steps = window.CRFX_FLOW_STEPS || [];
    const maxStep = steps.length ? steps[steps.length - 1].step : 1;
    const next = Math.max(1, Math.min(maxStep, state.flowStep + delta));
    jumpFlow(next);
  }

  function toggleFlowBar(show) {
    document.getElementById('flowBar').classList.toggle('hidden', !show);
    document.getElementById('showFlowBtn').style.display = show ? 'none' : 'inline-flex';
  }

  function toggleFnRefs() {
    state.showFnRefs = !state.showFnRefs;
    document.body.classList.toggle('show-fn-refs', state.showFnRefs);
    const btn = document.getElementById('btnToggleFnRefs');
    btn.classList.toggle('active', state.showFnRefs);
    btn.textContent = state.showFnRefs ? 'Spec references: On' : 'Spec references: Off';
  }

  function toggleRegistryDrawer(force) {
    const el = document.getElementById('registryDrawer');
    const open = typeof force === 'boolean' ? force : !el.classList.contains('open');
    el.classList.toggle('open', open);
    if (open) renderRegistryList();
  }

  function renderRegistryList() {
    const q = (document.getElementById('regSearch')?.value || '').trim().toLowerCase();
    const st = document.getElementById('regStatus')?.value || 'all';
    const all = window.CRFX_FUNCTIONS || [];
    const liveN = all.filter(f => f.status === 'live').length;
    const partN = all.filter(f => f.status === 'partial').length;
    const missN = all.filter(f => f.status === 'missing').length;
    const countsEl = document.getElementById('regCountsLine');
    if (countsEl) countsEl.textContent = `Total ${all.length} · available ${liveN} · partial ${partN} · pending ${missN}`;

    const rows = all.filter(f => {
      if (st !== 'all' && f.status !== st) return false;
      if (q && !`${f.id} ${f.sec} ${f.name} ${f.target}`.toLowerCase().includes(q)) return false;
      return true;
    });
    document.getElementById('regList').innerHTML = rows.map(f => `
      <div style="border:1px solid var(--border);border-radius:8px;padding:8px 10px;background:var(--bg-surface);display:flex;flex-direction:column;gap:4px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <strong class="mono" style="color:var(--accent);">#${f.id} · ${escapeHtml(f.sec)}</strong>
          <span style="display:inline-flex;align-items:center;gap:5px;font-size:11px;color:var(--text-secondary);">${statusLabel(f.status)}</span>
        </div>
        <div style="font-size:12px;color:var(--text-primary);">${escapeHtml(f.name)}</div>
        <div style="display:flex;align-items:center;justify-content:space-between;font-size:11px;">
          <span class="muted">Route: ${escapeHtml(f.page)} / ${escapeHtml(f.target)}</span>
          <button class="link-btn" style="font-size:11px;" onclick="window.CRFX.toggleRegistryDrawer(false);window.CRFX.go('${f.page}')">Open →</button>
        </div>
      </div>`).join('');
  }

  function toggleNotifPopover(e) {
    if (e) e.stopPropagation();
    document.getElementById('notifPopover').classList.toggle('open');
  }

  // Shared Create Contact Form (reused by BOTH Inbox Right Drawer & Contacts Modal!)
  function isDraftDirty() {
    const d = state.newContactDraft;
    return Boolean(d.firstName.trim() || d.lastName.trim() || d.phone.trim() || d.email.trim() || d.collaborators.length || d.tags.length);
  }

  function resetNewContactDraft() {
    state.newContactDraft = {
      assignee: 'John Lai', firstName: '', lastName: '', dialCode: '+852', phone: '',
      email: '', lifecycle: 'New Lead', collaborators: [], tags: [], firstNameError: false
    };
  }

  function renderCreateContactFormHtml(rerenderExpr) {
    const d = state.newContactDraft;
    const team = ['John Lai', 'Samuel Lai', 'Mia Chan', 'Jizo Test Agent'];
    const assignees = ['Unassigned', ...team];
    const avail = team.filter(m => !d.collaborators.includes(m));
    return `
      <div class="field">
        <label>Assignee</label>
        <select onchange="window.CRFX.state.newContactDraft.assignee=this.value">
          ${assignees.map(a => `<option value="${a}" ${d.assignee === a ? 'selected' : ''}>${a}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label>First Name *</label>
        <input id="ccFirstName" type="text" class="${d.firstNameError ? 'error' : ''}" placeholder="Add First Name" value="${escapeHtml(d.firstName)}" oninput="window.CRFX.onDraftFirstName(this.value)" />
        ${d.firstNameError ? `<span class="field-err">First Name is required.</span>` : ''}
      </div>
      <div class="field">
        <label>Last Name</label>
        <input type="text" placeholder="Add Last Name" value="${escapeHtml(d.lastName)}" oninput="window.CRFX.state.newContactDraft.lastName=this.value" />
      </div>
      <div class="field">
        <label>Phone Number</label>
        <div style="display:flex;gap:6px;">
          <select style="width:94px;flex-shrink:0;" onchange="window.CRFX.state.newContactDraft.dialCode=this.value">
            ${['+852', '+86', '+65', '+1'].map(code => `<option value="${code}" ${d.dialCode === code ? 'selected' : ''}>${code}</option>`).join('')}
          </select>
          <input style="flex:1;min-width:0;" type="text" placeholder="9123 4567" value="${escapeHtml(d.phone)}" oninput="window.CRFX.state.newContactDraft.phone=this.value" />
        </div>
      </div>
      <div class="field">
        <label>Email Address</label>
        <input type="email" placeholder="name@company.com" value="${escapeHtml(d.email)}" oninput="window.CRFX.state.newContactDraft.email=this.value" />
      </div>
      <div class="field">
        <label>Lifecycle</label>
        <select onchange="window.CRFX.state.newContactDraft.lifecycle=this.value">
          ${state.contacts.lifecycles.map(s => `<option value="${s}" ${d.lifecycle === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label>Collaborators</label>
        <div class="tags" style="margin-bottom:4px;">
          ${d.collaborators.map(m => `<span class="tag">${escapeHtml(m)} <button onclick="window.CRFX.state.newContactDraft.collaborators=window.CRFX.state.newContactDraft.collaborators.filter(x=>x!=='${m}');${rerenderExpr}">&times;</button></span>`).join('') || `<span class="muted" style="font-size:11px;">None</span>`}
        </div>
        <div style="display:flex;gap:6px;">
          <select id="ccCollabSel" style="flex:1;">${avail.map(m => `<option value="${m}">${m}</option>`).join('') || `<option value="">All added</option>`}</select>
          <button class="btn btn-sm" onclick="window.CRFX.addDraftCollab('${rerenderExpr.replace(/'/g, "\\'")}')">Add</button>
        </div>
      </div>
      <div class="field">
        <label>Tags</label>
        <div class="tags" style="margin-bottom:4px;">
          ${d.tags.map(t => `<span class="tag">${escapeHtml(t)} <button onclick="window.CRFX.state.newContactDraft.tags=window.CRFX.state.newContactDraft.tags.filter(x=>x!=='${t}');${rerenderExpr}">&times;</button></span>`).join('') || `<span class="muted" style="font-size:11px;">No tags</span>`}
        </div>
        <div style="display:flex;gap:6px;">
          <input id="ccTagInput" style="flex:1;" type="text" placeholder="Add tag..." onkeydown="if(event.key==='Enter'){event.preventDefault();window.CRFX.addDraftTag('${rerenderExpr.replace(/'/g, "\\'")}');}" />
          <button class="btn btn-sm" onclick="window.CRFX.addDraftTag('${rerenderExpr.replace(/'/g, "\\'")}')">Add</button>
        </div>
      </div>
    `;
  }

  function onDraftFirstName(val) {
    state.newContactDraft.firstName = val;
    if (state.newContactDraft.firstNameError && val.trim()) {
      state.newContactDraft.firstNameError = false;
      const inp = document.getElementById('ccFirstName');
      if (inp) {
        inp.classList.remove('error');
        const err = inp.parentElement.querySelector('.field-err');
        if (err) err.remove();
      }
    }
  }

  function addDraftCollab(cbExpr) {
    const v = document.getElementById('ccCollabSel')?.value;
    if (v && !state.newContactDraft.collaborators.includes(v)) state.newContactDraft.collaborators.push(v);
    if (cbExpr) new Function(cbExpr)();
  }

  function addDraftTag(cbExpr) {
    const v = (document.getElementById('ccTagInput')?.value || '').trim();
    if (v && !state.newContactDraft.tags.includes(v)) state.newContactDraft.tags.push(v);
    if (cbExpr) new Function(cbExpr)();
  }

  function commitCreateContact(onSuccess) {
    const d = state.newContactDraft;
    const first = d.firstName.trim();
    if (!first) {
      d.firstNameError = true;
      toast('First Name is required');
      return false;
    }
    const fullName = `${first} ${d.lastName.trim()}`.trim();
    const initials = (first[0] + (d.lastName.trim()[0] || '')).toUpperCase();
    const phone = d.phone.trim() ? `${d.dialCode} ${d.phone.trim()}` : `${d.dialCode} —`;
    const newRec = {
      id: 'c_' + Date.now(),
      contactId: String(Math.floor(612300000 + Math.random() * 99999)),
      name: fullName, initials, tone: 'blue', phone, email: d.email.trim(),
      country: d.dialCode === '+852' ? 'Hong Kong' : 'International',
      language: 'Cantonese / English', channel: 'WhatsApp',
      stage: d.lifecycle, assignee: d.assignee, status: 'open', windowClosed: false,
      collaborators: d.collaborators.slice(), tags: d.tags.slice(),
      unread: 0, replied: true, lastTime: 'Just now', lastTs: Date.now(), openSinceHrs: 0,
      workflow: { name: 'New Contact', status: 'Completed' },
      messages: [
        { type: 'date', text: 'Today' },
        { type: 'sys', text: `Contact <strong>${escapeHtml(fullName)}</strong> created by <strong>you</strong>` },
        { type: 'sys', text: `Lifecycle Stage <strong>${escapeHtml(d.lifecycle)}</strong> added` }
      ],
      activities: [{ group: 'Contact', text: `Created (Assigned to ${d.assignee})`, time: 'Just now' }]
    };
    state.inbox.conversations.unshift(newRec);
    state.inbox.selectedId = newRec.id;
    resetNewContactDraft();
    renderLeftRail();
    toast(`Created contact "${fullName}"`);
    if (typeof onSuccess === 'function') onSuccess(newRec);
    return true;
  }

  function requestCloseCreateContact(onDiscard) {
    if (isDraftDirty()) {
      confirmAction({
        title: 'Discard new contact?',
        message: 'You have unsaved contact details. Closing will discard this draft.',
        confirmText: 'Discard',
        danger: true,
        onConfirm: () => {
          resetNewContactDraft();
          toast('New contact draft discarded');
          if (typeof onDiscard === 'function') onDiscard();
        }
      });
    } else {
      resetNewContactDraft();
      if (typeof onDiscard === 'function') onDiscard();
    }
  }

  function openCreateContactModal() {
    openModal({
      title: 'Create Contact',
      bodyHtml: `<div id="ccModalForm" style="display:flex;flex-direction:column;gap:10px;">${renderCreateContactFormHtml('window.CRFX.refreshCreateContactModal()')}</div>`,
      footHtml: `
        <button class="btn" onclick="window.CRFX.requestCloseCreateContact(()=>window.CRFX.closeModal())">Cancel</button>
        <button class="btn btn-primary" onclick="if(window.CRFX.commitCreateContact(()=>{window.CRFX.closeModal();window.CRFX.renderScreen();})){ } else { window.CRFX.refreshCreateContactModal(); }">Create contact</button>
      `
    });
  }

  function getContactById(id) {
    return state.inbox.conversations.find(c => c.id === id || c.contactId === id) || null;
  }

  function getContactOrders(contact) {
    if (!contact) return [];
    return (window.CRFX_SEED.crmOrders || [])
      .filter(order => order.contactId === contact.contactId)
      .sort((a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime());
  }

  function sanitizeTimelineText(value) {
    return String(value == null ? '' : value)
      .replace(/<[^>]*>/g, ' ')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&amp;/gi, '&')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getContactCrmProfile(contact) {
    if (!contact) return null;
    const fixture = contact.crmProfile && typeof contact.crmProfile === 'object' ? contact.crmProfile : null;
    return {
      isTest: fixture?.isTest === true,
      channels: Array.isArray(fixture?.channels) ? fixture.channels : [],
      addresses: Array.isArray(fixture?.addresses) ? fixture.addresses : [],
      consentAudit: Array.isArray(fixture?.consentAudit) ? fixture.consentAudit : [],
      loyalty: fixture?.loyalty && typeof fixture.loyalty === 'object'
        ? fixture.loyalty
        : { isFixture: false, points: null, tier: null, status: 'API pending' },
      surveys: Array.isArray(fixture?.surveys) ? fixture.surveys : [],
      chineseName: fixture?.chineseName || '',
      storeName: fixture?.storeName || '',
      joinedAt: fixture?.joinedAt || '',
      birthday: fixture?.birthday || '',
      gender: fixture?.gender || '',
      owner: fixture?.owner || contact.assignee || '',
      customFields: Array.isArray(fixture?.customFields) ? fixture.customFields : [],
      csat: fixture?.csat && typeof fixture.csat === 'object'
        ? fixture.csat
        : { scale: 3, lastScore: null, lastRatedAt: null }
    };
  }

  function openContactProfile(id, profileTab) {
    const contact = getContactById(id);
    if (!contact) return toast('Contact is not available');
    state.contacts.view = 'profile';
    state.contacts.selectedContactId = contact.id;
    state.contacts.profileTab = profileTab || 'timeline';
    state.contacts.timelineFilter = 'all';
    state.contacts.expandedOrderIds = [];
    state.contacts.expandedSurveyIds = [];
    go('contacts', 'profile');
  }

  function refreshCreateContactModal() {
    const el = document.getElementById('ccModalForm');
    if (el) el.innerHTML = renderCreateContactFormHtml('window.CRFX.refreshCreateContactModal()');
  }

  function installTooltipBehavior() {
    const tooltip = document.getElementById('appTooltip');
    let activeTrigger = null;
    let originalDescribedBy = '';

    function hideTooltip(trigger) {
      if (!activeTrigger || (trigger && trigger !== activeTrigger)) return;
      if (originalDescribedBy) activeTrigger.setAttribute('aria-describedby', originalDescribedBy);
      else activeTrigger.removeAttribute('aria-describedby');
      activeTrigger = null;
      originalDescribedBy = '';
      tooltip.classList.remove('is-visible');
      tooltip.setAttribute('aria-hidden', 'true');
    }

    function showTooltip(trigger) {
      const label = trigger.dataset.tooltip;
      if (!label) return;
      if (activeTrigger === trigger) return;
      if (activeTrigger && activeTrigger !== trigger) hideTooltip(activeTrigger);

      activeTrigger = trigger;
      originalDescribedBy = trigger.getAttribute('aria-describedby') || '';
      tooltip.textContent = label;
      tooltip.setAttribute('aria-hidden', 'false');
      tooltip.classList.add('is-visible');

      const rect = trigger.getBoundingClientRect();
      const tooltipRect = tooltip.getBoundingClientRect();
      const showOnLeft = rect.right + tooltipRect.width + 20 > window.innerWidth;
      const centerY = Math.max(tooltipRect.height / 2 + 8, Math.min(window.innerHeight - tooltipRect.height / 2 - 8, rect.top + rect.height / 2));
      tooltip.dataset.side = showOnLeft ? 'left' : 'right';
      tooltip.style.top = `${centerY}px`;
      if (showOnLeft) {
        tooltip.style.left = 'auto';
        tooltip.style.right = `${Math.max(8, window.innerWidth - rect.left + 10)}px`;
      } else {
        tooltip.style.right = 'auto';
        tooltip.style.left = `${rect.right + 10}px`;
      }

      const descriptionIds = originalDescribedBy.split(/\s+/).filter(Boolean);
      if (!descriptionIds.includes(tooltip.id)) descriptionIds.push(tooltip.id);
      trigger.setAttribute('aria-describedby', descriptionIds.join(' '));
    }

    document.addEventListener('pointerover', event => {
      if (event.pointerType === 'touch' || !window.matchMedia('(hover: hover)').matches) return;
      const trigger = event.target.closest && event.target.closest('[data-tooltip]');
      if (trigger) showTooltip(trigger);
    });
    document.addEventListener('pointerout', event => {
      const trigger = event.target.closest && event.target.closest('[data-tooltip]');
      if (!trigger || trigger.contains(event.relatedTarget) || trigger.matches(':focus-visible')) return;
      hideTooltip(trigger);
    });
    document.addEventListener('focusin', event => {
      const trigger = event.target.closest && event.target.closest('[data-tooltip]');
      if (trigger && trigger.matches(':focus-visible')) showTooltip(trigger);
    });
    document.addEventListener('focusout', event => {
      const trigger = event.target.closest && event.target.closest('[data-tooltip]');
      if (trigger && !trigger.contains(event.relatedTarget)) hideTooltip(trigger);
    });
    window.addEventListener('scroll', () => hideTooltip(), true);
    window.addEventListener('resize', () => hideTooltip());
  }

  function boot() {
    installTooltipBehavior();
    document.getElementById('brandLogoImg').src = CRFX_LOGO_DATA_URI;
    document.getElementById('topSearchIcon').innerHTML = ICONS.search;
    document.getElementById('notifBtn').innerHTML = `${ICONS.bell}<span class="notif-dot"></span>`;
    document.getElementById('railCollapseIcon').innerHTML = ICONS.collapse;

    document.getElementById('globalSearch').addEventListener('input', e => {
      state.searchQuery = e.target.value;
      renderLeftRail();
    });
    document.addEventListener('click', e => {
      const pop = document.getElementById('notifPopover');
      const btn = document.getElementById('notifBtn');
      if (pop && btn && !pop.contains(e.target) && !btn.contains(e.target)) pop.classList.remove('open');
    });
    document.getElementById('modalBg').addEventListener('click', e => {
      if (e.target.id === 'modalBg') closeModal();
    });

    renderFlowBar();
    const h = (location.hash || '').replace(/^#\/?/, '');
    const valid = ['dashboard','inbox','manager','contacts','tickets','logs','deals','pipeline','broadcasts','workflows','ai','kb','analytics','channels','catalog','calls-ads','settings','academy','public','onboarding','auth'];
    go(valid.includes(h) ? h : 'dashboard');
  }

  window.CRFX = {
    CRFX_LOGO_DATA_URI,
    ICONS,
    NAV_ITEMS,
    EXTRA_ROUTES,
    state,
    escapeHtml,
    dotHtml,
    statusLabel,
    fnTag,
    toast,
    downloadCsv,
    openModal,
    closeModal,
    confirmAction,
    _runConfirm,
    openConnectionModal,
    openHelpModal,
    renderLeftRail,
    navClick,
    go,
    renderScreen,
    setUiLang,
    toggleLeftRail,
    renderFlowBar,
    jumpFlow,
    stepFlow,
    toggleFlowBar,
    toggleFnRefs,
    toggleRegistryDrawer,
    renderRegistryList,
    toggleNotifPopover,
    isDraftDirty,
    resetNewContactDraft,
    renderCreateContactFormHtml,
    onDraftFirstName,
    addDraftCollab,
    addDraftTag,
    commitCreateContact,
    requestCloseCreateContact,
    openCreateContactModal,
    getContactById,
    _orderLinkHtml(conv) {
      const q = (state.inbox.orderLinkQ || '').trim().toLowerCase();
      const pool = (window.CRFX_SEED.crmOrders || []).filter(o => o.contactId !== conv.contactId);
      const hits = q ? pool.filter(o => o.orderId.toLowerCase().includes(q) || (o.customerName || '').toLowerCase().includes(q)).slice(0, 5) : [];
      const badge = st => {
        const c = (st === 'Shipped' || st === 'Delivered') ? 'background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;' : st === 'Processing' ? 'background:#fffbeb;color:#b45309;border:1px solid #fde68a;' : 'background:#f1f5f9;color:#475569;border:1px solid #e2e8f0;';
        return `<span style="font-size:10.5px;font-weight:500;padding:2px 7px;border-radius:9999px;${c}">${escapeHtml(st)}</span>`;
      };
      return `<div style="margin-top:12px;background:#f8fafc;border:1px solid #eef2f7;border-radius:10px;padding:10px;">
        <div style="font-size:10px;font-weight:600;letter-spacing:.06em;color:#64748b;margin-bottom:6px;">LINK AN ORDER</div>
        <div style="position:relative;">
          <span style="position:absolute;left:9px;top:50%;transform:translateY(-50%);color:#94a3b8;font-size:12px;">⌕</span>
          <input placeholder="Search order no. or customer..." value="${escapeHtml(state.inbox.orderLinkQ || '')}" oninput="window.CRFX.state.inbox.orderLinkQ=this.value;window.CRFX.renderScreen()" style="width:100%;padding:7px 10px 7px 28px;font-size:12.5px;color:#1e293b;border:1px solid #e2e8f0;border-radius:8px;background:#fff;outline:none;box-sizing:border-box;" />
        </div>
        ${q ? (hits.length ? hits.map(o => `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 2px;border-bottom:1px solid #e2e8f0;"><span style="font-size:12.5px;display:flex;align-items:center;gap:6px;min-width:0;"><strong style="color:#0f172a;">${escapeHtml(o.orderId)}</strong><span style="font-size:12px;color:#64748b;">${escapeHtml(o.customerName || '')}</span>${badge(o.status)}</span><span style="display:flex;align-items:center;gap:8px;flex-shrink:0;"><span style="font-size:12.5px;font-weight:600;color:#0f172a;">${escapeHtml(o.currency)} ${Number(o.total).toLocaleString('en-US')}</span><button class="btn btn-sm btn-primary" onclick="window.CRFX._linkOrder('${o.id}')">Link</button></span></div>`).join('') : '<div style="font-size:12px;color:#64748b;padding:8px 2px;">No matching orders in the order pool.</div>') : '<div style="font-size:11.5px;color:#94a3b8;padding-top:6px;">Search the synced order pool and link it to this contact without leaving the Inbox.</div>'}
      </div>`;
    },
    _linkOrder(orderId) {
      const conv = state.inbox.conversations.find(c => c.id === state.inbox.selectedId) || state.inbox.conversations[0];
      const order = (window.CRFX_SEED.crmOrders || []).find(o => o.id === orderId);
      if (!conv || !order) return;
      order.contactId = conv.contactId;
      state.inbox.orderLinkQ = '';
      conv.activities = conv.activities || [];
      conv.activities.unshift({ group: 'Orders', text: `Order ${order.orderId} linked to this contact`, time: 'Just now' });
      renderScreen();
      toast(`Order ${order.orderId} linked`);
    },
    getContactOrders,
    sanitizeTimelineText,
    getContactCrmProfile,
    openContactProfile,
    refreshCreateContactModal,
    boot
  };
})();
