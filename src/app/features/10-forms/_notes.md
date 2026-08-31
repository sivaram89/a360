# forms

Built from the reference docs in `Claude_Chat/2 Claude_Chat_Forms/` — **one page per source HTML file**, no splitting.

**Sections**
- Section 1 — `1-forms-overview.html` → `01-overview`.
- Section 2 — `1.1-reactive-forms-quick-ref.html` → `02-reactive-quick-ref`.
- Section 3 — `2 reactive-forms-complete-guide_3.html` → `03-reactive-complete-guide`.

## How a ported page works
- `_css-<doc>.ts` — the source doc's stylesheet (`:root` / `body` rewritten to `:host`).
- `<page>/<page>.content.ts` — the doc's markup, lifted verbatim.
- `<page>/<page>.ts` — ShadowDom component; injects `<style>` + markup into `#port` so the doc's own UI is preserved and its CSS stays scoped to the page.
- `<page>/<page>.html` / `.scss` — the site frame: breadcrumb pill back to the module landing.

Re-running `node tools/port-reference-docs.js` regenerates every `NN-slug` folder in this module, so hand-edits belong in the source HTML, not here.
