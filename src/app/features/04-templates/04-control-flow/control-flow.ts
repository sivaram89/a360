import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeBlock } from '../../../shared/components/code-block/code-block';

interface Row {
  k: string;
  a: string;
  b: string;
}
interface Mcq {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

@Component({
  selector: 'app-tpl-control-flow',
  imports: [RouterLink, CodeBlock],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.scss',
})
export class ControlFlow {
  // ── @if ──
  readonly ifCode = `@if (a > b) {
  <p>{{ a }} is greater than {{ b }}</p>
} @else if (b > a) {
  <p>{{ a }} is less than {{ b }}</p>
} @else {
  <p>{{ a }} is equal to {{ b }}</p>
}`;

  // ── @if … as ──
  readonly ifAs = `@if (user.profile.settings.startDate; as startDate) {
  <p>Joined on {{ startDate }}</p>
}`;

  // ── @for ──
  readonly forCode = `@for (item of items; track item.id) {
  <li>{{ item.name }}</li>
}`;

  // ── track options ──
  readonly trackOptions = `<!-- ✅ best: a stable, unique property -->
@for (item of items; track item.id) { … }

<!-- ok for STATIC lists that never change -->
@for (item of items; track $index) { … }

<!-- ⚠️ last resort: the item itself (=== identity) — slow updates -->
@for (item of items; track item) { … }`;

  // ── contextual variables (all six in one example) ──
  readonly ctxVars = `@for (item of items; track item.id;
      let count = $count, i = $index,
          first = $first, last = $last,
          even = $even, odd = $odd) {

  <p [class.even]="even" [class.odd]="odd">
    Row {{ i + 1 }} of {{ count }} — {{ item.name }}
    @if (first) { <span>⭐ first</span> }
    @if (last)  { <span>🏁 last</span> }
  </p>
}`;

  // ── @empty ──
  readonly emptyCode = `@for (item of items; track item.id) {
  <li>{{ item.name }}</li>
} @empty {
  <li>There are no items.</li>
}`;

  // ── @switch ──
  readonly switchCode = `@switch (userPermissions) {
  @case ('admin') {
    <app-admin-dashboard />
  }
  @case ('reviewer')     <!-- consecutive @case = shared block -->
  @case ('editor') {
    <app-editor-dashboard />
  }
  @default {
    <app-viewer-dashboard />
  }
}`;

  // ── exhaustive checking ──
  readonly exhaustive = `@Component({
  template: \`
    @switch (state) {
      @case ('loggedOut') { <button>Login</button> }
      @case ('loggedIn')  { <p>Welcome back!</p> }
      @default never;   // compile error until every union member has a @case
    }
  \`,
})
export class AppComponent {
  state: 'loggedOut' | 'loading' | 'loggedIn' = 'loggedOut';
}`;

  // ── narrowing workaround ──
  readonly narrowing = `<!-- ❌ narrowing fails: the switch value is a signal/function call -->
@switch (state()) { … }

<!-- ✅ assign to a @let variable first, then switch on it -->
@let s = state();
@switch (s) { … }`;

  // ── mutation ──
  readonly mutation = `// same reference, changed contents = a mutation
const item = { id: 1, name: 'Ada' };
item.name = 'Grace';   // 🟢 reference stays identical; only the inside changed

// track item.id → Angular maps this data to its existing DOM node,
// reuses the node, and just updates the bindings ({{ item.name }}).`;

  // ── the everything example ──
  readonly allInOne = `@if (users.length; as total) {
  <h3>{{ total }} team members</h3>

  @for (u of users; track u.id; let i = $index, last = $last) {
    <div class="row" [class.last]="last">
      <span>{{ i + 1 }}. {{ u.name }}</span>

      @switch (u.role) {
        @case ('admin')  { <span class="badge">⭐ Admin</span> }
        @case ('editor') { <span class="badge">✎ Editor</span> }
        @default         { <span class="badge">Viewer</span> }
      }
    </div>
  } @empty {
    <p>No members yet.</p>
  }
} @else {
  <p>Loading team…</p>
}`;

  // ── *ngFor vs @for ──
  readonly cmp: Row[] = [
    { k: 'Identity key', a: 'trackBy function', b: 'track expression (inline)' },
    { k: 'On tracked change', a: 'Often destroys & recreates the element', b: 'Reuses the view, updates bindings' },
    { k: 'Empty state', a: 'Needs a separate *ngIf', b: 'Built-in @empty block' },
    { k: 'Import needed', a: 'CommonModule / NgFor', b: 'None — built into the template' },
    { k: 'track', a: 'Optional (perf footgun if omitted)', b: 'Required — enforced by the compiler' },
  ];

  // ── reference cheatsheet ──
  readonly refSyntax = `@if (c) { … } @else if (c2) { … } @else { … }        // conditional render
@if (expr; as x) { … }                                 // save result into x
@for (item of items; track item.id) { … }              // repeat (track required)
@for (…; track item.id; let i = $index, e = $even) { … } // alias contextual vars
@for (…) { … } @empty { … }                            // empty-collection fallback
@switch (v) { @case ('a') { … } @default { … } }       // === compare, no fallthrough
@default never;                                        // exhaustive type checking
@let x = signal();                                     // assign before switching`;

  // ── architect-level drills ──
  readonly mcqs: Mcq[] = [
    {
      q: 'A list of editable rows re-orders after a sort. Bound <input> values jump to the wrong rows. What is the most likely cause?',
      options: [
        'Change detection is disabled',
        'track is set to $index instead of a stable id',
        '@empty is missing',
        'The list is not a signal',
      ],
      answer: 1,
      why: 'Tracking by $index ties DOM nodes to positions, not data. After a reorder Angular reuses the node at each index, so input state stays behind. Track a stable id.',
    },
    {
      q: 'You mutate item.name in place (same object reference) and track by item.id. What does @for do?',
      options: [
        'Destroys and recreates the row',
        'Ignores the change until the array reference changes',
        'Reuses the existing DOM node and updates its bindings',
        'Throws a change-after-checked error',
      ],
      answer: 2,
      why: 'Reference + tracked id are stable, so the node is reused. Change detection then re-evaluates bindings, so the reused node reflects the new content — cheaper than recreating it.',
    },
    {
      q: 'A union type gains a new member and a teammate forgets to handle it in a @switch. How do you catch this at build time?',
      options: [
        'Add a runtime assert in the constructor',
        'Use @default never; for exhaustive checking',
        'Wrap the switch in an @if',
        'Nothing — templates are not type-checked',
      ],
      answer: 1,
      why: '@default never; makes the template type-checker fail whenever a union member has no matching @case, catching missing branches before runtime.',
    },
    {
      q: 'Exhaustive @switch checking silently stops working. The switch value is state(). Why?',
      options: [
        'never; only works with strings',
        'Type narrowing works on variables, not function/signal calls',
        'Signals cannot be used in templates',
        '@default must come first',
      ],
      answer: 1,
      why: 'TS narrowing needs a variable. A signal call re-invokes each read, so it cannot be narrowed. Assign it once with @let s = state(); then switch on s.',
    },
    {
      q: 'Why can @for NOT use break or continue inside the loop body?',
      options: [
        'It is a performance limitation that will be lifted',
        'It is a declarative template block, not an imperative JS loop',
        'They only work with *ngFor',
        'They require CommonModule',
      ],
      answer: 1,
      why: '@for describes what to render, not step-by-step control flow. Flow-modifying statements have no meaning in a declarative block — filter the collection instead.',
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
