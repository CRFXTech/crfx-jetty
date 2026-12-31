const tenants=[
 {id:"ws_koegao",name:"Koegao Workspace",slug:"koegao",owner:"samuel.lai@crufex.com",ownerName:"Samuel Lai",plan:"Growth",status:"Active",used:842.5,quota:1000,credits:12500,warning:2500,seats:14,seatCap:20,tokens:"12.4M",agents:14,channels:3,waba:"+852 3000 1842",tags:["Paid","VIP"],mfa:"Enforced",last:"2 min ago"},
 {id:"ws_crufex",name:"CruFex Limited",slug:"crufex",owner:"ops@crufex.com",ownerName:"Mandy Chan",plan:"Custom",status:"Active",used:624.2,quota:900,credits:8900,warning:2000,seats:28,seatCap:30,tokens:"8.1M",agents:22,channels:4,waba:"+852 3000 2261",tags:["Paid"],mfa:"Enforced",last:"12 min ago"},
 {id:"ws_smlretail",name:"SML Retail HK",slug:"sml-retail-hk",owner:"it@smlretail.hk",ownerName:"Alex Wong",plan:"Starter",status:"Trial",used:72.4,quota:100,seats:4,seatCap:5,credits:1800,warning:500,tokens:"1.2M",agents:4,channels:1,waba:"+852 3000 3384",tags:["Trial"],mfa:"Optional",last:"1 hr ago"},
 {id:"ws_hanson",name:"Hanson Trading Co.",slug:"hanson-trading",owner:"",ownerName:"No owner assigned",plan:"Growth",status:"Suspended",used:108.8,quota:500,credits:220,warning:750,seats:8,seatCap:10,tokens:"2.8M",agents:6,channels:2,waba:"+852 3000 4491",tags:["Paid","At Risk"],mfa:"Enforced",last:"2 days ago"},
 {id:"ws_northstar",name:"Northstar Foods",slug:"northstar-foods",owner:"admin@northstar.hk",ownerName:"Grace Ho",plan:"Starter",status:"Active",used:41.5,quota:100,seats:3,seatCap:5,credits:3250,warning:500,tokens:"0.6M",agents:3,channels:2,waba:"+852 3000 5502",tags:["Paid"],mfa:"Enforced",last:"35 min ago"},
 {id:"ws_internal",name:"CRFX Internal QA",slug:"crfx-internal-qa",owner:"qa@crufex.com",ownerName:"QA Team",plan:"Custom",status:"Active",used:296.1,quota:600,credits:4700,warning:1200,seats:11,seatCap:15,tokens:"4.3M",agents:9,channels:2,waba:"+852 3000 6618",tags:["Internal-Test"],mfa:"Enforced",last:"18 min ago"}
];
const pages={
P01:["Platform Overview","Overview","Platform activity, operational exceptions and announcements."],
P02:["Tenants List","Tenants","Workspace inventory, health placeholders, credit posture and activity."],
P03:["New Tenant Wizard","Tenants","Provision a workspace using the approved tenant-pool billing model."],
P04:["Tenant Overview","Tenant Detail","Workspace summary, status, quick actions and activity timeline."],
P05:["Plan & Lifecycle","Tenant Detail","Plan, trial, seat override, suspension and offboarding lifecycle."],
P06:["Billing & Credit Ledger","Tenant Detail","Shared tenant credit pool and immutable ledger entries."],
P07:["Platform Billing & Dunning Queue","Billing & Subscriptions","Invoice lookup and payment operations. Dunning rules remain pending."],
P08:["Rate Card Management","AI Model & Token Governance","Model Alias rates, effective dates, and immutable historical versions."],
P09:["Global User Lookup","Tenants","Cross-workspace identity and account status lookup."],
P10:["Members & Owners","Tenant Detail","Member access, invitations, MFA and Owner governance."],
P11:["Security Policies","Team & Permissions","Global security policy and tenant exceptions."],
P12:["Active Sessions Monitor","Team & Permissions","Review and revoke active platform and tenant sessions."],
P13:["Login-as Workspace","Team & Permissions","Time-limited, reasoned support access with explicit mode."],
P14:["Feature Flags Master","Feature Flags & Rollouts","Platform defaults and tenant override counts."],
P15:["Entitlements & Quotas","Tenant Detail","Tenant flag overrides and quota limits."],
P16:["Platform Usage & Cost Analytics","Quotas & Usage Cap","Usage trends, model cost distribution and consumption alerts."],
P17:["Usage & Quota","Tenant Detail","Tenant message, model-token and credit consumption details."],
P18:["Support & Notes","Tenant Detail","Internal notes, tags and contact history."],
P19:["Announcements & Maintenance Notices","Overview","Draft, schedule and publish platform-wide communications."],
P20:["Global Audit Log","System Logs & Audit","Append-only global operations log with before/after diffs."],
P21:["Compliance & Data Requests","System Logs & Audit","Human-led export and deletion requests with workflow placeholders."],
P22:["Platform Users & Roles","Team & Permissions","Platform operator accounts and role permissions."],
P23:["Approval Queue","Team & Permissions","Dual-control approval for high-impact platform operations."],
P24:["Platform Settings & Maintenance Mode","Team & Permissions","Global defaults, maintenance controls and delivery settings."],
P25:["System Health & Service Status","Webhooks & Queue Health","Service status and saturation summaries; detailed monitoring is external."],
P26:["Failed Jobs & Webhook Delivery","Webhooks & Queue Health","Failed task queue and webhook delivery history."],
P27:["Channels Overview","Numbers & WABA Pool","Cross-workspace WhatsApp channel health (read-only overview)."],
P28:["AI Providers & BYOK Overview","AI Model & Token Governance","Provider health and tenant BYOK configuration status."]
};
const navGroups=[
 ["OPERATIONS",[["P01","Overview","◫"]]],
 ["TENANT LIFECYCLE",[["P02","Tenants","▦","6"],["P27","Numbers & WABA Pool","◉"],["P16","Quotas & Usage Cap","⌁"]]],
 ["PLATFORM CONFIGURATION",[["P28","AI Model & Token Governance","◇"],["P14","Feature Flags & Rollouts","⚑"],["P26","Webhooks & Queue Health","⇄"],["P07","Billing & Subscriptions","＄"],["P20","System Logs & Audit","≡"],["P22","Team & Permissions","♙"]]]
];
const pageSets=[
 {label:"Overview",ids:["P01","P19"]},
 {label:"Tenants",ids:["P02","P03","P09"]},
 {label:"AI Model & Token Governance",ids:["P08","P28"]},
 {label:"Webhooks & Queue Health",ids:["P25","P26"]},
 {label:"System Logs & Audit",ids:["P20","P21"]},
 {label:"Team & Permissions",ids:["P11","P12","P13","P22","P23","P24"]}
];
const detailTabs=[["P04","Overview"],["P05","Plan & Lifecycle"],["P06","Billing & Credit"],["P10","Members & Owners"],["P15","Entitlements & Quotas"],["P17","Usage & Quota"],["P18","Support & Notes"]];

const ledgerSamples=[
 {timestamp:"2026-12-30 21:42",type:"Consumption",description:"Model Alias calls",amount:-342.5,balanceOffset:0,rateVersion:"RC-2026-12",reference:"req_7f12"},
 {timestamp:"2026-12-29 12:10",type:"Top-up",description:"Bank transfer",amount:2000,balanceOffset:342.5,rateVersion:"—",reference:"inv_1042"},
 {timestamp:"2026-12-28 09:20",type:"Adjustment",description:"Support credit",amount:500,balanceOffset:-1657.5,rateVersion:"—",reference:"adj_203"},
 {timestamp:"2026-12-27 17:04",type:"Consumption",description:"Model Alias calls",amount:-158,balanceOffset:-2157.5,rateVersion:"RC-2026-12",reference:"req_7e21"},
 {timestamp:"2026-12-26 10:30",type:"Refund",description:"Sample refund entry · SOP not defined",amount:158,balanceOffset:-1999.5,rateVersion:"RC-2026-12",reference:"ref_2001"}
];
const announcementSamples=[
 {title:"Scheduled API maintenance",detail:"Read-only window for database maintenance",type:"Maintenance",typeTone:"blue",format:"Banner",audience:"All tenants",effective:"2027-01-03 02:00–03:00",status:"Scheduled",statusTone:"amber",actions:[["Edit","edit:Edit announcement",""],["Cancel","danger:Cancel announcement","danger"]]},
 {title:"December platform update",detail:"Updated usage reporting and workspace exports",type:"Update",typeTone:"blue",format:"Banner",audience:"Growth Plan",effective:"2026-12-20 09:00–2026-12-27 18:00",status:"Ended",statusTone:"gray",actions:[["View","view:View announcement",""]]},
 {title:"Emergency service notice",detail:"Queue delays resolved",type:"Emergency",typeTone:"red",format:"Modal",audience:"Specific tenants",effective:"2026-12-12 15:10–16:10",status:"Ended",statusTone:"gray",actions:[["View","view:View announcement",""]]},
 {title:"Draft service notice",detail:"Copy prepared; not scheduled",type:"Maintenance",typeTone:"blue",format:"Banner",audience:"All tenants",effective:"Not scheduled",status:"Draft",statusTone:"gray",actions:[["View","view:Draft service notice",""]]},
 {title:"Queue operations update",detail:"Static example currently visible to tenants",type:"Update",typeTone:"blue",format:"Banner",audience:"All tenants",effective:"2026-12-30 18:00–2027-01-02 00:00",status:"In progress",statusTone:"green",actions:[["View","view:Queue operations update",""]]}
];
