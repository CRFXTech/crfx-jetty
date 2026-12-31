# Minimal Dark Tooltip (Mouse-Over Remarks) — UI/UX Spec, Requirements & Implementation Guide

* **Document Type:** UI/UX Specification & Engineering Implementation Guide
* **Target Audience:** AI Coding Agents (Copilot / Cursor / Claude Code / Bot), Frontend Engineers, UI Designers
* **Reference Style:** Clean SaaS Icon-Rail Tooltip (Dark charcoal bubble, white crisp text, subtle directional arrow, light hover highlight on trigger)
* **Status:** Ready for Handoff

---

## 1. Executive Summary & Design Intent

This specification defines the **Minimal Dark Tooltip** pattern for icon-only navigation rails, action buttons, and compact toolbars. Its purpose is to provide crisp, concise labels on mouse-over or keyboard focus without relying on sluggish, inconsistent browser-native `title` tooltips.

### Core Design Pillars

1. **High Contrast, Low Noise:** Dark charcoal background (`#2d3135` / `#33373b`) with crisp white text (`#ffffff`) makes the label instantly readable against light or neutral UI surfaces.
2. **Concise Copywriting (Tone):** Short, direct noun phrases or verb-object pairs (1–3 words, e.g., `AI Agents`, `Inbox`, `Settings`). No trailing periods, no explanatory sentences.
3. **Clear Spatial Anchor:** A small directional triangle (arrow/caret) points directly back to the hovered icon, positioned with a subtle breathing gap (`8px`–`10px`).
4. **Cohesive Hover State:** The trigger icon button displays a soft light-gray background highlight while hovered or focused, pairing visually with the floating tooltip.
5. **Fast & Predictable Interaction:** Appears quickly with a subtle fade/slide transition (`120ms–180ms`) and hides immediately on mouse leave or blur.

---

## 2. Functional & Visual Requirements (REQ)

| ID | Category | Requirement | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| **REQ-01** | Replacement | Remove native browser `title` | Icon buttons and rail items MUST NOT use native HTML `title=""` attributes (which cause double tooltips and OS-inconsistent styling). Use `aria-label` + custom tooltip instead. |
| **REQ-02** | Visuals | Dark charcoal pill geometry | Background: `#2d3135` (or CSS token `--tooltip-bg`). Text: `#ffffff`. Border radius: `6px`–`8px`. Font size: `12px`–`13px`, medium weight (`500`). Padding: `6px 10px`. |
| **REQ-03** | Geometry | Directional arrow (caret) | Includes a small `5px`–`6px` triangular pointer aimed at the center of the trigger element (e.g., left-pointing arrow for a left sidebar rail). |
| **REQ-04** | Positioning | Clean offset & no clipping | Offset `8px`–`12px` from the trigger edge (`left: calc(100% + 10px)` for sidebar rails). Must sit above sibling panels via proper `z-index` (e.g., `z-index: 1000+`) and must NOT be clipped by parent `overflow: hidden`. |
| **REQ-05** | Trigger Feedback | Paired icon highlight | Hovering/focusing the trigger displays a soft rounded rectangular background (e.g., `rgba(15, 23, 42, 0.06)` / `#eef0f4`) behind the icon. |
| **REQ-06** | Motion | Snappy entrance / instant exit | Fade-in + tiny horizontal/vertical nudge (`2px`–`4px`) over `150ms ease`. Avoid long delays or bouncy animations. |
| **REQ-07** | Content Tone | Short & scannable labels | Copy stays within 1–3 words (Title Case or concise Chinese), `white-space: nowrap`, no punctuation clutter. |
| **REQ-08** | Accessibility | Keyboard & screen reader support | Tooltip appears on `:focus-visible` as well as `:hover`. Trigger carries `aria-label` or `aria-describedby`. |

---

## 3. Subtle UI/UX Details Often Missed

* **Pointer-events pass-through:** Always set `pointer-events: none` on the tooltip element itself so the mouse cursor doesn't accidentally flicker or trap hover states on the bubble.
* **No wrapping:** Always apply `white-space: nowrap` so short phrases like `AI Agents` never awkwardly break into two lines.
* **Overflow clipping trap:** If a sidebar uses `overflow-y: auto` for scrolling, CSS-only child tooltips positioned outside the right edge (`left: 100%`) **will get clipped**. For scrollable rails, use either a Portal/fixed-positioned tooltip (JS positioning via `getBoundingClientRect()`) or Floating UI / Radix Tooltip.
* **Subtle shadow:** Add a soft ambient shadow (`0 4px 12px rgba(0, 0, 0, 0.14)`) to lift the tooltip cleanly off overlapping borders or cards.
* **Touch devices:** Disable hover-sticky tooltips on touch viewports (`@media (hover: hover)`).

---

## 4. Technical Implementation Options

### Option A: Pure CSS (Best for Non-Scrolling Toolbars & Simple Rails)

```html
<button class="nav-item" type="button" data-tooltip="AI Agents" aria-label="AI Agents">
  <!-- SVG icon here -->
</button>
```

```css
.nav-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #374151;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.nav-item:hover,
.nav-item:focus-visible {
  background-color: #eef0f4;
  color: #111827;
  outline: none;
}

/* Tooltip bubble (Right side of a left sidebar rail) */
@media (hover: hover) {
  .nav-item[data-tooltip]::after {
    content: attr(data-tooltip);
    position: absolute;
    left: calc(100% + 10px);
    top: 50%;
    transform: translateY(-50%) translateX(-4px);
    padding: 6px 10px;
    border-radius: 6px;
    background-color: #2d3135;
    color: #ffffff;
    font-size: 13px;
    font-weight: 500;
    line-height: 1.2;
    white-space: nowrap;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    z-index: 1000;
    transition: opacity 0.15s ease, transform 0.15s ease, visibility 0.15s ease;
  }

  /* Directional arrow (pointing left toward the icon) */
  .nav-item[data-tooltip]::before {
    content: "";
    position: absolute;
    left: calc(100% + 5px);
    top: 50%;
    transform: translateY(-50%) translateX(-4px);
    border: 5px solid transparent;
    border-right-color: #2d3135;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    z-index: 1000;
    transition: opacity 0.15s ease, transform 0.15s ease, visibility 0.15s ease;
  }

  .nav-item[data-tooltip]:hover::after,
  .nav-item[data-tooltip]:hover::before,
  .nav-item[data-tooltip]:focus-visible::after,
  .nav-item[data-tooltip]:focus-visible::before {
    opacity: 1;
    visibility: visible;
    transform: translateY(-50%) translateX(0);
  }
}
```

### Option B: Portal / Fixed-Position Helper (Required for Scrollable Sidebars)

If the sidebar rail has `overflow-y: auto` (which clips CSS `::after` pseudo-elements outside the container bounds), render a single shared `<div class="app-tooltip" role="tooltip">` attached to `document.body` with `position: fixed`:

```js
// Minimal concept using getBoundingClientRect()
const rect = triggerEl.getBoundingClientRect();
tooltipEl.textContent = triggerEl.dataset.tooltip;
tooltipEl.style.left = `${rect.right + 10}px`;
tooltipEl.style.top = `${rect.top + rect.height / 2}px`;
tooltipEl.classList.add('is-visible');
```

> **Note for React / Vue Projects:** Prefer existing headless primitives such as **Floating UI**, **Radix UI Tooltip**, or **Tippy.js** to automatically handle viewport collision flipping, scroll clipping, and ARIA wiring.

---

## 5. QA Verification Checklist

1. **Zero native tooltips:** Confirm hovering over icons does not trigger a delayed yellow/white OS `title` box.
2. **Exact alignment:** Tooltip and arrow are vertically centered to the icon button.
3. **No clipping:** Test hovering icons near the top, middle, and bottom of the sidebar—verify nothing is cut off by `overflow: hidden` or `overflow-y: auto`.
4. **Concise tone:** Every label is 1–3 clear words (`AI Agents`, `Broadcasts`, `Workflows`, `Reports`, `Settings`, etc.) with zero line wrapping.
5. **Keyboard accessibility:** Tabbing through the rail reveals the focus highlight and tooltip cleanly.