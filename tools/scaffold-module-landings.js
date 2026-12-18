/** Generates the landing page + routes for each ported module, from the _pages-*.json manifests. */
const fs = require('fs');
const path = require('path');

const APP = path.join(__dirname, '..', 'src', 'app', 'features').replace(/\\/g, '/') + '/';
const TPL_DIR = APP + '04-templates/';

const MODULES = [
  {
    mod: '05-directives', base: 'directives', cls: 'DirectivesHome', selector: 'app-directives-home',
    head: '05 · Directives',
    intro: "Attribute, structural and host directives — written as a problem-based cookbook. Each page is one section of the source guide: <strong>problem · bad vs good · mind map</strong>.",
    docs: [
      { doc: 'guide', title: 'Section 1 · Problem-based cookbook' },
      { doc: 'image-journey', title: 'Section 2 · Image loading journey' },
    ],
  },
  {
    mod: '10-forms', base: 'forms', cls: 'FormsHome', selector: 'app-forms-home',
    head: '10 · Forms',
    intro: 'Template-driven vs reactive forms, custom controls (CVA), validation and typed forms — kept as separate reference sets.',
    docs: [
      { doc: 'overview', title: 'Section 1 · Forms overview' },
      { doc: 'quick-ref', title: 'Section 2 · Reactive forms quick reference' },
      { doc: 'guide', title: 'Section 3 · Reactive forms complete architect guide' },
    ],
  },
  {
    mod: '08-services-di', base: 'services-di', cls: 'ServicesDiHome', selector: 'app-services-di-home',
    head: '08 · Services & DI',
    intro: 'Injectables, providers, tokens, <code>inject()</code> and the injector hierarchy — a problem-based cookbook, one page per section.',
    docs: [
      { doc: 'guide', title: 'Section 1 · DI cookbook' },
      { doc: 'part2', title: 'Section 2 · Gap fillers (self / skipSelf / host)' },
    ],
  },
  {
    mod: '17-best-practices', base: 'best-practices', cls: 'BestPracticesHome', selector: 'app-best-practices-home',
    head: 'Best Practices',
    intro: 'The practices Angular itself recommends — style, security, accessibility, error handling and performance. One page per reference doc.',
    //- `docs` on a group lets several source docs share one heading (5.2 Runtime performance)
    docs: [
      { title: 'Practices', docs: ['style-guide', 'security', 'accessibility', 'errors'] },
      { title: '5 · Performance', docs: ['perf-loading'] },
      { title: '5.2 · Runtime performance', docs: ['perf-runtime', 'perf-zoneless', 'perf-slow', 'perf-onpush'] },
    ],
  },
];

const q = (s) => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

const HTML = (m) => `<section class="home">
  <header class="home__head">
    <h1>${m.head}</h1>
    <p>${m.intro}</p>
  </header>

  @for (g of groups; track g.title) {
    <h2 class="group">{{ g.title }}</h2>
    <div class="grid">
      @for (c of g.items; track c.path) {
        <a class="card" [routerLink]="c.path">
          <span class="card__no">{{ c.no }}</span>
          <span class="card__body">
            <strong class="card__label">{{ c.label }}</strong>
            @if (c.blurb) { <small class="card__blurb">{{ c.blurb }}</small> }
          </span>
        </a>
      }
    </div>
  }
</section>
`;

for (const m of MODULES) {
  const dir = path.join(APP, m.mod);
  const manifest = (doc) => JSON.parse(fs.readFileSync(path.join(dir, `_pages-${doc}.json`), 'utf8'));
  const groups = m.docs.map((d) => ({
    title: d.title,
    //- a group is either one doc (`doc`) or several docs sharing a heading (`docs`)
    pages: (d.docs ?? [d.doc]).flatMap(manifest),
  }));

  // ---- landing component ----
  const groupsTs = groups
    .map(
      (g) => `    {
      title: ${q(g.title)},
      items: [
${g.pages.map((p) => `        { no: ${q(p.no)}, path: ${q(p.slug)}, label: ${q(p.title)}, blurb: ${q(p.blurb === p.title ? '' : p.blurb)} },`).join('\n')}
      ],
    },`,
    )
    .join('\n');

  fs.writeFileSync(
    path.join(dir, `${m.base}.ts`),
    `import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Landing page for the ${m.head} module.
 * One card per section of the source reference docs; the docs stay separate
 * (Section 1, Section 2, ...) instead of being merged into one long page.
 */
@Component({
  selector: ${q(m.selector)},
  imports: [RouterLink],
  templateUrl: './${m.base}.html',
  styleUrl: './${m.base}.scss',
})
export class ${m.cls} {
  readonly groups = [
${groupsTs}
  ];
}
`,
    'utf8',
  );

  fs.writeFileSync(path.join(dir, `${m.base}.html`), HTML(m), 'utf8');

  // landing styles: same look as the Templates landing, plus a group heading
  const scss =
    fs.readFileSync(TPL_DIR + 'templates.scss', 'utf8') +
    `
.group {
  margin: 1.6rem 0 0.7rem;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--accent);
}
.home__head + .group { margin-top: 0; }
`;
  fs.writeFileSync(path.join(dir, `${m.base}.scss`), scss, 'utf8');

  // ---- routes ----
  const rows = groups.flatMap((g) => g.pages).map(
    (p) => `  { path: ${q(p.slug)}, loadComponent: () => import('./${p.dir}/${p.slug}').then((m) => m.${p.cls}) },`,
  );
  fs.writeFileSync(
    path.join(dir, `${m.base}.routes.ts`),
    `import { Routes } from '@angular/router';

/**
 * Child routes for the ${m.head} module.
 * '' = the landing page (card index); each section is its own lazy page.
 */
export const ${m.base.toUpperCase().replace(/-/g, '_')}_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./${m.base}').then((m) => m.${m.cls}) },
${rows.join('\n')}
];
`,
    'utf8',
  );

  console.log(m.mod, '->', groups.flatMap((g) => g.pages).length, 'pages');
}
