# CRFX WP Console — Customer CRM Profile Specification

**Document:** `docs/customer-crm-spec.md`
**Scope:** Contacts → Customer Profile (detail view)
**Status:** Draft for implementation against the existing demo data model
**Rule:** This spec extends the current Contacts profile. It does not change any other page, route, or dataset. All new surfaces render from the existing contact record plus the optional CRM extension block defined in §3; where backend data is not yet connected, the UI shows the API-pending state defined in §12 instead of fabricated values.

---

## 1. Purpose

Define what customer data exists in a CRM-grade profile under **Contacts**, so the demo, the production build, and QA all judge against the same field list. One contact = one customer identity, merged across channels (Identity Resolution). Channels, orders, and activity hang off the single profile; there is no per-channel duplicate customer.

## 2. Profile Layout (existing surfaces only)

| Zone | Content |
|---|---|
| Header | Avatar (initials + lifecycle colour), display name, lifecycle stage chip, owner, quick actions (Open Chat, Call where permitted) |
| Left column | Identity & contact points, connected channels + consent, tags, custom fields |
| Main column | Tabs: **Timeline** (notes + activity), **Orders**, **Addresses** |
| Right column | Summary cards: order summary, CSAT, consent overview |

No new top-level page is introduced. Orders and Addresses are tabs inside the existing profile, consistent with the v3 demo's Customers (Ordered) / Order Lookup views.

## 3. Data Model

```typescript
type ChannelType = 'whatsapp' | 'facebook' | 'instagram' | 'email';
type LifecycleStage = 'lead' | 'prospect' | 'customer' | 'repeat' | 'vip' | 'churned';
type ConsentState = 'opted_in' | 'opted_out' | 'unknown';
type OrderStatus = 'pending' | 'paid' | 'fulfilled' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';

interface ChannelIdentity {
  channel: ChannelType;
  handle: string;              // phone (E.164), PSID, IG username, or email address
  verified: boolean;
  marketingConsent: ConsentState;
  consentUpdatedAt?: string;   // ISO 8601
  lastInboundAt?: string;
  lastOutboundAt?: string;
  windowOpen?: boolean;        // WhatsApp 24h service window only; undefined for other channels
}

interface DeliveryAddress {
  id: string;
  label: string;               // e.g. "Home", "Office"
  recipientName: string;
  phone: string;               // E.164
  line1: string;
  line2?: string;
  district?: string;
  city: string;
  region?: string;
  postalCode?: string;
  country: string;             // ISO 3166-1 alpha-2
  isDefault: boolean;
}

interface OrderLineItem {
  sku?: string;
  name: string;
  variant?: string;
  qty: number;
  unitPrice: number;
  lineTotal: number;           // qty * unitPrice, server-computed
}

interface OrderSummary {
  id: string;                  // display order no., e.g. "ORD-10284"
  placedAt: string;            // ISO 8601
  channel?: ChannelType;       // channel the order originated from, if known
  status: OrderStatus;
  currency: string;            // ISO 4217, e.g. "HKD"
  total: number;
  items: OrderLineItem[];
}

interface TimelineEntry {
  id: string;
  at: string;                  // ISO 8601
  kind: 'note' | 'message_in' | 'message_out' | 'call' | 'order' | 'system';
  actor?: string;              // agent display name for notes/actions; absent for system events
  text: string;
  refId?: string;              // conversation id, order id, or call id the entry points to
}

interface CustomerProfile {
  id: string;                  // contact id, e.g. "ct_..."
  displayName: string;
  firstName?: string;
  lastName?: string;
  avatarColorKey: LifecycleStage;   // avatar initials colour follows lifecycle semantics
  email?: string;
  phone?: string;              // primary, E.164
  language?: string;           // BCP-47, e.g. "zh-HK"
  timezone?: string;           // IANA, e.g. "Asia/Hong_Kong"
  lifecycle: LifecycleStage;
  ownerAgentId?: string;       // assigned agent; undefined = Unassigned
  tags: string[];
  customFields: Record<string, string | number | boolean | null>;
  channels: ChannelIdentity[]; // at most one entry per ChannelType
  addresses: DeliveryAddress[];
  orders: OrderSummary[];      // newest first
  timeline: TimelineEntry[];   // strictly chronological, oldest → newest in profile view
  csat: {
    scale: 3 | 5;              // workspace setting; default 3
    lastScore?: number;        // within scale; undefined = never rated
    lastRatedAt?: string;
  };
  isTest: boolean;             // QA/demo fixture flag; excluded from production metrics
  createdAt: string;
  updatedAt: string;
}
```

## 4. Identity & Avatar

- **Display name** is the header title. Fallback order: `displayName` → `firstName + lastName` → primary channel handle → `Unknown contact`.
- **Avatar** renders initials (first letters of the first two name words) on a background colour keyed to `lifecycle` — the same semantic colour in list, chat header, and profile (one rule, three surfaces). A workspace may override the colour mapping in Settings; a reset-to-default action must exist. No photo upload in demo scope; if `avatarUrl` is ever added it replaces initials only when it loads successfully.
- Primary `email` / `phone` shown in the identity block are shortcuts to the matching `channels[]` entries; the channel entry is the source of truth.

## 5. Connected Channels & Consent

One row per channel, always in this order: WhatsApp, Facebook, Instagram, Email. A channel with no identity shows `Not connected` and no consent control.

| Field | Rule |
|---|---|
| Handle | Masked per §11 in list contexts; full value only inside the profile |
| Consent badge | `Opted in` / `Opted out` / `Unknown`, from `marketingConsent` |
| Consent timestamp | Shown when `consentUpdatedAt` exists; otherwise `—` |
| WhatsApp window | When `windowOpen === false`, outbound marketing send is disabled in UI with the reason shown; service replies follow the 24h rule |
| Opt-out action | Setting `opted_out` is immediate, requires no confirmation, and is written to the timeline as a `system` entry |

Consent is **per channel**, never global: opting out of WhatsApp marketing does not change Email consent.

## 6. Lifecycle, Owner, Tags, CSAT

- **Lifecycle** is a single-select chip; changing it recolours the avatar everywhere and writes a `system` timeline entry. Stage list is fixed by §3; tenants may rename labels, not add stages, in demo scope.
- **Owner** shows the assigned agent's name/avatar; `Unassigned` when `ownerAgentId` is undefined. Reassignment follows the existing Assign flow; the profile does not introduce a second assignment path.
- **Tags** are free-form strings, deduplicated case-insensitively, max 20 per customer, max 32 chars each. Removing a tag does not delete it from the workspace tag pool.
- **CSAT** shows the last rating against the workspace scale (default 3-level: Satisfied / Neutral / Unresolved; tenant may switch to 1–5). No ratings yet → `No ratings yet`, never a fabricated average. Aggregate CSAT belongs to Analytics, not the profile.

## 7. Delivery Addresses

- Zero or more addresses; **at most one** `isDefault: true`. Setting a new default clears the previous one in the same operation.
- The default address is badged `Default` and sorted first; the rest sort by `label`.
- Deleting the default promotes nothing automatically — the profile shows `No default address` until the user picks one.
- Address fields are stored as entered. **The system never rewrites, reformats, or auto-corrects a saved address**; validation (§8) flags problems, it does not silently fix them.

## 8. Field-Level Validation & Fallback Rules

| Field | Validation | Fallback / display when invalid or absent |
|---|---|---|
| `phone` / channel phone handle | E.164 (`+` + country code + digits); spaces stripped on input only | Invalid → field error, save blocked for that field only; absent → `—` |
| `email` | Single `@`, non-empty local and domain parts, domain contains a dot | Invalid → inline error; absent → `—` |
| `displayName` | 1–80 chars after trim | Empty → fallback chain in §4 |
| `tags[]` | ≤20 items, ≤32 chars each, deduped case-insensitively | Overflow items rejected with a count message; existing tags untouched |
| `addresses[].country` | ISO alpha-2 uppercase | Invalid → save blocked with field error |
| `orders[].total` | Must equal sum of `lineTotal` within 0.01 | Mismatch → show line items, flag total as `Pending verification`; never silently recompute in demo data |
| `orders[].currency` | ISO 4217; all amounts in one order share one currency | Mixed/absent → order renders in API-pending state (§12) |
| `timeline[].at` | ISO 8601, sortable | Unparseable entries sort last and render without a timestamp |
| `csat.lastScore` | Integer within the active scale (1–3 or 1–5) | Out-of-range → treated as no rating |
| `customFields` | Keys from the workspace field registry only | Unknown keys are ignored on render, preserved on save |

General fallback: any absent optional field renders `—` (or the section's empty state), never `undefined`, `null`, or a placeholder value presented as real data.

## 9. Order History

- **Summary card** (right column): total orders, lifetime spend (sum of `paid`/`fulfilled`/`shipped`/`delivered` totals only — `cancelled` and `refunded` excluded), last order date. All three values are computed from `orders[]`; if `orders` is not yet connected, the card shows the API-pending state instead of zeroes.
- **Orders tab**: one row per order — order no., date, status chip, item count, total. Expanding a row shows line items (name, variant, qty × unit price, line total) and the order's channel if known.
- **Order Lookup** (existing view) searches by order no. or customer and lands on this tab with the order expanded.
- Refunded/cancelled orders stay visible with their status chip; they are never hidden to make totals look cleaner.

## 10. Notes & Activity Timeline

- One merged stream, strictly chronological. Notes are agent-authored (`kind: 'note'`, actor shown); messages, calls, orders, and system events (lifecycle change, consent change, assignment) are generated entries with `refId` deep-links where a target exists.
- Notes support plain text only in demo scope; editing a note appends an `edited` marker, it does not rewrite history silently.
- The timeline is append-only from the UI: entries can be added, never deleted, from the profile.

## 11. Privacy & Masking (Demo Data)

- Demo fixtures use **clearly fictional or designated test identities only** (e.g. the Samuel 苗 QA fixture on the test numbers). No real customer PII may be pasted into demo data, screenshots, or this spec's examples.
- **Masking in list/search contexts:** phone shows last 3 digits (`+852 •••• 513`), email shows first character + domain (`s•••@crufex.com`). Full values appear only inside the profile detail view.
- `isTest: true` records are excluded from Analytics aggregates, Broadcast audience counts, and CSAT averages.
- Export (CSV/JSON) inherits the list masking rule unless the exporting role holds the workspace's data-export permission.
- Secrets (API keys, tokens) never appear in any profile field, note, or timeline entry; `customFields` keys matching `*key*`, `*token*`, `*secret*` are rejected at save.

## 12. Mock / API-Pending States

Every data-backed section has exactly three render states:

| State | Trigger | Rendering |
|---|---|---|
| **Live** | Data present (real or fixture) | Normal rendering per §4–§10 |
| **API-pending** | Source not yet connected | Section keeps its layout, values replaced by the label `待接資料` (Pending data connection); no zeroes, no sample numbers, no greyed fake rows |
| **Empty** | Connected, genuinely no data | Plain empty-state line (e.g. `No orders yet`, `No addresses saved`) |

Rules:

- API-pending is per-section, not per-page: a profile may show live channels beside a pending Orders tab.
- Fixture/demo data must be visually indistinguishable in layout from live data, but every fixture record carries `isTest` so it can be filtered and excluded.
- A section may move API-pending → Live without layout change; QA judges both states against this spec.
