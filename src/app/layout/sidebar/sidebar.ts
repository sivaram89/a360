import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TOPIC_GROUPS } from '../../core/topics';
import { SidebarState, type SidebarMode } from './sidebar-state';

/** Left navigation listing every learning module, grouped like the roadmap. */
@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  private readonly state = inject(SidebarState);

  readonly groups = TOPIC_GROUPS;
  readonly mode = this.state.mode;

  /** Pin/unpin controls shown at the top of the sidebar. */
  readonly modes: { id: SidebarMode; icon: string; label: string }[] = [
    { id: 'pinned', icon: '📌', label: 'Pinned (full width)' },
    { id: 'minimal', icon: '▪', label: 'Minimal (icons only)' },
    { id: 'hover', icon: '↔', label: 'Show on hover' },
  ];

  setMode(mode: SidebarMode): void {
    this.state.setMode(mode);
  }
}
