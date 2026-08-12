import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Mcq {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

@Component({
  selector: 'app-cmp-advanced-config',
  imports: [RouterLink],
  templateUrl: './advanced-config.html',
  styleUrl: './advanced-config.scss',
})
export class AdvancedConfig {
  readonly exChangeDetection = `@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MyComponent {}`;

  readonly exWhitespace = `@Component({
  preserveWhitespaces: true
})
export class MyComponent {}`;

  readonly exSchemas = `import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: '<my-web-component></my-web-component>',
})
export class MyComponent {}`;

  // ── Good to know: change-detection visuals ──
  readonly eagerDiagram = `User Event
    ↓
Angular: "Did ANYTHING change in the app?"
    ├─ Check Component A
    ├─ Check Component B
    ├─ Check Component C
    ├─ Check Component D
    └─ Check Component E
    ↓
Update DOM for components that changed`;

  readonly onPushDiagram = `User Event in Component B
    ↓
Angular: "Did B's input change or B's event fire?"
    ├─ Check Component B ✅
    ├─ Check ancestors (parent → root) ✅
    └─ Ignore A, C, D, E
    ↓
Update DOM only if B or ancestors changed`;

  // ── Quick drills (change detection) ──
  readonly mcqs: Mcq[] = [
    {
      q: 'An OnPush component is re-checked when…',
      options: [
        'Anything changes anywhere in the app',
        'One of its @Input() values changes, an event fires in it, or markForCheck() is called',
        'Only when the page reloads',
        'Never — you must refresh manually',
      ],
      answer: 1,
      why: 'OnPush limits checks to: an input reference change, an event inside the component, or an explicit markForCheck().',
    },
    {
      q: 'A parent changes an unrelated field (not passed as input) to an OnPush child. The child is…',
      options: [
        'Re-checked and re-rendered',
        'NOT checked — its inputs didn’t change and no event fired in it',
        'Destroyed and recreated',
        'Checked only after 1 second',
      ],
      answer: 1,
      why: 'OnPush ignores changes coming from elsewhere. With no input change and no local event, Angular skips the child.',
    },
    {
      q: 'The Default strategy checks…',
      options: [
        'Only the component that fired the event',
        'All components on any app-wide activity (clicks, timers, network)',
        'Nothing automatically',
        'Only components with an @Input()',
      ],
      answer: 1,
      why: 'Default runs change detection across the whole tree on any activity — simpler, but more work than OnPush.',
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
  readonly answered = computed(() => Object.keys(this.picks()).length);
  readonly score = computed(
    () => Object.entries(this.picks()).filter(([qi, oi]) => this.mcqs[+qi].answer === oi).length,
  );
  resetQuiz(): void {
    this.picks.set({});
  }
}
