import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeBlock } from '../../../shared/components/code-block/code-block';

interface Mcq {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

@Component({
  selector: 'app-tpl-ng-content',
  imports: [RouterLink, CodeBlock],
  templateUrl: './ng-content.html',
  styleUrl: './ng-content.scss',
})
export class NgContent {
  // example: BaseButton
  readonly childCode = `@Component({
  selector: 'button[baseButton]',
  template: \`<ng-content />\`,   // the projection slot
})
export class BaseButton {}`;

  readonly parentCode = `@Component({
  selector: 'app-root',
  imports: [BaseButton],
  template: \`<button baseButton>
    Next <span class="icon arrow-right"></span>
  </button>\`,
})
export class App {}`;

  readonly renderedCode = `<button baseButton>
  Next <span class="icon arrow-right"></span>
</button>`;

  // good to know
  readonly selectCode = `// child: split content into named slots
<header><ng-content select="[card-title]" /></header>
<section><ng-content /></section>   // catch-all for the rest

// parent: mark which node goes where
<app-card>
  <h2 card-title>Pricing</h2>
  <p>Everything you need.</p>
</app-card>`;

  readonly fallbackCode = `// default content shows when the parent projects nothing
<ng-content>No content provided</ng-content>`;

  // architect-level drills
  readonly mcqs: Mcq[] = [
    {
      q: 'Does <ng-content> add its own element to the rendered DOM?',
      options: [
        'Yes - it renders as a <ng-content> tag',
        'No - it is a slot; only the projected markup appears, no wrapper tag',
        'Only when it has a select attribute',
        'Only in production builds',
      ],
      answer: 1,
      why: '<ng-content> is a placeholder that Angular replaces with the projected content. It leaves no tag of its own, which is why it is ideal for lightweight wrappers.',
    },
    {
      q: 'In whose context are the bindings inside projected content evaluated?',
      options: [
        'The child component that declares <ng-content>',
        'The parent component where the content is written',
        'Whichever component is closest in the DOM',
        'A fresh isolated context',
      ],
      answer: 1,
      why: 'Projected content belongs to the parent template. Its expressions, event handlers, and change detection all run in the parent context - the child only decides where it lands.',
    },
    {
      q: 'A child template has two plain <ng-content> slots (no select). What happens to the projected content?',
      options: [
        'It is duplicated into both slots',
        'It only appears in the last <ng-content>; the other stays empty',
        'Angular throws a compile error',
        'It is split evenly between them',
      ],
      answer: 1,
      why: 'Content is projected once, into the last matching slot. Two unnamed slots is a bug - use select="..." to define distinct named slots and route content deliberately.',
    },
    {
      q: 'You want part of the parent markup to land in a specific spot in the child. How?',
      options: [
        'Use <ng-content select="css-selector">',
        'Pass it as an @Input()',
        'Wrap it in <ng-template>',
        'Use two-way binding',
      ],
      answer: 0,
      why: 'select accepts a CSS selector (attribute, tag, or class). Matching parent nodes fill that named slot; a plain <ng-content> catches everything else.',
    },
  ];

  readonly picks = signal<Record<number, number>>({});
  pick(qi: number, oi: number): void {
    if (this.picks()[qi] !== undefined) return;
    this.picks.update((p) => ({ ...p, [qi]: oi }));
  }
  optState(qi: number, oi: number): 'idle' | 'correct' | 'wrong' | 'muted' {
    const picked = this.picks()[qi];
    if (picked === undefined) return 'idle';
    if (oi === this.mcqs[qi].answer) return 'correct';
    if (oi === picked) return 'wrong';
    return 'muted';
  }
  readonly score = computed(
    () => Object.entries(this.picks()).filter(([qi, oi]) => this.mcqs[+qi].answer === oi).length,
  );
  readonly answered = computed(() => Object.keys(this.picks()).length);
  resetQuiz(): void {
    this.picks.set({});
  }
}
