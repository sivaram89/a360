import { Routes } from '@angular/router';

/**
 * Child routes for the 10 · Forms module.
 * '' = the landing page (card index); each section is its own lazy page.
 */
export const FORMS_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./forms').then((m) => m.FormsHome) },
  { path: 'overview', loadComponent: () => import('./01-overview/overview').then((m) => m.FrmOverview) },
  { path: 'reactive-quick-ref', loadComponent: () => import('./02-reactive-quick-ref/reactive-quick-ref').then((m) => m.FrmQuickRef) },
  { path: 'reactive-complete-guide', loadComponent: () => import('./03-reactive-complete-guide/reactive-complete-guide').then((m) => m.FrmCompleteGuide) },
];
