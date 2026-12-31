# CRFX WP Console — CRM Delta Stylesheet & Polish Brief

> **Purpose**: Drop-in CSS & token brief for polishing **Contacts → Profile (`Contact details`)**, **Order Details slide-over drawer**, **Loyalty & Surveys cards**, and **Inbox right rail `Recent Orders`** inside the existing CRFX Console shell.
> **Non-goals**: Do **NOT** import Tailwind CDN (`cdn.tailwindcss.com`), do **NOT** replace `.left-rail` / `.topbar` / `.split-shell`, and do **NOT** adopt the reference file's amber/pink/purple background tints (`bg-amber-50`, `bg-warning-bg`, `bg-danger-bg`, `bg-pink-100`, `bg-vip-bg`).

---

## 1. Tokens & Surfaces (Strictly Reuse `styles.css` `:root`)

All new CRM components MUST consume the existing tokens from `styles.css` — introduce **no** parallel hex palette:

| Surface / Role | Existing Token | Value | Delta Usage |
|---|---|---|---|
| App / workspace canvas | `--bg-canvas` | `#F4F6F9` | Page scroll canvas & neutral backdrop beneath split panes |
| Dot-grid / subtle alt canvas | `--bg-canvas-alt` | `#F6F8FC` | Secondary subtle backgrounds |
| Card / column / drawer fill | `--bg-surface` | `#FFFFFF` | Profile columns, cards, Order Details drawer, popovers |
| Inset panel / header / note fill | `--bg-subtle` | `#F8FAFC` | Tab headers, expanded order sub-rows, internal notes, loyalty/survey cards, pending bars |
| Hover fill | `--bg-hover` | `#F1F5F9` | Clickable row hover, subtle pill button hover |
| Default hairline | `--border` | `#E5E7EB` | `1px` dividers between 3 profile columns, card borders, list separators |
| Emphasis hairline | `--border-strong` | `#CBD5E1` | Dashed note boxes, slide-over drawer edge, popover borders |
| Primary / Secondary / Muted ink | `--text-primary` / `--text-secondary` / `--text-muted` | `#111827` / `#4B5563` / `#6B7280` | All text hierarchy (never color entire paragraphs for status) |
| Brand accent | `--accent` / `--accent-hover` | `#2f72f6` / `#1d5fe0` | Primary CTAs, active tab underline, active nav bar, `Open in Inbox`, `View all in CRM` |
| Soft accent | `--accent-soft` / `--accent-border` | `#EEF4FF` / `#BFDBFE` | Active filter pill, `Default` address badge, selected order row, active stepper node |
| Dark neutral | `--dark-cta` | `#0B1120` | Toast background, overlay contrast only |
| Radii | `--radius-sm` / `--radius-md` / `--radius-lg` | `6px` / `8px` / `12px` | Buttons/inputs (`6px`), inset boxes/order rows (`8px`), cards/drawers/modals (`12px`) |
| Shadows | `--shadow-soft` / `--shadow-pop` / `--shadow-modal` | `styles.css:40-42` | Inline preview (`soft`), popovers & overlay drawer (`pop`), modals & order drawer (`modal`) |

### Lifecycle & Status Pill Reuse (Neutral Pill + `6px` Dot)

Instead of the reference file's pastel-filled status chips, keep existing Console discipline — neutral `--bg-subtle` pill + `--border` hairline + `.dot.*` (exception: `.pill.accent` for active/default callouts and `--success-text` on live/completed text if paired with a white/subtle bg):

| Status / Lifecycle | Existing Dot Class | Color | Text Treatment |
|---|---|---|---|
| `Live` / `Connected` / `Completed` / `Delivered` / `Paid` / `Positive` / `Customer` / `Repeat` | `.dot.green` | `#10B981` | `--text-primary` or `--success-text` |
| `Processing` / `In Progress` / `Scheduled` / `Hot Lead` / `Payment` | `.dot.blue` | `#2f72f6` | `--text-primary` (or `.pill.accent` for selected stage) |
| `Partial` / `Awaiting Check` / `Pending` / `Neutral` / `Qualified` | `.dot.amber` | `#D97706` | `--text-secondary` |
| `Failed` / `Error` / `At Risk` | `.dot.red` | `#DC2626` | `--danger-text` (text only, no pink bg) |
| `Cancelled` / `Refunded` / `Expired` / `Not linked` / `Cold Lead` / `New Lead` / `Unimplemented` | `.dot.gray` | `#CBD5E1` | `--text-muted` (keep row visible!) |

> **Typography**: Keep `'Inter', 'Noto Sans TC', sans-serif` (`12.5px`), `'Space Grotesk'` (`.heading-font`) for profile name / drawer title / KPI numbers, `.mono` for Order IDs / SKUs / Contact IDs, and `.num` (`tabular-nums`) for every amount, qty, phone number, and date.

---

## 2. Contacts Profile Inner View (Drop-In CSS)

Adapts the reference file's 3-column customer workspace (`280px / fluid / 260px`), sticky rails, horizontal underline tabs, compact address cards, and channel summary into `.split-shell` using `1px` hairlines — no floating card gap clutter.

```css
/* === CRM Profile Inner View (Contacts -> Contact details) === */
.crm-profile-shell {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
  background: var(--bg-surface);
}

.crm-profile-head {
  min-height: 60px;
  padding: 10px 18px;
  border-bottom: 1px solid var(--border);
  background: var(--bg-surface);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  flex-shrink: 0;
}
.crm-profile-identity {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.crm-profile-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  min-width: 0;
}
.crm-profile-name {
  font-family: 'Space Grotesk', 'Inter', 'Noto Sans TC', sans-serif;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.crm-profile-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 2px;
  font-size: 11.5px;
  color: var(--text-muted);
}
.crm-profile-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  flex-shrink: 0;
}

/* 3-Column Hairline Workspace */
.crm-profile-grid {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: grid;
  grid-template-columns: 264px minmax(0, 1fr) 252px;
  overflow: hidden;
}
.crm-col-left {
  border-right: 1px solid var(--border);
  background: var(--bg-surface);
  padding: 14px 16px;
  overflow-y: auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.crm-col-center {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: var(--bg-surface);
}
.crm-col-right {
  border-left: 1px solid var(--border);
  background: var(--bg-subtle);
  padding: 14px 14px;
  overflow-y: auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.crm-section-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin: 0 0 8px;
}
.crm-left-block {
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border);
}
.crm-left-block:last-child { border-bottom: none; padding-bottom: 0; }

/* Fixed-Order Channel Rows: 1. WhatsApp, 2. Facebook, 3. Instagram, 4. Email */
.crm-channel-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.crm-channel-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 8px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--bg-surface);
  font-size: 12px;
  min-width: 0;
}
.crm-channel-row.unlinked {
  background: var(--bg-subtle);
  border-style: dashed;
  color: var(--text-muted);
}
.crm-channel-name {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  color: var(--text-primary);
  flex-shrink: 0;
}
.crm-channel-handle {
  font-size: 11px;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

/* Tab Underline Bar (mirrors .sub-tabs in styles.css) */
.crm-tabs-bar {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 18px;
  border-bottom: 1px solid var(--border);
  background: var(--bg-surface);
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  flex-shrink: 0;
}
.crm-tabs-bar::-webkit-scrollbar { display: none; }
.crm-tab-btn {
  position: relative;
  height: 40px;
  padding: 0 2px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  flex-shrink: 0;
  transition: color 0.14s ease;
}
.crm-tab-btn:hover { color: var(--text-primary); }
.crm-tab-btn.active { color: var(--accent); }
.crm-tab-btn.active::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--accent);
  border-radius: 2px 2px 0 0;
}
.crm-tab-count {
  padding: 0 6px;
  height: 16px;
  border-radius: 999px;
  background: var(--bg-hover);
  color: var(--text-muted);
  font-size: 10px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  font-variant-numeric: tabular-nums;
}
.crm-tab-btn.active .crm-tab-count {
  background: var(--accent-soft);
  color: var(--accent);
}
.crm-tab-panel {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 16px 18px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Compact Address Cards */
.crm-addr-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 10px;
}
.crm-addr-card {
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  padding: 11px 12px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}
.crm-addr-card.is-default {
  border-color: var(--accent-border);
  background: var(--accent-soft);
}
.crm-addr-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.crm-addr-body {
  font-size: 12px;
  line-height: 1.45;
  color: var(--text-secondary);
}
.crm-addr-foot {
  margin-top: 4px;
  padding-top: 7px;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
}
.crm-addr-card.is-default .crm-addr-foot { border-top-color: var(--accent-border); }

/* Right Summary Cards (stacked inside --bg-subtle rail) */
.crm-summary-card {
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 11px 12px;
}
.crm-summary-val {
  font-family: 'Space Grotesk', 'Inter', 'Noto Sans TC', sans-serif;
  font-size: 19px;
  font-weight: 700;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
  margin-top: 3px;
}
.crm-summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11.5px;
  color: var(--text-secondary);
  padding: 2px 0;
}

/* Safe Timeline Entry Cards (plain text only, no raw <strong> HTML) */
.crm-tl-filters { display: flex; flex-wrap: wrap; gap: 6px; }
.crm-tl-item {
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.crm-tl-item.is-note {
  border-style: dashed;
  border-color: var(--border-strong);
  background: var(--bg-subtle);
}
.crm-tl-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  color: var(--text-muted);
  flex-wrap: wrap;
}
.crm-tl-text {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.45;
  margin: 0;
  word-break: break-word;
}

/* Breakpoints for 3-column profile */
@media (max-width: 1200px) {
  .crm-profile-grid { grid-template-columns: 236px minmax(0, 1fr) 224px; }
}
@media (max-width: 1024px) {
  .crm-profile-grid {
    grid-template-columns: 1fr;
    overflow-y: auto;
  }
  .crm-col-left { border-right: none; border-bottom: 1px solid var(--border); overflow-y: visible; }
  .crm-col-center { overflow: visible; }
  .crm-tab-panel { overflow-y: visible; }
  .crm-col-right { border-left: none; border-top: 1px solid var(--border); overflow-y: visible; }
}
```

### Safe Timeline Formatting Rule (Fix Raw `<strong>` Tags)
In the current codebase (`app-core.js:118,132,850-851` and `screens-core.js:1264`), system events store HTML like `'Conversation opened via <strong>WhatsApp Cloud API</strong>'`.
- **When rendering in CRM `Timeline`**: **NEVER** inject raw `m.text` via unescaped `innerHTML`, and **NEVER** blindly call `esc(m.text)` (which prints literal `<strong>` tags to users).
- Strip inline HTML tags through a single helper before escaping:
  ```js
  function toPlainTimelineText(raw) {
    return String(raw == null ? '' : raw).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  }
  // Usage: `<p class="crm-tl-text">${esc(toPlainTimelineText(entry.text))}</p>`
  ```
- For new events, store structured plain fields (`actor`, `action`, `value`) and apply `<strong>` only inside the template around `esc(field)`.

### Clean `CSAT` Copy Rule (Remove Mixed Chinese Debug Notes)
Current lines to clean up in the polish round:
- `screens-core.js:272`: replace ``CSAT: <strong>&mdash;</strong> (未有 #103，無假值)`` →
  ```html
  <div class="crm-summary-card" title="CSAT collection is not yet active">
    <div class="crm-section-label" style="margin-bottom:2px;">CSAT</div>
    <div class="crm-summary-val">&mdash;</div>
    <div class="muted" style="font-size:11px;">Not connected</div>
  </div>
  ```
- `screens-core.js:501`: keep Contacts subtitle clean English/Cantonese without inline debug ID notes in KPI/table cells (`#103` belongs strictly inside the default-OFF `.fn-ref` badge and the 165-item registry drawer).
- Same rule inside the Inbox right drawer `Contact details` card: display `CSAT: —` with neutral helper text `Not connected`.

---

## 3. Order Details Slide-Over Drawer & Loyalty / Surveys Cards

### 3.1 Slide-Over Drawer Width & Backdrop Rules (Zero Horizontal Overflow at `1280px` & `1024px`)

In the reference HTML, `.drawer-panel` uses `translateX(100%)` with `max-w-[560px]`. Inside the Console's `100vw × 100vh` shell, an unclipped off-screen `transform` can trigger horizontal scrollbars unless gated by a fixed backdrop with `overflow: hidden` and `visibility`.

```css
/* === Order Details Slide-Over Drawer (Zero Body Overflow) === */
.order-drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.36);
  z-index: 88;
  display: flex;
  justify-content: flex-end;
  overflow: hidden;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.18s ease, visibility 0.18s ease;
}
.order-drawer-backdrop.open {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}
.order-drawer-panel {
  width: min(500px, calc(100vw - 44px)); /* reserves 44px edge on narrow screens */
  max-width: 100vw;
  height: 100%;
  background: var(--bg-surface);
  border-left: 1px solid var(--border-strong);
  box-shadow: var(--shadow-modal);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transform: translateX(100%);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}
.order-drawer-backdrop.open .order-drawer-panel {
  transform: translateX(0);
}
.order-drawer-head {
  padding: 13px 16px;
  border-bottom: 1px solid var(--border);
  background: var(--bg-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-shrink: 0;
}
.order-drawer-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.order-drawer-foot {
  padding: 10px 16px;
  border-top: 1px solid var(--border);
  background: var(--bg-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  flex-shrink: 0;
}

/* Fulfillment Stepper (neutral + --accent, no amber/pink fills) */
.order-stepper {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 4px;
}
.order-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  color: var(--text-muted);
  text-align: center;
}
.order-step-dot {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--bg-subtle);
  color: var(--text-muted);
  font-size: 10px;
  font-weight: 700;
  display: grid;
  place-items: center;
}
.order-step.done .order-step-dot {
  border-color: var(--accent);
  background: var(--accent);
  color: #FFFFFF;
}
.order-step.done { color: var(--text-primary); font-weight: 600; }

/* Payment Breakdown & Line Items */
.order-lines-box {
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--bg-surface);
}
.order-line-row {
  padding: 9px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-bottom: 1px solid var(--border);
  font-size: 12px;
}
.order-line-row:last-child { border-bottom: none; }
.order-breakdown {
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-subtle);
  padding: 11px 12px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 12px;
}

@media (max-width: 1024px) {
  .order-drawer-panel { width: min(440px, 100vw); }
}
```

> **Overflow guard**: Always mount `.order-drawer-backdrop` at root level (sibling to `#modalBg` in `index.html`), **never** inside `.split-shell`, `.right-drawer`, or `.table-wrap`. Closing removes `.open` (`visibility: hidden; pointer-events: none;`), guaranteeing `document.documentElement.scrollWidth === window.innerWidth` at both `1280px` and `1024px`.

### 3.2 Loyalty & Surveys Cards (Neutral Console Tokens)

When rendering optional/pending **Loyalty & Points** or **Surveys** tabs/cards inspired by `crfx_customer_member_detail_page.html`:
- Replace amber "Expiring Soon" card (`bg-warning-bg`) with standard `.crm-kpi-card` + `.dot.amber` + muted helper line.
- Replace star/gold badges and promoter green blocks with `.pill` + `.dot.*`.
- Keep unimplemented values honest (`—` or `Not connected`, never fabricated points or CSAT `4.8`).

```css
/* === Loyalty & Surveys Cards (Strictly Neutral Surfaces) === */
.crm-kpi-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.crm-kpi-card {
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  padding: 11px 12px;
  min-width: 0;
}
.crm-kpi-lbl {
  font-size: 11px;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 5px;
}
.crm-kpi-val {
  font-family: 'Space Grotesk', 'Inter', 'Noto Sans TC', sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
  margin-top: 2px;
}
.crm-progress-track {
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: var(--bg-hover);
  overflow: hidden;
  margin: 7px 0;
}
.crm-progress-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 999px;
}

/* Expandable Survey Accordion */
.crm-survey-card {
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  overflow: hidden;
}
.crm-survey-hd {
  width: 100%;
  padding: 10px 12px;
  border: none;
  background: var(--bg-surface);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  text-align: left;
  cursor: pointer;
}
.crm-survey-hd:hover { background: var(--bg-subtle); }
.crm-survey-qa {
  padding: 10px 12px;
  border-top: 1px solid var(--border);
  background: var(--bg-subtle);
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
}

@media (max-width: 1024px) {
  .crm-kpi-strip { grid-template-columns: 1fr; }
}
```

---

## 4. Inbox Right Rail `Recent Orders` & `Send Reply` Visibility Guard

Fits inside the existing `--drawer-w: 344px` (`padding: 14px`, usable content width `316px`) right drawer (`drawerTab === 'contact'` in `screens-core.js:250-273`).

```css
/* === Inbox Right Rail: Recent Orders (max 3 compact rows) === */
.ib-orders-box {
  border-top: 1px solid var(--border);
  padding-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.ib-orders-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.ib-orders-filter {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: nowrap;
  overflow-x: auto;
  scrollbar-width: none;
}
.ib-orders-filter::-webkit-scrollbar { display: none; }
.ib-orders-pill {
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--bg-surface);
  color: var(--text-secondary);
  font-size: 10.5px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  flex-shrink: 0;
}
.ib-orders-pill.active {
  border-color: var(--accent-border);
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 600;
}
.ib-orders-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ib-order-row {
  width: 100%;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--bg-surface);
  padding: 7px 9px;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.ib-order-row:hover {
  border-color: var(--accent-border);
  background: var(--bg-subtle);
}
.ib-order-top,
.ib-order-sub {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}
.ib-order-id {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-weight: 700;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ib-order-sub {
  font-size: 10.5px;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

/* Search Orders Popover / Modal Sizing */
.ib-order-search-input {
  width: 100%;
  height: 28px;
  padding: 0 9px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--bg-subtle);
  font-size: 11.5px;
  color: var(--text-primary);
}
.order-search-modal .modal-card {
  width: min(560px, calc(100vw - 32px));
  max-height: min(76vh, 620px);
}
.order-search-results {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 360px;
  overflow-y: auto;
}

/* === Inbox Composer & Send Reply Visibility Guard === */
.thread-pane {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.timeline {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
}
.composer-area {
  flex-shrink: 0;
  background: var(--bg-surface);
  border-top: 1px solid var(--border);
  padding: 10px 14px 12px;
}
.composer-box textarea {
  min-height: 54px;
  max-height: 140px;
  overflow-y: auto;
  resize: none; /* prevent dragging textarea over timeline or Send CTA */
}
.composer-footer-bar {
  padding: 6px 10px;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: nowrap;
}
.composer-tools-scroll {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}
.composer-tools-scroll::-webkit-scrollbar { display: none; }
.composer-send-cta {
  flex-shrink: 0;
  white-space: nowrap;
}
```

### Quick Verification Checklist for This Polish Round
- [ ] Zero Tailwind CDN scripts added; all colors trace back to `styles.css` `:root` tokens.
- [ ] No pink, amber, or purple tint backgrounds on statuses, notes, CSAT, loyalty, or order rows.
- [ ] Channel rows inside `Contacts` profile render strictly in order: `WhatsApp`, `Facebook`, `Instagram`, `Email`.
- [ ] Timeline displays plain sanitized text (zero literal `<strong>` tags).
- [ ] `CSAT` renders clean `—` / `Not connected` with no mixed Chinese debug text (`未有 #103，無假值` removed).
- [ ] Opening & closing `.order-drawer-backdrop` causes zero body horizontal overflow at `1280px` (4-pane) and `1024px`.
- [ ] Inbox `Recent Orders` caps at 3 compact cards inside `--drawer-w: 344px`, with inline filter + `Search orders` popover/modal + `View all in CRM` deep-link.
- [ ] `Send` / `Save Note` CTA (`.composer-send-cta`) stays fully visible at all viewport heights ≥ `600px` and when `windowClosed` notice is active.