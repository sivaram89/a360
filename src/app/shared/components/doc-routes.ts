import { Routes } from '@angular/router';
import { DocGroup } from './doc-index/doc-index';

export interface DocModule {
  /** Route base of the module, e.g. '/typescript'. */
  base: string;
  /** Breadcrumb text, e.g. '01 · TypeScript'. */
  crumb: string;
  heading: string;
  intro: string;
  /** Folder under `public/reference/` that holds the module's html files. */
  folder: string;
  /** Cards on the landing page; each card's `path` is also its html file name. */
  groups: DocGroup[];
}

/**
 * Builds the child routes of a doc module: '' = the card index, then one route per doc.
 * Adding a doc = drop the html into `public/reference/<folder>/` and add one card.
 */
export function docRoutes(m: DocModule): Routes {
  return [
    {
      path: '',
      loadComponent: () => import('./doc-index/doc-index').then((c) => c.DocIndex),
      data: { heading: m.heading, intro: m.intro, groups: m.groups },
    },
    ...m.groups.flatMap((g) =>
      g.items.map((d) => ({
        path: d.path,
        loadComponent: () => import('./doc-frame/doc-frame').then((c) => c.DocFrame),
        data: {
          src: `reference/${m.folder}/${d.path}.html`,
          base: m.base,
          crumb: m.crumb,
          title: d.label,
        },
      })),
    ),
  ];
}
