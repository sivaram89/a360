import { Component, HostAttributeToken, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * A live component whose HOST element reflects its signals via `host: {}`.
 * The page below drives these signals to show host bindings updating for real.
 */
@Component({
  selector: 'app-host-box',
  host: {
    role: 'slider', //                                    static attribute
    '[attr.aria-valuenow]': 'value()', //                 dynamic attribute
    '[class.active]': 'isActive()', //                    class binding
    '[attr.tabindex]': 'disabled() ? -1 : 0', //          dynamic attribute
    '[style.background]': "hasError() ? '#fdecec' : '#e9f9ef'", // style binding
    '[style.borderColor]': "hasError() ? '#dc2626' : '#16a34a'",
    '[style.--accent]': 'accent()', //                    CSS custom property (theming)
    '(keydown)': 'onKey($event)', //                      event ON the host
  },
  template: `
    <div class="hb">
      <strong>&lt;app-host-box&gt;</strong>
      <span>value: {{ value() }} · variation: {{ variation }}</span>
      <span class="hb__hint">focus me, press ↑ / ↓</span>
    </div>
  `,
  styles: `
    :host { display:block; border:2px solid #16a34a; border-radius:10px; padding:.75rem .9rem; outline:none; transition:background .15s, border-color .15s; }
    :host(.active) { box-shadow:0 0 0 3px rgba(124,58,237,.3); }
    .hb { display:flex; flex-direction:column; gap:.15rem; font-size:.85rem; color:#1f2430; }
    .hb strong { font-size:.9rem; }
    .hb__hint { color:#6b7280; font-size:.72rem; }
  `,
})
export class HostBox {
  readonly value = signal(50);
  readonly isActive = signal(false);
  readonly hasError = signal(false);
  readonly disabled = signal(false);
  readonly accent = signal('#7c3aed');

  /** Read a STATIC host attribute for config — no @Input needed. */
  readonly variation = inject(new HostAttributeToken('variation'), { optional: true }) ?? '(none)';

  onKey(e: KeyboardEvent): void {
    if (e.key === 'ArrowUp') this.inc();
    if (e.key === 'ArrowDown') this.dec();
  }
  // helpers the puzzle calls (template expressions can't hold arrow fns)
  toggleActive(): void { this.isActive.update((v) => !v); }
  toggleError(): void { this.hasError.update((v) => !v); }
  toggleDisabled(): void { this.disabled.update((v) => !v); }
  inc(): void { this.value.update((v) => Math.min(100, v + 5)); }
  dec(): void { this.value.update((v) => Math.max(0, v - 5)); }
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
  selector: 'app-cmp-host-elements',
  imports: [HostBox, RouterLink],
  templateUrl: './host-elements.html',
  styleUrl: './host-elements.scss',
})
export class HostElements {
  /** The one complete, copy-paste example: every host feature in one place. */
  readonly fullExample = `@Component({
  selector: 'app-host-box',
  host: {
    'role': 'slider',                           // static attribute
    '[attr.aria-valuenow]': 'value()',          // dynamic attribute
    '[class.active]': 'isActive()',             // class binding
    '[style.background]': "hasError() ? 'red' : 'green'",  // style
    '[attr.tabindex]': 'disabled() ? -1 : 0',
    '[style.--accent]': 'accent()',             // CSS var (theming)
    '(keydown)': 'onKey($event)',               // event on the host
  },
  template: \`...\`,
})
export class HostBox {
  value = signal(50);
  isActive = signal(false);
  hasError = signal(false);
  disabled = signal(false);
  accent = signal('#7c3aed');

  // read a STATIC host attribute for config (no @Input)
  variation = inject(new HostAttributeToken('variation'), { optional: true });

  onKey(e: KeyboardEvent) { /* adjust value */ }
}

// usage:  <app-host-box variation="primary" />`;

  // ── MCQ drills ────────────────────────────────────────────────────────────
  readonly mcqs: Mcq[] = [
    {
      q: 'What is a component’s host element?',
      options: ['A wrapper Angular adds around every service', 'The DOM element that matches the component’s selector', 'The document <head>', 'The parent component'],
      answer: 1,
      why: 'Angular renders the template inside the element matching the selector — that element is the host.',
    },
    {
      q: 'Preferred way to bind classes/attrs/events to the host?',
      options: ['@HostBinding / @HostListener decorators', 'The host property in @Component', 'Direct DOM access in ngOnInit', 'Global CSS'],
      answer: 1,
      why: 'Prefer the host property; the decorators exist only for backwards compatibility.',
    },
    {
      q: 'Parent sets [id]="a" and the component host-binds [id]="b" (both dynamic). Which wins?',
      options: ['The parent instance binding', 'The component’s host binding', 'Whichever runs last', 'Neither — it errors'],
      answer: 1,
      why: 'Both dynamic → the component’s host binding wins.',
    },
    {
      q: 'How does HostAttributeToken read values?',
      options: ['Any dynamic [attr] binding', 'Static attributes only', 'From @Input()', 'From localStorage'],
      answer: 1,
      why: 'It reads STATIC host attributes only — [variation]="x" won’t work.',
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

  // ── Revision loop ─────────────────────────────────────────────────────────
  readonly deck: Flash[] = [
    { front: 'What is a host element?', back: 'The DOM element matching the component’s selector; the template renders inside it.' },
    { front: 'How do you bind to the host?', back: 'The host property in @Component: static attrs, [attr.x], [class.x], [style.x], and (event).' },
    { front: 'host property vs @HostBinding/@HostListener?', back: 'Prefer host; the decorators are legacy (backwards-compat only).' },
    { front: 'Binding collision rules?', back: 'Both static → instance wins. Static vs dynamic → dynamic wins. Both dynamic → component host binding wins.' },
    { front: 'Read a static host attribute?', back: 'inject(new HostAttributeToken("variation")) — static only, no @Input needed.' },
    { front: 'Theme via the host?', back: 'Bind a CSS custom property: host: { "[style.--accent]": "color()" } — it cascades to children.' },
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
