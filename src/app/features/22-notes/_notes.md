# notes

"My Notes": learning plans and raw study notes, shown through the shared `DocFrame`.

- `notes.routes.ts` — the card index + one route per page (built by `docRoutes()`)
- pages: `public/reference/notes/*.html` + `notes.css` — **generated**, do not edit by hand
- exception: `plan-gap-tracker.html` is written by hand (from the gap workbook), the generator never touches it
- generator: `node tools/docx-to-notes.js` (page list = `PAGES` in that file)

## What is and is not in the repo

- in: the text of the notes
- not in (git-ignored): screenshots (`public/reference/notes/img/`), the source Word files,
  and `tools/notes.local.json` (extra local-only pages and word replacements)

A page opened without its screenshots shows a small "kept in the local copy only" marker
in place of each picture.

**Add a page:** add an entry to `PAGES`, run the generator, add one card in `notes.routes.ts`.
