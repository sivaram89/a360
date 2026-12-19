import { Routes } from '@angular/router';
import { TOPICS } from './core/topics';
import { LOCAL_ROUTES } from './local/local';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'javascript' },

  // Built modules (real components, lazy-loaded).
  {
    path: 'typescript',
    loadChildren: () =>
      import('./features/01-typescript/typescript.routes').then((m) => m.TYPESCRIPT_ROUTES),
  },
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
    path: 'directives',
    loadChildren: () =>
      import('./features/05-directives/directives.routes').then((m) => m.DIRECTIVES_ROUTES),
  },
  {
    path: 'pipes',
    loadComponent: () => import('./features/06-pipes/pipes').then((m) => m.Pipes),
  },
  {
    path: 'services-di',
    loadChildren: () =>
      import('./features/08-services-di/services-di.routes').then((m) => m.SERVICES_DI_ROUTES),
  },
  {
    path: 'forms',
    loadChildren: () => import('./features/10-forms/forms.routes').then((m) => m.FORMS_ROUTES),
  },
  {
    path: 'best-practices',
    loadChildren: () =>
      import('./features/17-best-practices/best-practices.routes').then(
        (m) => m.BEST_PRACTICES_ROUTES,
      ),
  },
  {
    path: 'notes',
    loadChildren: () => import('./features/22-notes/notes.routes').then((m) => m.NOTES_ROUTES),
  },
  // Local-only modules (empty unless built with the `local` configuration).
  ...LOCAL_ROUTES,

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
