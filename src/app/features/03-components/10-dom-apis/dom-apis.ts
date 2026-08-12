import {
  Component,
  ElementRef,
  Renderer2,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

interface Tier {
  rank: string;
  level: string;
  tag: string;
  tone: 'best' | 'good' | 'rare' | 'never';
  code: string;
  why: string;
}
interface Api {
  id: string;
  title: string;
  lead: string;
  code: string;
}
interface CompareRow {
  concern: string;
  raw: string;
  angular: string;
}
interface Mistake {
  title: string;
  bad: string;
  good: string;
  why: string;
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
  selector: 'app-cmp-dom-apis',
  imports: [RouterLink],
  templateUrl: './dom-apis.html',
  styleUrl: './dom-apis.scss',
})
export class DomApis {
  // ── interactive demo 1: ElementRef → focus (a real "rare case") ──
  private readonly host = inject(ElementRef);
  private readonly renderer = inject(Renderer2);

  readonly field = viewChild<ElementRef<HTMLInputElement>>('field');
  readonly focusMsg = signal('');
  focusField(): void {
    const el = this.field()?.nativeElement;
    if (!el) return;
    el.focus();
    this.focusMsg.set('el.nativeElement.focus() — Angular has no focus() API, so we reach the element safely.');
  }

  // ── interactive demo 2: Renderer2 → toggle a class (Angular-aware) ──
  readonly box = viewChild<ElementRef<HTMLDivElement>>('box');
  readonly lit = signal(false);
  toggleHighlight(): void {
    const el = this.box()?.nativeElement;
    if (!el) return;
    if (this.lit()) this.renderer.removeClass(el, 'is-lit');
    else this.renderer.addClass(el, 'is-lit');
    this.lit.update((v) => !v);
  }

  constructor() {
    // ✅ SAFE — the DOM is guaranteed to exist inside a render callback.
    afterNextRender(() => {
      // eslint-disable-next-line no-console
      console.log('afterNextRender → host element is ready:', this.host.nativeElement);
    });
  }

  // ── The Full Picture — the preference ladder ──
  readonly tiers: Tier[] = [
    {
      rank: '1',
      level: 'Template Bindings',
      tag: 'best · avoid DOM APIs',
      tone: 'best',
      code: `<input [value]="name" (click)="onClick()" />`,
      why: 'Angular automatically updates the DOM. No manual manipulation.',
    },
    {
      rank: '2',
      level: 'Queries',
      tag: 'good · when you must control children',
      tone: 'good',
      code: `@ViewChild('input') input!: ElementRef;`,
      why: 'Scoped, type-safe, Angular manages the lifecycle.',
    },
    {
      rank: '3',
      level: 'DOM APIs',
      tag: 'necessary evil · rare',
      tone: 'rare',
      code: `ElementRef, Renderer2, afterNextRender`,
      why: 'Only for focus, geometry, reading text, or setting up observers.',
    },
    {
      rank: '4',
      level: 'Direct DOM',
      tag: 'never',
      tone: 'never',
      code: `document.getElementById, innerHTML`,
      why: 'No timing guarantee, global scope, no type safety, XSS risk — Angular doesn’t know about it.',
    },
  ];

  // ── afterNextRender vs focusing via a lifecycle hook ──
  readonly codeDirectFocus = `// ❌ Direct DOM API in a lifecycle hook — runs too early sometimes
ngAfterViewInit() {
  this.input.nativeElement.focus(); // may fail if Angular
                                    // hasn't finished rendering
}`;
  readonly codeAfterRenderFocus = `// ✅ afterNextRender — always runs after Angular paints
constructor() {
  afterNextRender(() => {
    this.input.nativeElement.focus(); // reliable, DOM guaranteed
  });
}`;

  // ── Level 3: the three DOM APIs ──
  readonly apis: Api[] = [
    {
      id: '3A',
      title: 'ElementRef — access the host element',
      lead: 'A safe reference to THIS component’s DOM node — the thing to focus, measure, or hand to a chart/map library.',
      code: `@Component({
  selector: 'app-profile',
  template: \`<div>Profile</div>\`,
})
export class ProfileComponent {
  constructor() {
    const elementRef = inject(ElementRef);
    console.log(elementRef.nativeElement); // the <app-profile> element
  }
}`,
    },
    {
      id: '3B',
      title: 'afterNextRender — safe timing',
      lead: 'Runs after the DOM has fully rendered. Angular guarantees the DOM exists here; lifecycle hooks don’t.',
      code: `@Component({ template: \`<input />\` })
export class SearchComponent {
  constructor() {
    afterNextRender(() => {
      // ✅ DOM is guaranteed to exist here
      document.querySelector('input')?.focus();
    });
  }
}`,
    },
    {
      id: '3C',
      title: 'Renderer2 — style encapsulation + animations',
      lead: 'Angular’s secure, cross-platform way to touch the DOM: set styles, add/remove classes, attach listeners. Rare — only when you need Angular’s style/animation integration.',
      code: `@Component({ /* ... */ })
export class MyComponent {
  constructor(private renderer: Renderer2) {
    // Renderer2 respects style encapsulation
    // and integrates with Angular animations
  }
}`,
    },
  ];

  // ── Why not an id or class? ──
  readonly compare: CompareRow[] = [
    {
      concern: 'What you get',
      raw: 'A bare DOM node — never the Angular component instance (so no form.reset()).',
      angular: 'ElementRef = a safe wrapper around the DOM element; a query gives the instance.',
    },
    {
      concern: 'Angular-aware',
      raw: 'No — it doesn’t know Angular’s component tree or lifecycle.',
      angular: 'Yes — Angular resolves it at the right time.',
    },
    {
      concern: 'Survives re-render',
      raw: 'If Angular re-renders / hides / recreates the element, your reference breaks.',
      angular: 'Stays valid — Angular tracks the element for you.',
    },
    {
      concern: 'Scope',
      raw: 'Global (document.getElementById / querySelector) — ids collide across components.',
      angular: 'Scoped to this component only.',
    },
    {
      concern: 'Cross-platform / SSR',
      raw: 'Assumes a browser DOM exists — breaks on the server.',
      angular: 'Renderer2 is cross-platform; render callbacks skip SSR safely.',
    },
    {
      concern: 'Safety',
      raw: 'innerHTML opens an XSS hole.',
      angular: 'Bindings sanitize; Renderer2 is the secure path.',
    },
  ];

  // ── Common mistakes (mistakes + docs "avoid", combined) ──
  readonly mistakes: Mistake[] = [
    {
      title: 'Touching the DOM in ngOnInit',
      bad: `ngOnInit() {
  this.input.nativeElement.focus(); // ❌ DOM not ready
}`,
      good: `constructor() {
  afterNextRender(() => {
    this.input.nativeElement.focus(); // ✅ DOM guaranteed
  });
}`,
      why: 'Angular does NOT guarantee the DOM is rendered in ngOnInit (or any lifecycle hook). Reading/writing the DOM there can also cause layout thrashing. Use a render callback.',
    },
    {
      title: 'Setting innerHTML from user input',
      bad: `this.container.nativeElement.innerHTML = userInput; // ❌ XSS!`,
      good: `template: \`<div [innerHTML]="userInput"></div>\` // ✅ Angular sanitizes`,
      why: 'Raw innerHTML injects unsanitized markup — an XSS hole. The [innerHTML] binding runs Angular’s sanitizer for you.',
    },
    {
      title: 'Directly modifying a child’s state',
      bad: `this.child.value = 'new'; // ❌ breaks change detection`,
      good: `this.child.setValue('new'); // ✅ clean — call a public method`,
      why: 'Poking a field on a child instance bypasses its logic and change detection. Call a public method so the child stays in control.',
    },
  ];

  // ── MCQ drills ──
  readonly mcqs: Mcq[] = [
    {
      q: 'Which is the FIRST tool you should reach for to update the DOM?',
      options: [
        'document.getElementById',
        'Template bindings ([value], (click))',
        'Renderer2',
        'innerHTML',
      ],
      answer: 1,
      why: 'The ladder: template bindings (best) → queries → DOM APIs → direct DOM (never). Bindings let Angular update the DOM for you.',
    },
    {
      q: 'You need to focus an input when the component appears. Where is it safe to do it?',
      options: [
        'In ngOnInit',
        'In the constructor directly',
        'Inside afterNextRender(...)',
        'In a global setTimeout',
      ],
      answer: 2,
      why: 'Angular only guarantees the DOM exists inside a render callback. Lifecycle hooks like ngOnInit don’t guarantee a rendered DOM.',
    },
    {
      q: 'Why avoid document.getElementById in an Angular component?',
      options: [
        'It’s slower than querySelector',
        'It’s global, not Angular-aware, and breaks on re-render / SSR',
        'It’s deprecated in modern browsers',
        'It returns the component instance, which is unsafe',
      ],
      answer: 1,
      why: 'It gives a bare, global DOM node with no knowledge of Angular’s tree or lifecycle — it can break when Angular re-renders, and it has no server-side DOM.',
    },
    {
      q: 'You want to add a CSS class in a way that respects style encapsulation and works on the server. Use…',
      options: [
        'el.classList.add(...)',
        'this.renderer.addClass(el, ...)',
        'innerHTML +=',
        'document.querySelector(...).className',
      ],
      answer: 1,
      why: 'Renderer2 is Angular’s secure, cross-platform DOM API — it respects style encapsulation and integrates with animations.',
    },
    {
      q: 'When do render callbacks (afterNextRender / afterEveryRender) run?',
      options: [
        'During server-side rendering too',
        'Only in the browser — never during SSR or build-time pre-rendering',
        'Before the constructor',
        'Only after a user click',
      ],
      answer: 1,
      why: 'Render callbacks never run during SSR or build-time pre-rendering — they’re browser-only, which is exactly why DOM access is safe there.',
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
      front: 'The preference ladder for touching the DOM?',
      back: '1) Template bindings (best) → 2) Queries → 3) DOM APIs (rare) → 4) Direct DOM (never). Reach down a rung only when the one above can’t do it.',
    },
    {
      front: 'When are DOM APIs actually justified?',
      back: 'Rare cases: managing focus, measuring geometry (getBoundingClientRect), reading text content, and setting up observers (MutationObserver, ResizeObserver).',
    },
    {
      front: 'Where is DOM access guaranteed safe?',
      back: 'Inside afterNextRender / afterEveryRender. Angular only guarantees the DOM is rendered in a render callback — NOT in ngOnInit or other lifecycle hooks.',
    },
    {
      front: 'Why not just use an id or class?',
      back: 'id/class give a bare, global DOM node that isn’t Angular-aware — it can break on re-render and has no server-side DOM. ElementRef is a safe, scoped reference.',
    },
    {
      front: 'ElementRef vs Renderer2?',
      back: 'ElementRef.nativeElement = a safe reference to a DOM node (focus / measure / hand to a library). Renderer2 = Angular’s secure, cross-platform way to set styles, classes, and listeners.',
    },
    {
      front: 'Why is innerHTML = userInput dangerous?',
      back: 'It injects unsanitized markup → XSS. Use the [innerHTML] binding instead — Angular sanitizes it.',
    },
    {
      front: 'One line: what did Angular take over from you?',
      back: 'Angular creates, updates, and removes DOM elements as state changes and keeps everything in sync — so you normally never touch the DOM directly.',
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
