# best-practices

Built from the reference docs in `Claude_Chat/Complete/5 Best Practices/` — **one page per source HTML file**, no splitting.

**Structure (mirrors the outline the pages were written against)**

| Page | Source file |
| --- | --- |
| `01-style-guide` — 1 · Style guide | `1 Style guilde/1. angular-style-guide-summary.html` |
| `02-security` — 2 · Security | `2 Security/2. angular-security-summary_2.html` |
| `03-accessibility` — 3 · Accessibility | `3 accessibility/3 angular-accessibility-summary.html` |
| `04-unhandled-errors` — 4 · Unhandled errors | `4 Unhandled errors in Angular/angular-error-handling-summary.html` |
| `05-loading-performance` — 5.1 · Overview & loading performance | `5 Performance/1a angular-loading-performance.html` |
| `06-runtime-overview` — 5.2.1 · Runtime performance overview | `5 Performance/2 Running Performance/1 runtime-perf-common.html` |
| `07-zoneless` — 5.2.2 · Zoneless | `5 Performance/2 Running Performance/2 runtime-perf-zoneless.html` |
| `08-slow-computation` — 5.2.3 · Slow computation | `5 Performance/2 Running Performance/3 runtime-perf-slow-computation.html` |
| `09-on-push` — 5.2.4 · OnPush | `5 Performance/2 Running Performance/4 runtime-perf-onpush-signals.html` |

The landing groups them as **Practices** (01–04), **5 · Performance** (05) and
**5.2 · Runtime performance** (06–09).

## How a ported page works
- `_css-<doc>.ts` — the source doc's stylesheet (`:root` / `body` rewritten to `:host`).
- `<page>/<page>.content.ts` — the doc's markup, lifted verbatim.
- `<page>/<page>.ts` — ShadowDom component; injects `<style>` + markup into `#port` so the doc's own UI is preserved and its CSS stays scoped to the page.
- `<page>/<page>.html` / `.scss` — the site frame: breadcrumb pill back to the module landing.

Page titles come from the `title` override in the porter's `DOCS` list (so the cards read
"5.2.2 · Zoneless" rather than the doc's own `<h1>`). Re-running
`node tools/port-reference-docs.js` regenerates every `NN-slug` folder here, so hand-edits
belong in the source HTML, not in these files.
