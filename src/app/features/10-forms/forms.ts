import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Landing page for the 10 · Forms module.
 * One card per section of the source reference docs; the docs stay separate
 * (Section 1, Section 2, ...) instead of being merged into one long page.
 */
@Component({
  selector: 'app-forms-home',
  imports: [RouterLink],
  templateUrl: './forms.html',
  styleUrl: './forms.scss',
})
export class FormsHome {
  readonly groups = [
    {
      title: 'Section 1 · Forms overview',
      items: [
        { no: '01', path: 'overview', label: '1 Forms - Overview', blurb: 'Reactive vs Template-Driven + Custom Controls (CVA) 📋' },
      ],
    },
    {
      title: 'Section 2 · Reactive forms quick reference',
      items: [
        { no: '02', path: 'reactive-quick-ref', label: '3 Reactive Forms - Quick Reference', blurb: 'Model-Driven, Synchronous, Immutable Form Management 📝' },
      ],
    },
    {
      title: 'Section 3 · Reactive forms complete architect guide',
      items: [
        { no: '03', path: 'reactive-complete-guide', label: 'Reactive Forms: Complete Architect Guide', blurb: '30+ Questions for Foundational to 10+ Year Architect Understanding' },
      ],
    },
  ];
}
