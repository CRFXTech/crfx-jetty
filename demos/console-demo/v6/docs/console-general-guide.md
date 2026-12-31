# CRFX WP Console — General Maintenance & Responsive Guide

> **Scope**: Applies to **ALL 15 Console pages** and any future views maintained in VS Code.
> **Baseline Authority**:
> 1. Visual look (colors, density, cards, whitespace) → live screenshots (`cap-live-dashboard.png`, `cap-live-inbox.png`, `cap-live-login.png`)
> 2. Shell structure & interactive states → locked HTMLs (`Console-Dashboard-v1`, `Console-Inbox-v2.1`)
> 3. Feature scope & verified status → `01-full-function-list.md` / `data-functions.js` (`165` items: `19 live` / `37 partial` / `109 missing`)
> 4. Flow sequence → `02-onboarding-steps.md` / `window.CRFX_FLOW_STEPS` (`10` Onboarding + `9` Daily)
>
> **Notation used in this doc**:
> - `[Current]` = Selector, token, or JS hook **already implemented** in the v1 mockup files.
> - `[Contract]` = Required rule/enhancement for VS Code to implement or preserve so overflow and regression bugs cannot occur.

---

## 1. Visual & Copy Baseline

### 1.1 Color Palette (`styles.css` `:root`)

| Token | Value | Usage |
|---|---|---|
| `--bg-canvas` | `#F4F6F9` | Global app & page canvas background (cool grey only) |
| `--bg-canvas-alt` | `#F6F8FC` | Secondary canvas (e.g., `.canvas-bg` dot grid) |
| `--bg-surface` | `#FFFFFF` | Cards, rails, drawers, topbar, modals, table surfaces |
| `--bg-subtle` | `#F8FAFC` | Flow bar, toolbars, `.notice-bar`, table headers, internal notes |
| `--bg-hover` | `#F1F5F9` | Row/button hover fill |
| `--bg-input-auth` | `#EBF0FA` | Auth card inputs only (`.auth-input`) |
| `--border` | `#E5E7EB` | Default `1px` hairline divider & card border |
| `--border-strong` | `#CBD5E1` | Emphasis borders (popovers, phone frame, dashed notes, failed message box, switches) |
| `--text-primary` | `#111827` | Headings, primary labels, table values |
| `--text-secondary` | `#4B5563` | Body copy, nav items, secondary labels |
| `--text-muted` | `#6B7280` | Breadcrumbs, timestamps, kickers, helper text |
| `--accent` | `#2f72f6` | Primary CTAs, active tabs/nav, links, progress fill, active left bar |
| `--accent-hover` | `#1d5fe0` | Primary button hover |
| `--accent-soft` | `#EEF4FF` | Active nav bg, selected table/conv row, outgoing bubble, info notice bar |
| `--accent-border` | `#BFDBFE` | Active pill, outgoing bubble border, info notice border |
| `--dark-cta` | `#0B1120` | Auth `Sign In` CTA, brand logo backing, toast bg, phone preview header |
| `--success` | `#10B981` | Green status dot (`live` / `Connected` / `Completed` / `Published`) |
| `--success-text` | `#059669` | Text for live/connected labels and `.step-ic.done` |
| `--warn-dot` | `#D97706` | Amber status dot (`partial` / `Window closed` / notification indicator) |
| `--danger-dot` | `#DC2626` | Red status dot (`Failed`) & error input border |
| `--danger-text` | `#B91C1C` | Destructive text (`Delete`, `Block`, validation error, failed send error line) |
| `--gray-dot` | `#CBD5E1` | Grey status dot (`missing` / `Draft` / `Not live` / `Coming soon`) |

**Hard color rules**:
- **NO pink or yellow background tints** anywhere in the Console (including internal notes, 24h closed-window banners, failed-send boxes, and warnings). Use neutral `--bg-subtle` (`#F8FAFC`) + `--border-strong` (`#CBD5E1`) + a `6px` status dot (`.dot.amber` / `.dot.red`).
- **Exception**: `.avatar.green` (`#ECFDF5` / `#059669`), `.step-ic.done` (`#ECFDF5` / `#059669`), and `.wa-badge-box` (`#22C55E`) are allowed for small icon/avatar badges matching the live Dashboard screenshot.
- **No gradient heroes, glassmorphism, or heavy floating shadows** inside Console workspaces.

### 1.2 Borders, Radii & Shadows

| Category | Token / Rule | Value |
|---|---|---|
| Hairline divider | Pane separation | `1px solid var(--border)` (never use floating cards with wide gaps to fake columns) |
| Internal note | `.note-box` | `1px dashed var(--border-strong)` on `--bg-subtle` |
| Active nav indicator | `.nav-btn.active::before` | `2.5px` wide left bar in `--accent`, `top/bottom: 6px` |
| Small radius | `--radius-sm` | `6px` (buttons, inputs, nav items, calendar chips) |
| Medium radius | `--radius-md` | `8px` (notice bars, step rows, toasts, note boxes) |
| Large radius | `--radius-lg` | `12px` (cards, modals, table wraps, composer box, workflow nodes) |
| Special radii | Auth / Phone / Pills | Auth card `14px`, Phone frame `24px`, Pills/Avatars/Switches `999px` / `50%` |
| Focus ring | Inputs / selects / textareas | `outline: 2px solid rgba(47, 114, 246, 0.16); border-color: var(--accent);` |
| Soft shadow | `--shadow-soft` | `0 1px 2px rgba(15, 23, 42, 0.04)` (phone preview) |
| Popover shadow | `--shadow-pop` | `0 12px 32px rgba(15, 23, 42, 0.12)` (overlay drawer, popover, toast) |
| Modal shadow | `--shadow-modal` | `0 24px 60px rgba(15, 23, 42, 0.18)` (modals, `.registry-drawer`) |

### 1.3 Spacing & Pane Width Tokens (`styles.css` `:root`)

| Token / Selector | Value | Notes |
|---|---|---|
| `--rail-w` | `224px` | Default expanded Left Rail (`220–240px` range) |
| `--rail-collapsed-w` | `56px` | Collapsed icon rail |
| `--sub-w` | `224px` | Inbox queue/lifecycle sub-panel |
| `--sub-collapsed-w` | `48px` | Collapsed Inbox sub-panel mini rail |
| `--list-w` | `288px` | Inbox conversation list pane |
| `--drawer-w` | `344px` | Inbox right details drawer |
| `--drawer-rail-w` | `44px` | Inbox pure-icon drawer switcher rail |
| `.bc-status-rail` | `196px` | Broadcasts status rail (reused at `210px` Settings / `236px` Analytics) |
| `.bc-drawer` | `360px` | Broadcasts Record Drawer |
| `.flow-bar` | `height: 34px` | Optional slim 19-step flow guide strip (NOT page nav tabs) |
| `.rail-head` / `.drawer-head` | `height: 52px` | Left rail brand header & right drawer header |
| `.topbar` | `height: 48px` | Global breadcrumb + connection pill + search + bell + `?` |
| `.page-scroll` | `padding: 18px 24px 28px` | Standard scrollable page container |
| `.page-inner` | `max-width: 1200px` | Constrained page content (`.wide` removes max-width for tables/grids) |
| `.card` / `.card-tight` | `16px 18px` / `12px 14px` | Card internal padding |
| Standard stack gap | `14px` (page) / `12px` (grids) / `10px` (modals) | Vertical/grid rhythm |

### 1.4 Typography

- **Body / UI font**: `'Inter', 'Noto Sans TC', -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` (`12.5px`, `line-height: 1.45`).
- **Display / Headings / Brand**: `.heading-font`, `.page-title`, `.brand-title` → `'Space Grotesk', 'Inter', 'Noto Sans TC', sans-serif`.
- **Monospace IDs / codes**: `.mono` → `ui-monospace, SFMono-Regular, Menlo, monospace` (`11.5px`).
- **Numeric alignment**: Always apply `.num` (`font-variant-numeric: tabular-nums`) on KPIs, table counts, phone numbers, timestamps, and badge counts.
- **Scale**:
  - `.page-kicker`: `10px`, uppercase, `letter-spacing: 0.08em`, `font-weight: 600`, `--text-muted`
  - `.page-title`: `21px`, `font-weight: 700`, `letter-spacing: -0.02em`
  - `.card-title`: `13.5px`, `font-weight: 700`
  - `.data-table thead th`: `11px`, `font-weight: 600`, `--text-muted`, sticky `top: 0`
  - `.data-table tbody td`: `12px`, `--text-primary`
- **No emojis in headings** — use crisp outline SVGs from `window.CRFX.ICONS`.

### 1.5 Badges, Pills, Dots & Avatars

- **Status Dots (`.dot`)**: `6px × 6px` circle paired with neutral text — **never flood an entire row or button with status color**.
  - `.dot.green` / `.dot.live` → `--success` (`已 live`, `Connected`, `Completed`, `Published`, `Indexed`)
  - `.dot.amber` / `.dot.partial` → `--warn-dot` (`部分`, `Window closed`, notification dot)
  - `.dot.red` / `.dot.failed` → `--danger-dot` (`Failed`, error line)
  - `.dot.blue` / `.dot.progress` → `--accent` (`Scheduled`, `In Progress`)
  - `.dot.gray` / `.dot.missing` / `.dot.off` → `--gray-dot` (`未有`, `Draft`, `Not live`, `Coming soon`)
- **Pills (`.pill`)**: `padding: 2px 8px`, `border-radius: 999px`, `1px solid var(--border)`, `--bg-subtle`, `11px`, `white-space: nowrap`. Use `.pill.accent` only for primary callouts (`ALL SET`, `STEP 3 OF 4`, default badges).
- **Nav Unread Badge (`.nav-badge`)**: `min-width: 18px`, `height: 18px`, `--accent` fill, white text `10px` bold.
- **Registry Overlay Tag (`.fn-ref`)**: **Hidden by default** (`display: none`). Shown only when user toggles `對照標籤` (`body.show-fn-refs`). Keep product screens visually clean.
- **Avatars (`.avatar`)**: Circular initials badge — default `28px` (`#DBEAFE` / `--accent`), `.md` `32px`, `.sm` `26px`; tones: `.green`, `.slate`, `.blue`, `.dark`.

### 1.6 Shell, Left Rail & Top Bar Conventions

- **No horizontal top page-tab bar.** Primary navigation lives exclusively in `.left-rail` (`#railNav`).
- **Authentic Brand Mark**: `#brandLogoImg` is populated from `CRFX_LOGO_DATA_URI` (`22×22` lossless PNG cropped from `cap-live-login.png`). Never replace with a hand-drawn SVG approximation.
- **Left Rail Item Order** (`NAV_ITEMS` in `app-core.js`, 15 entries):
  1. `Dashboard` → `dashboard`
  2. `Inbox` → `inbox` (live unread badge via `unreadOpenCount()`)
  3. `Contacts` → `contacts`
  4. `Customers` → `contacts` (alias to unified model; toast confirms no separate page/count)
  5. `Templates` → `broadcasts` (`sub: 'templates'`)
  6. `Cases` → `academy` (`sub: 'cases'`)
  7. `Broadcast` → `broadcasts` (`sub: 'list'`)
  8. `Automation` → `workflows` (`sub: 'rules'`)
  9. `Workflows` → `workflows` (`sub: 'builder'`)
  10. `Knowledge Base` → `ai` (`sub: 'kb'`)
  11. `AI Agents` → `ai` (`sub: 'main'`)
  12. `Usage & Costs` → `analytics` (`sub: 'kpi'`)
  13. `Settings` → `settings` (`sub: 'org'`)
  14. `Security` → `settings` (`sub: 'security'`)
  15. `Admin` → `settings` (`sub: 'admin'`)
- **Bottom `CHANNELS` Section**:
  - `WhatsApp` (`● Connected`), `Facebook` (`● Connected`), `Instagram` (`● Connected`), `LINE` (`Coming soon`, `.dot.off`).
  - **Honesty disclosure**: Per `01-full-function-list.md`, `#15 Instagram` and `#16 Messenger` are verified `未有`. The left rail keeps the live screenshot visual dots, while tooltips, `data-functions.js`, and the `Channels` page cards disclose the verified `未有` status.
- **Rail Footer**: Company user card (`Crufex Limited (Owner)` / `samuel.lai@crufex.com` / `Sign out` → `auth`) + `#railCollapseBtn` (`Collapse`).
- **Top Bar (`#topBar`)**: Left breadcrumb (`CRFX / <Page>`), right `.conn-pill` (`+1 555-148-5530 (Test Number) • Connected`), `#globalSearch` (filters left rail items), `#notifBtn` (`.popover#notifPopover`), `#helpBtn` (15-page directory modal).
- **Fullscreen Mode**: `.app-shell.fullscreen-mode` hides `.left-rail` and `.topbar` strictly for `auth` and `public`.
- **Footer © line**: `&copy; 2026 CruFex Limited. All rights reserved.` on Dashboard, Auth, and Public Site.

### 1.7 English / Cantonese Copy & API-Pending Rules

- **Bilingual convention**: Structural navigation, status words (`Connected`, `Draft`, `Scheduled`, `Completed`, `Failed`), and table headers stay concise **English** (matching live screenshots); product explanations, flow hints, empty/pending disclosures, and Hong Kong business context use natural **Traditional Chinese / Cantonese** (`已 live`, `部分`, `未有`, `待定`, `對照標籤`).
- **Per-section state honesty** (never blur states across a page):
  - **Live (`已 live`)**: Real behavior proven (e.g., WhatsApp new number `#12`, Inbox core `#26`, Assign `#33`, 15 seeded templates `#63`, 2FA `#141`, Login as `#164`).
  - **Partial (`部分`)**: Render real UI + clearly note the missing half (e.g., Coexistence `#13` pending Meta case `30106467712370246` / error `133010`; AI Agents `#86`本體在場、真 LLM 未接通; KB `#90` file upload live, URL/sitemap missing).
  - **API-pending / Missing (`未有`)**: Still render the target layout/workflow so UX can be reviewed, labeled with `.dot.gray` + `未有` (or `Coming soon` for LINE). Never pretend it is backed by a live API.
  - **Empty**: Actionable neutral empty state (e.g., `No matching conversations.`, `No calls yet.`, `No delivery logs yet.`).
- **Zero fabricated values**:
  - Unknown/unapproved pricing → **`待定`** (never invent `HK$490` or unit rates).
  - Unimplemented CSAT → **`—`** (never fabricate satisfaction scores).
  - Do **NOT** plaster "Placeholder data / 示例數據" warning banners across every card; document sample data once in `README.md`.
  - Keep Dashboard free of AI Credits cards or extra KPI rows beyond the locked 3 KPIs (`Unreplied`, `Open conversations`, `Latest broadcast`).

---

## 2. Responsive & Overflow Micro-Interactions

### 2.1 Inbox Thread Top Action Bar (`.thread-head`) Auto-Hide & Restore

`[Current]` In `styles.css` lines 953–962 and `screens-core.js` lines 392–418, `.thread-head` currently renders:
- **Left block**: Contact avatar + name + `Window closed` / `24h open` pill + phone/channel line
- **Right controls**:
  1. `Drawer` mode `<select>` (`auto-collapse-left` / `overlay` / `push`)
  2. Lifecycle `<select>` (7 stages)
  3. `Assign to` `<select>` (5 assignees)
  4. `Snooze` `<button>`
  5. `Close` / `Reopen` `<button>`

Currently `.thread-head` uses `flex-wrap: wrap`, which allows a tall two-row header and risks clipping controls when the 4-pane width tightens (e.g., `1280px` with right drawer open, or `1024px`).

`[Contract]` VS Code must enforce single-row stability with **progressive priority collapse + automatic restore**:

1. **Container query context**: Set `container-type: inline-size; container-name: thread;` on `.thread-pane` and prevent horizontal overflow (`min-width: 0; overflow: hidden;` on `.thread-head`, `.thread-head-left`, `.thread-head-actions`).
2. **Keep primary identity always readable**: Name truncates cleanly with `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`; avatar and status dot never shrink (`flex-shrink: 0`).
3. **Priority tiers (by `.thread-pane` inline width)**:

| Thread Pane Inline Width | Visible Directly in `.thread-head` | Auto-Hidden into Overflow `More (⋯)` Popover | Notes |
|---|---|---|---|
| **≥ 640px** (wide / drawer closed) | Identity + `Window` pill + `Drawer` select + `Lifecycle` select + `Assign to` select + `Snooze` + `Close` | None (all controls visible) | Full baseline restored cleanly |
| **520px – 639px** (tight 4-pane) | Identity + `Window` pill + `Lifecycle` + `Assign to` + `Close` | `Drawer` mode selector, `Snooze` | Compact horizontal spacing (`gap: 5px`) |
| **420px – 519px** (narrow / drawer open on 1024–1180px) | Identity (ellipsized) + `Assign to` (max `110px`) + `Close` | `Drawer` mode selector, `Lifecycle` select, `Snooze` | Hide `Window` pill text (dot only) |
| **< 420px** (extreme squeeze) | Identity (ellipsized) + `Close` + `⋯` button | `Drawer` mode, `Lifecycle`, `Assign to`, `Snooze` | Zero horizontal scroll or clipping |

4. **Auto-restore guarantee**:
   - Closing the right drawer or widening the viewport immediately restores hidden controls in reverse order (CSS `@container` handles this declaratively with zero stale JS flags; if mirrored in JS via `ResizeObserver`, re-compute on every observation and **never** permanently mutate `display: none` inline).
   - If the `⋯` overflow popover is open when the pane widens past `640px`, auto-close the popover so no duplicate controls appear.
   - Keyboard / ARIA: `⋯` button toggles `aria-expanded`; menu items execute the exact same handlers (`_setDrawerMode`, `_updateConvField`, `Snooze` toast/action) so state stays single-sourced.
   - **Action bar must stay one line** (`flex-wrap: nowrap`) on desktop; never wrap `Close` onto a second row underneath the contact name.

### 2.2 Multi-Pane & Drawer Collapse Rules

`[Current]` `app-core.js` manages `state.leftCollapsed`, `state.leftAutoCollapsed`, and `state.inbox.drawerMode` (default: `'auto-collapse-left'`). `screens-core.js` runs `applyInboxDrawerLayout()`.

| `drawerMode` | On Right Drawer Open | On Right Drawer Close | On Leaving `inbox` (`go(page)`) |
|---|---|---|---|
| `auto-collapse-left` **(default)** | If `!state.leftCollapsed`: collapse Left Rail (`224px` → `56px`) and set `state.leftAutoCollapsed = true` | If `state.leftAutoCollapsed`: expand Left Rail (`56px` → `224px`) and reset flag | If `state.leftAutoCollapsed`: restore Left Rail cleanly (`app-core.js:602-605`) |
| `overlay` | `.split-shell.drawer-overlay` floats `.right-drawer` (`position: absolute; right: 44px;`) with `--shadow-pop`; Left Rail unchanged | Slide drawer out via `translateX(calc(100% + 44px))`, `pointer-events: none` | No Left Rail mutation |
| `push` | Inline flex resize; squeezes `.thread-pane` while keeping Left Rail as-is | Reclaims `344px` width for `.thread-pane` | No Left Rail mutation |

`[Contract]` **Additional narrow-viewport guardrails**:
- At **`≤ 1024px`**: If user opens the Inbox right drawer while Left Rail is expanded, automatically switch effective layout to `overlay` (or collapse both `.left-rail` to `56px` AND `.inbox-sub` to `48px` mini rail) so `.thread-pane` never shrinks below `300px`.
- Respect manual collapses: If the user explicitly clicked `#railCollapseBtn` (`state.leftAutoCollapsed === false`), closing the right drawer must **NOT** force-expand the Left Rail.
- Always keep `.drawer-rail` (`44px`) visible on the far right edge so users can reopen or switch `Contact details` / `Calls` / `History` tabs at any width.

### 2.3 Composer Height Bounds

`[Current]` `.composer-box textarea` (`styles.css:1024-1034`) has `min-height: 54px; max-height: 120px; resize: vertical;`.

`[Contract]` Maintain strict vertical bounds so long drafts never starve `.timeline`:
- Keep `.composer-area` as `flex-shrink: 0` inside `.thread-pane` (`display: flex; flex-direction: column; overflow: hidden;`).
- Keep `.timeline` as `flex: 1; min-height: 0; overflow-y: auto;`.
- Constrain composer textarea to `min-height: 54px; max-height: 140px; overflow-y: auto;` (auto-grow capped at `140px`, then scroll internally). Disable unconstrained `resize: vertical` or clamp via `resize: none` / JS cap so a user cannot drag the textarea over the message history.
- Keep `windowClosed` `.notice-bar` compact (`max-height` ~2 lines, `gap: 8px`) with `Pick Template` button set to `flex-shrink: 0; white-space: nowrap;`.

### 2.4 Thumbnail Strip Scroll Behavior

`[Contract]` Applies to Inbox multi-attachment previews, Broadcasts Carousel template cards (`#58`, `0/5`), and future Catalog product card pickers inside composers:
- Container class convention: `.thumb-strip`:
  ```css
  .thumb-strip {
    display: flex;
    flex-wrap: nowrap;
    gap: 8px;
    padding: 8px 10px;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: thin;
    scroll-snap-type: x proximity;
    border-bottom: 1px solid var(--border);
  }
  .thumb-item {
    position: relative;
    width: 56px;
    height: 56px;
    flex: 0 0 56px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    background: var(--bg-subtle);
    scroll-snap-align: start;
    overflow: hidden;
  }
  ```
- **Rules**:
  - **Never wrap** thumbnails into multiple rows inside the composer (would break viewport height budget).
  - Never allow the strip to widen `.composer-box` or `.thread-pane` (parent MUST have `min-width: 0;`).
  - Remove (`×`) button overlays top-right inside each `.thumb-item`; clicking a thumbnail previews it in the shared `#modalBg` modal.

### 2.5 Sticky / Always-Visible Send CTA Guards

`[Contract]`
- The composer footer toolbar containing **Send** / **Save Note** (`.composer-footer`) must use `display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: nowrap;`.
- The **Send** / **Save Note** button must have `flex-shrink: 0; white-space: nowrap;`.
- The left icon toolbar (`/`, emoji, voice, attachment) gets `min-width: 0; overflow-x: auto; scrollbar-width: none;` so secondary tool icons scroll or hide before the **Send** CTA ever gets squeezed or clipped.
- At **any** viewport height ≥ `600px` and **any** draft length / thumbnail strip / `windowClosed` banner state, the **Send** button must remain 100% visible inside the viewport without scrolling `.thread-pane` or `body`.

---

## 3. Technical Anchors

### 3.1 Key CSS Selectors

| Area | `[Current]` Selectors | `[Contract]` Additions for VS Code |
|---|---|---|
| Shell | `.app-root`, `.flow-bar`, `.app-shell`, `.app-shell.fullscreen-mode`, `.workspace`, `.screen-root` | — |
| Left Rail | `.left-rail`, `.left-rail.collapsed`, `.rail-head`, `.rail-nav`, `.nav-btn`, `.nav-btn.active`, `.ch-row`, `.rail-user`, `.rail-collapse-btn` | — |
| Top Bar | `.topbar`, `.crumb`, `.topbar-right`, `.conn-pill`, `.search-wrap`, `.search-input`, `.icon-btn`, `.notif-dot` | Hide `#globalSearch` width down to `120px` below `1100px` |
| Standard Pages | `.page-scroll`, `.page-inner`, `.page-inner.wide`, `.page-head`, `.sub-tabs`, `.sub-tab.active`, `.card`, `.card-tight`, `.table-wrap`, `.data-table` | — |
| Inbox 4-Pane | `.split-shell`, `.split-shell.drawer-overlay`, `.inbox-sub`, `.inbox-sub.collapsed`, `.conv-list-pane`, `.thread-pane`, `.thread-head`, `.timeline`, `.composer-area`, `.composer-box`, `.right-drawer`, `.right-drawer.closed`, `.drawer-rail` | `.thread-head-left`, `.thread-head-actions`, `.thread-overflow-btn`, `.thread-overflow-menu`, `.thumb-strip`, `.thumb-item`, `.composer-toolbar-left` |
| Broadcasts | `.bc-status-rail`, `.bc-drawer`, `.cal-grid`, `.cal-cell`, `.cal-chip`, `.phone-frame` | Enforce `max-width: 100%` overflow scroll for `.cal-grid` on `< 1100px` |
| Overlays | `.modal-bg.open`, `.modal-card`, `.modal-card.wide`, `.registry-drawer.open`, `.popover.open`, `.toast.show` | Trap `Escape` key to close topmost open overlay |
| Registry Badges | `.fn-ref`, `body.show-fn-refs .fn-ref` | Keep default OFF |

### 3.2 Media & Container Breakpoints

| Breakpoint | Type | Behavior |
|---|---|---|
| `max-width: 1280px` | `@media` `[Contract]` | Keep 4-pane Inbox functional; default drawer auto-collapses Left Rail (`224px → 56px`), leaving `1280 - 56 - 224 - 288 - 344 - 44 = 324px` (tight!) — or auto-collapse `.inbox-sub` (`224px → 48px`) to give `.thread-pane` `500px` comfortable reading width |
| `max-width: 1024px` | `@media` `[Current]` | Stacks `.dash-hero`, `.dash-split`, `.kpi-grid`, `.shortcut-grid`, `.grid-4`, `.grid-3`, `.form-grid-2`, `.grid-2` to `1fr`; hides `.conn-pill` |
| `max-width: 1024px` (Inbox) | `@media` `[Contract]` | Force `.right-drawer` into overlay mode (`right: 44px`) so `.thread-pane` keeps full width; tighten `.conv-list-pane` to `248px` |
| `inline-size < 640px` | `@container thread` `[Contract]` | Collapse `Drawer` mode selector & `Snooze` into `⋯` |
| `inline-size < 520px` | `@container thread` `[Contract]` | Also collapse `Lifecycle` select into `⋯`; condense `Window` pill to dot + tooltip |
| `inline-size < 420px` | `@container thread` `[Contract]` | Also collapse `Assign to` select into `⋯`; keep contact name + `Close` + `⋯` only |

### 3.3 JS State, Resize & Mutation Hooks (`app-core.js` / `screens-core.js`)

| Hook / Symbol | Status | Role & Maintenance Notes |
|---|---|---|
| `window.CRFX.state` | `[Current]` | Single global state object (`page`, `navKey`, `sub`, `leftCollapsed`, `leftAutoCollapsed`, `flowStep`, `showFnRefs`, `dashVariant`, `inbox`, `newContactDraft`, `contacts`, `broadcasts`, `ai`, `workflows`, `analytics`, `settings`, `catalog`, `callsAds`, `academy`). |
| `window.CRFX.go(page, sub)` | `[Current]` | Hash router (`#/<page>`), updates `crumbActive`, restores `leftAutoCollapsed` when leaving `inbox`, calls `renderLeftRail()` and `renderScreen()`. |
| `window.CRFX.renderScreen()` | `[Current]` | Calls `window.CRFX_SCREENS[state.page](root)`. **Note**: full `innerHTML` replacement — any scroll position or `ResizeObserver` attached inside `#screenRoot` must be preserved/re-bound after render! |
| `applyInboxDrawerLayout()` / `C._applyInboxDrawer` | `[Current]` | Syncs `state.leftCollapsed` & `state.leftAutoCollapsed` when `drawerMode === 'auto-collapse-left'`. |
| `C.openCreateContactModal()` / `C.renderCreateContactFormHtml()` / `C.requestCloseCreateContact()` / `C.commitCreateContact()` | `[Current]` | Shared Create Contact form & dirty-state discard guard reused identically across Inbox & Contacts. **Never fork a second form.** |
| `ResizeObserver` on `.thread-pane` | `[Contract]` | Disconnect previous observer before re-rendering `#screenRoot`, then re-attach with `requestAnimationFrame` throttle. Sets `data-head-tier="full\|compact\|narrow\|minimal"` on `.thread-head` if browser target lacks `@container` support. |
| `MutationObserver` / Draft Preservation | `[Contract]` | Before `renderScreen()` inside Inbox, cache `#ibComposer.value`, cursor selection, `.timeline.scrollTop`, and `.conv-scroll.scrollTop`; restore after DOM replacement so typing or incoming message updates never wipe user drafts. |
| `window.matchMedia('(max-width: 1024px)')` | `[Contract]` | Listener updates effective overlay drawer mode on resize across the `1024px` boundary without overwriting user's saved desktop `drawerMode` preference. |

---

## 4. Verification Checklists

### 4.1 At `1280px` Width (Desktop 4-Pane Baseline)
- [ ] Left Rail expanded (`224px`) on Dashboard; **no** horizontal top page-tab bar.
- [ ] Opening Inbox Right Drawer (`Contact details`) in default `auto-collapse-left` mode collapses Left Rail (`224px → 56px`); closing restores Left Rail (`56px → 224px`).
- [ ] Manually collapsing Left Rail then opening & closing Right Drawer does **not** force-expand Left Rail.
- [ ] Thread header (`.thread-head`) stays on **one clean row** with zero horizontal clipping or scrollbar when Right Drawer is open AND closed.
- [ ] Switching `drawerMode` between `auto-collapse-left`, `overlay`, and `push` behaves distinctly and restores cleanly.
- [ ] Closing Right Drawer / expanding Left Rail restores any auto-hidden header controls (`Drawer`, `Snooze`, `Lifecycle`, `Assign to`).
- [ ] Typing a 10-line draft + adding >5 attachment thumbnails keeps `.composer-box` bounded (`max-height: 140px`), `.thumb-strip` horizontally scrollable, and **Send** CTA fully visible.
- [ ] Broadcasts Table displays **only the 9 allowed columns** (`Status`, `Time`, `Name`, `Labels`, `Channel`, `Segment`, `Recipients`, `Total Messages`, `Actions`); delivery/read rows appear only in the `360px` Record Drawer.
- [ ] No pink or yellow background tints anywhere; `#編號` `.fn-ref` badges remain hidden unless `對照標籤` is turned ON.

### 4.2 At `1024px` Width (Tablet / Narrow Laptop)
- [ ] Dashboard cards (`.dash-hero`, `.kpi-grid`, `.dash-split`, `.shortcut-grid`) stack cleanly to `1fr` with zero horizontal page overflow (`document.documentElement.scrollWidth <= 1024`).
- [ ] Top Bar `.conn-pill` hides cleanly (`display: none` per `@media (max-width: 1024px)`) while breadcrumb, search, bell, and `?` stay aligned on one line.
- [ ] Inbox Right Drawer switches gracefully to overlay (or collapses `.inbox-sub` to `48px` rail) so `.thread-pane` remains usable (`>= 300px`).
- [ ] `.thread-head` auto-collapses secondary actions into the `⋯` overflow menu; `Close` CTA remains clickable and unclipped.
- [ ] Composer **Send** / **Save Note** button stays visible above the bottom viewport fold.
- [ ] Contacts, Analytics (11 distinct reports), and Settings tables scroll horizontally inside `.table-wrap` without causing body-level horizontal overflow.
- [ ] Auth centered card and Public Site hero (`Start small. Build with craft. Scale with AI.`) stay centered and unclipped.