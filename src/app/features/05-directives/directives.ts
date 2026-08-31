import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Landing page for the 05 · Directives module.
 * One card per section of the source reference docs; the docs stay separate
 * (Section 1, Section 2, ...) instead of being merged into one long page.
 */
@Component({
  selector: 'app-directives-home',
  imports: [RouterLink],
  templateUrl: './directives.html',
  styleUrl: './directives.scss',
})
export class DirectivesHome {
  readonly groups = [
    {
      title: 'Section 1 · Problem-based cookbook',
      items: [
        { no: '01', path: 'cookbook-guide', label: 'Angular Directives: Problem-Based Cookbook', blurb: 'Practical guide to Attribute Directives, Structural Directives, Composition API, and Image Optimization. Real problems. Real solutions. Decision-making for architects.' },
      ],
    },
    {
      title: 'Section 2 · Image loading journey',
      items: [
        { no: '02', path: 'image-journey', label: 'Image Loading Journey: From Tag to Screen', blurb: 'A comprehensive walkthrough of what happens behind the scenes when a browser encounters an image tag — from parsing to rendering. Understand Core Web Vitals, optimization strategies, and how NgOptimizedImage fits into the entire flow.' },
      ],
    },
  ];
}
