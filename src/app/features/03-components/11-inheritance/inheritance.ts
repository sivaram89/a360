import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Mcq {
  q: string;
  options: string[];
  answer: number;
  why: string;
}
interface Flash {
  front: string;
  back: string;
}

@Component({
  selector: 'app-cmp-inheritance',
  imports: [RouterLink],
  templateUrl: './inheritance.html',
  styleUrl: './inheritance.scss',
})
export class Inheritance {
  /** Pattern 3 — event handlers combine. */
  readonly patEvents = `// Base handles: keydown
// Child handles: click
// Result: Child handles BOTH`;

  /** Pattern 4 — override + super. */
  readonly patLifecycle = `override ngOnInit() {
  super.ngOnInit();  // parent first, then your logic
}`;

  /** Example 1 — inputs & outputs inherited automatically. */
  readonly exInputsBase = `@Component({ template: '' })
export class BaseButton {
  label = input('Click');
  clicked = output<void>();
}`;

  readonly exInputsChild = `@Component({
  selector: 'primary-button',
  template: '<button (click)="clicked.emit()">' +
            '{{ label() }}</button>',
})
export class PrimaryButton extends BaseButton {}`;

  /** Example 2 — services / DI, two ways. */
  readonly exDiProp = `export class Base {
  protected el = inject(ElementRef);
}
// Child inherits el — nothing to do
export class Child extends Base {}`;

  readonly exDiCtor = `export class Base {
  constructor(protected el: ElementRef) {}
}
export class Child extends Base {
  constructor(el: ElementRef) { super(el); }
}`;

  /** Example 3 — event handlers both run. */
  readonly exEvents = `@Component({ template: '' })
export class Base {
  @HostListener('keydown') onKey() { console.log('base keydown'); }
}

@Component({ selector: 'my-cmp', template: '...' })
export class Child extends Base {
  @HostListener('click') onClick() { console.log('child click'); }
}
// -> Child responds to BOTH keydown and click`;

  /** Example 4 — lifecycle override + super. */
  readonly exLifecycle = `export class Base implements OnInit {
  ngOnInit() { console.log('base init'); }
}

export class Child extends Base {
  override ngOnInit() {
    super.ngOnInit();          // run parent's setup first
    console.log('child init'); // then add your own
  }
}
// logs: "base init" then "child init"`;

  // ── Quick drills ──
  readonly mcqs: Mcq[] = [
    {
      q: 'What does a child component inherit from its base?',
      options: [
        'Only the template',
        'Inputs, outputs, event handlers, and methods',
        'Nothing — you must re-declare everything',
        'Only public methods',
      ],
      answer: 1,
      why: 'A child that extends a base automatically gets its inputs, outputs, event handlers, and methods — no duplication.',
    },
    {
      q: 'What is NOT inherited by the child?',
      options: [
        'Its @Input() properties',
        'Its selector and template',
        'Its dependency injections',
        'Its lifecycle hooks',
      ],
      answer: 1,
      why: 'Everything is inherited EXCEPT the selector and template — the child declares its own.',
    },
    {
      q: 'You override ngOnInit in the child. What must you usually do?',
      options: [
        'Nothing — the base runs automatically',
        'Call super.ngOnInit() so the base setup still runs',
        'Re-declare all @Input()s',
        'Remove ngOnInit from the base',
      ],
      answer: 1,
      why: 'Overriding replaces the parent method. Call super.ngOnInit() first, or the base setup silently never runs.',
    },
    {
      q: 'Base handles keydown, child handles click. The child responds to…',
      options: ['Only click', 'Only keydown', 'BOTH keydown and click', 'Neither'],
      answer: 2,
      why: 'Event handlers combine — the child keeps the base handlers and adds its own.',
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

  // ── Revision loop ──
  readonly deck: Flash[] = [
    {
      front: 'What is component inheritance?',
      back: 'A child extends a base component and automatically gets its inputs, outputs, event handlers, and methods — no duplication.',
    },
    {
      front: 'What does a child NOT inherit?',
      back: 'The selector and template. Everything else is inherited; the child declares its own selector and template.',
    },
    {
      front: 'Two ways to inherit dependencies?',
      back: 'Property initializer (easier): protected el = inject(ElementRef) — inherited as-is. Or constructor params: the child must call super(el).',
    },
    {
      front: 'Rule when overriding a lifecycle method?',
      back: 'Use override and call super.ngOnInit() (or the relevant hook) first, then add your own logic.',
    },
    {
      front: 'Do event handlers combine or replace?',
      back: 'Combine — the base and child handlers both run.',
    },
  ];
  readonly queue = signal<number[]>(this.deck.map((_, i) => i));
  readonly revealed = signal(false);
  readonly current = computed(() => this.deck[this.queue()[0]]);
  readonly remaining = computed(() => this.queue().length);
  readonly mastered = computed(() => this.deck.length - this.queue().length);
  reveal(): void {
    this.revealed.set(true);
  }
  knew(): void {
    this.queue.update((q) => q.slice(1));
    this.revealed.set(false);
  }
  again(): void {
    this.queue.update((q) => (q.length > 1 ? [...q.slice(1), q[0]] : q));
    this.revealed.set(false);
  }
  restart(): void {
    this.queue.set(this.deck.map((_, i) => i));
    this.revealed.set(false);
  }
}
