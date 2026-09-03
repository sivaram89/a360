import { Routes } from '@angular/router';

/**
 * Child routes for the Best Practices module.
 * '' = the landing page (card index); each section is its own lazy page.
 */
export const BEST_PRACTICES_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./best-practices').then((m) => m.BestPracticesHome) },
  { path: 'style-guide', loadComponent: () => import('./01-style-guide/style-guide').then((m) => m.BpStyleGuide) },
  { path: 'security', loadComponent: () => import('./02-security/security').then((m) => m.BpSecurity) },
  { path: 'accessibility', loadComponent: () => import('./03-accessibility/accessibility').then((m) => m.BpAccessibility) },
  { path: 'unhandled-errors', loadComponent: () => import('./04-unhandled-errors/unhandled-errors').then((m) => m.BpUnhandledErrors) },
  { path: 'loading-performance', loadComponent: () => import('./05-loading-performance/loading-performance').then((m) => m.BpLoadingPerformance) },
  { path: 'runtime-overview', loadComponent: () => import('./06-runtime-overview/runtime-overview').then((m) => m.BpRuntimeOverview) },
  { path: 'zoneless', loadComponent: () => import('./07-zoneless/zoneless').then((m) => m.BpZoneless) },
  { path: 'slow-computation', loadComponent: () => import('./08-slow-computation/slow-computation').then((m) => m.BpSlowComputation) },
  { path: 'on-push', loadComponent: () => import('./09-on-push/on-push').then((m) => m.BpOnPush) },
];
