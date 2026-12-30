/* CRFX WP Console — Single Source of Truth Registry
 * 165 Functions (ID 1–165) from 01-full-function-list.md
 * Status counts strictly verified: live = 19, partial = 37, missing = 109 (Total = 165)
 * 19-step Flow from 02-onboarding-steps.md (Onboarding 10 + Daily 9)
 */

window.CRFX_FUNCTIONS = [
  // §1 Account / Registration / Self-service (11)
  { id: 1, sec: '§1', name: 'Login: Email + 6-digit code / Google / Password / Tenant ID (current password model)', status: 'partial', pri: 'P2', page: 'auth', target: 'Login Form' },
  { id: 2, sec: '§1', name: 'Registration form + consent + "How did you hear about us" source', status: 'partial', pri: 'P1', page: 'auth', target: 'Sign Up Tab' },
  { id: 3, sec: '§1', name: 'Onboarding survey (industry / size / role / channel / purpose, etc.) -> CRM', status: 'missing', pri: 'P1', page: 'onboarding', target: 'Step 4 Survey' },
  { id: 4, sec: '§1', name: 'Survey answers create an instant demo bot + guided tour', status: 'missing', pri: 'P1', page: 'onboarding', target: 'Step 4 Demo Bot' },
  { id: 5, sec: '§1', name: 'Free trial + remaining trial days banner', status: 'missing', pri: 'P1', page: 'onboarding', target: 'Trial Banner' },
  { id: 6, sec: '§1', name: 'Onboarding checklist (setup progress)', status: 'missing', pri: 'P1', page: 'dashboard', target: 'Your Progress 4/4' },
  { id: 7, sec: '§1', name: 'Organization settings layer (account / admin / security / multiple workspaces)', status: 'missing', pri: 'P2', page: 'settings', target: 'Organization Tab' },
  { id: 8, sec: '§1', name: 'Customers choose plan / subscription / switch plan (currently handled by CRFX)', status: 'missing', pri: 'P2', page: 'settings', target: 'Billing & Plan' },
  { id: 9, sec: '§1', name: 'In-checkout add-ons (AI credits / automation triggers)', status: 'missing', pri: 'P2', page: 'settings', target: 'Billing Add-ons' },
  { id: 10, sec: '§1', name: 'Billing-cycle discounts (quarterly / annual)', status: 'missing', pri: 'P2', page: 'settings', target: 'Billing Cycle' },
  { id: 11, sec: '§1', name: 'Billing information (company / individual)', status: 'missing', pri: 'P2', page: 'settings', target: 'Billing Profile' },

  // §2 Channel connections (14)
  { id: 12, sec: '§2', name: 'WhatsApp connection (new number)', status: 'live', pri: '—', page: 'channels', target: 'WhatsApp Card' },
  { id: 13, sec: '§2', name: 'WhatsApp Coexistence (app-number coexistence; registration incomplete; Meta case follow-up)', status: 'partial', pri: 'P1', page: 'channels', target: 'WhatsApp Coexistence' },
  { id: 14, sec: '§2', name: 'Shared trial number (try the full flow before linking a number)', status: 'missing', pri: 'P1', page: 'channels', target: 'Shared Trial Number' },
  { id: 15, sec: '§2', name: 'Instagram connection ★ (channel integration not started)', status: 'missing', pri: '—', page: 'channels', target: 'Instagram Card' },
  { id: 16, sec: '§2', name: 'Messenger connection ★ (channel integration not started)', status: 'missing', pri: '—', page: 'channels', target: 'Messenger Card' },
  { id: 17, sec: '§2', name: 'TikTok connection', status: 'missing', pri: 'P3', page: 'channels', target: 'TikTok Card' },
  { id: 18, sec: '§2', name: 'SMS multi-provider (Twilio / Bird / Vonage / Telnyx / Custom)', status: 'missing', pri: 'P3', page: 'channels', target: 'SMS Card' },
  { id: 19, sec: '§2', name: 'Email multi-provider (Google / Gmail / Yahoo / M365 / SMTP)', status: 'missing', pri: 'P3', page: 'channels', target: 'Email Card' },
  { id: 20, sec: '§2', name: 'RCS', status: 'missing', pri: 'P3', page: 'channels', target: 'RCS Card' },
  { id: 21, sec: '§2', name: 'Website Live Chat', status: 'missing', pri: 'P3', page: 'channels', target: 'Live Chat Card' },
  { id: 22, sec: '§2', name: 'Telegram／LINE／Viber／WeChat', status: 'missing', pri: 'P3', page: 'channels', target: 'LINE Standalone & Messaging Cards' },
  { id: 23, sec: '§2', name: 'Custom Channel (custom channel integration)', status: 'missing', pri: 'P3', page: 'channels', target: 'Custom Channel Card' },
  { id: 24, sec: '§2', name: 'Independent connection status for each channel + unified status labels', status: 'partial', pri: 'P1', page: 'channels', target: 'Unified Status Dots' },
  { id: 25, sec: '§2', name: 'Pre-connect benefits page (benefit list + two-path choice; current version jumps straight to Meta)', status: 'missing', pri: 'P1', page: 'onboarding', target: 'Pre-connect Intro' },

  // §3 Inbox (19)
  { id: 26, sec: '§3', name: 'Team inbox core (send / receive / list)', status: 'live', pri: '—', page: 'inbox', target: 'Thread & List' },
  { id: 27, sec: '§3', name: 'Views: All / Mine / Unassigned / Collaborations', status: 'partial', pri: 'P1', page: 'inbox', target: 'Sub-panel Views' },
  { id: 28, sec: '§3', name: 'Custom Inbox (save filters as views; private / public / shared)', status: 'missing', pri: 'P2', page: 'inbox', target: 'Custom Inbox +' },
  { id: 29, sec: '§3', name: 'Lifecycle stages as inbox segments', status: 'missing', pri: 'P2', page: 'inbox', target: 'Lifecycle Tree' },
  { id: 30, sec: '§3', name: 'Sorting (Newest / Oldest / Longest Open / Shortest Open)', status: 'partial', pri: 'P2', page: 'inbox', target: 'Sort Dropdown' },
  { id: 31, sec: '§3', name: 'Unreplied filter toggle', status: 'missing', pri: 'P1', page: 'inbox', target: 'Unreplied Toggle' },
  { id: 32, sec: '§3', name: 'Advanced filter drawer (field / assignee / tag / channel / sentiment / time; name search exists, tag search does not)', status: 'partial', pri: 'P1', page: 'inbox', target: 'Advanced Filter Drawer' },
  { id: 33, sec: '§3', name: 'Manual assignment + conversation header Assign', status: 'live', pri: '—', page: 'inbox', target: 'Header Assignee' },
  { id: 34, sec: '§3', name: 'Automatic / round-robin assignment', status: 'live', pri: '—', page: 'inbox', target: 'Auto/Round-Robin' },
  { id: 35, sec: '§3', name: 'Assignment audit log (who transferred to whom / source / time)', status: 'missing', pri: 'P1', page: 'inbox', target: 'History Drawer' },
  { id: 36, sec: '§3', name: 'Snooze', status: 'live', pri: '—', page: 'inbox', target: 'Snooze Button' },
  { id: 37, sec: '§3', name: 'Internal notes / comments (handover summary format)', status: 'live', pri: '—', page: 'inbox', target: 'Internal Note Mode' },
  { id: 38, sec: '§3', name: 'Closing notes + categories (available in settings)', status: 'partial', pri: 'P1', page: 'inbox', target: 'Close Modal' },
  { id: 39, sec: '§3', name: 'AI sentiment label on close (positive / neutral / negative + one reason)', status: 'missing', pri: 'P2', page: 'inbox', target: 'Close AI Sentiment' },
  { id: 40, sec: '§3', name: 'Composer toolbar (emoji / formatting / attachment / template / voice; emoji and voice buttons currently missing)', status: 'partial', pri: 'P1', page: 'inbox', target: 'Composer Toolbar' },
  { id: 41, sec: '§3', name: 'Snippets / canned replies (/trigger, variables, attachments, topic categories; 4 seeded Saved Replies already included)', status: 'partial', pri: 'P1', page: 'inbox', target: 'Snippets Popover' },
  { id: 42, sec: '§3', name: 'Online status (enabled / offline / away) + pause auto-assignment while away (status exists, linkage incomplete)', status: 'partial', pri: 'P2', page: 'inbox', target: 'Agent Status' },
  { id: 43, sec: '§3', name: 'Conversation timeline system event rows', status: 'missing', pri: 'P2', page: 'inbox', target: 'Timeline Events' },
  { id: 44, sec: '§3', name: 'Display assignee in list rows', status: 'missing', pri: 'P1', page: 'inbox', target: 'Conversation Row' },

  // §4 Contacts (11)
  { id: 45, sec: '§4', name: 'Contact list + complete fields', status: 'live', pri: '—', page: 'contacts', target: 'Directory Table' },
  { id: 46, sec: '§4', name: 'Custom field management (Name / Field ID / type / visibility)', status: 'partial', pri: 'P1', page: 'contacts', target: 'Custom Fields Tab' },
  { id: 47, sec: '§4', name: 'Contact attributes (for rules / broadcast segmentation; 21 seeded attributes included)', status: 'partial', pri: 'P1', page: 'contacts', target: 'Attributes (21)' },
  { id: 48, sec: '§4', name: 'Tag management', status: 'live', pri: '—', page: 'contacts', target: 'Tags & Lifecycle' },
  { id: 49, sec: '§4', name: 'Segments (default segments + custom conditions; currently chip-based)', status: 'partial', pri: 'P2', page: 'contacts', target: 'Segments Builder' },
  { id: 50, sec: '§4', name: 'Import contacts from CSV (20MB / 200,000-row limit + mapping flow)', status: 'missing', pri: 'P2', page: 'contacts', target: 'CSV Import Modal' },
  { id: 51, sec: '§4', name: 'Export contacts', status: 'live', pri: '—', page: 'contacts', target: 'Export CSV' },
  { id: 52, sec: '§4', name: 'Merge contacts', status: 'live', pri: '—', page: 'contacts', target: 'Merge Drawer' },
  { id: 53, sec: '§4', name: 'Custom lifecycle stages (add stages / Lost stage) ★ 7 seeded stages live; settings management UI incomplete', status: 'partial', pri: 'P2', page: 'contacts', target: 'Lifecycle Manager' },
  { id: 54, sec: '§4', name: 'Block Contact', status: 'missing', pri: 'P3', page: 'contacts', target: 'Block Action' },
  { id: 55, sec: '§4', name: 'CRM registry (registrant + survey profile + email follow-up)', status: 'missing', pri: 'P1', page: 'contacts', target: 'CRM Tab' },

  // §5 Templates (10) - included in Broadcasts (D-07)
  { id: 56, sec: '§5', name: 'Create standard template (title / body / footer / buttons, with limits)', status: 'live', pri: '—', page: 'broadcasts', target: 'Templates Section' },
  { id: 57, sec: '§5', name: 'Catalog template format', status: 'missing', pri: 'P2', page: 'broadcasts', target: 'Catalog Template' },
  { id: 58, sec: '§5', name: 'Carousel template format (cards 0/5)', status: 'missing', pri: 'P2', page: 'broadcasts', target: 'Carousel Template' },
  { id: 59, sec: '§5', name: 'Limited-offer template format (promo code / timezone / click tracking)', status: 'missing', pri: 'P2', page: 'broadcasts', target: 'Limited Offer Template' },
  { id: 60, sec: '§5', name: 'Template editor + high-fidelity phone preview (picker exists; editor preview not yet high fidelity)', status: 'partial', pri: 'P1', page: 'broadcasts', target: 'Phone Preview' },
  { id: 61, sec: '§5', name: 'Variable system (named + positional)', status: 'partial', pri: 'P1', page: 'broadcasts', target: 'Variables Picker' },
  { id: 62, sec: '§5', name: 'Template AI enhancement (show credit deduction before click)', status: 'missing', pri: 'P2', page: 'broadcasts', target: 'AI Enhance' },
  { id: 63, sec: '§5', name: 'Seeded template pack (included on account creation) ★ 15 templates live', status: 'live', pri: 'P1', page: 'broadcasts', target: 'Seeded 15 Templates' },
  { id: 64, sec: '§5', name: 'Template library (scene / script marketplace)', status: 'missing', pri: 'P1', page: 'broadcasts', target: 'Script Library' },
  { id: 65, sec: '§5', name: 'Interactive button messages (button limits / complete types)', status: 'missing', pri: 'P1', page: 'broadcasts', target: 'Interactive Buttons' },

  // §6 Broadcasts (10)
  { id: 66, sec: '§6', name: 'Create / schedule / status flow for Broadcast', status: 'live', pri: '—', page: 'broadcasts', target: 'List / Calendar / Edit' },
  { id: 67, sec: '§6', name: 'Audience segmentation (segment / tags / attributes; advanced filtering in progress)', status: 'partial', pri: 'P1', page: 'broadcasts', target: 'Edit Audience' },
  { id: 68, sec: '§6', name: 'Three-step first-send guide (add yourself as test contact -> review template -> send test)', status: 'missing', pri: 'P1', page: 'broadcasts', target: 'First-Send Guide' },
  { id: 69, sec: '§6', name: 'Test Broadcast (even trial accounts can test)', status: 'missing', pri: 'P1', page: 'broadcasts', target: 'Send Test Modal' },
  { id: 70, sec: '§6', name: 'Sending pace (Gradual)', status: 'missing', pri: 'P2', page: 'broadcasts', target: 'Broadcast Pace' },
  { id: 71, sec: '§6', name: 'Per-recipient delivery report', status: 'live', pri: '—', page: 'broadcasts', target: 'Record Drawer' },
  { id: 72, sec: '§6', name: 'Opt-out handling (STOP / unsubscribe attribute)', status: 'live', pri: '—', page: 'broadcasts', target: 'Opt-out Guard' },
  { id: 73, sec: '§6', name: 'Broadcast analytics (by channel / tag)', status: 'partial', pri: 'P2', page: 'analytics', target: 'Broadcast Report' },
  { id: 161, sec: '§6', name: 'Retargeting (re-engage audiences that viewed / interacted / did not purchase)', status: 'missing', pri: 'P1', page: 'broadcasts', target: 'Retarget Action' },
  { id: 162, sec: '§6', name: 'Cart abandonment tracking (browse without purchase -> event -> segment / follow-up; depends on event source)', status: 'missing', pri: 'P2', page: 'broadcasts', target: 'Browse Abandonment' },

  // §7 Flow Builder / Automation (12)
  { id: 74, sec: '§7', name: 'Keyword rules (fuzzy / exact / contains + threshold)', status: 'live', pri: '—', page: 'workflows', target: 'Automation Rules' },
  { id: 75, sec: '§7', name: 'AI intent matching filter (show credit cost + confidence threshold + highest match only)', status: 'missing', pri: 'P2', page: 'workflows', target: 'AI Intent Rule' },
  { id: 76, sec: '§7', name: 'Time / business-hours filter + automatic routing', status: 'partial', pri: 'P1', page: 'workflows', target: 'Hours Routing' },
  { id: 77, sec: '§7', name: 'Built-in rules (Welcome / OOO / Unsubscribe)', status: 'partial', pri: 'P1', page: 'workflows', target: 'Built-in Rules' },
  { id: 78, sec: '§7', name: 'Drag-to-reorder rules by priority', status: 'missing', pri: 'P2', page: 'workflows', target: 'Priority Reorder' },
  { id: 79, sec: '§7', name: 'Visual Workflow Builder (canvas; capacity indicator supports 200 steps)', status: 'missing', pri: 'P2', page: 'workflows', target: 'Visual Canvas' },
  { id: 80, sec: '§7', name: 'Workflow step catalog (19 steps: Assign / Branch / Wait / HTTP…)', status: 'missing', pri: 'P2', page: 'workflows', target: '19-Step Catalog' },
  { id: 81, sec: '§7', name: 'Workflow template library (37 ready workflows)', status: 'missing', pri: 'P2', page: 'workflows', target: '37 Templates' },
  { id: 82, sec: '§7', name: 'Chatbot builder (nodes / version history / logs)', status: 'missing', pri: 'P2', page: 'workflows', target: 'Chatbot Builder' },
  { id: 83, sec: '§7', name: 'HTTP Request step / trigger (engine has webhook action; builder node does not)', status: 'partial', pri: 'P3', page: 'workflows', target: 'HTTP Step' },
  { id: 84, sec: '§7', name: 'Default instruction page (message rules + behavior toggles; settings exist, UI is hard to use)', status: 'partial', pri: 'P1', page: 'workflows', target: 'Default Rules' },
  { id: 85, sec: '§7', name: 'Business-hours editor (daily / multiple periods / holiday mode)', status: 'partial', pri: 'P1', page: 'workflows', target: 'Business Hours' },

  // §8 AI Chatbot (25)
  { id: 86, sec: '§8', name: 'AI Agent core (role / personality / support scope) ★ core and built-in skills exist; real LLM not connected', status: 'partial', pri: 'P1', page: 'ai', target: 'Agent Cards' },
  { id: 87, sec: '§8', name: 'Instructions structure (sections + guidance + character limit)', status: 'missing', pri: 'P1', page: 'ai', target: 'Instructions Tab' },
  { id: 88, sec: '§8', name: 'Prompt templates (full segments for insertion; AI content seed not connected, not considered available)', status: 'missing', pri: 'P1', page: 'ai', target: 'Prompt Templates' },
  { id: 89, sec: '§8', name: 'Optimize (AI rewrites instructions with before/after comparison)', status: 'missing', pri: 'P2', page: 'ai', target: 'Optimize Diff' },
  { id: 90, sec: '§8', name: 'KB source system ★ document upload live; link / sitemap / resync not available', status: 'partial', pri: 'P1', page: 'ai', target: 'KB Sources' },
  { id: 91, sec: '§8', name: 'KB source priority + fallback rules', status: 'missing', pri: 'P1', page: 'ai', target: 'KB Priority' },
  { id: 92, sec: '§8', name: 'AI Skills (skill cards + plain-language rules; content seed not connected)', status: 'missing', pri: 'P1', page: 'ai', target: 'AI Skills Tab' },
  { id: 93, sec: '§8', name: 'Suggested skills (starter suggestions for a new agent)', status: 'missing', pri: 'P1', page: 'ai', target: 'Suggested Skills' },
  { id: 94, sec: '§8', name: 'Test panel (try now + source badge + Reset)', status: 'missing', pri: 'P1', page: 'ai', target: 'Test Panel' },
  { id: 95, sec: '§8', name: 'Review gate (AI check + suggested fixes + Apply button)', status: 'missing', pri: 'P2', page: 'ai', target: 'Review Panel' },
  { id: 96, sec: '§8', name: 'Publish flow + status', status: 'missing', pri: 'P1', page: 'ai', target: 'Publish Modal' },
  { id: 97, sec: '§8', name: 'Default AI Agent (auto-assigned to new conversations + workflow collision warning)', status: 'missing', pri: 'P2', page: 'ai', target: 'Default Agent Banner' },
  { id: 98, sec: '§8', name: 'Waiting time before reply (wait until customer finishes before responding)', status: 'missing', pri: 'P2', page: 'ai', target: 'Capability Summary' },
  { id: 99, sec: '§8', name: 'AI Assist draft reply', status: 'missing', pri: 'P2', page: 'inbox', target: 'AI Assist Modal' },
  { id: 100, sec: '§8', name: 'AI Prompts (Tone / Translate / Spelling / Simplify + custom)', status: 'missing', pri: 'P2', page: 'ai', target: 'AI Capabilities' },
  { id: 101, sec: '§8', name: 'Conversation summary / handover summary', status: 'missing', pri: 'P2', page: 'inbox', target: 'Summarize Modal' },
  { id: 102, sec: '§8', name: 'AI translation', status: 'missing', pri: 'P3', page: 'ai', target: 'AI Capabilities' },
  { id: 103, sec: '§8', name: 'CX rating (1–5 + write score back to CRM for segmentation)', status: 'missing', pri: 'P2', page: 'ai', target: 'AI Capabilities' },
  { id: 104, sec: '§8', name: 'Sentiment analysis on close (included in Reports)', status: 'missing', pri: 'P2', page: 'ai', target: 'AI Capabilities' },
  { id: 105, sec: '§8', name: 'Voice AI / call transcription + summary + sentiment', status: 'missing', pri: 'P3', page: 'calls-ads', target: 'Voice AI Panel' },
  { id: 106, sec: '§8', name: 'Ask AI about data (natural-language dashboard queries)', status: 'missing', pri: 'P3', page: 'analytics', target: 'Ask AI Bar' },
  { id: 107, sec: '§8', name: 'AI credit system + usage page (credit ledger designed, not exposed in AI area)', status: 'partial', pri: 'P1', page: 'ai', target: 'Credits Usage' },
  { id: 108, sec: '§8', name: 'Per-item AI cost indicator (show how many credits before clicking)', status: 'missing', pri: 'P1', page: 'ai', target: 'Cost Badges' },
  { id: 109, sec: '§8', name: 'BYOK / Bring Your Own AI (design finalized, not built)', status: 'missing', pri: 'P2', page: 'ai', target: 'BYOK Settings' },
  { id: 110, sec: '§8', name: 'MCP connection (allow external AI tools to connect)', status: 'missing', pri: 'P3', page: 'ai', target: 'MCP Connector' },

  // §9 Analytics・Report (14)
  { id: 111, sec: '§9', name: 'Dashboard overview KPIs', status: 'partial', pri: 'P1', page: 'analytics', target: 'Report 1 KPI' },
  { id: 112, sec: '§9', name: 'Agent performance (first response / resolution time + buckets)', status: 'missing', pri: 'P2', page: 'analytics', target: 'Report 2 Performance' },
  { id: 113, sec: '§9', name: 'Message insights (direction x category x delivery status)', status: 'missing', pri: 'P2', page: 'analytics', target: 'Report 3 Messages' },
  { id: 114, sec: '§9', name: 'Sales / Lifecycle report', status: 'missing', pri: 'P2', page: 'analytics', target: 'Report 4 Lifecycle' },
  { id: 115, sec: '§9', name: 'Call report', status: 'missing', pri: 'P3', page: 'analytics', target: 'Report 5 Calls' },
  { id: 116, sec: '§9', name: 'Automation execution log (each action success / failure / skipped)', status: 'partial', pri: 'P2', page: 'analytics', target: 'Report 6 Automation' },
  { id: 117, sec: '§9', name: 'Bot / Agent analytics (node reach / abandonment / version)', status: 'missing', pri: 'P3', page: 'analytics', target: 'Report 7 Bot/Agent' },
  { id: 118, sec: '§9', name: 'CX insights (topic insights + AI improvement summary in agent weekly reports; internal use)', status: 'missing', pri: 'P2', page: 'analytics', target: 'Report 8 CX' },
  { id: 119, sec: '§9', name: 'Leaderboard (top 10 agents / team)', status: 'missing', pri: 'P3', page: 'analytics', target: 'Report 9 Leaderboard' },
  { id: 120, sec: '§9', name: 'Broadcast report', status: 'partial', pri: 'P2', page: 'analytics', target: 'Report 10 Broadcast' },
  { id: 121, sec: '§9', name: 'Example-dashboard toggle (sample data preview)', status: 'missing', pri: 'P2', page: 'analytics', target: 'Sample Toggle' },
  { id: 122, sec: '§9', name: 'Download / export per card + previous-period comparison', status: 'missing', pri: 'P2', page: 'analytics', target: 'Download & Compare' },
  { id: 163, sec: '§9', name: 'CAPI / ROAS tracking report (ad attribution + performance report)', status: 'missing', pri: 'P2', page: 'analytics', target: 'Report 11 CAPI/ROAS' },
  { id: 165, sec: '§9', name: 'Workspace weekly email (Weekly Recap for merchants; separate from internal #118 weekly report)', status: 'missing', pri: 'P2', page: 'analytics', target: 'Weekly Recap Modal' },

  // §10 Catalog / Ecommerce (6)
  { id: 123, sec: '§10', name: 'Product catalog (collection / sync)', status: 'missing', pri: 'P3', page: 'catalog', target: 'Products Tab' },
  { id: 124, sec: '§10', name: 'Order list (filter / export)', status: 'missing', pri: 'P3', page: 'catalog', target: 'Orders Tab' },
  { id: 125, sec: '§10', name: 'Checkout / payment gateway integration', status: 'missing', pri: 'P3', page: 'catalog', target: 'Checkout Gateways' },
  { id: 126, sec: '§10', name: 'Shopify integration', status: 'missing', pri: 'P3', page: 'catalog', target: 'Store Integrations' },
  { id: 127, sec: '§10', name: 'WooCommerce integration', status: 'missing', pri: 'P3', page: 'catalog', target: 'Store Integrations' },
  { id: 128, sec: '§10', name: 'Send product cards / payment links from conversation in one click', status: 'missing', pri: 'P3', page: 'catalog', target: 'In-chat Card Preview' },

  // §11 Settings / Administration / Developer (15)
  { id: 129, sec: '§11', name: 'User management + invitations (multi-role selection)', status: 'live', pri: '—', page: 'settings', target: 'Users & Invites' },
  { id: 130, sec: '§11', name: 'Role system (fine-grained roles / restrictions; currently 3 roles)', status: 'partial', pri: 'P2', page: 'settings', target: 'Roles Matrix' },
  { id: 131, sec: '§11', name: 'Team management (teams as shared units / assignment units)', status: 'partial', pri: 'P2', page: 'settings', target: 'Teams' },
  { id: 132, sec: '§11', name: 'Notification matrix (event x desktop x sound)', status: 'missing', pri: 'P2', page: 'settings', target: 'Notifications' },
  { id: 133, sec: '§11', name: 'Profile / change password / interface language', status: 'partial', pri: 'P3', page: 'settings', target: 'Profile' },
  { id: 134, sec: '§11', name: 'API key management (one-time display / revoke / expiry / scopes)', status: 'missing', pri: 'P3', page: 'settings', target: 'Developer API Keys' },
  { id: 135, sec: '§11', name: 'API Reference (endpoint catalog)', status: 'missing', pri: 'P3', page: 'settings', target: 'API Reference' },
  { id: 136, sec: '§11', name: 'Webhooks (event catalog + delivery log; inbound exists, outbound not complete)', status: 'partial', pri: 'P3', page: 'settings', target: 'Webhooks & Log' },
  { id: 137, sec: '§11', name: 'Integrations catalog (target 8: Shopify / FB / Google Sheet / Woo / WhatsApp Shop / Make / Zendesk / Salesforce)', status: 'missing', pri: 'P3', page: 'settings', target: 'Integrations (8)' },
  { id: 138, sec: '§11', name: 'Growth Widgets (website chat button / QR)', status: 'missing', pri: 'P3', page: 'settings', target: 'Growth Widgets' },
  { id: 139, sec: '§11', name: 'Data export (select data types + asynchronous notification)', status: 'partial', pri: 'P2', page: 'settings', target: 'Data Export' },
  { id: 140, sec: '§11', name: 'Files library (shared by messages / broadcasts)', status: 'partial', pri: 'P2', page: 'settings', target: 'Files Library' },
  { id: 141, sec: '§11', name: 'Security: 2FA ★020 implemented (MFA TOTP enabled)', status: 'live', pri: 'P2', page: 'settings', target: 'Security 2FA' },
  { id: 142, sec: '§11', name: 'Security: SSO / phone and email masking / malware scanning', status: 'missing', pri: 'P3', page: 'settings', target: 'Security Controls' },
  { id: 164, sec: '§11', name: 'Login as (Admin Impersonation with audit / banner / restrictions) ★ implemented live', status: 'live', pri: 'P1', page: 'settings', target: 'Admin Login As' },

  // §12 Learning / Content / Public Site (12)
  { id: 143, sec: '§12', name: 'Empty-state guidance (teach where to start in an empty inbox)', status: 'missing', pri: 'P1', page: 'academy', target: 'Empty States' },
  { id: 144, sec: '§12', name: 'Onboarding banner / tutorial modal', status: 'missing', pri: 'P1', page: 'academy', target: 'Coachmarks' },
  { id: 145, sec: '§12', name: 'Academy / courses (interactive demo courses)', status: 'missing', pri: 'P3', page: 'academy', target: 'Demo Courses' },
  { id: 146, sec: '§12', name: 'Support widget (AI answer + handoff to a human)', status: 'missing', pri: 'P3', page: 'academy', target: 'Support Widget' },
  { id: 147, sec: '§12', name: 'Gamified unlock modal', status: 'missing', pri: 'P3', page: 'academy', target: 'Unlock Modal' },
  { id: 148, sec: '§12', name: 'Public-site homepage (currently Coming soon)', status: 'partial', pri: 'P1', page: 'public', target: 'Hero Landing' },
  { id: 149, sec: '§12', name: 'Public pricing page (plan table + add-on real prices)', status: 'missing', pri: 'P1', page: 'public', target: 'Pricing (Pending)' },
  { id: 150, sec: '§12', name: 'Compare plans full table (feature x plan matrix)', status: 'missing', pri: 'P1', page: 'public', target: 'Compare Plans' },
  { id: 151, sec: '§12', name: 'FAQ', status: 'missing', pri: 'P1', page: 'public', target: 'FAQ Accordion' },
  { id: 152, sec: '§12', name: 'Free tools (broadcast score / QR / chat link / AI ROI calculator, etc.)', status: 'missing', pri: 'P3', page: 'public', target: 'Free Tools' },
  { id: 153, sec: '§12', name: 'Competitor comparison page', status: 'missing', pri: 'P3', page: 'public', target: 'Competitor Compare' },
  { id: 154, sec: '§12', name: 'Product mega-menu / integration wall / infrastructure metrics', status: 'missing', pri: 'P2', page: 'public', target: 'Mega-menu & Wall' },

  // §13 Calls / Ads (6)
  { id: 155, sec: '§13', name: 'WhatsApp calling (incoming / outgoing / recording / download)', status: 'missing', pri: 'P3', page: 'calls-ads', target: 'WA Calls' },
  { id: 156, sec: '§13', name: 'Call pricing calculator', status: 'missing', pri: 'P3', page: 'calls-ads', target: 'Call Calculator' },
  { id: 157, sec: '§13', name: 'Automatic missed-call follow-up (workflow template)', status: 'missing', pri: 'P3', page: 'calls-ads', target: 'Missed Call WF' },
  { id: 158, sec: '§13', name: 'Click-to-WhatsApp ad management', status: 'missing', pri: 'P3', page: 'calls-ads', target: 'CTWA Ads' },
  { id: 159, sec: '§13', name: 'TikTok ads + lead reporting', status: 'missing', pri: 'P3', page: 'calls-ads', target: 'TikTok Ads' },
  { id: 160, sec: '§13', name: 'Conversions API event reporting', status: 'missing', pri: 'P3', page: 'calls-ads', target: 'CAPI Events' }
];

// Guided flow (Onboarding 10 + Daily 13)
window.CRFX_FLOW_STEPS = [
  // Part 1: Onboarding (1–10)
  { step: 1, phase: 'Onboarding', label: 'Create an account', cat: '①', status: 'partial', sys: 'Workspace creation is admin-assisted. Self-service registration and MFA setup are pending.', page: 'auth', sub: 'signup' },
  { step: 2, phase: 'Onboarding', label: 'Set up a workspace', cat: '②', sys: 'An admin creates the workspace and assigns an owner. Starter settings are seeded.', page: 'settings', sub: 'org' },
  { step: 3, phase: 'Onboarding', label: 'Connect a WhatsApp number', cat: '①', sys: 'One number per workspace. Embedded signup is pending; setup is currently assisted.', page: 'channels', sub: 'whatsapp' },
  { step: 4, phase: 'Onboarding', label: 'Choose your industry', cat: '③', sys: 'Industry presets and an auto-generated demo bot are pending.', page: 'onboarding', sub: 'survey' },
  { step: 5, phase: 'Onboarding', label: 'Start with the included setup', cat: '②', sys: 'Seeded: 15 templates, 7 lifecycle stages, 7 labels, 4 saved replies, and 21 attributes.', page: 'contacts', sub: 'fields' },
  { step: 6, phase: 'Onboarding', label: 'Invite a teammate', cat: '①', sys: 'Invite, redemption, email verification, and resend are available.', page: 'settings', sub: 'users' },
  { step: 7, phase: 'Onboarding', label: 'Add knowledge sources', cat: '①', sys: 'File uploads are available. Website crawling, sitemap sync, and resync are pending.', page: 'ai', sub: 'kb' },
  { step: 8, phase: 'Onboarding', label: 'Set your AI tone and boundaries', cat: '③', sys: 'Guided setup and bring-your-own-key configuration are pending.', page: 'ai', sub: 'create' },
  { step: 9, phase: 'Onboarding', label: 'Send your first broadcast', cat: '①', sys: 'Broadcasts are available. Seeded templates may require approval in your WABA.', page: 'broadcasts', sub: 'edit' },
  { step: 10, phase: 'Onboarding', label: 'Work from Inbox and review reports', cat: '②', sys: 'Inbox, Contacts, and Broadcasts are available. Some reports and the weekly recap are pending.', page: 'dashboard', sub: 'done' },
  // Part 2: Daily (11–23)
  { step: 11, phase: 'Daily', label: 'Review yesterday’s performance', cat: '②', sys: 'Core KPIs are available. The unreplied summary and automated daily recap are pending.', page: 'dashboard', sub: 'done' },
  { step: 12, phase: 'Daily', label: 'Reply to customers', cat: '①', sys: 'Four saved replies are seeded. Automated AI replies and escalation triggers are pending.', page: 'inbox', sub: 'all' },
  { step: 13, phase: 'Daily', label: 'Assign conversations', cat: '①', sys: 'Assign, resolve, and reopen actions are available.', page: 'inbox', sub: 'assign' },
  { step: 14, phase: 'Daily', label: 'Advance leads through their lifecycle', cat: '①', sys: 'Lifecycle stages can be reviewed and updated manually. Order-triggered automation is pending.', page: 'inbox', sub: 'lifecycle' },
  { step: 15, phase: 'Daily', label: 'Run follow-up automation', cat: '②', sys: 'Interaction and idle follow-ups are available. Purchase detection requires an order event source.', page: 'workflows', sub: 'rules' },
  { step: 16, phase: 'Daily', label: 'Schedule a broadcast', cat: '①', sys: 'Broadcast sending and reply tracking are available. Per-contact reporting is partial.', page: 'broadcasts', sub: 'list' },
  { step: 17, phase: 'Daily', label: 'Review open conversations and after-hours rules', cat: '①', sys: 'Open conversations are retained. The after-hours template is seeded; automatic activation is pending.', page: 'workflows', sub: 'hours' },
  { step: 18, phase: 'Daily', label: 'Review weekly performance', cat: '②', sys: 'Dashboard KPIs and case reports are available. Team performance and weekly digest are pending.', page: 'analytics', sub: 'performance' },
  { step: 19, phase: 'Daily', label: 'Collect CSAT after resolution', cat: '③', sys: 'Survey delivery and score collection are pending. No sample scores are shown.', page: 'contacts', sub: 'list' },
  { step: 20, phase: 'Daily', label: 'Review customers with orders', cat: '③', status: 'missing', sys: 'Ordered-customer CRM view uses clearly labeled mock data; API integration is pending.', page: 'contacts', sub: 'customers-ordered' },
  { step: 21, phase: 'Daily', label: 'Review a customer’s order history', cat: '③', status: 'missing', sys: 'Recent orders are available in the CRM workspace using mock data.', page: 'contacts', sub: 'customers-ordered' },
  { step: 22, phase: 'Daily', label: 'Look up an order', cat: '③', status: 'missing', sys: 'Order search and detail views use mock data; the order API is pending.', page: 'contacts', sub: 'order-lookup' },
  { step: 23, phase: 'Daily', label: 'Browse the product catalog', cat: '③', status: 'missing', sys: 'Catalog navigation is available; product data integration is pending.', page: 'catalog', sub: 'products' }
];

// Shared Domain Seed Data (Sample / Mockup Data)
window.CRFX_SEED = {
  lifecycles: ['New Lead', 'Qualified', 'Hot Lead', 'Payment', 'Customer', 'Repeat', 'Cold Lead'],
  labels: ['vip', 'hk-retail', 'livefire-test', 'qa-test', 'promo-dec', 'follow-up', 'wholesale'],
  crmOrders: [
    {
      id: 'ord-20481', orderId: 'CRFX-20481', contactId: '612259950', customerName: 'Samuel Lai',
      customerEmail: 'samuel.lai@crufex.com', phone: '+852 9021 4507', channel: 'Instagram',
      placedAt: '2026-12-28T14:12:00+08:00', status: 'Shipped', total: 1240, currency: 'HKD',
      payment: 'Paid · Card', fulfillment: 'Shipped', eta: 'Dec 31, 2026', trackingNumber: 'SF123456789HK',
      items: [{ sku: 'ST-204', name: 'Studio Starter Kit', quantity: 1, unitPrice: 1240 }],
      timeline: [
        { at: 'Dec 28, 2026 · 2:12 PM', label: 'Order placed', detail: 'Order received from Instagram.' },
        { at: 'Dec 28, 2026 · 2:18 PM', label: 'Payment confirmed', detail: 'Card payment captured.' },
        { at: 'Dec 29, 2026 · 10:30 AM', label: 'Shipped', detail: 'Tracking: SF123456789HK.' }
      ]
    },
    {
      id: 'ord-20476', orderId: 'CRFX-20476', contactId: '612259950', customerName: 'Samuel Lai',
      customerEmail: 'samuel.lai@crufex.com', phone: '+852 9021 4507', channel: 'WhatsApp',
      placedAt: '2026-12-24T11:05:00+08:00', status: 'Processing', total: 860, currency: 'HKD',
      payment: 'Paid · FPS', fulfillment: 'Processing', eta: 'Jan 2, 2027', trackingNumber: '',
      items: [{ sku: 'AC-118', name: 'Travel Organizer', quantity: 2, unitPrice: 430 }],
      timeline: [
        { at: 'Dec 24, 2026 · 11:05 AM', label: 'Order placed', detail: 'Order received from WhatsApp.' },
        { at: 'Dec 24, 2026 · 11:17 AM', label: 'Payment confirmed', detail: 'FPS payment verified.' },
        { at: 'Dec 25, 2026 · 9:40 AM', label: 'Processing', detail: 'Items are being prepared.' }
      ]
    },
    {
      id: 'ord-20412', orderId: 'CRFX-20412', contactId: '612259950', customerName: 'Samuel Lai',
      customerEmail: 'samuel.lai@crufex.com', phone: '+852 9021 4507', channel: 'WhatsApp',
      placedAt: '2026-12-10T16:42:00+08:00', status: 'Delivered', total: 520, currency: 'HKD',
      payment: 'Paid · Card', fulfillment: 'Delivered', eta: 'Dec 13, 2026', trackingNumber: 'SF123456780HK',
      items: [{ sku: 'AC-102', name: 'Daily Carry Pouch', quantity: 1, unitPrice: 520 }],
      timeline: [
        { at: 'Dec 10, 2026 · 4:42 PM', label: 'Order placed', detail: 'Order received from WhatsApp.' },
        { at: 'Dec 11, 2026 · 1:20 PM', label: 'Shipped', detail: 'Tracking: SF123456780HK.' },
        { at: 'Dec 13, 2026 · 3:05 PM', label: 'Delivered', detail: 'Delivery confirmed.' }
      ]
    },
    {
      id: 'ord-20398', orderId: 'CRFX-20398', contactId: '612259944', customerName: 'Samuel Miu',
      customerEmail: 'samuel.lai@crufex.com', phone: '+852 9730 6513', channel: 'WhatsApp',
      placedAt: '2026-12-06T09:30:00+08:00', status: 'Pending', total: 430, currency: 'HKD',
      payment: 'Awaiting payment', fulfillment: 'Unfulfilled', eta: 'Pending payment', trackingNumber: '',
      items: [{ sku: 'AC-118', name: 'Travel Organizer', quantity: 1, unitPrice: 430 }],
      timeline: [
        { at: 'Dec 6, 2026 · 9:30 AM', label: 'Order placed', detail: 'Order received from WhatsApp.' },
        { at: 'Dec 6, 2026 · 9:30 AM', label: 'Awaiting payment', detail: 'Payment confirmation is pending.' }
      ]
    }
  ],
  savedReplies: [
    { id: 'sr1', topic: 'Shipping', shortcut: '/ship', title: 'HK Shipping ETA', text: 'Thanks for reaching out to CruFex! We ship across Hong Kong via courier within 1–2 business days.' },
    { id: 'sr2', topic: 'Hours', shortcut: '/hours', title: 'Tsim Sha Tsui Pickup', text: 'Weekend pickup is available Sat–Sun, 11:00–20:00 at our Tsim Sha Tsui studio.' },
    { id: 'sr3', topic: 'Payment', shortcut: '/fps', title: 'FPS Verification', text: 'We have received your FPS reference. Our team is verifying payment and will confirm dispatch shortly.' },
    { id: 'sr4', topic: 'Support', shortcut: '/handoff', title: 'Escalate to Specialist', text: 'Let me loop in a specialist from our HK team to assist you directly.' }
  ],
  defaultAttributes: [
    { id: 'first_name', label: 'First Name', type: 'Text', visible: true, core: true },
    { id: 'last_name', label: 'Last Name', type: 'Text', visible: true, core: true },
    { id: 'phone', label: 'Phone Number', type: 'Phone', visible: true, core: true },
    { id: 'email', label: 'Email Address', type: 'Email', visible: true, core: true },
    { id: 'language', label: 'Language', type: 'Select', visible: true, core: true },
    { id: 'country', label: 'Country', type: 'Text', visible: true, core: true },
    { id: 'lifecycle', label: 'Lifecycle Stage', type: 'Select', visible: true, core: true },
    { id: 'assignee', label: 'Assignee', type: 'User', visible: true, core: true },
    { id: 'tags', label: 'Labels / Tags', type: 'Multi-select', visible: true, core: true },
    { id: 'opt_in_wa', label: 'WhatsApp Opt-in', type: 'Boolean', visible: true, core: true },
    { id: 'opt_out_stop', label: 'STOP Unsubscribed', type: 'Boolean', visible: true, core: true },
    { id: 'source_channel', label: 'Source Channel', type: 'Text', visible: true, core: true },
    { id: 'lead_source', label: 'Lead Source', type: 'Text', visible: true, core: false },
    { id: 'company_name', label: 'Company Name', type: 'Text', visible: true, core: false },
    { id: 'industry', label: 'Industry', type: 'Select', visible: false, core: false },
    { id: 'team_size', label: 'Team Size', type: 'Select', visible: false, core: false },
    { id: 'last_campaign', label: 'Last Broadcast', type: 'Text', visible: true, core: false },
    { id: 'last_active_at', label: 'Last Active', type: 'Datetime', visible: true, core: false },
    { id: 'utm_campaign', label: 'UTM Campaign', type: 'Text', visible: false, core: false },
    { id: 'cx_score', label: 'CX Score (1–5)', type: 'Number', visible: false, core: false },
    { id: 'preferred_branch', label: 'Preferred Branch', type: 'Text', visible: true, core: false }
  ],
  templates15: [
    { id: 't1', name: 'welcome_new_lead', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: 'Hi {{1}}, thanks for contacting CruFex! How can we help?', footer: 'CRFX WP Console', buttons: ['Explore products', 'Talk to an agent'] },
    { id: 't2', name: 'order_delivered_hk', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'en', body: 'Your order {{1}} has been delivered. Thank you for shopping with us!', footer: 'Reply HELP for support', buttons: ['Track Order'] },
    { id: 't3', name: 'dec_vip_promo', cat: 'Marketing', type: 'Limited Offer', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: 'Dear member {{1}}, your year-end offer code {{2}} is active for a limited time!', footer: 'Reply STOP to unsubscribe', buttons: ['View now', 'Promo code'] },
    { id: 't4', name: 'fps_payment_reminder', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: 'Hi {{1}}, a reminder that order {{2}} is awaiting FPS payment verification.', footer: 'CruFex HK', buttons: ['Payment sent', 'Need help'] },
    { id: 't5', name: 'pickup_ready_tst', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: 'Your order {{1}} is ready for pickup at our Tsim Sha Tsui store from 11:00–20:00.', footer: 'CRFX Retail', buttons: ['View address'] },
    { id: 't6', name: 'appointment_confirm', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'en', body: 'Hi {{1}}, your appointment is confirmed for {{2}}.', footer: 'Reply RESCHEDULE to change', buttons: ['Confirm', 'Reschedule'] },
    { id: 't7', name: 'followup_idle_button', cat: 'Marketing', type: 'Interactive', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: 'We saw you view the product details. Would you like to book a trial or ask for a quote?', footer: 'Reply STOP to unsubscribe', buttons: ['Book a trial', 'Ask for a quote'] },
    { id: 't8', name: 'out_of_hours_notice', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: 'Thanks for your message! We are currently outside business hours and a teammate will reply on the next working day.', footer: 'Business hours 09:30–18:30', buttons: ['Leave a question'] },
    { id: 't9', name: 'qa_db11_retest', cat: 'Utility', type: 'Standard', status: 'Approved (Test)', lang: 'en', body: 'QA verification broadcast {{1}}. Please ignore if received on test device.', footer: 'CRFX QA', buttons: ['OK'] },
    { id: 't10', name: 'new_season_carousel', cat: 'Marketing', type: 'Carousel', status: 'Draft', lang: 'zh_HK', body: 'Discover 5 selected winter arrivals. Swipe left to view the details.', footer: 'Reply STOP to unsubscribe', buttons: ['Browse collection'] },
    { id: 't11', name: 'catalog_highlight', cat: 'Marketing', type: 'Catalog', status: 'Draft', lang: 'zh_HK', body: 'Open the WhatsApp product catalog and shop popular items with one tap.', footer: 'Reply STOP to unsubscribe', buttons: ['Open catalog'] },
    { id: 't12', name: 'winback_30d', cat: 'Marketing', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: 'Long time no see, {{1}}! New arrivals have landed; welcome back to take a look.', footer: 'Reply STOP to unsubscribe', buttons: ['View new arrivals'] },
    { id: 't13', name: 'shipping_delay_update', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'en', body: 'Update: Order {{1}} courier ETA moved to {{2}} due to weather.', footer: 'CRFX Support', buttons: ['Contact Agent'] },
    { id: 't14', name: 'webinar_invite', cat: 'Marketing', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'zh_HK', body: 'You are invited to join {{1}}, our online webinar. Seats are limited.', footer: 'Reply STOP to unsubscribe', buttons: ['Register now'] },
    { id: 't15', name: 'invoice_issued', cat: 'Utility', type: 'Standard', status: 'Seeded (Pending WABA)', lang: 'en', body: 'Invoice {{1}} has been issued for your account.', footer: 'CruFex Billing', buttons: ['View Invoice'] }
  ],
  workflowSteps19: [
    { cat: 'Triggers', name: 'Inbound Message', desc: 'Trigger when message received' },
    { cat: 'Triggers', name: 'Button Reply', desc: 'Trigger on template quick reply' },
    { cat: 'Triggers', name: 'Lifecycle Changed', desc: 'When contact stage moves' },
    { cat: 'Triggers', name: 'Scheduled Time', desc: 'Run daily / cron schedule' },
    { cat: 'Triggers', name: 'Incoming Webhook', desc: 'External HTTP POST trigger' },
    { cat: 'Actions', name: 'Send Message', desc: 'Free-form or snippet reply' },
    { cat: 'Actions', name: 'Send Template', desc: 'Approved WhatsApp template' },
    { cat: 'Actions', name: 'Assign Agent / Team', desc: 'Direct or round-robin assign' },
    { cat: 'Actions', name: 'Update Lifecycle', desc: 'Move contact stage' },
    { cat: 'Actions', name: 'Add / Remove Label', desc: 'Tag contact for segmentation' },
    { cat: 'Actions', name: 'Set Contact Field', desc: 'Write attribute value' },
    { cat: 'Actions', name: 'Add Internal Note', desc: 'Handoff summary note' },
    { cat: 'Actions', name: 'Close Conversation', desc: 'Resolve with closing note' },
    { cat: 'Logic', name: 'Branch / Condition', desc: 'If/else attribute or text check' },
    { cat: 'Logic', name: 'Wait / Delay', desc: 'Pause minutes, hours, or days' },
    { cat: 'Logic', name: 'Business Hours Gate', desc: 'Route in/out of hours' },
    { cat: 'Logic', name: 'AI Intent Classifier', desc: 'Detect intent (credits apply)' },
    { cat: 'Logic', name: 'Trigger AI Agent', desc: 'Hand over to AI Chatbot' },
    { cat: 'Developer', name: 'HTTP Request', desc: 'Call external API endpoint' }
  ],
  workflowTemplates37: [
    'Welcome New Lead', 'Button Follow-up (Idle 2h)', 'Out-of-Hours Auto Reply', 'STOP Unsubscribe Guard',
    'Round-Robin HK Sales', 'VIP Fast-track Routing', 'FPS Payment Check', 'Missed Call Follow-up',
    'Delivery ETA Inquiry', 'Order Status Webhook', 'Warranty Registration', 'Return & Exchange Intake',
    'Booking Reminder 24h', 'Booking Confirmation', 'No-show Re-engagement', 'Lead Qualification 3-Q',
    'Catalog Inquiry Handoff', 'Wholesale Quote Intake', 'Multi-language Route', 'SLA Escalation 15m',
    'Reopen Dormant Lead', 'Post-Delivery Check-in', 'Event Registration', 'Seminar Countdown',
    'Promo Code Redemption', 'Referral Reward Intake', 'Survey Follow-up', 'Negative Sentiment Alert',
    'AI Receptionist Handoff', 'Invoice Reminder 3d', 'Birthday Greeting', 'Store Pickup Ready',
    'Branch Locator Flow', 'Stock Back-in Alert', 'Cart Event (Pending Source)', 'Browse Abandonment (Pending)', 'Weekly Internal Escalation'
  ],
  analyticsReports11: [
    {
      key: 'kpi', idRef: '#111', title: 'Dashboard KPI Summary', status: 'partial',
      desc: 'Workspace top-level volume, open queue, contacts, and broadcast snapshot.',
      cols: ['Metric', 'Current Period', 'Previous Period', 'Delta', 'Source'],
      rows: [
        ['Inbound Messages', '1,482', '1,290', '+14.9%', 'WA Cloud API'],
        ['Outbound Messages', '1,105', '984', '+12.3%', 'Inbox + Broadcast'],
        ['Open Conversations', '10', '14', '-28.6%', 'Inbox Live'],
        ['Unreplied Queue', '4', '6', '-33.3%', 'Inbox Filter'],
        ['Active Contacts', '628', '581', '+8.1%', 'Contacts Model'],
        ['Broadcasts Sent', '12', '9', '+33.3%', 'Broadcast Engine']
      ]
    },
    {
      key: 'performance', idRef: '#112', title: 'Agent Performance', status: 'missing',
      desc: 'First response time (FRT), resolution time, and response-time buckets by teammate.',
      cols: ['Agent', 'Assigned', 'Resolved', 'Median FRT', 'FRT < 5m', 'FRT > 30m'],
      rows: [
        ['Samuel Lai', '42', '39', '3m 18s', '78%', '4%'],
        ['John Lai', '38', '35', '4m 42s', '66%', '8%'],
        ['Mia Chan', '29', '27', '2m 54s', '83%', '3%'],
        ['Unassigned Queue', '4', '0', '—', '—', '—']
      ]
    },
    {
      key: 'messages', idRef: '#113', title: 'Message Insights', status: 'missing',
      desc: 'Cross-tab breakdown by direction, message category, and delivery status.',
      cols: ['Direction', 'Category', 'Queued', 'Sent', 'Delivered', 'Read', 'Failed'],
      rows: [
        ['Outbound', 'Utility Template', '0', '420', '412', '368', '8'],
        ['Outbound', 'Marketing Template', '12', '640', '619', '405', '21'],
        ['Outbound', 'Service (24h Window)', '0', '530', '526', '489', '4'],
        ['Inbound', 'Customer Free-form', '0', '—', '1,482', '—', '0']
      ]
    },
    {
      key: 'lifecycle', idRef: '#114', title: 'Sales & Lifecycle Funnel', status: 'missing',
      desc: 'Stage distribution across the 7 seeded Lifecycle stages (manual transitions).',
      cols: ['Stage', 'Contacts', 'Share', 'Avg Days in Stage', 'Transition Mode'],
      rows: [
        ['New Lead', '194', '30.9%', '1.8d', 'Manual / Rule'],
        ['Qualified', '128', '20.4%', '3.2d', 'Manual'],
        ['Hot Lead', '76', '12.1%', '2.1d', 'Manual'],
        ['Payment', '42', '6.7%', '1.4d', 'Manual'],
        ['Customer', '132', '21.0%', '—', 'Manual'],
        ['Repeat', '38', '6.1%', '—', 'Manual'],
        ['Cold Lead', '18', '2.9%', '14.0d', 'Manual']
      ]
    },
    {
      key: 'calls', idRef: '#115', title: 'Calls Report', status: 'missing',
      desc: 'WhatsApp voice call volume, duration, missed rate, and recording coverage.',
      cols: ['Date', 'Inbound Calls', 'Outbound Calls', 'Missed', 'Avg Duration', 'Recorded'],
      rows: [
        ['2026-12-28', '—', '—', '—', '—', 'Feature not live'],
        ['2026-12-27', '—', '—', '—', '—', 'Enable in Channels'],
        ['2026-12-26', '—', '—', '—', '—', 'Pending WA Voice']
      ]
    },
    {
      key: 'automation', idRef: '#116', title: 'Automation Execution Log', status: 'partial',
      desc: 'Per-action execution trace across rules and follow-up engine triggers.',
      cols: ['Timestamp', 'Rule / Workflow', 'Trigger', 'Action', 'Outcome', 'Latency'],
      rows: [
        ['12-28 10:05', 'Button Follow-up (Idle)', 'Quick Reply + 2h', 'Send Template #t7', 'Succeeded', '420ms'],
        ['12-28 09:42', 'Keyword: FPS', 'Inbound Match', 'Add Note + Assign', 'Succeeded', '190ms'],
        ['12-28 09:15', 'STOP Opt-out Guard', 'Keyword: STOP', 'Set opt_out_stop=true', 'Succeeded', '110ms'],
        ['12-28 08:50', 'Out-of-Hours Route', 'Off-hours Gate', 'Skipped (No armed rule)', 'Skipped', '45ms'],
        ['12-27 21:10', 'QA Webhook Action', 'HTTP POST', 'External Endpoint', 'Failed (504)', '3012ms']
      ]
    },
    {
      key: 'bot', idRef: '#117', title: 'Bot & Agent Flow Analytics', status: 'missing',
      desc: 'Node reach, drop-off points, handoff rate, and version breakdown.',
      cols: ['Node / Version', 'Version', 'Reached', 'Completed', 'Dropped', 'Human Handoff'],
      rows: [
        ['Greeting & Intent Menu', 'v1.4', '310', '289', '21 (6.8%)', '0'],
        ['FAQ KB Lookup', 'v1.4', '214', '166', '18 (8.4%)', '30'],
        ['Pricing Clarification', 'v1.3', '92', '64', '12 (13.0%)', '16'],
        ['Fallback Escalation', 'v1.4', '46', '46', '0 (0.0%)', '46']
      ]
    },
    {
      key: 'cx', idRef: '#118', title: 'CX Insights (Internal Weekly)', status: 'missing',
      desc: 'Topic clustering and internal weekly coaching digest (separate from #165 merchant recap).',
      cols: ['Topic', 'Mentions', 'Sentiment Mix', 'AI Coaching Note', 'Trend'],
      rows: [
        ['Shipping / ETA', '48', 'Pos 62% / Neu 28% / Neg 10%', 'Share courier tracking earlier', '+12%'],
        ['FPS Payment Verification', '31', 'Pos 45% / Neu 42% / Neg 13%', 'Confirm receipt SLA clearly', '+5%'],
        ['Stock & Sizing', '26', 'Pos 70% / Neu 25% / Neg 5%', 'Add stock snippet to /size', '-3%'],
        ['Coexistence Setup', '9', 'Pos 22% / Neu 56% / Neg 22%', 'Point to Meta case SOP', '+9%']
      ]
    },
    {
      key: 'leaderboard', idRef: '#119', title: 'Leaderboard (Top 10 Agents)', status: 'missing',
      desc: 'Rankings across resolved conversations and SLA adherence.',
      cols: ['Rank', 'Agent / Team', 'Resolved', 'SLA Met', 'Reopen Rate', 'CSAT'],
      rows: [
        ['1', 'Mia Chan (HK Support)', '27', '96%', '3.7%', '—'],
        ['2', 'Samuel Lai (Owner)', '39', '92%', '2.6%', '—'],
        ['3', 'John Lai (HK Ops)', '35', '89%', '5.7%', '—']
      ]
    },
    {
      key: 'broadcast', idRef: '#120', title: 'Broadcast Report', status: 'partial',
      desc: 'Channel and label performance across recent broadcast campaigns.',
      cols: ['Campaign', 'Channel', 'Label', 'Recipients', 'Delivered', 'Read', 'Replied', 'Failed'],
      rows: [
        ['QA DB11 retest 20261228', 'WhatsApp', 'qa-test', '12', '10', '8', '2', '2'],
        ['Year-End VIP Preview', 'WhatsApp', 'vip', '240', '231', '174', '38', '9'],
        ['TST Pickup Reminder', 'WhatsApp', 'hk-retail', '86', '84', '71', '19', '2'],
        ['Winter Catalog Teaser', 'WhatsApp', 'promo-dec', '410', '396', '262', '41', '14']
      ]
    },
    {
      key: 'capi', idRef: '#163', title: 'CAPI / ROAS Attribution Report', status: 'missing',
      desc: 'Meta Conversions API event feedback and attributed campaign return.',
      cols: ['Ad Campaign', 'Source', 'Click-to-WA Leads', 'CAPI Events Sent', 'Attributed Spend', 'ROAS'],
      rows: [
        ['HK Holiday CTWA', 'Meta Ads', '128', '94 (Purchase/Lead)', 'Pending', '—'],
        ['TST Studio Lookalike', 'Meta Ads', '64', '48 (Lead)', 'Pending', '—'],
        ['TikTok Promo Form', 'TikTok Ads', '22', '0 (Pending)', 'Pending', '—']
      ]
    }
  ]
};
