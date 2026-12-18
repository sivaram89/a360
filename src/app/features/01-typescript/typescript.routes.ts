import { Routes } from '@angular/router';
import { docRoutes } from '../../shared/components/doc-routes';

/**
 * 01 · TypeScript — one page per reference doc in `public/reference/typescript/`.
 * The numbers follow the TS-xx study outline, so gaps (04–07, 10, …) are docs not written yet.
 */
export const TYPESCRIPT_ROUTES: Routes = docRoutes({
  base: '/typescript',
  crumb: '01 · TypeScript',
  heading: '01 · TypeScript',
  intro:
    'TypeScript for Angular work, one deep doc per topic. Each doc has its own index, filter and “show answers” mode — use it to scan fast, then drill into a section.',
  folder: 'typescript',
  groups: [
    {
      title: 'Language core',
      items: [
        { no: '02', path: 'ts-02-type-system-fundamentals', label: 'TS-02 · Type-system fundamentals', blurb: 'Structural typing, unions, narrowing, generics, branded ids, DTO vs domain — with a worked admin-portal example.' },
        { no: '03', path: 'ts-03-functions', label: 'TS-03 · Functions', blurb: 'Signatures, overloads, generics in functions, `this`, callbacks, interceptors and factories.' },
        { no: '08', path: 'ts-08-classes-oop', label: 'TS-08 · Classes & OOP', blurb: 'Classes, access modifiers, abstract classes, interfaces, composition vs inheritance.' },
        { no: '09', path: 'ts-09-collections-immutability', label: 'TS-09 · Collections & immutability', blurb: 'Arrays, Map/Set, readonly, immutable updates — and why signals and OnPush need them.' },
      ],
    },
    {
      title: 'Runtime behaviour',
      items: [
        { no: '11', path: 'ts-11-async', label: 'TS-11 · Async programming', blurb: 'Promises, async/await, typing async code, cancellation, concurrency patterns.' },
        { no: '12', path: 'ts-12-error-handling', label: 'TS-12 · Error handling', blurb: 'Error types, Result vs throw, `unknown` in catch, where each error should be handled.' },
        { no: '16', path: 'ts-16-runtime-validation', label: 'TS-16 · Runtime validation', blurb: 'Types vanish at runtime: validating API data at the boundary, schemas, type guards.' },
      ],
    },
    {
      title: 'Architecture',
      items: [
        { no: '18', path: 'ts-18-architecture', label: 'TS-18 · Architecture principles & patterns', blurb: 'Principles, patterns and their trade-offs for structuring a TypeScript codebase.' },
        { no: '20', path: 'ts-20-performance-maintainability', label: 'TS-20 · Performance & maintainability', blurb: 'Compile-time cost, type complexity, keeping a large codebase readable. (Partial)' },
      ],
    },
  ],
});
