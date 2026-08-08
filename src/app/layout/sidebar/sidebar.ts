import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TOPIC_GROUPS } from '../../core/topics';

/** Left navigation listing every learning module, grouped like the roadmap. */
@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  readonly groups = TOPIC_GROUPS;
}
