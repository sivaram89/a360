# directives

Built from the reference docs in `Claude_Chat/3 Directives/` — **one page per source HTML file**, no splitting.

**Sections**
- Section 1 — `directives-comprehensive-guide.html` → `01-cookbook-guide`.
- Section 2 — `image-loading-journey.html` → `02-image-journey`.

## How a ported page works
- `_css-<doc>.ts` — the source doc's stylesheet (`:root` / `body` rewritten to `:host`).
- `<page>/<page>.content.ts` — the doc's markup, lifted verbatim.
- `<page>/<page>.ts` — ShadowDom component; injects `<style>` + markup into `#port` so the doc's own UI is preserved and its CSS stays scoped to the page.
- `<page>/<page>.html` / `.scss` — the site frame: breadcrumb pill back to the module landing.

Re-running `node tools/port-reference-docs.js` regenerates every `NN-slug` folder in this module, so hand-edits belong in the source HTML, not here.
