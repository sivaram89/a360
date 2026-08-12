import {
  AfterViewInit,
  Component,
  ElementRef,
  computed,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

/** A tiny live child the parent will "remote control" through a query. */
@Component({
  selector: 'app-query-child',
  template: `
    <div class="qc">
      <span class="qc__tag">&lt;app-query-child&gt;</span>
      <span class="qc__count">count = <strong>{{ count() }}</strong></span>
    </div>
  `,
  styles: `
    .qc { display:flex; align-items:center; gap:.7rem; border:1px dashed #c4b5fd; border-radius:8px;
          padding:.55rem .8rem; background:#fff; font-size:.82rem; color:#374151; }
    .qc__tag { font-family:"Cascadia Code","Consolas",monospace; color:#7c3aed; }
    .qc__count strong { color:#7c3aed; }
  `,
})
export class QueryChild {
  readonly count = signal(0);
  increment(): void {
    this.count.update((c) => c + 1);
  }
  reset(): void {
    this.count.set(0);
  }
}

interface CompareRow {
  concern: string;
  id: string;
  query: string;
}
interface JobCard {
  icon: string;
  title: string;
  lead: string;
  code: string;
  example: string;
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
  selector: 'app-cmp-queries',
  imports: [QueryChild, RouterLink],
  templateUrl: './queries.html',
  styleUrl: './queries.scss',
})
export class Queries implements AfterViewInit {
  // ── interactive demo 1: a DOM element (ElementRef) ──
  readonly searchBox = viewChild<ElementRef<HTMLInputElement>>('search');
  readonly focusMsg = signal('');
  focusBox(): void {
    const el = this.searchBox()?.nativeElement;
    if (!el) return;
    el.focus();
    el.value = 'focused + filled by the parent ✨';
    this.focusMsg.set('parent called search().nativeElement.focus() — no id needed');
  }
  clearBox(): void {
    const el = this.searchBox()?.nativeElement;
    if (el) el.value = '';
    this.focusMsg.set('');
  }

  // ── interactive demo 2: a child COMPONENT INSTANCE ──
  readonly child = viewChild(QueryChild);
  readonly childMsg = signal('');
  bump(): void {
    this.child()?.increment();
    this.childMsg.set('parent called child().increment() on the child instance');
  }
  resetChild(): void {
    this.child()?.reset();
    this.childMsg.set('parent called child().reset()');
  }

  ngAfterViewInit(): void {
    // Proof the queries resolved once the view exists (see the console).
    // eslint-disable-next-line no-console
    console.log('view ready → searchBox:', this.searchBox(), 'child:', this.child());
  }

  // ── the core "wrong object" example ──
  readonly codeIdFail = `// ❌ id gives you the raw DOM element, NOT Angular's object
@Component({
  template: \`<form id="myForm"><input type="email" ngModel name="email" /></form>\`,
})
export class LoginComponent {
  submit() {
    const form = document.getElementById('myForm'); // HTMLElement
    console.log(form.valid); // ❌ undefined — HTMLElement has no .valid
  }
}`;

  readonly codeQueryWin = `// ✅ a query reaches Angular's NgForm wrapper — the thing with .valid
@Component({
  template: \`<form #f="ngForm"><input type="email" ngModel name="email" /></form>\`,
})
export class LoginComponent {
  form = viewChild<NgForm>('f');
  submit() {
    console.log(this.form()?.valid); // ✅ true / false — Angular's state
  }
}`;

  // ── the "scope is the big one" example ──
  readonly codeScopeId = `// ❌ id is GLOBAL — two components, same id, ambiguous lookup
@Component({ template: \`<input id="search" />\` })
export class SearchComponent {}

@Component({ template: \`<input id="search" />\` }) // same id!
export class FilterComponent {}

// document.getElementById('search') → which one?? 🤷`;

  readonly codeScopeRef = `// ✅ #ref + query is scoped to THIS component's template only
@Component({ template: \`<input #search />\` })
export class SearchComponent {
  box = viewChild<ElementRef>('search'); // only SearchComponent's input
}

@Component({ template: \`<input #search />\` })
export class FilterComponent {
  box = viewChild<ElementRef>('search'); // only FilterComponent's input
}`;

  // ── jQuery vs Angular form story ──
  readonly codeJquery = `// jQuery era — you did EVERYTHING by hand
$('#submitBtn').click(function () {
  const email = $('#emailInput').val();          // read DOM by id
  if (!isValidEmail(email)) {
    $('#emailInput').addClass('error');          // set state by hand
    return;
  }
  $('#loginForm').submit();
});`;

  readonly codeAngularForm = `// Angular — NgForm tracks valid / dirty / touched for you.
// A query is how your TS reaches that tracked state.
@Component({
  template: \`
    <form #f="ngForm" (ngSubmit)="submit()">
      <input name="email" ngModel required email />
      <button [disabled]="f.invalid">Login</button>
    </form>\`,
})
export class LoginComponent {
  form = viewChild<NgForm>('f');
  submit() {
    if (this.form()?.valid) { /* send it */ }   // no manual checks
  }
}`;

  // ── comparison table ──
  readonly compare: CompareRow[] = [
    {
      concern: 'What you get',
      id: 'A raw HTMLElement (the DOM node) — ✅ works',
      query: 'The Angular thing — a component instance or ElementRef',
    },
    {
      concern: 'Type safety',
      id: '❌ Not type-safe — no IDE help',
      query: '✅ Type-safe — ElementRef<HTMLInputElement>, IDE autocomplete',
    },
    {
      concern: 'Brittleness',
      id: '❌ Brittle — the id string can change',
      query: '✅ Refactorable — a wrong ref is a build error',
    },
    {
      concern: 'Testing',
      id: '❌ Hard to test — mocking document is annoying',
      query: '✅ Testable — Angular resolves it in the test harness',
    },
    {
      concern: 'Scope',
      id: '❌ Global scope — ids conflict across components',
      query: '✅ Scoped to this component only',
    },
    {
      concern: 'The Angular way',
      id: "❌ Not the Angular way — the framework doesn't know about it",
      query: '✅ Angular manages it — ready at ngAfterViewInit',
    },
  ];

  // ── the 3 jobs a query does ──
  readonly jobs: JobCard[] = [
    {
      icon: '🎯',
      title: 'Get DOM elements to control them',
      lead: 'For low-level DOM work Angular has no API for: focus, scroll, measure.',
      code: `box = viewChild<ElementRef<HTMLInputElement>>('search');
this.box()?.nativeElement.focus();`,
      example: 'Focus a search field when a dialog opens; measure a box to place a tooltip.',
    },
    {
      icon: '🎛️',
      title: 'Access child components to call their methods',
      lead: 'A query helps the parent access a child’s methods and state — parent drives the child.',
      code: `player = viewChild(VideoComponent);
this.player()?.play();`,
      example: 'A page presses Play/Pause on a <video-player>; a form calls child.reset().',
    },
    {
      icon: '📊',
      title: 'Read projected content',
      lead: 'See what a PARENT passed into your <ng-content> — a content query.',
      code: `tabs = contentChildren(TabComponent);
console.log(this.tabs().length);`,
      example: 'A <tabs> wrapper counts the <tab>s a parent projected in to build the bar.',
    },
  ];

  // ── full example ──
  readonly fullExample = `@Component({
  selector: 'app-player-page',
  template: \`
    <input #search />              <!-- a DOM element -->
    <app-video [src]="url" />      <!-- a child component -->
    <ng-content />                 <!-- content the parent projects -->
  \`,
})
export class PlayerPage implements AfterViewInit {
  // 1) a DOM element  → focus / measure it
  search = viewChild<ElementRef<HTMLInputElement>>('search');

  // 2) a child instance → call its methods
  player = viewChild(VideoComponent);

  // 3) projected content → read what the parent passed in
  slides = contentChildren(SlideComponent);

  ngAfterViewInit() {
    this.search()?.nativeElement.focus(); // DOM op Angular has no API for
    this.player()?.play();                // a method on the child
    console.log(this.slides().length);    // how many slides came in
  }
}`;

  // ── MCQ drills ──
  readonly mcqs: Mcq[] = [
    {
      q: 'You call document.getElementById("myForm").valid. What happens?',
      options: [
        'Returns the form validity',
        'undefined — an HTMLElement has no .valid',
        'Throws immediately',
        'Returns true always',
      ],
      answer: 1,
      why: 'getElementById returns a plain HTMLElement. Angular’s .valid lives on the NgForm wrapper — reach it with a query.',
    },
    {
      q: 'Why prefer a #ref query over an id for reaching an element?',
      options: [
        'ids are slower',
        'A #ref is scoped to this component; ids are global and can collide',
        'ids are deprecated in HTML',
        'Queries skip change detection',
      ],
      answer: 1,
      why: 'Scope is the big one: two components can both render id="search", so the lookup is ambiguous. A template ref is component-scoped.',
    },
    {
      q: 'You want the parent to call a child component’s reset() method. What do you query for?',
      options: [
        'viewChild(ChildComponent) — the component instance',
        'getElementById on the child',
        'viewChild(ElementRef) — the DOM node',
        'You cannot call child methods',
      ],
      answer: 0,
      why: 'Querying by component type gives you the instance, so you can call its public methods and read its state.',
    },
    {
      q: 'When is a viewChild guaranteed to be resolved?',
      options: [
        'In the constructor',
        'At ngAfterViewInit (the own view exists)',
        'Never for signals',
        'Only after a click',
      ],
      answer: 1,
      why: 'Your own template (view) is built by ngAfterViewInit — that’s when a view query has its element. Content queries resolve at ngAfterContentInit.',
    },
    {
      q: 'Why does Angular NOT ship a focus() API?',
      options: [
        'It forgot to',
        'Focus is a rare, low-level DOM op; the browser’s el.focus() is already simple',
        'Focus is impossible in Angular',
        'You must use jQuery for focus',
      ],
      answer: 1,
      why: 'Angular abstracts what’s frequent and complex (validation, events, change detection). Rare low-level ops stay on the DOM — a query hands you the element safely.',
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
    {
      front: 'What is a query, in one line?',
      back: 'A way to ask Angular "give me that child" — a DOM element or a child component instance — so a parent can read or drive it from TypeScript.',
    },
    {
      front: 'Why not just document.getElementById()?',
      back: 'It returns a raw HTMLElement. Angular’s value (NgForm, the component instance, its methods) lives in a different object — a query reaches THAT one.',
    },
    {
      front: 'Why is a #ref better than an id? (the big one)',
      back: 'Scope. ids are global and can collide across components; a template ref is scoped to this component’s template. Plus type-safety, refactor-safety, testability.',
    },
    {
      front: 'ElementRef query vs component query?',
      back: 'viewChild(ElementRef/#ref) → a DOM node (focus/measure). viewChild(ChildComponent) → the child instance (call its methods).',
    },
    {
      front: 'viewChild vs contentChild?',
      back: 'viewChild = something in your OWN template (ready at ngAfterViewInit). contentChild = something a parent PROJECTED into <ng-content> (ready at ngAfterContentInit).',
    },
    {
      front: 'Why no Angular focus() API?',
      back: 'Focus is rare and low-level, and el.focus() is already simple. Angular abstracts the frequent/complex; a query is the typed, scoped way to reach the element.',
    },
    {
      front: 'What did NgForm replace from the jQuery era?',
      back: 'Manual .val() reads and .addClass("error") state juggling. NgForm tracks valid/dirty/touched; a query lets your TS reach that tracked state.',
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
