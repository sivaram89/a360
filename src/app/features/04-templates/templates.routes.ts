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
  { path: 'ng-template', loadComponent: () => import('./07-ng-template/ng-template').then((m) => m.TplNgTemplate) },
  { path: 'ng-container', loadComponent: () => import('./08-ng-container/ng-container').then((m) => m.TplNgContainer) },
  { path: 'variables', loadComponent: () => import('./09-variables/variables').then((m) => m.TplVariables) },
  { path: 'defer', loadComponent: () => import('./10-defer/defer').then((m) => m.TplDefer) },
  { path: 'expression-syntax', loadComponent: () => import('./11-expression-syntax/expression-syntax').then((m) => m.TplExpressionSyntax) },
  { path: 'whitespace', loadComponent: () => import('./12-whitespace/whitespace').then((m) => m.TplWhitespace) },
  { path: 'mindmap', loadComponent: () => import('./13-mindmap/mindmap').then((m) => m.TplMindmap) },
];
