import { Routes } from '@angular/router';
import { TOPICS } from './core/topics';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'javascript' },

  // Built modules (real components, lazy-loaded).
  {
    path: 'javascript',
    loadComponent: () =>
      import('./features/02-javascript/javascript').then((m) => m.JsConcepts),
  },
  {
    path: 'components',
    loadChildren: () =>
      import('./features/03-components/components.routes').then((m) => m.COMPONENTS_ROUTES),
  },
  {
    path: 'templates',
    loadChildren: () =>
      import('./features/04-templates/templates.routes').then((m) => m.TEMPLATES_ROUTES),
  },
  {
    path: 'pipes',
    loadComponent: () => import('./features/06-pipes/pipes').then((m) => m.Pipes),
  },

  // Every not-yet-built topic → the shared placeholder page.
  // `data.topic` is bound to the component's `topic` input via
  // withComponentInputBinding() (see app.config.ts).
  ...TOPICS.filter((t) => !t.done).map((t) => ({
    path: t.path,
    loadComponent: () =>
      import('./shared/components/placeholder/placeholder').then((m) => m.Placeholder),
    data: { topic: t },
  })),

  { path: '**', redirectTo: 'javascript' },
];
