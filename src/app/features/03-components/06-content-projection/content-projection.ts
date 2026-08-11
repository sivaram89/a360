import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * A reusable card — the SAME component, filled differently by each caller.
 * Header / body / footer are three projection slots; header & footer have fallbacks.
 */
@Component({
  selector: 'app-proj-card',
  template: `
    <div class="pc">
      <div class="pc__header"><ng-content select="[header]">Untitled</ng-content></div>
      <div class="pc__body"><ng-content></ng-content></div>
      <div class="pc__footer"><ng-content select="[footer]">— no footer (fallback) —</ng-content></div>
    </div>
  `,
  styles: `
    .pc { border:1px solid #e5e7eb; border-radius:10px; overflow:hidden; background:#fff; }
    .pc__header { padding:.55rem .8rem; font-weight:600; background:#f7f7fb; border-bottom:1px solid #eee; }
    .pc__body { padding:.65rem .8rem; font-size:.88rem; color:#374151; }
    .pc__footer { padding:.5rem .8rem; border-top:1px solid #eee; font-size:.8rem; color:#6b7280; }
  `,
})
export class ProjCard {}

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
  selector: 'app-cmp-content-projection',
  imports: [ProjCard, RouterLink],
  templateUrl: './content-projection.html',
  styleUrl: './content-projection.scss',
})
export class ContentProjection {
  /** Lives in the PARENT — yet reads correctly inside projected content. */
  readonly who = signal('the parent page');

  /** The one complete, copy-paste example: every piece of syntax in one place. */
  readonly fullExample = `// ── CHILD: the reusable shell ─────────────────────────────
@Component({
  selector: 'app-card',
  template: \`
    <div class="card">
      <header><ng-content select="[header]">Untitled</ng-content></header>   <!-- named + fallback -->
      <section><ng-content></ng-content></section>                          <!-- default slot -->
      <footer><ng-content select="[footer]">— no footer —</ng-content></footer>
    </div>\`,
})
export class Card {}

// ── PARENT: fills the slots (dynamic, per use) ────────────
@Component({
  selector: 'app-demo',
  imports: [Card],
  template: \`
    <app-card>
      <span header>Jane Doe</span>          <!-- → header slot -->
      Frontend architect.                   <!-- → default slot -->
      <button footer>Follow</button>        <!-- → footer slot -->
    </app-card>

    <app-card>
      <h4 ngProjectAs="[header]">Movie</h4>  <!-- native el → header slot -->
      Great film.
      <!-- no footer projected → fallback shows -->
    </app-card>\`,
})
export class Demo {}`;

  // ── Explorative puzzle: toggle slots, watch code + result update ──────────
  readonly showHeader = signal(true);
  readonly showBody = signal(true);
  readonly showFooter = signal(true);
  readonly useProjectAs = signal(false);

  readonly puzzleCode = computed(() => {
    const lines = ['<app-card>'];
    if (this.showHeader()) lines.push('  <span header>My header</span>');
    if (this.showBody()) lines.push('  Body content');
    if (this.showFooter()) {
      lines.push(
        this.useProjectAs()
          ? '  <b ngProjectAs="[footer]">via ngProjectAs</b>'
          : '  <span footer>Real footer</span>',
      );
    }
    lines.push('</app-card>');
    const notes: string[] = [];
    if (!this.showHeader()) notes.push('// header empty → "Untitled" fallback');
    if (!this.showFooter()) notes.push('// footer empty → fallback footer');
    return notes.length ? `${lines.join('\n')}\n\n${notes.join('\n')}` : lines.join('\n');
  });

  // ── MCQ drills ────────────────────────────────────────────────────────────
  readonly mcqs: Mcq[] = [
    {
      q: 'Where does <ng-content> render the caller’s markup?',
      options: ['In the parent’s template', 'Where <ng-content> sits in the child', 'In a new overlay', 'Nowhere until clicked'],
      answer: 1,
      why: 'It’s a placeholder inside the child template — projected content renders at that spot.',
    },
    {
      q: 'A slot is <ng-content select="[footer]">— none —</ng-content> and the parent projects no footer. What shows?',
      options: ['Nothing (empty)', 'The “— none —” fallback', 'A runtime error', 'The header instead'],
      answer: 1,
      why: 'Content inside <ng-content> is fallback — it renders only when nothing is projected.',
    },
    {
      q: 'Projected content’s bindings resolve in whose scope?',
      options: ['The child component', 'The parent component', 'The root component', 'Global scope'],
      answer: 1,
      why: 'Projected content is owned by the parent, so its bindings use the parent’s context.',
    },
    {
      q: 'Which is a real caveat of <ng-content>?',
      options: ['Put @if directly on it to toggle', 'It’s static — can’t be added/removed at runtime', 'It spawns a new component', 'It disables change detection'],
      answer: 1,
      why: '<ng-content> is static. For dynamic cases use a <ng-template> + ngTemplateOutlet.',
    },
  ];
  readonly picks = signal<Record<number, number>>({});
  pick(qi: number, oi: number): void {
    if (this.picks()[qi] !== undefined) return; // lock after first answer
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

  // ── Revision loop (flashcards; missed cards requeue) ──────────────────────
  readonly deck: Flash[] = [
    { front: 'What is <ng-content>?', back: 'A placeholder slot in a child template where the parent’s projected markup renders.' },
    { front: 'How do you make a named slot?', back: 'A select attribute: <ng-content select="[header]"></ng-content>.' },
    { front: 'What is fallback content?', back: 'Markup inside <ng-content> — shown only when nothing is projected into that slot.' },
    { front: 'What does ngProjectAs do?', back: 'Aliases an element to a slot selector, so native elements can target a named slot.' },
    { front: 'Who owns projected content?', back: 'The parent — bindings resolve in the parent’s scope, and it’s checked during the parent’s change detection.' },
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
