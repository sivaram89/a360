import { Routes } from '@angular/router';
import type { Topic } from '../core/topics';

/**
 * Local-only modules: pages kept on this machine and not in the repo.
 * This file is the empty default. `npm run start:local` swaps it for
 * `local.private.ts` (git-ignored) through `fileReplacements` in angular.json.
 */
export const LOCAL_TOPICS: Topic[] = [];
export const LOCAL_ROUTES: Routes = [];
