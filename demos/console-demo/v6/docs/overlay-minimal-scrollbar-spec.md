# Overlay Minimal Scrollbar — UI/UX Spec, Requirements & Implementation Guide

- **Document Type:** UI/UX Specification & Engineering Implementation Guide
- **Target Audience:** AI Coding Agents (Copilot / Cursor / Claude Code / Bot), Frontend Engineers, UI Designers
- **Target System Context:** Web Applications & Console Interfaces (e.g., `crfx-console-mockup` / multi-pane SaaS layouts)
- **Status:** Ready for Handoff

---

## 1. Executive Summary & Design Intent

This specification defines the **Overlay / Auto-hiding Minimal Scrollbar** pattern observed in modern SaaS interfaces (such as Slack, Discord, Linear, and Notion). Its goal is to provide clear scroll affordance and direct manipulation without sacrificing horizontal space, introducing visual clutter, or causing layout shifts.

### Core Design Pillars
1. **Zero Layout Shift (Non-intrusive Geometry):** Scrollbars must not push or compress adjacent cards, text blocks, or columns when appearing or disappearing.
2. **Progressive Disclosure:** Scrollbars remain hidden or near-invisible at rest and reveal smoothly upon container hover, active scrolling, or thumb interaction.
3. **Minimal Chrome:** Remove legacy track fills and up/down arrow buttons (`::-webkit-scrollbar-button`).
4. **Generous Hit Target vs. Slim Visuals:** Keep the rendered thumb thin (e.g., `4px`) while preserving a comfortable pointer interaction zone (e.g., `8px` total width via transparent padding/borders).
5. **Theme Adaptability:** Use low-opacity translucent colors (`rgba`) that remain legible across light surfaces, tinted cards, and dark modes.

---

## 2. Functional & Visual Requirements (REQ)

| ID | Category | Requirement | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| **REQ-01** | Visibility | Idle state suppression | Scrollbar thumb is invisible (`transparent` / `opacity: 0`) when the user is neither hovering the scroll container nor actively scrolling. |
| **REQ-02** | Affordance | Container hover reveal | Hovering inside the scroll container smoothly fades in the thumb (`200ms–300ms` ease). |
| **REQ-03** | Affordance | Thumb hover emphasis | Hovering directly over the thumb increases contrast (and optionally expands visual thickness) to signal draggable affordance. |
| **REQ-04** | Geometry | No arrow buttons | Up/down/left/right scrollbar step buttons are completely removed. |
| **REQ-05** | Geometry | Breathing room (inset) | Thumb has inset spacing from the container edge (via transparent border + `background-clip`). |
| **REQ-06** | Layout | Layout stability | Toggling scrollability or hover state does not shift horizontal alignment of sibling content. |
| **REQ-07** | Cross-browser | Multi-engine support | Works cleanly on Chromium/WebKit (`::-webkit-scrollbar*`) and Firefox (`scrollbar-width` / `scrollbar-color`). |
| **REQ-08** | Accessibility & UX | Non-scrollbar scroll cues | Content clipping/fade cues or card partial-reveals still communicate vertical overflow even when the thumb is hidden. |

---

## 3. Subtle UI/UX Details Often Missed

- **Inset Padding Trick:** A scrollbar glued to the outer border feels cramped. Using a `2px`–`3px` transparent border with `background-clip: content-box` creates crisp separation.
- **Hitbox vs. Visual Width:** A `4px` visual bar can be frustrating to grab with a mouse. Wrapping an `8px`–`10px` total gutter around a `4px`–`6px` thumb balances elegance and ergonomics.
- **Translucent Neutral Tokens:** Avoid opaque `#888` or `#ccc` grays; use `rgba(15, 23, 42, 0.18)` (light mode) and `rgba(255, 255, 255, 0.22)` (dark mode) so it blends over images and cards.
- **Scroll-stop Auto-hide:** Pure CSS `:hover` keeps the scrollbar visible while the cursor stays inside the container. Adding a debounced `scroll` listener replicates macOS-style fade-out after scrolling stops.
- **Nested Scroll Containers:** Sidebars, message feeds, drawers, and code panes should each opt into the utility class rather than relying solely on global `:root` rules.

---

## 4. Technical Implementation Options

### Option A: Pure CSS (Recommended Baseline for Most Apps)

Best for low overhead and consistent styling across Chromium/Safari and Firefox.

```css
/* Reusable overlay-style scrollbar utility */
.crfx-scroll {
  overflow-y: auto;
  scrollbar-gutter: stable;

  /* Firefox */
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
  transition: scrollbar-color 0.25s ease;
}

.crfx-scroll:hover,
.crfx-scroll:focus-within {
  scrollbar-color: rgba(15, 23, 42, 0.22) transparent;
}

/* Chromium / Edge / Safari (WebKit) */
.crfx-scroll::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.crfx-scroll::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}

.crfx-scroll::-webkit-scrollbar-track {
  background: transparent;
}

.crfx-scroll::-webkit-scrollbar-thumb {
  background-color: transparent;
  border-radius: 9999px;
  border: 2px solid transparent;
  background-clip: content-box;
  transition: background-color 0.25s ease;
}

.crfx-scroll:hover::-webkit-scrollbar-thumb,
.crfx-scroll:focus-within::-webkit-scrollbar-thumb {
  background-color: rgba(15, 23, 42, 0.2);
}

.crfx-scroll::-webkit-scrollbar-thumb:hover {
  background-color: rgba(15, 23, 42, 0.38);
}

/* Dark theme override */
[data-theme="dark"] .crfx-scroll:hover::-webkit-scrollbar-thumb,
[data-theme="dark"] .crfx-scroll:focus-within::-webkit-scrollbar-thumb {
  background-color: rgba(255, 255, 255, 0.22);
}

[data-theme="dark"] .crfx-scroll::-webkit-scrollbar-thumb:hover {
  background-color: rgba(255, 255, 255, 0.4);
}
```

### Option B: CSS + Debounced Scroll State (macOS Auto-hide Behavior)

Use when you also want the scrollbar to appear during active scrolling and fade out after inactivity (e.g., `800ms`).

```js
export function bindAutoHideScrollbars(root = document) {
  const containers = root.querySelectorAll('.crfx-scroll');
  const timers = new WeakMap();

  containers.forEach((el) => {
    const onActivity = () => {
      el.classList.add('is-scrolling');
      const existing = timers.get(el);
      if (existing) clearTimeout(existing);

      const timer = setTimeout(() => {
        el.classList.remove('is-scrolling');
      }, 800);
      timers.set(el, timer);
    };

    el.addEventListener('scroll', onActivity, { passive: true });
  });
}
```

```css
.crfx-scroll.is-scrolling {
  scrollbar-color: rgba(15, 23, 42, 0.24) transparent;
}

.crfx-scroll.is-scrolling::-webkit-scrollbar-thumb {
  background-color: rgba(15, 23, 42, 0.24);
}
```

### Option C: Dedicated Library (Strict Cross-Platform Overlay Guarantee)

Native `::-webkit-scrollbar` cannot guarantee true non-layout-shifting overlay behavior on every Windows/browser configuration. If strict parity is required across all OSes:
- **OverlayScrollbars** (recommended for complex multi-pane apps)
- **SimpleBar** (lightweight alternative)

---

## 5. Edge Cases, Pitfalls & QA Checklist

- **Avoid over-hiding:** Do not hide scroll cues completely on touch/mobile viewports where hover does not exist; rely on native touch momentum scrolling.
- **Flex/Grid min-height bug:** Remember `min-height: 0` (for flex/grid children) so nested containers actually scroll instead of expanding the parent.
- **QA Verification Steps:**
  1. Verify zero scrollbar arrows in Chrome, Edge, and Firefox.
  2. Verify no horizontal text shift when hovering a scrollable pane.
  3. Confirm thumb contrast meets usability expectations in both light and dark modes.
  4. Confirm keyboard scrolling (`PageUp`, `PageDown`, `ArrowUp/Down`, `Space`) still works.
