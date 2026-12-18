# shared

Reusable, dependency-light building blocks imported by features.

- `components/` — dumb/presentational UI
- `directives/` — reusable directives
- `pipes/` — reusable pipes
- `models/` — shared interfaces/types
- `utils/` — pure helper functions

## Reference-doc pages

- `components/doc-frame/` — shows one html doc from `public/reference/` (iframe, so the doc's own scripts run)
- `components/doc-index/` — card landing page for a doc module
- `components/doc-routes.ts` — `docRoutes({...})` builds index + doc routes from one description
