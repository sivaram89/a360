import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'javascript' },
  {
    path: 'javascript',
    loadComponent: () =>
      import('./features/02-javascript/javascript').then((m) => m.JsConcepts),
  },
];
