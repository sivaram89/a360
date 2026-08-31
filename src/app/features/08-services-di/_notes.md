# services-di

Built from the reference docs in `Claude_Chat/4. DI/` — **one page per source HTML file**, no splitting. Part 1 and Part 2 stay separate.

**Sections**
- Section 1 — `di-cookbook-guide.html` → `01-cookbook-guide`.
- Section 2 — `di-cookbook-guide-part2.html` → `02-part2-gap-fillers`.

## How a ported page works
- `_css-<doc>.ts` — the source doc's stylesheet (`:root` / `body` rewritten to `:host`).
- `<page>/<page>.content.ts` — the doc's markup, lifted verbatim.
- `<page>/<page>.ts` — ShadowDom component; injects `<style>` + markup into `#port` so the doc's own UI is preserved and its CSS stays scoped to the page.
- `<page>/<page>.html` / `.scss` — the site frame: breadcrumb pill back to the module landing.

Re-running `node tools/port-reference-docs.js` regenerates every `NN-slug` folder in this module, so hand-edits belong in the source HTML, not here.
