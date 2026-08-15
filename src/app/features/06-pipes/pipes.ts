import { Component, computed, signal } from '@angular/core';
import { CodeBlock } from '../../shared/components/code-block/code-block';

interface Mcq {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

interface Builtin {
  name: string;
  purpose: string;
  example: string;
}

@Component({
  selector: 'app-pipes',
  imports: [CodeBlock],
  templateUrl: './pipes.html',
  styleUrl: './pipes.scss',
})
export class Pipes {
  // ── how it works ──
  readonly howCode = `{{ amount | currency }}    //- 123.45  →  $123.45
{{ startDate | date }}     //- Date    →  Jul 8, 2024`;

  // ── built-in pipes (reference table) ──
  readonly builtins: Builtin[] = [
    { name: 'async', purpose: 'Unwrap a Promise or Observable (auto-subscribes & unsubscribes)', example: `{{ user$ | async }}` },
    { name: 'currency', purpose: 'Format a number as currency (locale-aware)', example: `{{ 123.45 | currency }} → $123.45` },
    { name: 'date', purpose: 'Format a date (locale-aware)', example: `{{ now | date }} → Jul 8, 2024` },
    { name: 'number', purpose: 'Format a number with min/max decimals', example: `{{ 3.14159 | number:'1.2-2' }} → 3.14` },
    { name: 'percent', purpose: 'Format a number as a percentage', example: `{{ 0.25 | percent }} → 25%` },
    { name: 'json', purpose: 'Stringify a value as JSON (debugging)', example: `{{ obj | json }}` },
    { name: 'keyvalue', purpose: 'Turn an object / Map into key-value pairs', example: `{{ obj | keyvalue }}` },
    { name: 'slice', purpose: 'Slice an array or string', example: `{{ 'hello' | slice:0:3 }} → hel` },
    { name: 'uppercase', purpose: 'Convert to UPPER CASE', example: `{{ 'hi' | uppercase }} → HI` },
    { name: 'lowercase', purpose: 'Convert to lower case', example: `{{ 'HI' | lowercase }} → hi` },
    { name: 'titlecase', purpose: 'Capitalise each word', example: `{{ 'hi there' | titlecase }} → Hi There` },
    { name: 'i18nPlural', purpose: 'Pick a string by count (locale plural rules)', example: `{{ count | i18nPlural: map }}` },
    { name: 'i18nSelect', purpose: 'Pick a string by key from a map', example: `{{ gender | i18nSelect: map }}` },
  ];

  // ── passing parameters ──
  readonly oneParam = `{{ startDate | date: 'hh:mm' }}    //- → 02:30`;

  readonly multiParam = `{{ startDate | date: 'hh:mm' : 'UTC' }}
//- params are colon-separated, in order`;

  readonly chaining = `{{ text | uppercase | slice:0:5 }}
//- left → right: uppercase runs first, then slice`;

  // ── precedence ──
  readonly precLow = `{{ firstName + lastName | uppercase }}
//- + binds tighter than | , so:
//-   1. firstName + lastName   (concatenate)
//-   2. result | uppercase     ✅ whole string uppercased`;

  readonly precTernary = `//- ❌ pipe binds tighter than ? :
{{ isAdmin ? 'Access granted' : 'Access denied' | uppercase }}
//- reads as: isAdmin ? 'Access granted' : ('Access denied' | uppercase)
//- only the FALSE branch gets uppercased!

//- ✅ wrap the ternary in parentheses
{{ (isAdmin ? 'Access granted' : 'Access denied') | uppercase }}`;

  // ── custom pipe ──
  readonly customPipe = `import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
  standalone: true,   //- default in modern Angular
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 50): string {
    if (!value) return '';
    return value.length > limit ? value.slice(0, limit) + '…' : value;
  }
}`;

  readonly customUse = `//- import TruncatePipe in the component's imports: [...]
{{ longText | truncate }}        //- default limit (50)
{{ longText | truncate: 100 }}   //- custom limit (100)`;

  readonly customMulti = `@Pipe({ name: 'wrap' })
export class WrapPipe implements PipeTransform {
  transform(value: string, prefix: string, suffix: string): string {
    return \`\${prefix}\${value}\${suffix}\`;
  }
}

//- in template:
{{ text | wrap: '[' : ']' }}     //- → [text]`;

  // ── pure vs impure ──
  readonly pureRuns = `items = [1, 2, 3];
items = [1, 2, 3, 4];   //- 🟢 NEW array → new reference → pipe re-runs ✅`;

  readonly pureSkips = `items = [1, 2, 3];
items.push(4);          //- 🔴 SAME reference, mutated → pipe does NOT re-run ❌`;

  readonly impure = `@Pipe({ name: 'myPipe', pure: false })
//- runs on EVERY change-detection cycle — slow, use rarely`;

  // ── the everything example ──
  readonly allInOne = `//- component
users$: Observable<User[]>;   //- from a service

//- template
@for (u of users$ | async; track u.id) {
  <p>
    {{ u.name | titlecase }} —
    {{ u.balance | currency: 'USD' }} —
    joined {{ u.joined | date: 'mediumDate' }}
  </p>
}`;

  // ── reference cheatsheet ──
  readonly refSyntax = `{{ value | pipeName }}                      //- basic, no params
{{ value | pipeName: p }}                   //- one parameter
{{ value | pipeName: p1 : p2 }}             //- multiple (colon-separated)
{{ value | pipe1 | pipe2 | pipe3 }}         //- chain, left → right
{{ (cond ? a : b) | pipe }}                 //- wrap ternaries — pipe binds tighter!

@Pipe({ name: 'myPipe' })                   //- decorator (pure by default)
export class MyPipe implements PipeTransform //- required interface
  transform(value, ...params) { ... }       //- the transform method
@Pipe({ name: 'myPipe', pure: false })      //- impure: runs every CD cycle`;

  // ── architect-level drills (MCQ) ──
  readonly mcqs: Mcq[] = [
    {
      q: 'A list rendered with {{ items | myPipe }} does not update after items.push(5). Why?',
      options: [
        'The pipe is impure',
        'Pure pipes only re-run when the input reference changes; push mutates the same array',
        'Pipes cannot transform arrays',
        'Change detection is turned off',
      ],
      answer: 1,
      why: 'Pure pipes (the default) re-run only when the input reference changes. push() mutates the existing array — same reference — so Angular sees no change. Fix: items = [...items, 5] to create a new array.',
    },
    {
      q: "What does {{ isAdmin ? 'A' : 'B' | uppercase }} actually do?",
      options: [
        'Uppercases whichever branch is chosen',
        "Uppercases only the false branch — reads as isAdmin ? 'A' : ('B' | uppercase)",
        'Throws a template error',
        'Uppercases both branches',
      ],
      answer: 1,
      why: 'The pipe operator binds tighter than the ternary, so only the false branch is piped. Wrap the whole ternary in parentheses: (isAdmin ? \'A\' : \'B\') | uppercase.',
    },
    {
      q: 'In {{ text | uppercase | slice:0:5 }}, what runs first?',
      options: [
        'slice, then uppercase',
        'uppercase, then slice — pipes chain left to right',
        'They run in parallel',
        'Whichever is cheaper',
      ],
      answer: 1,
      why: 'Chained pipes evaluate left to right: uppercase transforms text first, and its output is fed into slice.',
    },
    {
      q: 'When is an impure pipe (pure: false) the right choice?',
      options: [
        'Always — it is safer',
        'Never — impure pipes are removed in modern Angular',
        'Only when you must react to in-place mutations and cannot use immutable updates',
        'Whenever the input is an object',
      ],
      answer: 2,
      why: 'Impure pipes run on every change-detection cycle, so they catch mutations but cost performance. Reach for them only when immutability is not an option — rare in practice.',
    },
    {
      q: 'Why prefer {{ data$ | async }} over subscribing manually in the component?',
      options: [
        'It is faster to type',
        'AsyncPipe subscribes and auto-unsubscribes on destroy, avoiding memory leaks',
        'Manual subscriptions do not work in templates',
        'AsyncPipe caches the value forever',
      ],
      answer: 1,
      why: 'AsyncPipe manages the subscription for you and unsubscribes when the component is destroyed. A manual subscribe leaks unless you unsubscribe yourself.',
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
