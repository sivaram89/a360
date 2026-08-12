import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './layout/sidebar/sidebar';
import { SidebarState } from './layout/sidebar/sidebar-state';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly sidebarState = inject(SidebarState);

  /** Drives the shell grid width via `data-side` on the layout. */
  readonly sidebarMode = this.sidebarState.mode;
}
