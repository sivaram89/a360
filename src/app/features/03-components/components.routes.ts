import { Routes } from '@angular/router';

//- pages 15–16 are reference docs shown through the shared DocFrame (see shared/components/doc-frame)
const doc = (path: string, title: string) => ({
  path,
  loadComponent: () => import('../../shared/components/doc-frame/doc-frame').then((m) => m.DocFrame),
  data: { src: `reference/components/${path}.html`, base: '/components', crumb: '03 · Components', title },
});

/**
 * Child routes for the Components module.
 * '' = the landing page (card index); each concept is its own lazy page.
 */
export const COMPONENTS_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./components').then((m) => m.ComponentsHome) },
  { path: 'overview', loadComponent: () => import('./overview/overview').then((m) => m.ComponentsOverview) },
  { path: 'anatomy', loadComponent: () => import('./01-anatomy/anatomy').then((m) => m.Anatomy) },
  { path: 'selectors', loadComponent: () => import('./02-selectors/selectors').then((m) => m.Selectors) },
  { path: 'styling', loadComponent: () => import('./03-styling/styling').then((m) => m.Styling) },
  { path: 'inputs', loadComponent: () => import('./04-inputs/inputs').then((m) => m.Inputs) },
  { path: 'outputs', loadComponent: () => import('./05-outputs/outputs').then((m) => m.Outputs) },
  { path: 'content-projection', loadComponent: () => import('./06-content-projection/content-projection').then((m) => m.ContentProjection) },
  { path: 'host-elements', loadComponent: () => import('./07-host-elements/host-elements').then((m) => m.HostElements) },
  { path: 'lifecycle', loadComponent: () => import('./08-lifecycle/lifecycle').then((m) => m.Lifecycle) },
  { path: 'queries', loadComponent: () => import('./09-queries/queries').then((m) => m.Queries) },
  { path: 'dom-apis', loadComponent: () => import('./10-dom-apis/dom-apis').then((m) => m.DomApis) },
  { path: 'inheritance', loadComponent: () => import('./11-inheritance/inheritance').then((m) => m.Inheritance) },
  { path: 'programmatic-rendering', loadComponent: () => import('./12-programmatic-rendering/programmatic-rendering').then((m) => m.ProgrammaticRendering) },
  { path: 'advanced-config', loadComponent: () => import('./13-advanced-config/advanced-config').then((m) => m.AdvancedConfig) },
  { path: 'angular-elements', loadComponent: () => import('./14-angular-elements/angular-elements').then((m) => m.AngularElements) },
  doc('abstract-class-pattern', 'Abstract class pattern'),
  doc('implements-vs-extends', 'Implements vs extends'),
];
