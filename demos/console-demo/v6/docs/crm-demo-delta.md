# CRFX Console Demo — CRM Profile & Inbox Orders Delta

**Target repo:** `crfx-console-demo` (`app-core.js`, `data-functions.js`, `screens-core.js`, `screens-support.js`, `styles.css`, `index.html`)  
**Companion spec:** `docs/customer-crm-spec.md` (keep data model definitions as baseline; apply only safe optional adapters for demo fixtures)

## 1. Non-Negotiable Scope & Guardrails
- Minimal-diff changes only; do NOT rewrite unrelated pages, routes, or onboarding flows.
- Preserve existing directory rows, filters, test/sample fixtures, and `isTest` / masking rules.
- Keep existing `Contact details` right rail in `#/inbox` intact except for the `Recent Orders` enhancement below.

## 2. Contacts → `Contact details` Routing
- Clicking `Contact details` on a row under `#/contacts` MUST open the in-place **Customer Profile inner view** inside the Contacts workspace.
- Do NOT redirect straight to `#/inbox` chat on `Contact details` click, and do NOT open a new browser tab/external page.
- Provide an explicit secondary action (`Open in Inbox`) inside the profile header for jumping to chat.

## 3. Customer Profile Inner View (CRM Sections)
- **Header:** Avatar (initials + lifecycle colour), display name (with fallback chain), lifecycle chip, owner/assignee, quick actions.
- **Left column:** Identity/handles, connected channels + consent in fixed order (`WhatsApp`, `Facebook`, `Instagram`, `Email`), tags, custom fields.
- **Main tabs:** `Timeline` (chronological notes/events), `Orders` (expandable line items; keep cancelled/refunded visible), `Addresses` (default badge, copyable, no silent address rewriting).
- **Right column:** Order summary (exclude cancelled/refunded from lifetime spend), CSAT, consent overview.
- **Adapter rule:** Wrap existing demo contacts with an adapter so missing CRM fields degrade safely without breaking existing views.

## 4. Inbox Right Rail — `Recent Orders`
- Inside `#/inbox` → `Contact details` → `Recent Orders`, show up to **3 most recent orders** for the active contact (order no., date, status chip, total).
- Add a compact inline filter/lookup input scoped to the active contact first, plus a `Search orders` fallback (modal/popover or prefilled lookup) that does not expand the side rail awkwardly.
- Keep `View all in CRM` deep-linking to that contact's Contacts profile inner view (Orders context).

## 5. States, Copy & Verification
- Every section supports **Live**, **API-pending**, and **Empty** states per-section (no fabricated numbers or silent recomputation).
- Keep UI copy language consistent with the existing demo surface (avoid mixing ad-hoc strings across adjacent cards).
- Verification:
  - Syntax / build check passes (`node --check` / project check).
  - `1280px` (4 panes open) and `1024px`: zero horizontal overflow, `Send Reply` remains visible, thumbnail strip / composer stays bounded.
  - Report all modified files and remaining API-pending TODOs.