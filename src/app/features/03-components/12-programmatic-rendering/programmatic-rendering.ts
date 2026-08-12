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
  selector: 'app-cmp-programmatic-rendering',
  imports: [RouterLink],
  templateUrl: './programmatic-rendering.html',
  styleUrl: './programmatic-rendering.scss',
})
export class ProgrammaticRendering {
  /** Approach A — NgComponentOutlet (declarative). */
  readonly exOutlet = `import { NgComponentOutlet } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [NgComponentOutlet],
  template: '<ng-container *ngComponentOutlet="bio" />',
})
export class Profile {
  isAdmin = input(false);
  // component type is chosen at runtime
  get bio() { return this.isAdmin() ? AdminBio : StandardBio; }
}`;

  /** Approach B — ViewContainerRef / createComponent (imperative). */
  readonly exVcr = `@Component({
  selector: 'app-host',
  template: '<ng-container #slot />',
})
export class Host {
  private slot = viewChild.required('slot', { read: ViewContainerRef });

  open() {
    const ref = this.slot().createComponent(Popup);
    ref.setInput('title', 'Hello');
    // later: ref.destroy();  <- removes it
  }
}`;

  /** Section 4 — quick full real example: a toast shown on demand. */
  readonly exFull = `// 1 - component to render dynamically
@Component({ selector: 'app-toast', template: '<p class="toast">{{ msg() }}</p>' })
export class Toast { msg = input(''); }

// 2 - host creates it on a click, auto-removes after 2s
@Component({
  selector: 'app-root',
  template: '<button (click)="save()">Save</button>' +
            '<ng-container #host />',
})
export class App {
  private host = viewChild.required('host', { read: ViewContainerRef });

  save() {
    const ref = this.host().createComponent(Toast);
    ref.setInput('msg', 'Saved successfully!');
    setTimeout(() => ref.destroy(), 2000);
  }
}`;

  /** Why not if/else — the @if / *ngIf version (both types hardcoded). */
  readonly exIfElse = `<!-- both types known & imported at compile time -->
<admin-bio    *ngIf="user.isAdmin"></admin-bio>
<standard-bio *ngIf="!user.isAdmin"></standard-bio>`;

  /** Why not if/else — the NgComponentOutlet version (type from a method). */
  readonly exOutletFn = `<!-- template: the type comes from a method -->
<ng-container *ngComponentOutlet="getBioComponent()" />

// component.ts — decided at runtime, not hardcoded
getBioComponent() {
  return this.user.isAdmin ? AdminBio : StandardBio;
}`;

  // ── Quick drills ──
  readonly mcqs: Mcq[] = [
    {
      q: 'When do you need programmatic rendering?',
      options: [
        'For every component in the app',
        "When the component type isn't known until runtime",
        'Only for styling components',
        'Never — templates always suffice',
      ],
      answer: 1,
      why: 'Reach for it when the component is decided at runtime — dialogs, plugins, lazy-loaded or config-driven UIs.',
    },
    {
      q: 'Which approach stays declarative, inside the template?',
      options: [
        'ViewContainerRef.createComponent()',
        'NgComponentOutlet',
        'document.createElement()',
        'A raw setTimeout',
      ],
      answer: 1,
      why: '*ngComponentOutlet renders a component dynamically from within the template — no imperative code.',
    },
    {
      q: 'You need to attach a popup to document.body and destroy it on demand. Use…',
      options: [
        'NgComponentOutlet',
        'An @Input()',
        'ViewContainerRef / createComponent()',
        'innerHTML',
      ],
      answer: 2,
      why: 'The imperative API gives full control over when and where to create and destroy — ideal for overlays and modals.',
    },
    {
      q: 'After createComponent(), how do you pass data in and later remove it?',
      options: [
        'Set fields directly · delete the variable',
        'ref.setInput(...) · ref.destroy()',
        'innerHTML · removeChild()',
        'You can’t change or remove it',
      ],
      answer: 1,
      why: 'The cycle is create → configure with ref.setInput() → ref.destroy() to remove.',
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
      front: 'Why render components programmatically?',
      back: "The component type isn't known at compile time, you want to lazy-load heavy ones, or you need dynamic UIs like dialogs, popups, and plugins.",
    },
    {
      front: 'The two main approaches?',
      back: 'NgComponentOutlet (declarative, in the template) and ViewContainerRef.createComponent() (imperative, in TypeScript).',
    },
    {
      front: 'When to prefer NgComponentOutlet?',
      back: 'When you just swap which component shows in a slot — e.g. AdminBio vs StandardBio. It stays declarative, no imperative code.',
    },
    {
      front: 'When to prefer ViewContainerRef?',
      back: 'When you need full control to create/destroy on demand or render outside the template — popups, overlays, modals on document.body.',
    },
    {
      front: 'The createComponent() cycle?',
      back: 'createComponent() builds it → ref.setInput() passes data in → ref.destroy() removes it.',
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
