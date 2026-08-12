import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  DoCheck,
  Injectable,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

/** Shared signal log so the page can show hooks firing in real time. */
@Injectable()
export class LifeLog {
  readonly lines = signal<string[]>([]);
  add(m: string): void {
    this.lines.update((l) => [...l, m]);
  }
  clear(): void {
    this.lines.set([]);
  }
}

/** A live child that logs every lifecycle hook as it fires. */
@Component({
  selector: 'app-life-child',
  template: `<div class="lc"><strong>&lt;app-life-child label="{{ label() }}"&gt;</strong> <ng-content></ng-content></div>`,
  styles: `
    .lc { border:1px dashed #c4b5fd; border-radius:8px; padding:.6rem .8rem; font-size:.82rem; color:#374151; background:#fff; }
    .lc strong { color:#7c3aed; }
  `,
})
export class LifeChild
  implements
    OnChanges,
    OnInit,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  readonly label = input('A');
  private readonly log = inject(LifeLog);
  private readonly once = new Set<string>();

  /** "Checked" hooks fire on every CD — log them just once to avoid spam. */
  private logOnce(name: string, note: string): void {
    if (this.once.has(name)) return;
    this.once.add(name);
    this.log.add(`${name}${note}`);
  }

  constructor() {
    this.log.add('constructor');
    afterNextRender(() => this.log.add('afterNextRender — DOM is ready'));
  }
  ngOnChanges(c: SimpleChanges): void {
    this.log.add(`ngOnChanges (${Object.keys(c).join(', ')})`);
  }
  ngOnInit(): void {
    this.log.add('ngOnInit');
  }
  ngDoCheck(): void {
    this.logOnce('ngDoCheck', ' — runs every CD (logged once)');
  }
  ngAfterContentInit(): void {
    this.log.add('ngAfterContentInit  ← projected content ready');
  }
  ngAfterContentChecked(): void {
    this.logOnce('ngAfterContentChecked', ' — every CD (once)');
  }
  ngAfterViewInit(): void {
    this.log.add('ngAfterViewInit  ← own template ready');
  }
  ngAfterViewChecked(): void {
    this.logOnce('ngAfterViewChecked', ' — every CD (once)');
  }
  ngOnDestroy(): void {
    this.log.add('ngOnDestroy  ← cleanup');
  }
}

interface HookRow {
  cls: 'create' | 'cd' | 'render' | 'destroy';
  phase: string;
  hook: string;
  when: string;
  watches: string;
  use: string[];
}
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
  selector: 'app-cmp-lifecycle',
  imports: [LifeChild, RouterLink],
  providers: [LifeLog],
  templateUrl: './lifecycle.html',
  styleUrl: './lifecycle.scss',
})
export class Lifecycle {
  readonly log = inject(LifeLog);

  // ── live explorer state ──
  readonly mounted = signal(true);
  readonly childLabel = signal('A');
  toggleMount(): void {
    this.mounted.update((v) => !v);
  }
  changeInput(): void {
    this.childLabel.update((v) => (v === 'A' ? 'B' : v === 'B' ? 'C' : 'A'));
  }

  // ── the hooks table (the centerpiece) ──
  readonly hooks: HookRow[] = [
    { cls: 'create', phase: 'Creation', hook: 'constructor', when: 'once, on creation', watches: '—', use: [
      'Set up basic things when the component is born',
      'Grab the services it needs (inject)',
      'Inputs & DOM not ready yet — don’t touch them',
    ] },
    { cls: 'cd', phase: 'Change detection', hook: 'ngOnChanges', when: 'every input change (first, before ngOnInit)', watches: '@Input values', use: [
      'Runs when an input value changes',
      'Do extra work on the change (not just show it)',
      'e.g. reload data when the id input changes',
    ] },
    { cls: 'cd', phase: 'Change detection', hook: 'ngOnInit', when: 'once, after first inputs are set', watches: 'initial inputs', use: [
      'Runs once at start, after inputs are set',
      'Best spot for first-time setup',
      'e.g. load the page’s data; build a form',
    ] },
    { cls: 'cd', phase: 'Change detection', hook: 'ngDoCheck', when: 'every change-detection cycle', watches: 'anything (manual)', use: [
      'Runs on every check',
      'Catch changes Angular misses (e.g. item pushed into the same array)',
      'Use rarely — it’s slow',
    ] },
    { cls: 'cd', phase: 'Change detection', hook: 'ngAfterContentInit', when: 'once, after projected content is ready', watches: 'projected content (ng-content, contentChild)', use: [
      'Runs once, after projected content is ready',
      'Read what the parent passed into <ng-content>',
      'e.g. a tabs component counts the tabs passed in',
    ] },
    { cls: 'cd', phase: 'Change detection', hook: 'ngAfterContentChecked', when: 'after projected content is checked', watches: 'projected content', use: [
      'Runs after every content check',
      'React to projected content that keeps changing',
      'Use rarely — it’s slow',
    ] },
    { cls: 'cd', phase: 'Change detection', hook: 'ngAfterViewInit', when: 'once, after own template is ready', watches: 'view children (viewChild)', use: [
      'Runs once, after the component’s own template is ready',
      'Safe to touch the DOM now',
      'e.g. focus an input; start a chart or map',
    ] },
    { cls: 'cd', phase: 'Change detection', hook: 'ngAfterViewChecked', when: 'after own view is checked', watches: 'view children', use: [
      'Runs after every view check',
      'Fix the DOM after the view updates',
      'e.g. scroll a chat to the bottom on a new message',
    ] },
    { cls: 'render', phase: 'Rendering', hook: 'afterNextRender', when: 'once, after the next full DOM render', watches: 'the DOM (app-wide)', use: [
      'Runs once, after the browser paints',
      'Measure or read the DOM safely',
      'e.g. get an element’s size to place a tooltip',
    ] },
    { cls: 'render', phase: 'Rendering', hook: 'afterEveryRender', when: 'after every DOM render', watches: 'the DOM (app-wide)', use: [
      'Runs after every paint',
      'For repeated DOM work or logging',
      'e.g. track how often the page repaints',
    ] },
    { cls: 'destroy', phase: 'Destruction', hook: 'ngOnDestroy', when: 'once, just before destroy', watches: '—', use: [
      'Runs once, just before the component leaves',
      'Clean up so nothing leaks',
      'e.g. unsubscribe; close a websocket; clear a timer',
    ] },
  ];

  /** The pairs people mix up, contrasted with a concrete example. */
  readonly confusions = [
    {
      title: 'ngAfterContentInit  vs  ngAfterViewInit',
      points: [
        'Content = projected IN by the parent (<ng-content>, contentChild). View = your OWN template (viewChild).',
        'Order: Content init fires BEFORE View init.',
      ],
      example: 'A <tabs> component: ngAfterContentInit reads the projected <tab> children to build the bar; ngAfterViewInit measures the underline element that lives in tabs’ own template.',
    },
    {
      title: 'ngOnChanges  vs  ngDoCheck',
      points: [
        'ngOnChanges fires only when an @Input REFERENCE changes (Angular detects it).',
        'ngDoCheck fires on EVERY change-detection cycle — for changes Angular misses (deep mutations). Costly: use rarely.',
      ],
      example: 'Replacing the whole user object → ngOnChanges fires. Pushing into the SAME items array (same reference) → ngOnChanges does NOT fire, but ngDoCheck can catch it (compare length).',
    },
    {
      title: 'ngAfterContentInit  vs  ngAfterContentChecked',
      points: [
        'Init runs ONCE after content is ready. Checked runs after EVERY content check.',
        'Prefer Init; use Checked only when you must react to ongoing content changes (perf-sensitive).',
      ],
      example: 'ngAfterContentInit reads projected children once to set up. ngAfterContentChecked re-validates them on every check — e.g. keep a live count as projected items are added/removed.',
    },
  ];

  readonly fullExample = `@Component({ /* ... */ })
export class UserProfile implements OnInit, OnChanges, OnDestroy {
  id = input.required<string>();

  constructor() {
    // one-time DOM work, browser only
    afterNextRender(() => { /* measure/focus */ });
    // alternative cleanup hook
    inject(DestroyRef).onDestroy(() => { /* ... */ });
  }

  ngOnChanges(changes: SimpleChanges) {
    // react to an input change (e.g. reload on new id)
    if (changes['id']) this.reload(this.id());
  }

  ngOnInit() { /* initial setup using inputs */ }

  ngAfterViewInit() { /* view is ready → measure/focus DOM */ }

  ngOnDestroy() { /* unsubscribe, clear timers */ }
}`;

  // ── MCQ drills ──
  readonly mcqs: Mcq[] = [
    {
      q: 'During init, which runs first — ngOnInit or ngOnChanges?',
      options: ['ngOnInit', 'ngOnChanges', 'They run together', 'ngDoCheck'],
      answer: 1,
      why: 'The first ngOnChanges (with initial input values) runs before ngOnInit.',
    },
    {
      q: 'You need to measure or focus a DOM element from your own template. Which hook?',
      options: ['ngOnInit', 'ngAfterViewInit', 'ngOnChanges', 'constructor'],
      answer: 1,
      why: 'Your view (own template) is only ready at ngAfterViewInit.',
    },
    {
      q: 'Which hook lets you read projected content (ng-content)?',
      options: ['ngAfterViewInit', 'ngAfterContentInit', 'ngOnInit', 'ngDoCheck'],
      answer: 1,
      why: 'Content = projected in from the parent; it is ready at ngAfterContentInit (before View init).',
    },
    {
      q: 'Where do you unsubscribe and clear timers?',
      options: ['ngOnDestroy', 'ngOnInit', 'ngDoCheck', 'afterEveryRender'],
      answer: 0,
      why: 'ngOnDestroy runs once just before destruction — the place for cleanup (or DestroyRef.onDestroy).',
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

  // ── revision loop ──
  readonly deck: Flash[] = [
    { front: 'What is a component lifecycle?', back: 'The ordered steps from a component’s creation to its destruction; hooks let you run code at each step.' },
    { front: 'Inputs already update the template — why ngOnChanges?', back: 'The template updates automatically. Use ngOnChanges only when a change should trigger extra work — e.g. reload data when an id input changes.' },
    { front: 'ngOnInit vs ngOnChanges order?', back: 'The first ngOnChanges runs before ngOnInit; ngOnInit runs exactly once.' },
    { front: 'ngAfterContentInit vs ngAfterViewInit?', back: 'Content = projected in by the parent (ng-content). View = your own template. Content init fires before View init.' },
    { front: 'Which hooks run on every change detection?', back: 'ngDoCheck, ngAfterContentChecked, ngAfterViewChecked — frequent; avoid unless necessary (perf).' },
    { front: 'Cleanup options?', back: 'ngOnDestroy, or inject(DestroyRef).onDestroy(cb) to keep setup and cleanup together.' },
  ];
  readonly queue = signal<number[]>(this.deck.map((_, i) => i));
  readonly revealed = signal(false);
  readonly current = computed(() => this.deck[this.queue()[0]]);
  readonly remaining = computed(() => this.queue().length);
  readonly mastered = computed(() => this.deck.length - this.queue().length);
  reveal(): void { this.revealed.set(true); }
  knew(): void { this.queue.update((q) => q.slice(1)); this.revealed.set(false); }
  again(): void { this.queue.update((q) => (q.length > 1 ? [...q.slice(1), q[0]] : q)); this.revealed.set(false); }
  restart(): void { this.queue.set(this.deck.map((_, i) => i)); this.revealed.set(false); }
}
