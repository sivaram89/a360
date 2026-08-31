import { Routes } from '@angular/router';

/**
 * Child routes for the 08 · Services & DI module.
 * '' = the landing page (card index); each section is its own lazy page.
 */
export const SERVICES_DI_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./services-di').then((m) => m.ServicesDiHome) },
  { path: 'cookbook-guide', loadComponent: () => import('./01-cookbook-guide/cookbook-guide').then((m) => m.DiCookbookGuide) },
  { path: 'part2-gap-fillers', loadComponent: () => import('./02-part2-gap-fillers/part2-gap-fillers').then((m) => m.DiPart2) },
];
