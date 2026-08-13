import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Kind {
  syntax: string;
  name: string;
  tone: 'text' | 'prop' | 'attr' | 'classstyle';
  what: string;
  example: string;
}
interface Target {
  id: string;
  title: string;
  lead: string;
  code: string;
  tone: 'good' | 'info' | 'warn';
}
interface ClassForm {
  type: string;
  value: string;
  renders: string;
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
  selector: 'app-tpl-binding',
  imports: [RouterLink],
  templateUrl: './binding.html',
  styleUrl: './binding.scss',
})
export class Binding {
  // ── interactive playground — every value below is read from a signal ──
  readonly name = signal('Ada');
  readonly theme = signal<'violet' | 'emerald' | 'amber'>('violet');
  readonly size = signal(16);
  readonly boxDisabled = signal(false);
  readonly online = signal(true);

  readonly themes: Array<'violet' | 'emerald' | 'amber'> = ['violet', 'emerald', 'amber'];

  // What the compiler effectively writes for the current state — shown live.
  readonly renderedBadge = computed(
    () =>
      `<span class="badge ${this.theme()}${this.online() ? ' online' : ''}" ` +
      `style="font-size: ${this.size()}px" aria-label="${this.name()}'s status">` +
      `${this.name()}</span>`,
  );

  setTheme(t: 'violet' | 'emerald' | 'amber'): void {
    this.theme.set(t);
  }
  onName(e: Event): void {
    this.name.set((e.target as HTMLInputElement).value || '—');
  }
  onSize(e: Event): void {
    this.size.set(+(e.target as HTMLInputElement).value);
  }

  // ── The four binding syntaxes ──
  readonly kinds: Kind[] = [
    {
      syntax: '{{ … }}',
      name: 'Text interpolation',
      tone: 'text',
      what: 'Render a dynamic value as text inside the DOM.',
      example: `<p>Hi {{ name() }}</p>`,
    },
    {
      syntax: '[prop]',
      name: 'Property binding',
      tone: 'prop',
      what: 'Set a property on the DOM object, component, or directive instance.',
      example: `<button [disabled]="!valid()">Save</button>`,
    },
    {
      syntax: '[attr.x]',
      name: 'Attribute binding',
      tone: 'attr',
      what: 'Set an HTML attribute when there is no matching DOM property (SVG, ARIA, data-*).',
      example: `<ul [attr.role]="listRole()">`,
    },
    {
      syntax: '[class] · [style]',
      name: 'Class & style binding',
      tone: 'classstyle',
      what: 'Add/remove CSS classes and set inline styles from data.',
      example: `<div [class.open]="isOpen()" [style.height.px]="h()">`,
    },
  ];

  // ── property binding: FOUR targets, one syntax ──
  readonly targets: Target[] = [
    {
      id: 'A',
      title: 'Native element property',
      lead: 'Sets a property on the element’s DOM object — e.g. HTMLButtonElement.disabled. Not the HTML attribute: the live DOM property.',
      code: `<!-- disabled property of the button's DOM object -->
<button [disabled]="isFormValid()">Save</button>`,
      tone: 'good',
    },
    {
      id: 'B',
      title: 'Component input',
      lead: 'When the element is a component, the same [ ] syntax sets one of its input() properties.',
      code: `<!-- value input of the MyListbox component instance -->
<my-listbox [value]="mySelection()" />`,
      tone: 'info',
    },
    {
      id: 'C',
      title: 'Directive input',
      lead: 'Directives expose inputs too — bind them exactly the same way.',
      code: `<!-- ngSrc input of the NgOptimizedImage directive -->
<img [ngSrc]="profilePhotoUrl()" alt="Profile photo" />`,
      tone: 'info',
    },
    {
      id: 'D',
      title: 'HTML attribute ([attr.])',
      lead: 'Only when there is NO matching DOM property (SVG attributes, ARIA, data-*, colspan…). Angular calls setAttribute; a null value removes the attribute.',
      code: `<!-- role attribute of the <ul> element -->
<ul [attr.role]="listRole()">`,
      tone: 'warn',
    },
  ];

  // ── property vs attribute — the distinction people trip on ──
  readonly propVsAttr = [
    {
      concern: 'What it targets',
      prop: 'The live DOM object property (button.disabled, input.value).',
      attr: 'The HTML attribute string via setAttribute().',
    },
    {
      concern: 'When to use',
      prop: 'Default — almost everything has a DOM property.',
      attr: 'Only when no DOM property exists (SVG, ARIA, data-*, colspan).',
    },
    {
      concern: 'Value types',
      prop: 'Any JS value — boolean, number, object, array.',
      attr: 'Coerced to a string; null removes the attribute.',
    },
    {
      concern: 'Syntax',
      prop: '[disabled]="x"',
      attr: '[attr.aria-label]="x"',
    },
  ];

  // ── class binding forms ──
  readonly classForms: ClassForm[] = [
    {
      type: '[class.name]="bool"',
      value: `isExpanded()  // truthy`,
      renders: `class="expanded"`,
    },
    {
      type: '[class]="string"',
      value: `'full-width outlined'`,
      renders: `class="full-width outlined"`,
    },
    {
      type: '[class]="string[]"',
      value: `['expandable', 'elevated']`,
      renders: `class="expandable elevated"`,
    },
    {
      type: '[class]="Record"',
      value: `{ highlighted: true, embiggened: false }`,
      renders: `class="highlighted"`,
    },
  ];

  // ── style binding forms ──
  readonly styleForms: ClassForm[] = [
    {
      type: '[style.prop]',
      value: `[style.display]="open() ? 'block' : 'none'"`,
      renders: `style="display: block"`,
    },
    {
      type: '[style.prop.unit]',
      value: `[style.height.px]="h()"`,
      renders: `style="height: 240px"`,
    },
    {
      type: '[style]="string"',
      value: `'display: flex; padding: 8px'`,
      renders: `style="display: flex; padding: 8px"`,
    },
    {
      type: '[style]="Record"',
      value: `{ border: '1px solid black', 'font-weight': 'bold' }`,
      renders: `style="border: 1px solid black; font-weight: bold"`,
    },
  ];

  // ── interpolation-in-attribute vs property binding ──
  readonly interpAlt = `<!-- These two are equivalent — interpolation IS treated as property binding -->
<img alt="Profile photo of {{ firstName() }}" />
<img [alt]="'Profile photo of ' + firstName()" />`;

  // ── text-interpolation split (kept as strings to show literal braces safely) ──
  readonly codeInterpPlain = `welcomeMessage = 'Welcome!';
// <p>{{ welcomeMessage }}</p>`;
  readonly codeInterpSignal = `theme = signal('dark');
// <p>{{ theme() }}</p>  →  updates on change`;

  // ── ARIA example ──
  readonly codeAria = `<button type="button" [attr.aria-label]="actionLabel()">
  {{ actionLabel() }}
</button>`;

  // ── common mistakes ──
  readonly mistakes: Mistake[] = [
    {
      title: 'Binding a property as if it were an attribute',
      bad: `<!-- sets the "disabled" ATTRIBUTE to the literal string -->
<button disabled="{{ isBusy() }}">Save</button>`,
      good: `<!-- sets the disabled DOM PROPERTY to a real boolean -->
<button [disabled]="isBusy()">Save</button>`,
      why: 'disabled="false" as a string is still a present attribute → the button stays disabled. Use [disabled] so the boolean reaches the DOM property.',
    },
    {
      title: 'Mutating an object/array bound to [class] or [style]',
      bad: `this.classes['open'] = true; // ❌ same reference — no update`,
      good: `this.classes.set({ ...this.classes(), open: true }); // ✅ new object`,
      why: 'Angular compares the bound object/array by reference (===). Mutating in place keeps the same reference, so nothing re-renders. Assign a new instance.',
    },
    {
      title: 'Reading a plain field instead of a signal',
      bad: `// welcomeMessage is a plain field
<p>{{ welcomeMessage }}</p> // may not update when it changes`,
      good: `theme = signal('dark');
<p>{{ theme() }}</p> // always updates when the signal changes`,
      why: 'Bindings that change over time should read from signals. Angular tracks the signals read in a template and re-renders exactly when they change.',
    },
    {
      title: 'Using [attr.] where a DOM property exists',
      bad: `<input [attr.value]="name()" /> // ❌ sets the attribute, not the live value`,
      good: `<input [value]="name()" /> // ✅ sets the DOM property`,
      why: 'The value attribute only seeds the initial value; the DOM property is the live one. Reach for [attr.] only when there is no matching property.',
    },
  ];

  // ── MCQ drills ──
  readonly mcqs: Mcq[] = [
    {
      q: 'Which syntax renders a component field as dynamic text in the DOM?',
      options: ['[text]="value"', '{{ value }}', '(value)', 'attr.text="value"'],
      answer: 1,
      why: 'Double curly braces — text interpolation — insert a value as text and keep it updated when the value (ideally a signal) changes.',
    },
    {
      q: '<button [disabled]="x"> binds to…',
      options: [
        'The disabled HTML attribute via setAttribute',
        'The disabled property on the button’s DOM object',
        'A component input named disabled',
        'A CSS class named disabled',
      ],
      answer: 1,
      why: 'Square-bracket property binding sets the live DOM property (HTMLButtonElement.disabled), not the HTML attribute string.',
    },
    {
      q: 'When must you use the [attr.] prefix?',
      options: [
        'For every HTML attribute',
        'Only when there is no matching DOM property (SVG, ARIA, data-*)',
        'Only for boolean values',
        'Never — it is deprecated',
      ],
      answer: 1,
      why: 'Most attributes have a matching DOM property, so plain [prop] works. Use [attr.x] only when no property exists — Angular then calls setAttribute (and removeAttribute on null).',
    },
    {
      q: 'You bind [class]="obj". You do obj.open = true and nothing changes. Why?',
      options: [
        'Class bindings are one-time',
        'Angular compares by reference (===); mutating keeps the same reference',
        'You must use ngClass for objects',
        'open is not a valid class name',
      ],
      answer: 1,
      why: 'Object/array class & style bindings are compared with ===. Mutating in place leaves the reference unchanged, so Angular sees no change. Assign a new object.',
    },
    {
      q: 'What does [style.height.px]="240" render?',
      options: [
        'style="height: 240"',
        'style="height: 240px"',
        'height="240px"',
        'class="height-240"',
      ],
      answer: 1,
      why: 'The .px suffix tells Angular to append the unit, producing style="height: 240px". Units keep the template free of string concatenation.',
    },
    {
      q: 'What happens when an [attr.role] binding evaluates to null?',
      options: [
        'Angular sets role="null"',
        'Angular removes the attribute (removeAttribute)',
        'It throws an error',
        'The previous value stays',
      ],
      answer: 1,
      why: 'A null attribute-binding value makes Angular remove the attribute entirely — handy for conditionally-present ARIA/SVG attributes.',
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
      front: 'The four binding syntaxes?',
      back: '{{ }} text interpolation · [prop] property binding · [attr.x] attribute binding · [class]/[style] class & style bindings.',
    },
    {
      front: '[disabled]="x" — attribute or property?',
      back: 'Property. Square brackets set the live DOM object property. The same syntax sets a component/directive input when the element is one.',
    },
    {
      front: 'When do you need [attr.] ?',
      back: 'Only when the element has NO matching DOM property — SVG attributes, ARIA, data-*, colspan. Angular calls setAttribute; null removes it.',
    },
    {
      front: 'What can [class] accept?',
      back: 'A string of class names, a string[] of names, or a Record<string, boolean> where truthy keys are applied. Combines with static class="" and [class.name].',
    },
    {
      front: 'Why did mutating my [class]/[style] object do nothing?',
      back: 'Angular compares object/array bindings by reference (===). Mutate → same reference → no update. Assign a new object/array instance.',
    },
    {
      front: 'How do you add units in a style binding?',
      back: '[style.height.px]="h()" → the .px suffix appends the unit → style="height: <h>px". No string concatenation needed.',
    },
    {
      front: 'Is interpolation in an attribute a property or attribute binding?',
      back: 'A property binding. alt="Photo of {{ name() }}" is treated exactly like [alt]="\'Photo of \' + name()".',
    },
    {
      front: 'One line: why prefer signals in bindings?',
      back: 'Angular tracks the signals read in a template and re-renders precisely when their values change — plain fields carry no such guarantee.',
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
