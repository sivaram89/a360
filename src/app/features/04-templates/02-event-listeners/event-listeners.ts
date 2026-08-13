import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeBlock } from '../../../shared/components/code-block/code-block';

interface Cat {
  name: string;
  note: string;
  events: string;
}
interface Mcq {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

@Component({
  selector: 'app-tpl-event-listeners',
  imports: [RouterLink, CodeBlock],
  templateUrl: './event-listeners.html',
  styleUrl: './event-listeners.scss',
})
export class EventListeners {
  // ── 1) event categories ──
  readonly cats: Cat[] = [
    {
      name: 'Pointer · Scroll · Mouse · Keyboard · Focus',
      note: 'The everyday interaction events — one group, bound the same way.',
      events: 'click · pointerdown · scroll · mousemove · keyup · keydown · focus · blur',
    },
    {
      name: 'Touch events',
      note: 'Fired for finger contact on touch screens.',
      events: 'touchstart · touchmove · touchend · touchcancel',
    },
    {
      name: 'Transition events',
      note: 'Fired when a CSS transition starts, runs, or ends.',
      events: 'transitionstart · transitionrun · transitionend · transitioncancel',
    },
    {
      name: 'Composition events (IME)',
      note: 'Fire while a user composes text with an Input Method Editor — typing Japanese, Chinese, or Korean, where one keystroke doesn’t produce a final character but builds it step by step.',
      events: 'compositionstart · compositionupdate · compositionend',
    },
    {
      name: 'Other events',
      note: 'The long tail of element events.',
      events: 'afterscriptexecute · beforescriptexecute · … ',
    },
  ];

  // ── key syntax ──
  readonly syntax = `(event)="statement"

<button (click)="save()">Save</button>`;

  // ── 2) $event ──
  readonly evObj = `<button (click)="onClick($event)">…</button>

onClick(e: MouseEvent) {
  e.target;          // the element
  e.clientX;         // event-specific data
}`;

  // ── 3) keyboard ──
  readonly kbd = `<input (keyup)="onKey($event)" />              <!-- default: any key -->
<input (keyup.shift.enter)="onKey($event)" />  <!-- filtered: Shift+Enter -->`;

  // ── 4) preventDefault ──
  readonly prevent = `<!-- prefer an explicit preventDefault — intent is obvious -->
<form (submit)="onSubmit($event)">…</form>

onSubmit(e: Event) {
  e.preventDefault();   // clear, self-documenting
  // …handle the submit
}`;

  // ── 5) custom event plugin ──
  readonly without = `// Component has to handle debouncing manually
export class Search {
  private timeoutId: number;

  onSearch(query: string): void {
    clearTimeout(this.timeoutId);
    this.timeoutId = setTimeout(() => {
      console.log('Searching for:', query);
    }, 500);
  }
}

// template
<input (input)="onSearch($event.target.value)" />`;

  readonly plugin = `@Injectable()
export class DebounceEventPlugin extends EventManagerPlugin {
  override supports(eventName: string) {
    return /debounce/.test(eventName);
  }

  override addEventListener(el: HTMLElement, eventName: string, handler: Function) {
    const [event, method, delay = 300] = eventName.split('.');
    let timeoutId: number;
    const listener = (e: Event) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => handler(e), delay);
    };
    el.addEventListener(event, listener);
    return () => {
      clearTimeout(timeoutId);
      el.removeEventListener(event, listener);
    };
  }
}

// register it
providers: [
  { provide: EVENT_MANAGER_PLUGINS, useClass: DebounceEventPlugin, multi: true },
]`;

  readonly withPlugin = `// Component is clean
export class Search {
  onSearch(query: string): void {
    console.log('Searching for:', query);
  }
}

// Clear intent in the template
<input (input.debounce.500)="onSearch($event.target.value)" />`;

  // ── drill ──
  readonly mcqs: Mcq[] = [
    {
      q: 'How do you pass the native event object to a handler?',
      options: ['(click)="save(event)"', '(click)="save($event)"', '[click]="save"', '(click)="save(#event)"'],
      answer: 1,
      why: '$event is the special template symbol holding the native DOM event for that binding.',
    },
    {
      q: 'What fires updateField only when Shift+Enter is pressed?',
      options: [
        '(keyup.enter.shift)="updateField($event)"',
        '(keyup)="if shift"',
        '(keyup.shift.enter)="updateField($event)"',
        '(keydown.shift)="updateField()"',
      ],
      answer: 2,
      why: 'Chain dot-modifiers: (keyup.shift.enter) filters to that exact combination.',
    },
    {
      q: 'The recommended way to stop a form’s default submit?',
      options: [
        'return false from the handler',
        'Explicitly call $event.preventDefault()',
        'Bind (submit)="false"',
        'Remove the action attribute',
      ],
      answer: 1,
      why: 'Prefer an explicit preventDefault() call — it makes the code’s intent obvious.',
    },
    {
      q: 'Custom template events like (input.debounce.500) are enabled via…',
      options: [
        'A custom pipe',
        'An EventManagerPlugin registered with EVENT_MANAGER_PLUGINS',
        'A structural directive',
        'The HostListener decorator',
      ],
      answer: 1,
      why: 'Plugins extend Angular’s event system; you register them through the EVENT_MANAGER_PLUGINS injection token.',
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
