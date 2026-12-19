# tools

One-off generators for the pages ported from the Claude-chat reference docs
(`Claude_Chat/1 Claude_Chat_html`, `2 Claude_Chat_Forms`, `3 Directives`, `4. DI`).

```bash
node tools/port-reference-docs.js --dry      # list what each doc produces, write nothing
node tools/port-reference-docs.js            # regenerate the page folders + _css/_pages files
node tools/scaffold-module-landings.js       # regenerate each module's landing + routes
```

**One source HTML file = one page.** Each doc stays whole so there is nothing extra to
navigate; a module with two docs gets two pages (Section 1, Section 2).

**What the porter does per doc**

1. Lifts the `<style>` block into `_css-<doc>.ts`, rewriting `:root` / `html` / `body`
   selectors to `:host` — inside a shadow root those selectors match nothing.
2. Writes one folder per page: `.content.ts` (markup, verbatim), `.ts` (ShadowDom
   component that injects `<style>` + markup), `.html` + `.scss` (breadcrumb frame).

Page folders are deleted and rewritten on each run, so edit the **source HTML**
and re-run — never the generated files. `DOCS` at the top of the porter maps each
source file to its module, route base, slug and page number.

> The porter can also split a long doc at its own headings (`split: true`, plus
> `subSplit` for very long sections). It is off for every doc — pages are kept whole.

> After a run, restart `ng serve`: the folders are recreated, which the file watcher
> does not always follow.

## Where the source docs are read from

The scripts use paths relative to this repo. The source html docs live outside it:
set `A360_DOCS_SRC` to their folder, or keep them in a sibling folder `Claude_Chat/Complete`.

```bash
A360_DOCS_SRC="../somewhere/Complete" node tools/port-reference-docs.js --dry
```

Newer docs (TypeScript, project case studies) do not go through the porter at all — they are
plain html files in `public/reference/`, shown by `shared/components/doc-frame`.

## docx-to-notes.js — the "My Notes" pages

```bash
node tools/docx-to-notes.js          # or: A360_NOTES_SRC="../somewhere" node tools/docx-to-notes.js
```

Converts personal Word / text notes into `public/reference/notes/*.html`. The page list is
`PAGES` in the script. Screenshots are extracted to `public/reference/notes/img/`, which is
git-ignored. An optional git-ignored `tools/notes.local.json` adds local-only pages, word
replacements, and patterns that make the run fail if they appear in a public page.
