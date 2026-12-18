# CRFX Jetty

Small tools and demos in trial, moored at the jetty before they set sail.

- `tools/` — small tools, one folder each: `tools/<tool-id>/index.html`
- `demos/` — demos and experiments, one folder each: `demos/<demo-id>/index.html`
- Lobby: `index.html`, driven by the list in `jetty.js`

## Hosting rule

- GitHub Pages (this repo): experiments, small tools, demos.
- AWS S3 + crufex.com: official, client-facing work. Graduate here only when proven.
- Sensitive or login-required tools: neither public option.

Games live in the sister repo: [exp-crfx-arcade](https://crfxtech.github.io/exp-crfx-arcade/).

## Adding a tool

1. Create `tools/<tool-id>/index.html` (single file, no build step).
2. Add an entry to `jetty.js`.
3. Push. Pages deploys automatically.
