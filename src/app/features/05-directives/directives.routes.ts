import { Routes } from '@angular/router';

/**
 * Child routes for the 05 · Directives module.
 * '' = the landing page (card index); each section is its own lazy page.
 */
export const DIRECTIVES_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./directives').then((m) => m.DirectivesHome) },
  { path: 'cookbook-guide', loadComponent: () => import('./01-cookbook-guide/cookbook-guide').then((m) => m.DirCookbookGuide) },
  { path: 'image-journey', loadComponent: () => import('./02-image-journey/image-journey').then((m) => m.DirImageJourney) },
];
