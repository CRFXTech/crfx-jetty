# CRFX WP Console — New Pages & Feature Extensions Spec

> **Scope**: Authoritative contract for VS Code when adding **new pages**, **in-place inner views**, and **CRM / Orders integrations** without breaking existing routes, shared models, or the 165-item registry.
> **Companion Doc**: Always pair with `docs/console-general-guide.md` for tokens, responsive rules, overflow collapse, and verification checklists.

---

## 1. Routing & Navigation Rules

### 1.1 Existing Router Architecture (`app-core.js`)
- Top-level screens are functions registered on `window.CRFX_SCREENS[page](root)`.
- Valid routes in `boot()` (`app-core.js:920`):
  `dashboard`, `inbox`, `contacts`, `broadcasts`, `workflows`, `ai`, `analytics`, `channels`, `catalog`, `calls-ads`, `settings`, `academy`, `public`, `onboarding`, `auth`.
- Navigation uses hash URLs (`#/<page>`), rendered via `window.CRFX.go(page, sub)`.
- Left Rail navigation (`NAV_ITEMS`, 15 items) is **strictly vertical** — **never add a horizontal top page-tab bar**.
- `Customers` is an **alias** to `contacts` (same unified model, same count, zero independent page).
- `Templates` is integrated inside `broadcasts` (`state.broadcasts.view = 'templates'`, D-07).

### 1.2 Decision Matrix: In-Place Inner View vs. New Top-Level Route

| Scenario | Use | Example |
|---|---|---|
| Drilling into a single record owned by an existing module | **In-place inner view** (`state.<module>.view = 'detail'`, keeping Left Rail active on parent module) | `Contacts` → **`Contact details`** profile (`state.contacts.view = 'profile'`, `state.contacts.selectedContactId = id`) |
| Switching modes/facets of an existing list | **Sub-tab** (`.sub-tabs`) or **sub-view** | `Contacts` (`Directory` / `Segments` / `Custom Fields` / `Lifecycle` / `CRM`); `Broadcasts` (`list` / `edit` / `templates`) |
| Quick read-only inspection while keeping list visible | **Right Drawer** (`340–360px`) | Broadcasts `360px` Record Drawer; Inbox `Contact details` / `Calls` / `History` |
| Entirely new top-level product domain approved in `01-full-function-list.md` | **New route** registered in `boot()` valid list, `crumbMap`, `window.CRFX_SCREENS`, and `EXTRA_ROUTES` or `NAV_ITEMS` | Future approved standalone module |

### 1.3 Explicit Secondary Actions (No Navigation Hijacking)

- Clicking a contact row **or** the explicit `Details` / `Contact details` button inside `Contacts` **MUST stay in-place inside `contacts`**:
  - Update breadcrumb to `CRFX / Contacts / <Contact Name>` (render `← Back to Contacts` link inside the view header).
  - **MUST NOT** hijack navigation into `inbox` chat.
  - **MUST NOT** open a new browser tab (`target="_blank"` forbidden for internal views).
- **`Chat`** / **`Open in Inbox`** must remain a **separate, explicitly labeled action** that sets `state.inbox.selectedId = c.id` and calls `window.CRFX.go('inbox')`.
- Deep-linking from `Inbox` → CRM (`View all in CRM`) sets `state.contacts.view = 'profile'`, `state.contacts.selectedContactId = activeConv.id`, `state.contacts.profileTab = 'orders'`, then calls `window.CRFX.go('contacts', 'profile')`.
- Support hash deep-links in `go()` / `boot()` (optional enhancement): `#/contacts/<id>?tab=orders` so browser Back/Forward works cleanly between list and profile.

---

## 2. CRM Profile & Inbox Orders Contracts

### 2.1 Contacts → `Contact details` In-Place Inner View

> **Current baseline gap**: In `screens-core.js:529-545`, the Contacts Directory table currently has only `Chat` and `Block`/`Unblock` actions. VS Code should add the in-place `profile` inner view below while preserving `Directory`, `Segments`, `Custom Fields (21)`, `Tags & Lifecycle (7)`, `CRM Registrations`, `Merge`, `Import CSV`, `Export`, and shared `Create Contact`.

#### State Extension (`app-core.js` → `state.contacts`)
```js
contacts: {
  // existing keys kept intact:
  tab: 'directory',          // directory | segments | fields | lifecycle | crm
  selectedIds: [],
  search: '',
  segmentFilter: 'all',
  segmentRules: [...],
  customFields: [...],
  lifecycles: [...],
  labels: [...],
  blockedPhones: [],
  // [Contract] new keys for in-place profile:
  view: 'list',              // 'list' | 'profile'
  selectedContactId: null,   // matches conv.id in state.inbox.conversations
  profileTab: 'timeline',    // 'timeline' | 'orders' | 'addresses'
  expandedOrderIds: [],      // order IDs currently expanded to show line items
  timelineFilter: 'all'      // 'all' | 'messages' | 'orders' | 'lifecycle' | 'notes'
}
```

#### Layout Skeleton (Full-bleed 3-Column Hairline Split)
No floating card islands with wide gaps — divide columns with `1px solid var(--border)` inside `.split-shell` (same language as Inbox/Settings/Analytics).

1. **Profile Top Header** (`min-height: 56px`, `border-bottom: 1px solid var(--border)`):
   - Left: `← Back to Contacts` (`.link-btn`), Contact Name (`.heading-font`), monospace `contactId`, Lifecycle `.pill`.
   - Right actions (respects wrapping/overflow rules on narrow screens):
     - Primary: `Open in Inbox` (explicitly navigates to `inbox` with `selectedId`)
     - Secondary: `Edit` (reuses shared `openCreateContactModal()` / edit drawer), `Merge`, `Block` / `Unblock`.

2. **Left Column — Identity & Channels (`264px`, `border-right: 1px solid var(--border)`)**:
   - Avatar (`.avatar.md`), Full Name, Assignee select, Country, Language, Tags editor (reusing `.tags` / `.tag`).
   - **Channels block — STRICTLY fixed order** (always render all 4 rows, never reorder by last-used or hide missing ones):
     1. **`WhatsApp`** — phone number or `— Not linked` + `.dot.green` (live `#12`)
     2. **`Facebook`** — handle/ID or `— Not linked` + `.dot.gray` (verified `#16 未有`; disclose API pending if unlinked)
     3. **`Instagram`** — handle/ID or `— Not linked` + `.dot.gray` (verified `#15 未有`; disclose API pending if unlinked)
     4. **`Email`** — `contact.email` or `— Not linked` + `.dot.gray` (`#19 未有` for outbound multi-provider)
   - Clicking an active channel row shows a quick tooltip/copy; clicking `Open in Inbox` handles chat navigation.

3. **Center Column — Inner Tabs (`flex: 1; min-width: 0;`)**:
   Uses `.sub-tabs` bar with exactly three tabs:
   - **`Timeline`** (default when opened from Contacts list):
     - Inline type filter pills: `All` / `Messages` / `Orders` / `Lifecycle` / `Notes`.
     - Chronological feed combining `contact.messages`, `contact.activities`, and order status events.
     - Internal notes use neutral `.note-box` (dashed `--border-strong`, **no yellow tint**).
     - Empty state: `No timeline events match this filter.`
   - **`Orders`** (default when opened via Inbox `View all in CRM`):
     - Compact table/list showing **ALL order statuses — MUST keep `Cancelled` and `Refunded` orders visible** (never silently hide or drop them!).
     - Columns: Expand chevron | `Order ID` (`.mono`) | `Date` (`.num`) | `Items` | `Payment` | `Status` (dot + neutral label) | `Total` (`.num`, **`待定`** if fixture lacks numeric amount).
     - **Expandable line items**: Clicking a row toggles `order.id` in `state.contacts.expandedOrderIds` and reveals an inline sub-panel (`background: var(--bg-subtle); border-top: 1px solid var(--border);`) listing:
       - `SKU` (`.mono`), `Product Name`, `Qty` (`.num`), `Unit Price`, `Subtotal` (or `待定` when unpriced).
       - Optional note row for `Cancelled` / `Refunded` orders (e.g., `Reason: API pending (#124)` or recorded reason — never invent refund amounts).
     - Status dot mapping (neutral rows, no row background flooding):
       - `Delivered` / `Paid` → `.dot.green`
       - `Awaiting Check` / `Processing` → `.dot.amber` / `.dot.blue`
       - `Cancelled` / `Refunded` → `.dot.gray` (or `.dot.red` dot only for failed payment) + clear text label `Cancelled` / `Refunded`.
     - Show unobtrusive per-section pending bar: `Order sync API pending (#124 未有) — showing local fixture data.`
   - **`Addresses`**:
     - Cards/rows of saved delivery or pickup addresses (recipient name, phone, HK district/unit/street, address type: `Delivery` / `Self-pickup`).
     - Exactly **one** address may carry the **`Default`** badge (`.pill.accent`).
     - Secondary actions: `Copy address`, `Set default` (local state update + toast).
     - Empty state: `No saved addresses yet.`

4. **Right Column — Summary Rail (`256px`, `border-left: 1px solid var(--border)`)**:
   - **Total Spend**: Calculated **strictly excluding `Cancelled` and `Refunded` orders**.
     - If every included (non-cancelled, non-refunded) order has a numeric `totalAmount`, format currency with `.num` (`tabular-nums`).
     - If **any** included order has `null` / `'待定'` amount (such as the existing Catalog fixtures `#ORD-9041` and `#ORD-9040`), display **`待定`** with a subtle note `Pricing pending — excludes Cancelled & Refunded` (never sum partial amounts as a fake total, never fabricate prices!).
   - **Order Counts**:
     - `Active / Completed`: count of non-cancelled, non-refunded orders
     - `Cancelled / Refunded`: explicit count shown separately for reconciliation (e.g., `0` or `1`)
   - **Last Order Date**: Date of latest non-cancelled order (or `—` if none).
   - **Lifecycle Stage**: Current stage (`.pill`) with quick inline note `Manual transition`.
   - **CSAT**: **`—`** (`未有 #103，無假值`).

#### Data Adapter & Fallback Contract (Over Existing Fixtures)

Do **not** create a duplicate `customers` array. Always resolve against the single source of truth `window.CRFX.state.inbox.conversations` and an optional normalized `window.CRFX_SEED.orders` adapter over the existing Catalog rows (`#ORD-9041` for `Samuel 苗`, `#ORD-9040` for `SML-MUI` in `screens-support.js:242-243`).

```js
// Recommended adapter helpers in app-core.js (or a small CRM module in VS Code)
function getContactById(id) {
  return state.inbox.conversations.find(c => c.id === id || c.contactId === id) || null;
}

function getContactOrders(contact) {
  if (!contact) return [];
  const all = window.CRFX_SEED.orders || [
    // Fallback derived strictly from screens-support.js Catalog fixtures (no invented prices!)
    {
      id: '#ORD-9041', contactMatch: 'Samuel 苗', date: '2026-12-27',
      payment: 'FPS', status: 'Awaiting Check', totalAmount: null, currency: 'HKD',
      items: [{ sku: 'CRFX-001', name: 'Starter Studio Kit', qty: 1, unitPrice: null }]
    },
    {
      id: '#ORD-9040', contactMatch: 'SML-MUI', date: '2026-12-24',
      payment: 'Card', status: 'Delivered', totalAmount: null, currency: 'HKD',
      items: [{ sku: 'CRFX-002', name: 'HK Express Bundle', qty: 1, unitPrice: null }]
    }
  ];
  return all.filter(o =>
    o.contactId === contact.contactId ||
    (o.contactMatch && o.contactMatch === contact.name)
  );
}

function computeOrderSummary(orders) {
  const excludedStatuses = new Set(['Cancelled', 'Refunded']);
  const included = orders.filter(o => !excludedStatuses.has(o.status));
  const excluded = orders.filter(o => excludedStatuses.has(o.status));
  const allPriced = included.length > 0 && included.every(o => typeof o.totalAmount === 'number');
  const totalSpend = included.length === 0
    ? '—'
    : (allPriced
        ? `HK$ ${included.reduce((sum, o) => sum + o.totalAmount, 0).toLocaleString()}`
        : '待定');
  return {
    totalSpend,
    includedCount: included.length,
    excludedCount: excluded.length,
    lastOrderDate: included[0]?.date || '—'
  };
}
```

### 2.2 Inbox Right Rail — `Recent Orders` Widget

> **Current baseline anchor**: `screens-core.js:250-273` (`drawerTab === 'contact'` inside `.right-drawer`).

Insert a compact **`Recent Orders`** section below `Tags` and above the `CSAT: —` notice bar:

1. **Header row**:
   - Label: `Recent Orders` (with optional `.fn-ref` `#124` hidden by default).
   - Right action: **`View all in CRM`** (`.link-btn`, `font-size: 11px`) → calls `window.CRFX.openContactProfile(activeConv.id, 'orders')`.
2. **Inline Filter (compact)**:
   - Pill toggle or `<select>`: `All` | `Active` | `Cancelled / Refunded`.
   - Applies live to the contact's orders array via `getContactOrders(activeConv)`.
3. **`Search orders` fallback**:
   - Compact inline `<input>` (`placeholder="Search orders..."`, `height: 26px`) filtering by Order ID (`#ORD-9041`) or item SKU/name.
   - When the contact has **0 orders** OR search yields **0 matches**, show a neutral fallback row:
     - Zero orders on contact: `No orders linked yet · Order sync API pending (#124)` + link `Search orders in Catalog` → `go('catalog', 'orders')`.
     - Zero matches for query: `No orders match "<query>".` + `Clear` button.
4. **Visible cap**:
   - Show **at most 3 items** (`.slice(0, 3)`), newest first.
   - Each compact row (`padding: 7px 9px; border: 1px solid var(--border); border-radius: 6px;`):
     - Line 1: `Order ID` (`.mono`, bold) + status dot & short label (`Delivered`, `Awaiting Check`, `Cancelled`, `Refunded`).
     - Line 2: Date (`.muted`, `.num`) + item count + amount (`待定` if unpriced).
   - Clicking a row navigates directly to `contacts` → `Contact details` → `Orders` tab with that `order.id` pre-expanded (`expandedOrderIds = [order.id]`).
5. **Width guard**: Must fit cleanly inside `--drawer-w: 344px` (`padding: 14px`, inner width `316px`) with zero horizontal overflow.

---

## 3. New Page Extension Template (For Any Future Page)

When VS Code builds a new page or module, copy this exact checklist & skeleton:

### 3.1 Required Page Sections
1. **Page Header (`.page-head`)**:
   - `.page-kicker` (uppercase `10px`, module group + optional `fn(id)`)
   - `h1.page-title` (`Space Grotesk`, `21px`, zero emojis)
   - `p.page-sub` (1-line purpose + honest status note if partial/missing)
   - Right action group (`.btn` secondary actions left, single `.btn.btn-primary` CTA rightmost)
2. **State / Disclosure Bar (`.notice-bar` or `.notice-bar.info`)**:
   - Required whenever any section is `partial` or `API-pending` (`未有`), explaining what works vs. what is pending. Never use pink/yellow tints.
3. **Sub-tabs (`.sub-tabs`)** *(if multi-view)*:
   - Strictly inside the page content area — never in the global `.topbar`.
4. **Primary Workspace**:
   - **List pages** (Contacts, Catalog, Records): filter bar + `.table-wrap > table.data-table` + right drawer (`340–360px`) for row details.
   - **Multi-column pages** (Inbox, Analytics, Settings, CRM Profile): `.split-shell` with `1px solid var(--border)` hairline dividers.
   - **Builders** (Workflows, AI Agents): left catalog/list + center canvas/form + right inspector/preview.
5. **Scroll Container & Optional Footer**:
   - Wrap content in `.page-scroll > .page-inner` (or `.page-inner.wide`) so `body` stays `overflow: hidden` and the shell stays locked to `100vh`.
   - Include `<footer class="app-footer">&copy; 2026 CruFex Limited. All rights reserved.</footer>` on overview/landing screens (matching Dashboard/Auth/Public Site).

### 3.2 Required State Matrix

Every new page or widget must handle all 6 states explicitly:

| State | Visual Contract |
|---|---|
| **Live** | Normal surface, `.dot.green` + `已 live` where status badge is appropriate |
| **Partial** | Live UI + `.dot.amber` + short `.notice-bar` stating the missing half |
| **API-pending / Missing** | Target layout visible + `.dot.gray` + `未有` label; primary action triggers honest toast/modal, never fakes backend persistence |
| **Empty** | Centered neutral card/container with outline SVG, concise title, 1-line explanation, and 1 action button (e.g., `Clear filters` or `Create ...`) |
| **Error / Retry** | Neutral `.notice-bar` with `.dot.red`, exact error code if available (e.g., `#131030`), and `Retry` button |
| **Loading** | Neutral subtle `#F1F5F9` skeleton lines matching row heights — no neon shimmer |

### 3.3 Data-Adapter & Registry Rules
1. **Single Source of Truth**: Keep Contacts & Customers unified on `state.inbox.conversations`. Add secondary entities (Orders, Addresses, Cases) under normalized arrays keyed by `contactId` / foreign key.
2. **Immutable 165-Item Registry**: Do **not** alter existing IDs (`1–165`), names, or statuses in `window.CRFX_FUNCTIONS` (`19 live` / `37 partial` / `109 missing`). Attach `fn(id)` tags referencing existing IDs; keep `.fn-ref` hidden by default.
3. **No Fabricated Numbers**: Unapproved prices = `'待定'`; unbuilt CSAT = `'—'`; uncalculated/partial monetary sums = `'待定'`.
4. **Shared Form/Modal Reuse**: Always reuse `C.openModal()`, `C.confirmAction()`, `C.toast()`, `C.downloadCsv()`, and `C.openCreateContactModal()` rather than inventing per-page dialogs.
5. **Quote Safety in Inline Handlers**: Never interpolate raw user strings (like names containing apostrophes) directly into JS strings inside HTML `onclick="..."` attributes. Pass an **ID** (e.g., `_continueEditBroadcast('${r.id}')`) and look up the record in state.

### 3.4 Pre-Merge Regression Checklist (Run After Every New Page)
- [ ] All 15 existing routes still load without console errors via `window.CRFX.go(page)`.
- [ ] `window.CRFX_FUNCTIONS.length === 165`, contiguous IDs `1–165`, counts `19 live / 37 partial / 109 missing`.
- [ ] `window.CRFX_FLOW_STEPS.length === 19` (`10` Onboarding + `9` Daily) and Prev/Select/Next work across every step.
- [ ] Clicking a contact in `Contacts` opens `Contact details` **in-place**; `Chat` / `Open in Inbox` is a separate explicit action; Inbox `View all in CRM` deep-links straight to the `Orders` tab.
- [ ] `Orders` keeps `Cancelled` & `Refunded` rows visible, expands line items cleanly, and **excludes** them from `Total Spend`.
- [ ] Inbox right rail `Recent Orders` caps at 3 items, supports inline filter + `Search orders` fallback, and never overflows `--drawer-w: 344px`.
- [ ] Inbox `1280px` & `1024px` checks pass from `docs/console-general-guide.md` §4 (auto-collapse/restore left rail, single-line `.thread-head` overflow collapse, composer height bound, horizontal `.thumb-strip`, visible **Send** CTA).
- [ ] Zero pink/yellow background tints, zero emojis in headings, zero horizontal top nav tabs, zero invented `HK$` prices.