import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Landing page for the 08 · Services & DI module.
 * One card per section of the source reference docs; the docs stay separate
 * (Section 1, Section 2, ...) instead of being merged into one long page.
 */
@Component({
  selector: 'app-services-di-home',
  imports: [RouterLink],
  templateUrl: './services-di.html',
  styleUrl: './services-di.scss',
})
export class ServicesDiHome {
  readonly groups = [
    {
      title: 'Section 1 · DI cookbook',
      items: [
        { no: '01', path: 'cookbook-guide', label: 'Angular DI: Problem-Based Cookbook', blurb: 'Practical guide to Dependency Injection. Every concept as problem → solution. Mind-mapping shortcuts. Bad vs Good. Real use cases. All your doubts clarified.' },
      ],
    },
    {
      title: 'Section 2 · Gap fillers (self / skipSelf / host)',
      items: [
        { no: '02', path: 'part2-gap-fillers', label: 'Angular DI: Part 2 — Gap Fillers', blurb: 'Minimal companion to Part 1. Fills the 7 identified gaps + 3 items from Angular docs not in Part 1. No repetition.' },
      ],
    },
  ];
}
