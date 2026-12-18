# typescript

One page per reference doc. The docs are self-contained html files in
`public/reference/typescript/` (each has its own index, filter, theme and "answers" mode),
shown through the shared `DocFrame` component.

- `typescript.routes.ts` — the card index + one route per doc (built by `docRoutes()`)

**Add a doc:** drop `ts-NN-name.html` into `public/reference/typescript/` and add one card
in `typescript.routes.ts`. Nothing else.

**Not written yet (TS-xx outline):** 01 JS runtime, 04–07, 10, 13–15, 17, 19.
