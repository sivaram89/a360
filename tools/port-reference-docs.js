/**
 * Ports the Claude-chat reference HTML docs into a360 Angular pages.
 * Each page = ShadowDom component that injects <style> + the source markup,
 * so the source UI is preserved verbatim; the site adds the breadcrumb frame.
 */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

//- Paths are relative to this repo so nothing machine-specific is committed.
//- The source docs live outside the repo: pass their folder in A360_DOCS_SRC,
//- or keep them in a sibling folder `Claude_Chat/Complete` (the default).
const slash = (p) => p.replace(/\\/g, '/').replace(/\/?$/, '/');
const SRC = slash(process.env.A360_DOCS_SRC || path.join(__dirname, '..', '..', 'Claude_Chat', 'Complete'));
const APP = slash(path.join(__dirname, '..', 'src', 'app', 'features'));
const DRY = process.argv.includes('--dry');

//- the crumb sits on top of whatever background the ported doc paints,
//- so it is a light pill that stays readable on white and on the purple gradients
const SCSS = `:host { display: block; }

.crumb {
  display: inline-block;
  margin: 0.85rem 0 0 1.1rem;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  background: #fff;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.14);
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 0.78rem;
  color: #4b5563 !important;

  a { color: #7c3aed !important; text-decoration: none; font-weight: 600; }
  a:hover { text-decoration: underline; }
}
`;

const DOCS = [
  // ---------- 04 Templates (one page per source file) ----------
  { src: '1 Claude_Chat_html/Templates/ng-template.html', mod: '04-templates', base: '/templates', crumb: '04 · Templates', pfx: 'tpl', doc: 'ng-template', split: false,
    pages: [{ no: '07', slug: 'ng-template', cls: 'TplNgTemplate' }] },
  { src: '1 Claude_Chat_html/Templates/ng-container.html', mod: '04-templates', base: '/templates', crumb: '04 · Templates', pfx: 'tpl', doc: 'ng-container', split: false,
    pages: [{ no: '08', slug: 'ng-container', cls: 'TplNgContainer' }] },
  { src: '1 Claude_Chat_html/Templates/variables-in-templates.html', mod: '04-templates', base: '/templates', crumb: '04 · Templates', pfx: 'tpl', doc: 'variables', split: false,
    pages: [{ no: '09', slug: 'variables', cls: 'TplVariables' }] },
  { src: '1 Claude_Chat_html/Templates/defer-loading.html', mod: '04-templates', base: '/templates', crumb: '04 · Templates', pfx: 'tpl', doc: 'defer', split: false,
    pages: [{ no: '10', slug: 'defer', cls: 'TplDefer' }] },
  { src: '1 Claude_Chat_html/Templates/expression-syntax.html', mod: '04-templates', base: '/templates', crumb: '04 · Templates', pfx: 'tpl', doc: 'expression-syntax', split: false,
    pages: [{ no: '11', slug: 'expression-syntax', cls: 'TplExpressionSyntax' }] },
  { src: '1 Claude_Chat_html/Templates/preserving-whitespaces.html', mod: '04-templates', base: '/templates', crumb: '04 · Templates', pfx: 'tpl', doc: 'whitespace', split: false,
    pages: [{ no: '12', slug: 'whitespace', cls: 'TplWhitespace' }] },
  { src: '1 Claude_Chat_html/Templates/angular-concepts-mindmap.html', mod: '04-templates', base: '/templates', crumb: '04 · Templates', pfx: 'tpl', doc: 'mindmap', split: false,
    pages: [{ no: '13', slug: 'mindmap', cls: 'TplMindmap' }] },

  // ---------- 05 Directives ----------
  { src: '3 Directives/directives-comprehensive-guide.html', mod: '05-directives', base: '/directives', crumb: '05 · Directives', pfx: 'dir', doc: 'guide', split: false,
    extra: { name: 'QUICK_SUMMARY' },
    pages: [{ no: '01', slug: 'cookbook-guide', cls: 'DirCookbookGuide' }] },
  { src: '3 Directives/image-loading-journey.html', mod: '05-directives', base: '/directives', crumb: '05 · Directives', pfx: 'dir', doc: 'image-journey', split: false,
    pages: [{ no: '02', slug: 'image-journey', cls: 'DirImageJourney' }] },

  // ---------- 10 Forms ----------
  { src: '2 Claude_Chat_Forms/1-forms-overview.html', mod: '10-forms', base: '/forms', crumb: '10 · Forms', pfx: 'frm', doc: 'overview', split: false,
    pages: [{ no: '01', slug: 'overview', cls: 'FrmOverview' }] },
  { src: '2 Claude_Chat_Forms/1.1-reactive-forms-quick-ref.html', mod: '10-forms', base: '/forms', crumb: '10 · Forms', pfx: 'frm', doc: 'quick-ref', split: false,
    pages: [{ no: '02', slug: 'reactive-quick-ref', cls: 'FrmQuickRef' }] },
  { src: '2 Claude_Chat_Forms/2 reactive-forms-complete-guide_3.html', mod: '10-forms', base: '/forms', crumb: '10 · Forms', pfx: 'frm', doc: 'guide', split: false,
    pages: [{ no: '03', slug: 'reactive-complete-guide', cls: 'FrmCompleteGuide' }] },

  // ---------- 08 Services & DI ----------
  { src: '4. DI/di-cookbook-guide.html', mod: '08-services-di', base: '/services-di', crumb: '08 · Services & DI', pfx: 'di', doc: 'guide', split: false,
    pages: [{ no: '01', slug: 'cookbook-guide', cls: 'DiCookbookGuide' }] },
  { src: '4. DI/di-cookbook-guide-part2.html', mod: '08-services-di', base: '/services-di', crumb: '08 · Services & DI', pfx: 'di', doc: 'part2', split: false,
    pages: [{ no: '02', slug: 'part2-gap-fillers', cls: 'DiPart2' }] },

  // ---------- 17 Best practices (Claude_Chat/Complete/5 Best Practices) ----------
  ...[
    { file: '1 Style guilde/1. angular-style-guide-summary.html', doc: 'style-guide', no: '01', slug: 'style-guide', cls: 'BpStyleGuide', title: '1 · Style guide' },
    { file: '2 Security/2. angular-security-summary_2.html', doc: 'security', no: '02', slug: 'security', cls: 'BpSecurity', title: '2 · Security' },
    { file: '3 accessibility/3 angular-accessibility-summary.html', doc: 'accessibility', no: '03', slug: 'accessibility', cls: 'BpAccessibility', title: '3 · Accessibility' },
    { file: '4 Unhandled errors in Angular/angular-error-handling-summary.html', doc: 'errors', no: '04', slug: 'unhandled-errors', cls: 'BpUnhandledErrors', title: '4 · Unhandled errors' },
    { file: '5 Performance/1a angular-loading-performance.html', doc: 'perf-loading', no: '05', slug: 'loading-performance', cls: 'BpLoadingPerformance', title: '5.1 · Overview & loading performance' },
    { file: '5 Performance/2 Running Performance/1 runtime-perf-common.html', doc: 'perf-runtime', no: '06', slug: 'runtime-overview', cls: 'BpRuntimeOverview', title: '5.2.1 · Runtime performance — overview' },
    { file: '5 Performance/2 Running Performance/2 runtime-perf-zoneless.html', doc: 'perf-zoneless', no: '07', slug: 'zoneless', cls: 'BpZoneless', title: '5.2.2 · Zoneless' },
    { file: '5 Performance/2 Running Performance/3 runtime-perf-slow-computation.html', doc: 'perf-slow', no: '08', slug: 'slow-computation', cls: 'BpSlowComputation', title: '5.2.3 · Slow computation' },
    { file: '5 Performance/2 Running Performance/4 runtime-perf-onpush-signals.html', doc: 'perf-onpush', no: '09', slug: 'on-push', cls: 'BpOnPush', title: '5.2.4 · OnPush' },
  ].map((p) => ({
    src: `5 Best Practices/${p.file}`,
    mod: '17-best-practices', base: '/best-practices', crumb: 'Best practices', pfx: 'bp',
    doc: p.doc, split: false,
    pages: [{ no: p.no, slug: p.slug, cls: p.cls, title: p.title }],
  })),
];

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
const q = (s) => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

const slugify = (t) =>
  t.toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .split('-').filter(Boolean).slice(0, 4).join('-');

const pascal = (s) => s.split(/[-\s]/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join('');

function titleOf(node) {
  const h = node.querySelector ? node.querySelector('h1,h2,h3,.section-title,.qtitle') : null;
  const t = (h ? h.textContent : node.textContent) || '';
  return t.replace(/\s+/g, ' ').trim();
}

const isBoundary = (n) =>
  n.nodeType === 1 &&
  (n.tagName === 'SECTION' || n.tagName === 'H2' || n.tagName === 'H3' ||
    (n.tagName === 'DIV' && /(^|\s)section(\s|$)/.test(n.className || '')));

function convert(cfg) {
  const html = fs.readFileSync(SRC + cfg.src, 'utf8');
  const d = new JSDOM(html).window.document;

  //- css: html/body/:root rules become :host rules — inside a shadow root none of those
  //- selectors match anything, so the doc's variables and page background would be lost
  let css = [...d.querySelectorAll('style')].map((s) => s.textContent).join('\n');
  css = css
    .replace(/:root\b/g, ':host')
    .replace(/(?<=^|[};,{]|\n)(\s*)(?:html|body)\b(?=\s*[,{])/g, '$1:host');

  const container = d.querySelector('.container') || d.body;
  const header = container.querySelector('.header') || container.querySelector('header');
  const docTitle = ((container.querySelector('h1') || {}).textContent || cfg.doc).replace(/\s+/g, ' ').trim();
  const docSub = header ? ((header.querySelector('p') || {}).textContent || '').replace(/\s+/g, ' ').trim() : '';

  const out = [];
  if (!cfg.split) {
    //- `title` on the page entry wins, so a module can show the outline's own wording
    //- instead of the doc's <h1>; the doc's title then becomes the card blurb.
    const p = cfg.pages[0];
    out.push({
      ...p,
      title: p.title || docTitle,
      sub: docSub,
      blurb: p.title ? docSub || docTitle : docSub || docTitle,
      body: container.outerHTML,
    });
    return { css, pages: out };
  }

  const parts = [];
  let cur = null;
  for (const node of [...container.childNodes]) {
    if (node.nodeType === 1 && node === header) continue;
    if (isBoundary(node)) {
      cur = { title: titleOf(node), nodes: [node] };
      parts.push(cur);
    } else if (cur) {
      cur.nodes.push(node);
    } else if (node.nodeType === 1) {
      cur = { title: docTitle, nodes: [node] };
      parts.push(cur);
    }
  }

  //- a section that is too long to read in one page gets split again at its own h3 sub-headings
  const expanded = [];
  for (const p of parts) {
    const len = p.nodes.map((n) => n.outerHTML || '').join('').length;
    const els = p.nodes.filter((n) => n.nodeType === 1);
    const sec = els.length === 1 && els[0].tagName === 'SECTION' ? els[0] : null;
    const subs = sec ? [...sec.children].filter((c) => c.tagName === 'H3') : [];
    if (!(cfg.subSplit && len > cfg.subSplit && subs.length > 1)) {
      expanded.push(p);
      continue;
    }
    let head = { title: p.title, nodes: [] };
    const bucket = [head];
    for (const child of [...sec.children]) {
      if (child.tagName === 'H3') bucket.push((head = { title: titleOf(child), nodes: [child] }));
      else head.nodes.push(child);
    }
    //- a short lead-in (just the h2 + intro line) rides along with the first sub-section
    const leadLen = bucket[0].nodes.map((n) => n.outerHTML || '').join('').length;
    if (bucket.length > 1 && leadLen < 1500) {
      bucket[1].nodes.unshift(...bucket[0].nodes);
      bucket.shift();
    }
    for (const b of bucket) if (b.nodes.length) expanded.push(b);
  }
  parts.length = 0;
  parts.push(...expanded);

  let no = cfg.startNo || 1;
  const used = new Set();
  for (const p of parts) {
    const inner = p.nodes.map((n) => (n.outerHTML !== undefined ? n.outerHTML : n.textContent)).join('\n');
    if (!inner.replace(/\s/g, '')) continue;
    const title = p.title.replace(/^\s*\d+\.\s*/, '');
    let slug = slugify(title) || 'section-' + no;
    while (used.has(slug)) slug += '-' + no;
    used.add(slug);
    const hero = header
      ? header.outerHTML.replace(/<h1[^>]*>[\s\S]*?<\/h1>/, `<h1>${title}</h1>`)
      : `<div class="header"><h1>${title}</h1><p>${docTitle}</p></div>`;
    //- landing-card blurb: the section's own first real sentence of prose
    let blurb = '';
    for (const n of p.nodes) {
      if (n.nodeType !== 1 || !n.querySelector) continue;
      const ps = n.matches('p') ? [n] : [...n.querySelectorAll('p')];
      const hit = ps.map((e) => e.textContent.replace(/\s+/g, ' ').trim()).find((t) => t.length > 45);
      if (hit) { blurb = hit; break; }
    }
    blurb = (blurb || title).slice(0, 115);

    out.push({
      no: String(no).padStart(2, '0'),
      slug,
      cls: pascal(cfg.pfx) + pascal(slug),
      title,
      sub: docTitle,
      blurb,
      body: `<div class="container">${hero}<div class="content">${inner}</div></div>`,
    });
    no++;
  }
  return { css, pages: out };
}

function componentTs(cfg, p) {
  //- `extra` names a hand-written `_extra-<doc>.ts` in the module folder: a section we wrote
  //- ourselves, injected under the doc's header. It lives outside this page folder, so a
  //- re-run of the porter (which deletes page folders) never touches it.
  const extra = cfg.extra
    ? `import { ${cfg.extra.name} } from '../_extra-${cfg.doc}';\n`
    : '';
  const injectExtra = cfg.extra
    ? `
    //- our own summary section, dropped in under the doc's header
    const root = this.port.nativeElement;
    const host = root.querySelector('.content') ?? root.querySelector('.container') ?? root;
    const header = host.querySelector(':scope > header, :scope > .header');
    if (header) header.insertAdjacentHTML('afterend', ${cfg.extra.name});
    else host.insertAdjacentHTML('afterbegin', ${cfg.extra.name});`
    : '';

  return `import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-${cfg.doc}';
${extra}import { HTML } from './${p.slug}.content';

/**
 * ${p.title.replace(/\*\//g, '')}
 * Ported from ${path.basename(cfg.src)} — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-${cfg.pfx}-${p.slug}',
  imports: [RouterLink],
  templateUrl: './${p.slug}.html',
  styleUrl: './${p.slug}.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class ${p.cls} implements AfterViewInit {
  readonly base = ${q(cfg.base)};
  readonly crumb = ${q(cfg.crumb)};
  readonly title = ${q(p.title)};

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = \`<style>\${CSS}</style>\` + HTML;${injectExtra}
  }
}
`;
}

const TPL = `<p class="crumb"><a [routerLink]="base">{{ crumb }}</a> › {{ title }}</p>
<div #port></div>
`;

const report = [];
for (const cfg of DOCS) {
  const { css, pages } = convert(cfg);
  report.push({
    src: cfg.src, mod: cfg.mod, cssKB: +(css.length / 1024).toFixed(1),
    pages: pages.map((p) => ({ no: p.no, slug: p.slug, cls: p.cls, kb: +(p.body.length / 1024).toFixed(1), title: p.title.slice(0, 70) })),
  });
  if (DRY) continue;

  const modDir = path.join(APP, cfg.mod);
  fs.mkdirSync(modDir, { recursive: true });

  //- drop the previous run's page folders for this doc so renames do not leave strays
  const manifest = path.join(modDir, `_pages-${cfg.doc}.json`);
  if (fs.existsSync(manifest)) {
    for (const old of JSON.parse(fs.readFileSync(manifest, 'utf8'))) {
      fs.rmSync(path.join(modDir, old.dir), { recursive: true, force: true });
    }
  }
  fs.writeFileSync(
    path.join(modDir, `_css-${cfg.doc}.ts`),
    `//- Styles lifted verbatim from ${path.basename(cfg.src)}; injected into each page's shadow root.\nexport const CSS = \`${esc(css)}\`;\n`,
    'utf8',
  );

  for (const p of pages) {
    const dir = path.join(modDir, `${p.no}-${p.slug}`);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `${p.slug}.content.ts`), `//- Markup lifted verbatim from ${path.basename(cfg.src)}.\nexport const HTML = \`${esc(p.body)}\`;\n`, 'utf8');
    fs.writeFileSync(path.join(dir, `${p.slug}.ts`), componentTs(cfg, p), 'utf8');
    fs.writeFileSync(path.join(dir, `${p.slug}.html`), TPL, 'utf8');
    fs.writeFileSync(path.join(dir, `${p.slug}.scss`), SCSS, 'utf8');
  }
  fs.writeFileSync(
    path.join(modDir, `_pages-${cfg.doc}.json`),
    JSON.stringify(pages.map((p) => ({ no: p.no, slug: p.slug, cls: p.cls, dir: `${p.no}-${p.slug}`, title: p.title, sub: p.sub, blurb: p.blurb })), null, 2),
    'utf8',
  );
}

fs.writeFileSync(path.join(__dirname, 'report.json'), JSON.stringify(report, null, 2));
for (const r of report) {
  console.log(`\n### ${r.src}  (css ${r.cssKB}kB)`);
  for (const p of r.pages) console.log(`  ${p.no} ${p.slug.padEnd(34)} ${String(p.kb).padStart(6)}kB  ${p.title}`);
}
