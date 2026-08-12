import { Injectable, signal } from '@angular/core';

/** How the left sidebar is displayed. */
export type SidebarMode = 'pinned' | 'minimal' | 'hover';

const STORAGE_KEY = 'a360.sidebar.mode';

function readStored(): SidebarMode {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === 'minimal' || saved === 'hover' ? saved : 'pinned';
}

/** Shared sidebar display mode, persisted across reloads. */
@Injectable({ providedIn: 'root' })
export class SidebarState {
  /** Current display mode. Read as a signal; change with {@link setMode}. */
  readonly mode = signal<SidebarMode>(readStored());

  setMode(mode: SidebarMode): void {
    this.mode.set(mode);
    localStorage.setItem(STORAGE_KEY, mode);
  }
}
