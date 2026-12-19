#!/usr/bin/env node
//- Turns personal Word / text notes into html pages for the "My Notes" module.
//-
//-   node tools/docx-to-notes.js
//-
//- Reads the source files from A360_NOTES_SRC (default: sibling folder `Other`),
//- writes one html page per entry of PAGES into public/reference/notes/.
//- Screenshots go to public/reference/notes/img/ — that folder is git-ignored, so the
//- repo carries the text and this machine carries the pictures too.
//-
//- Optional `tools/notes.local.json` (git-ignored) adds what must never be committed:
//-   { "scrub":  [["text to replace", "replacement"], ...],   applied to every public page
//-     "forbid": ["regex", ...],                              build fails if a public page matches
//-     "pages":  [ { ...same shape as PAGES, "local": true } ] }   written to the local-only folder
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const SRC = process.env.A360_NOTES_SRC || path.join(ROOT, '..', '..', 'Other');
const OUT_PUBLIC = path.join(ROOT, 'public', 'reference', 'notes');
const OUT_LOCAL = path.join(ROOT, 'public', 'reference', 'projects');

const DOCS = {
  quick: 'Angualar_25/Angular_Quick_refresh.docx',
  ts26: 'Angualar_25/TypeScript/Angular_Typescript_2026.docx',
  datewise: 'Date_wise.docx',
};

//- A part is one of:
//-   { doc, from: 'Heading text', nth?: 2, until?: 'Heading text' }  a section of a docx
//-   { doc, fromStart: true, until: 'Heading text' }                 everything before a heading
//-   { txt: 'file.txt', outline?: true }                             a text file
//- A section runs to the next heading of the same or a higher level, unless `until` is given.
const PAGES = [
  // Plan
  { out: 'plan-how-i-learn', kicker: 'Plan', title: 'How I learn & what to produce',
    lede: 'Working rules for study sessions, and the list of things each topic should end up with.',
    parts: [{ txt: 'HELP_LEARNING.txt', heading: 'Learning modes' }, { doc: 'quick', from: 'Planned:', keepHeading: 'What each topic should produce' }] },
  { out: 'plan-typescript-map', kicker: 'Plan', title: 'TypeScript learning map (architect level)',
    lede: 'A retrieval-focused roadmap: 19 areas with priorities P0–P3, topics and architect questions. The TS-xx reference docs follow this order.',
    parts: [{ txt: 'typescript_coverage.txt', outline: true }] },
  { out: 'plan-angular-concepts', kicker: 'Plan', title: 'Angular concepts to cover',
    lede: 'Checklist of Angular concepts, grouped by area.',
    parts: [{ doc: 'quick', from: 'Concepts to cover' }] },

  // Angular quick refresh (2025)
  { out: 'quick-random', kicker: 'Angular quick refresh · 2025', title: 'Mixed quick notes',
    lede: 'Short notes across components, DI, routing, forms and login flow, as they came up.',
    parts: [{ doc: 'quick', from: 'ALL - Random' }] },
  { out: 'quick-testing', kicker: 'Angular quick refresh · 2025', title: 'Unit tests & code coverage',
    lede: 'Jasmine, Karma, TestBed, and reading a coverage report.',
    parts: [{ doc: 'quick', from: 'UNIT TEST CASE', until: 'Concepts to cover', keepHeading: true }] },
  { out: 'quick-angular', kicker: 'Angular quick refresh · 2025', title: 'Angular: components, templates, directives, forms, routing',
    lede: 'Notes taken while going through angular.dev, plus common errors and fixes.',
    parts: [{ doc: 'quick', from: 'Angular' }] },
  { out: 'quick-typescript', kicker: 'Angular quick refresh · 2025', title: 'TypeScript cheatsheets',
    lede: 'Two TypeScript cheatsheets worked through with examples.',
    parts: [{ doc: 'quick', from: 'TypeScript' }] },

  // TypeScript & Angular notes (2026)
  { out: 'ts26-typescript', kicker: 'TypeScript notes · 2026', title: 'TypeScript: types, assertions, narrowing',
    lede: 'any vs unknown, never, index signatures, enum vs union, utility types, assertions, type guards.',
    parts: [{ doc: 'ts26', from: 'TypeScript' }] },
  { out: 'ts26-angular', kicker: 'TypeScript notes · 2026', title: 'Angular: component basics & RxJS',
    lede: 'Component basics, styling, imports, and first RxJS notes.',
    parts: [{ doc: 'ts26', from: 'ANGULAR' }] },

  // Date-wise notes
  { out: 'dw-js-basics', kicker: 'Date-wise notes', title: 'Auth strategies & JS basics',
    lede: 'Opening notes: change detection triggers, auth strategies, variables, void, instanceof, errors.',
    parts: [{ doc: 'datewise', fromStart: true, until: 'CSS' }] },
  { out: 'dw-css', kicker: 'Date-wise notes', title: 'CSS: flex & grid', lede: 'Flexbox and grid notes.',
    parts: [{ doc: 'datewise', from: 'CSS' }, { doc: 'datewise', from: 'SASS', keepHeading: true }] },
  { out: 'dw-javascript', kicker: 'Date-wise notes', title: 'JavaScript in depth',
    lede: 'Memory, caching, async and the event loop, closures, this, debugging, error handling, functions and objects.',
    parts: [{ doc: 'datewise', from: 'JS', nth: 2 }] },
  { out: 'dw-dsa', kicker: 'Date-wise notes', title: 'DSA & algorithms for front end',
    lede: 'Plan, data structures, complexity analysis, and where each applies in UI work.',
    parts: [{ doc: 'datewise', from: 'DSA & ALGORITHM' }] },
  { out: 'dw-fe-performance', kicker: 'Date-wise notes', title: 'Front-end performance', lede: 'Performance notes.',
    parts: [{ doc: 'datewise', from: 'FE' }] },
  { out: 'dw-ng-components', kicker: 'Date-wise notes · Angular', title: 'Angular: components', lede: 'Component notes.',
    parts: [{ doc: 'datewise', from: 'COMPONENTS' }] },
  { out: 'dw-ng-templates', kicker: 'Date-wise notes · Angular', title: 'Angular: templates',
    lede: 'Binding, events, two-way binding, control flow, pipes, ng-content, ng-template, ng-container.',
    parts: [{ doc: 'datewise', from: 'TEMPLATES' }] },
  { out: 'dw-ng-change-detection', kicker: 'Date-wise notes · Angular', title: 'Angular: change detection',
    lede: 'How change detection runs, OnPush, and questions.',
    parts: [{ doc: 'datewise', from: 'Change detection' }] },
  { out: 'dw-ng-rxjs', kicker: 'Date-wise notes · Angular', title: 'Angular: RxJS',
    lede: 'Core concepts, hot vs cold, semantics.',
    parts: [{ doc: 'datewise', from: 'RXJS' }] },
  { out: 'dw-ng-testing', kicker: 'Date-wise notes · Angular', title: 'Angular: testing, signals, forms',
    lede: 'Testing architecture, building blocks, coverage, patterns; short notes on signals and forms.',
    parts: [{ doc: 'datewise', from: 'TESTING', until: 'SASS', keepHeading: true }] },
  { out: 'dw-setup-docker', kicker: 'Date-wise notes', title: 'Angular setup & Docker',
    lede: 'Project setup notes, and Docker with PostgreSQL.',
    parts: [{ doc: 'datewise', from: 'Angular Setup', keepHeading: true }, { doc: 'datewise', from: 'DOCKER', keepHeading: true }] },
];

const local = fs.existsSync(path.join(__dirname, 'notes.local.json'))
  ? JSON.parse(fs.readFileSync(path.join(__dirname, 'notes.local.json'), 'utf8'))
  : {};
const SCRUB = local.scrub || [];
const FORBID = (local.forbid || []).map((r) => new RegExp(r, 'i'));

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unxml = (s) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';

// ---------------------------------------------------------------- docx → blocks
const cache = {};
function loadDoc(key) {
  if (cache[key]) return cache[key];
  const file = path.join(SRC, DOCS[key]);
  const unzip = (entry) => execFileSync('unzip', ['-p', file, entry], { maxBuffer: 1 << 30 }).toString('utf8');
  const rels = {};
  unzip('word/_rels/document.xml.rels').replace(/<Relationship [^>]*>/g, (m) => {
    const id = (m.match(/Id="([^"]+)"/) || [])[1];
    const target = (m.match(/Target="([^"]+)"/) || [])[1];
    if (id) rels[id] = unxml(target);
    return m;
  });
  const xml = unzip('word/document.xml');
  const blocks = [];
  const re = /<w:tbl>[\s\S]*?<\/w:tbl>|<w:p[ >][\s\S]*?<\/w:p>/g;
  let m;
  while ((m = re.exec(xml))) {
    const x = m[0];
    if (x.startsWith('<w:tbl>')) {
      const rows = (x.match(/<w:tr[ >][\s\S]*?<\/w:tr>/g) || []).map((tr) =>
        (tr.match(/<w:tc>[\s\S]*?<\/w:tc>/g) || []).map((tc) =>
          (tc.match(/<w:p[ >][\s\S]*?<\/w:p>/g) || []).map((p) => para(p, rels).html).filter(Boolean).join('<br>'),
        ),
      );
      blocks.push({ kind: 'table', rows });
    } else {
      blocks.push(para(x, rels));
    }
  }
  return (cache[key] = { key, file, blocks });
}

function para(x, rels) {
  const style = (x.match(/<w:pStyle w:val="([^"]+)"/) || [])[1] || '';
  const ilvl = /<w:numPr>/.test(x) ? Number((x.match(/<w:ilvl w:val="(\d+)"/) || [])[1] || 0) : -1;
  let html = '';
  let text = '';
  const imgs = [];
  const imgW = {};
  let link = null;
  const re = /<w:hyperlink [^>]*>|<\/w:hyperlink>|<w:r[ >][\s\S]*?<\/w:r>/g;
  let m;
  while ((m = re.exec(x))) {
    const t = m[0];
    if (t.startsWith('<w:hyperlink')) {
      const id = (t.match(/r:id="([^"]+)"/) || [])[1];
      link = id && /^https?:/.test(rels[id] || '') ? rels[id] : null;
      if (link) html += `<a href="${esc(link)}" target="_blank" rel="noopener">`;
      continue;
    }
    if (t === '</w:hyperlink>') {
      if (link) html += '</a>';
      link = null;
      continue;
    }
    const bold = /<w:b\/>|<w:b w:val="(1|true)"\/>/.test(t);
    let run = '';
    t.replace(/<w:t(?: [^>]*)?>([^<]*)<\/w:t>|<w:tab\/>|<w:br\/>|r:embed="([^"]+)"|<v:imagedata [^>]*r:id="([^"]+)"/g, (mm, txt, e1, e2) => {
      if (txt !== undefined) run += unxml(txt);
      else if (mm === '<w:tab/>') run += '\t';
      else if (mm === '<w:br/>') run += '\n';
      else if (rels[e1 || e2]) {
        const name = path.posix.basename(rels[e1 || e2]);
        imgs.push(name);
        //- the size the picture has on the Word page (EMU → px); screenshots are often far larger
        const cx = (t.match(/<wp:extent cx="(\d+)"/) || [])[1];
        if (cx) imgW[name] = Math.round(Number(cx) / 9525);
      }
      return mm;
    });
    text += run;
    if (run) html += bold && run.trim() ? `<b>${esc(run)}</b>` : esc(run);
  }
  html = html.replace(/<\/b><b>/g, '').replace(/\n/g, '<br>');
  const h = style.match(/^Heading(\d)$/);
  return { kind: 'p', style, level: h ? Number(h[1]) : 0, ilvl, html: html.trim() ? html : '', text: text.trim(), raw: text, imgs, imgW };
}

function section(doc, part) {
  const b = doc.blocks;
  const isHead = (x, text) => x.kind === 'p' && x.level > 0 && x.text.replace(/\s+/g, ' ') === text;
  const find = (text, nth = 1, from = 0) => {
    for (let i = from, n = 0; i < b.length; i++) if (isHead(b[i], text) && ++n === nth) return i;
    throw new Error(`${doc.key}: heading "${text}" (#${nth}) not found`);
  };
  let start = 0;
  let end = b.length;
  let level = 0;
  if (!part.fromStart) {
    start = find(part.from, part.nth);
    level = b[start].level;
    for (let i = start + 1; i < b.length; i++)
      if (b[i].kind === 'p' && b[i].level > 0 && b[i].level <= level) { end = i; break; }
  }
  if (part.until) end = find(part.until, 1, start + 1);
  const out = b.slice(part.fromStart || part.keepHeading ? start : start + 1, end);
  if (typeof part.keepHeading === 'string' && out[0]) out[0] = { ...out[0], text: part.keepHeading, html: esc(part.keepHeading) };
  return out;
}

// ---------------------------------------------------------------- text file → blocks
function textBlocks(part) {
  const lines = fs.readFileSync(path.join(SRC, part.txt), 'utf8').replace(/\r/g, '').split('\n');
  const p = (o) => ({ kind: 'p', style: '', level: 0, ilvl: -1, imgs: [], html: esc(o.text || ''), ...o, raw: o.outlineItem ? undefined : o.text });
  const out = [];
  if (part.heading) out.push(p({ level: 1, text: part.heading }));
  let pre = [];
  const flush = () => { if (pre.length) out.push({ kind: 'pre', lines: pre }); pre = []; };
  const LABELS = /^(Topics|Architect questions|Priority Legend|Learn with trade-offs|Interview questions|Practice|Rules|Key rules|Common mistakes|Angular usage|Where it appears in Angular|Decision rules?)$/i;
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) { flush(); continue; }
    if (part.outline && /^[├└│]|^TypeScript$/.test(line)) { pre.push(line); continue; }
    flush();
    if (part.outline && /^\d+\.\s.+\|\s*P\d/.test(line)) out.push(p({ level: 1, text: line }));
    else if (/^[A-Za-z].*:$/.test(line) || LABELS.test(line.trim())) out.push(p({ level: 2, text: line.replace(/:$/, '') }));
    else if (/^\s*[-•]\s+/.test(line)) out.push(p({ ilvl: 0, text: line.replace(/^\s*[-•]\s+/, '') }));
    else out.push(p({ ilvl: part.outline && line.length < 90 ? 0 : -1, text: line, outlineItem: part.outline }));
  }
  flush();
  return out;
}

// ---------------------------------------------------------------- code detection
//- The notes hold code as ordinary paragraphs or bullets, one line each. A run of lines that
//- look like code becomes one <pre> block, so it is not drawn as a list of bullets.
const KEYWORD = /^\s*((const|let|var)\s+[\w$[{]|import\s+[{*'"\w]|export\s+(const|class|function|interface|type|default|enum|abstract|async|\{)|function\s*[\w$]*\(|(interface|enum|class)\s+[A-Z]\w*\s*(\{|extends|implements|<)|type\s+[A-Z]\w*(<[^>]*>)?\s*=|return\b.*;$|if\s*\(|for\s*\(|while\s*\(|switch\s*\(|try\s*\{|await\s|async\s|throw\s|constructor\(|@[A-Z][A-Za-z]+\(|describe\(|it\(|expect\(|beforeEach\(|console\.)/;
//- Inside an unclosed bracket anything continues the snippet, except a line that is clearly a sentence.
const prose = (t) => !codey(t) && (/^\s*\d+\.\s/.test(t) || /\?\s*$/.test(t) || /^\s*[^\w\s<@.}\])'"`\/$\[({*-]/.test(t) || (t.trim().split(/\s+/).length >= 5 && !/[=(){};<>[\]]/.test(t)));
function codey(t) {
  const line = t.replace(/\s*\/\/.*$/, '').trimEnd();
  if (/^\s*\/\//.test(t)) return true; //- comment line
  if (!line.trim()) return false;
  if (/;$/.test(line) && !/^[A-Z][a-z]+ [a-z]+ [a-z]+/.test(line.trim())) return true;
  if (/(\{|\[|\(|=>)$/.test(line) && /[=(:.@]|^\s*[\w$]+\s*\{$/.test(line)) return true;
  if (/^\s*[}\])]+[;,)]*$/.test(line)) return true; //- only closing brackets
  if (KEYWORD.test(line) && /[=({:<;]/.test(line)) return true;
  if (/^\s*<\/?[a-zA-Z][\w-]*(\s[^>]*)?\/?>/.test(line) && />$/.test(line)) return true; //- html tag line
  if (/^\s*@(if|for|else|switch|case|empty|defer|let)\b/.test(line)) return true; //- template control flow
  if (/^\s*(this|[\w$]+)(\.[\w$]+)+(\(.*\))?$/.test(line) && /^\s*this\.|\(.*\)$/.test(line)) return true;
  if (/^\s*\.[\w$]+\(.*\)?$/.test(line)) return true; //- chained call: .pipe(...)
  return false;
}
const strong = (t) => (KEYWORD.test(t) && /[=({:<;]/.test(t)) || (/;\s*(\/\/.*)?$/.test(t) && /[=(]/.test(t)) || /^\s*<[a-zA-Z][\w-]*(\s[^>]*)?>.*<\/[\w-]+>$/.test(t.trim());
const depthOf = (t) => (t.match(/[{[(]/g) || []).length - (t.match(/[}\])]/g) || []).length;
const LANG_LABEL = /^(typescript|javascript|html|css|scss|json|bash|shell|ts|js|sql|yaml|dockerfile|copy code|code)$/i;

function groupCode(blocks) {
  const isLine = (x) => x && x.kind === 'p' && !x.level && x.style !== 'HTMLPreformatted' && !x.imgs.length && x.raw !== undefined && x.raw.trim();
  const isBlank = (x) => x && x.kind === 'p' && !x.level && !x.imgs.length && x.raw !== undefined && !x.raw.trim();
  const out = [];
  for (let i = 0; i < blocks.length; i++) {
    const x = blocks[i];
    if (x.kind === 'p' && /^show (more|less) lines$/i.test(x.text || '')) continue; //- copy-paste leftover
    if (!isLine(x) || !codey(x.raw)) { out.push(x); continue; }
    const run = [];
    let depth = 0;
    let j = i;
    for (; j < blocks.length && run.length < 80; j++) {
      const y = blocks[j];
      //- an empty paragraph between two code lines is a blank line of the same snippet
      if (isBlank(y) && run.length && isLine(blocks[j + 1]) && (depth > 0 || codey(blocks[j + 1].raw))) { run.push({ ...y, raw: '', blank: true }); continue; }
      if (!isLine(y)) break;
      if (depth <= 0 ? !codey(y.raw) : prose(y.raw)) break;
      run.push(y);
      depth += depthOf(y.raw.replace(/\/\/.*$/, '').replace(/'[^']*'|"[^"]*"|`[^`]*`/g, ''));
    }
    if (depth > 2 || !(run.filter((y) => !y.blank).length > 1 ? run.some((y) => codey(y.raw)) : strong(run[0].raw)) || (run.length > 1 && !run.some((y) => strong(y.raw) || /[{}[\]]/.test(y.raw)))) { out.push(x); continue; }
    const prev = out[out.length - 1];
    if (prev && prev.kind === 'p' && LANG_LABEL.test(prev.text || '')) out.pop(); //- "TypeScript" label above a snippet
    const base = Math.min(...run.filter((y) => !y.blank).map((y) => y.raw.match(/^[ \t]*/)[0].length));
    out.push({ kind: 'pre', ilvl: run[0].ilvl, lines: run.map((y) => y.raw.slice(base).trimEnd().replace(/\t/g, '  ')) });
    i = j - 1;
  }
  return out;
}

// ---------------------------------------------------------------- blocks → html
function render(page, blocks, imgBase, usedImgs) {
  const levels = blocks.filter((x) => x.kind === 'p' && x.level > 0).map((x) => x.level);
  const top = levels.length ? Math.min(...levels) : 1;
  const ids = new Set();
  const toc = [];
  const body = [];
  let pre = null;
  let lastLvl = -1;
  const closePre = () => { if (pre) body.push(`<pre><code>${pre.join('\n')}</code></pre>`); pre = null; };
  for (const x of groupCode(blocks)) {
    if (x.kind === 'pre') { closePre(); body.push(`<pre${x.ilvl > 0 ? ` class="l${Math.min(x.ilvl, 6)}"` : ''}><code>${esc(x.lines.join('\n'))}</code></pre>`); continue; }
    if (x.kind === 'table') {
      closePre();
      if (!x.rows.length) continue;
      const [head, ...rest] = x.rows;
      body.push(
        `<div class="table"><table><thead><tr>${head.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>` +
          rest.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>',
      );
      continue;
    }
    if (x.style === 'HTMLPreformatted' && !x.imgs.length) { (pre = pre || []).push(x.html.replace(/<br>/g, '\n').replace(/<\/?b>/g, '')); continue; }
    closePre();
    if (x.level > 0) {
      if (!x.text) continue;
      const n = Math.min(x.level - top + 2, 5);
      let id = slug(x.text).slice(0, 50);
      for (let i = 2; ids.has(id); i++) id = `${slug(x.text).slice(0, 50)}-${i}`;
      ids.add(id);
      if (n === 2) toc.push(`<a href="#${id}">${esc(x.text.replace(/:$/, ''))}</a>`);
      body.push(`<h${n} id="${id}">${x.html}</h${n}>`);
      lastLvl = -1;
      continue;
    }
    if (x.html) body.push(x.ilvl >= 0 ? `<p class="li l${Math.min(x.ilvl, 6)}">${x.html}</p>` : `<p>${x.html}</p>`);
    if (x.html) lastLvl = x.ilvl;
    for (const img of x.imgs) {
      usedImgs.add(img);
      //- shown at its Word size (never wider than the text column); click opens the full picture
      const w = Math.min((x.imgW || {})[img.split('/').pop()] || 560, 680);
      const src = `${imgBase}/${img}`;
      body.push(`<figure${lastLvl > 0 ? ` class="l${Math.min(lastLvl, 6)}"` : ''}><a href="${src}" target="_blank" title="Open full size"><img loading="lazy" src="${src}" width="${w}" alt="screenshot" onerror="this.closest('figure').className='noimg';this.parentNode.remove()"></a></figure>`);
    }
  }
  closePre();
  let html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<link rel="stylesheet" href="notes.css">
</head>
<body>
<main class="doc notes">
<header>
  <p class="kicker">${esc(page.kicker)}</p>
  <h1>${esc(page.title)}</h1>
  <p class="lede">${esc(page.lede)}</p>
${toc.length > 1 ? `  <nav class="toc">${toc.join('')}</nav>\n` : ''}</header>
${body.join('\n')}
<footer>Personal study notes, converted from my own documents by tools/docx-to-notes.js. Raw and unpolished on purpose.</footer>
</main>
</body>
</html>
`;
  return html;
}

// ---------------------------------------------------------------- main
const CSS = path.join(OUT_PUBLIC, 'notes.css');
let failed = false;
for (const page of [...PAGES, ...(local.pages || [])]) {
  const outDir = page.local ? OUT_LOCAL : OUT_PUBLIC;
  fs.mkdirSync(outDir, { recursive: true });
  const byDoc = {};
  const blocks = [];
  for (const part of page.parts) {
    if (part.txt) { blocks.push(...textBlocks(part)); continue; }
    const doc = loadDoc(part.doc);
    for (const x of section(doc, part)) {
      //- image names repeat across documents (image1.png …), so keep one folder per document
      blocks.push(x.imgs && x.imgs.length ? { ...x, imgs: x.imgs.map((i) => `${part.doc}/${i}`) } : x);
      (x.imgs || []).forEach((i) => (byDoc[`${part.doc}/${i}`] = [doc.file, i]));
    }
  }
  const used = new Set();
  let html = render(page, blocks, 'img', used);
  if (!page.local) {
    for (const [from, to] of SCRUB) html = html.split(from).join(to);
    const hit = FORBID.find((r) => r.test(html));
    if (hit) { console.error(`✗ ${page.out}: matches forbidden pattern ${hit}`); failed = true; continue; }
  } else if (fs.existsSync(CSS)) fs.copyFileSync(CSS, path.join(outDir, 'notes.css'));
  fs.writeFileSync(path.join(outDir, `${page.out}.html`), html, 'utf8');
  for (const key of used) {
    const [file, name] = byDoc[key];
    const dest = path.join(outDir, 'img', key);
    if (fs.existsSync(dest)) continue;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, execFileSync('unzip', ['-p', file, `word/media/${name}`], { maxBuffer: 1 << 28 }));
  }
  console.log(`${page.local ? 'local ' : 'public'} ${page.out}.html  blocks ${blocks.length}  images ${used.size}`);
}
if (failed) process.exit(1);
