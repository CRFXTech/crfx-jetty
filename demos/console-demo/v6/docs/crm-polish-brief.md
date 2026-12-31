# CRM Profile & Inbox Polish Brief (Data / Handoff Reference)

- **Reference inspiration:** `crfx_customer_member_detail_page.html` (feature ideas only: Addresses cards, Channels & Consent matrix, Orders slide-over drawer, Loyalty/Points ledger & adjust modal, Surveys Q&A).
- **Guardrails:** Keep `crfx-console-demo` vanilla JS + `styles.css` shell intact; no Tailwind CDN; preserve `isTest` / masking rules; mark unbacked modules (Loyalty/Points, full Consent Audit, multi-address sync) as `API pending` / fixture-only without fabricating live metrics.
- **Confirmed fixes from current build:**
  1. Escape/format timeline HTML (`<strong>` must not render as literal text).
  2. Unify channel status pills (`Linked`, `Not linked`, `API pending`) and remove ad-hoc Chinese notes in `CSAT`.
  3. Add rich fixture data for at least one sample contact while keeping safe fallbacks (`—` / empty) for others.
  4. Verify `1280px` (4-pane) and `1024px` browser screenshots for both `#/contacts` inner view and `#/inbox` `Recent Orders`.