# Angular 360° — Learning Roadmap

A single app that touches **every widely-used Angular / TypeScript / JavaScript concept**,
practically but simply. Each topic lives in its own `features/` folder and is built one at a time.

**Stack:** Angular 21 · standalone components · signals · new control flow (`@if`/`@for`) · vitest

## How it's organized

```
src/app/
├── ROADMAP.md      ← this file (the index)
├── app.ts / .html / .config.ts / .routes.ts   ← root shell + route table
├── core/           ← app-wide singletons (interceptors, guards, services)
├── shared/         ← reusable ui / directives / pipes / models / utils
├── layout/         ← shell: header, sidebar (topic nav), footer
└── features/       ← the 16 learning modules below
```

Each feature folder currently holds only `_notes.md` (what it will cover). When you pick a
topic, we build its `*.routes.ts` + demo component(s) inside that folder and add one line to
`app.routes.ts` to make it reachable from the sidebar.

## Modules

| # | Folder | Status | Focus |
|---|--------|--------|-------|
| 01 | `features/01-typescript`       | ☑ | TS-02…TS-20 reference docs (type system, functions, classes, async, errors, validation, architecture) |
| 02 | `features/02-javascript`       | ☑ | Core JS for architects: 10 clustered branches + JS→Angular map (interactive) |
| 03 | `features/03-components`       | ☑ | One rating-card task covering all 14 component concepts (interactive) |
| 04 | `features/04-templates`        | ☐ | Bindings, two-way, control flow, `@defer`, `@let`, template refs |
| 05 | `features/05-directives`       | ☐ | Attribute / structural / custom / host directives |
| 06 | `features/06-pipes`            | ☐ | Built-in + custom pipes, pure/impure, async pipe |
| 07 | `features/07-signals`          | ☐ | signal / computed / effect / linkedSignal / resource |
| 08 | `features/08-services-di`      | ☐ | DI, providers, tokens, `inject()`, injector hierarchy |
| 09 | `features/09-rxjs`             | ☐ | Observables, operators, subjects, subscription management |
| 10 | `features/10-forms`            | ☐ | Template-driven + reactive forms, validation, typed forms |
| 11 | `features/11-routing`          | ☐ | Routes, params, lazy loading, guards, resolvers |
| 12 | `features/12-http-api`         | ☐ | HttpClient, interceptors, error handling, DTOs |
| 13 | `features/13-state`            | ☐ | Signal-based state store + sharing patterns |
| 14 | `features/14-change-detection` | ☐ | Zones vs zoneless, OnPush, signals & CD |
| 15 | `features/15-testing`          | ☐ | vitest: unit + component tests, TestBed, mocks |
| 16 | `features/16-build-deploy`     | ☐ | Environments, build config, nginx, Docker |
| 19 | `features/19-projects`         | ☑ | Local-only case studies (git-ignored, loaded through `src/app/local`) |

> Suggested order = the numbering. Foundations (01–02) → Angular core (03–09) →
> app architecture (10–14) → quality & delivery (15–16). But pick any topic anytime.
