import { Routes } from '@angular/router';

/**
 * Child routes for the Templates module.
 * '' = the landing page (card index); each concept is its own lazy page.
 */
export const TEMPLATES_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./templates').then((m) => m.TemplatesHome) },
  { path: 'binding', loadComponent: () => import('./01-binding/binding').then((m) => m.Binding) },
  { path: 'event-listeners', loadComponent: () => import('./02-event-listeners/event-listeners').then((m) => m.EventListeners) },
  { path: 'two-way', loadComponent: () => import('./03-two-way/two-way').then((m) => m.TwoWay) },
  { path: 'control-flow', loadComponent: () => import('./04-control-flow/control-flow').then((m) => m.ControlFlow) },
  { path: 'ng-content', loadComponent: () => import('./06-ng-content/ng-content').then((m) => m.NgContent) },
];
