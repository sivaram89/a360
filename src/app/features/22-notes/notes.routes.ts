import { Routes } from '@angular/router';
import { docRoutes } from '../../shared/components/doc-routes';

/**
 * My Notes — personal study notes and learning plans, converted from my own Word / text
 * files by `tools/docx-to-notes.js`. Raw notes, kept for lookup; the polished version of a
 * topic lives in its own module.
 */
export const NOTES_ROUTES: Routes = docRoutes({
  base: '/notes',
  crumb: 'My Notes',
  heading: 'My Notes — plans & raw study notes',
  intro:
    'Learning plans and the notes taken while studying, grouped by the document they came from. Unpolished on purpose: use them to look something up, then go to the topic module for the clean version.',
  folder: 'notes',
  groups: [
    {
      title: 'Plan',
      items: [
        { no: '00', path: 'plan-gap-tracker', label: 'Gap tracker', blurb: 'What to close, by area: strategy, front end, JS, TS, Angular, styling, deployment, architecture, testing, interview, lead.' },
        { no: '01', path: 'plan-how-i-learn', label: 'How I learn & what to produce', blurb: 'Study modes, and what every topic should end up with: cheatsheet, project, questions, errors and fixes, cookbook.' },
        { no: '02', path: 'plan-typescript-map', label: 'TypeScript learning map', blurb: '19 areas with priorities P0–P3, topics and architect questions. The TS-xx docs follow this order.' },
        { no: '03', path: 'plan-angular-concepts', label: 'Angular concepts to cover', blurb: 'Checklist of Angular concepts, grouped by area.' },
      ],
    },
    {
      title: 'Angular quick refresh (2025)',
      items: [
        { no: '04', path: 'quick-random', label: 'Mixed quick notes', blurb: 'Short notes across components, DI, routing, forms and login flow.' },
        { no: '05', path: 'quick-testing', label: 'Unit tests & code coverage', blurb: 'Jasmine, Karma, TestBed, reading a coverage report.' },
        { no: '06', path: 'quick-angular', label: 'Angular walkthrough', blurb: 'Components, templates, directives, forms, routing — notes from angular.dev, plus errors and fixes.' },
        { no: '07', path: 'quick-typescript', label: 'TypeScript cheatsheets', blurb: 'Two cheatsheets worked through with examples.' },
      ],
    },
    {
      title: 'TypeScript notes (2026)',
      items: [
        { no: '08', path: 'ts26-typescript', label: 'Types, assertions, narrowing', blurb: 'any vs unknown, never, index signatures, enum vs union, utility types, `as`, type guards.' },
        { no: '09', path: 'ts26-angular', label: 'Component basics & RxJS', blurb: 'Component basics, styling, imports, first RxJS notes.' },
      ],
    },
    {
      title: 'Date-wise notes — JS, CSS, DSA',
      items: [
        { no: '10', path: 'dw-js-basics', label: 'Auth strategies & JS basics', blurb: 'Auth strategies, variables, void, instanceof, errors.' },
        { no: '11', path: 'dw-javascript', label: 'JavaScript in depth', blurb: 'Memory, caching, event loop, closures, `this`, debugging, error handling, functions and objects.' },
        { no: '12', path: 'dw-css', label: 'CSS & Sass', blurb: 'Flexbox, grid, Sass.' },
        { no: '13', path: 'dw-dsa', label: 'DSA & algorithms for front end', blurb: 'Plan, data structures, complexity analysis, where each applies in UI work.' },
        { no: '14', path: 'dw-fe-performance', label: 'Front-end performance', blurb: 'Performance notes.' },
      ],
    },
    {
      title: 'Date-wise notes — Angular',
      items: [
        { no: '15', path: 'dw-ng-components', label: 'Components', blurb: 'Component notes.' },
        { no: '16', path: 'dw-ng-templates', label: 'Templates', blurb: 'Binding, events, control flow, pipes, ng-content, ng-template, ng-container.' },
        { no: '17', path: 'dw-ng-change-detection', label: 'Change detection', blurb: 'How it runs, OnPush, questions.' },
        { no: '18', path: 'dw-ng-rxjs', label: 'RxJS', blurb: 'Core concepts, hot vs cold, the late-subscriber problem.' },
        { no: '19', path: 'dw-ng-testing', label: 'Testing, signals, forms', blurb: 'Testing architecture, building blocks, coverage, patterns.' },
        { no: '20', path: 'dw-setup-docker', label: 'Angular setup & Docker', blurb: 'Project setup notes; Docker with PostgreSQL.' },
      ],
    },
  ],
});
