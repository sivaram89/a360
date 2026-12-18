import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface DocCard {
  no: string;
  path: string;
  label: string;
  blurb?: string;
}

export interface DocGroup {
  title: string;
  items: DocCard[];
}

/**
 * Generic landing page for a module made of reference docs: a heading, an intro line
 * and one card per doc. Inputs are bound from the route's `data`, so a new module needs
 * only a routes file — no landing component of its own.
 */
@Component({
  selector: 'app-doc-index',
  imports: [RouterLink],
  templateUrl: './doc-index.html',
  styleUrl: './doc-index.scss',
})
export class DocIndex {
  readonly heading = input.required<string>();
  readonly intro = input('');
  readonly groups = input.required<DocGroup[]>();
}
