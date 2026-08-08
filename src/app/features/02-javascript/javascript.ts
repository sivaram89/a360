import { Component, signal } from '@angular/core';

/**
 * 02 · Core JS concepts for Angular architects.
 *
 * Ten clustered sections. Every concept is runnable in the on-screen console
 * (the `log` signal) so behaviour — ordering, `this`, immutability, bubbling —
 * is something you watch, not just read.
 */
@Component({
  selector: 'app-js-concepts',
  templateUrl: './javascript.html',
  styleUrl: './javascript.scss',
})
export class JsConcepts {
  /** On-screen console: each demo appends lines here. */
  readonly log = signal<string[]>([]);

  /** Toggles stopPropagation() in the event-bubbling demo. */
  readonly stopBubbling = signal(false);

  /** Data for the event-delegation demo. */
  readonly items = ['Alpha', 'Beta', 'Gamma', 'Delta'];

  /**
   * Code snippets shown on the cards. Kept here as plain strings and rendered
   * with interpolation ({{ snip.x }}) so the template never has to escape
   * braces, `@`, or `<` — Angular treats interpolated text as pure data.
   */
  readonly snip = {
    eventLoop: `log('1 - sync start');
setTimeout(() => log('4 - macrotask'), 0);
Promise.resolve().then(() => log('3 - microtask'));
log('2 - sync end');   // 1, 2, 3, 4`,
    microMacro: `log('A');
setTimeout(macro1);
Promise.then(micro1).then(micro2);
setTimeout(macro2);
log('B'); // A,B,micro1,micro2,macro1,macro2`,
    singleThread: `setTimeout(() => log('async ran last'), 0);
let sum = 0;
for (let i = 0; i < 5e6; i++) sum += i; // blocks the one thread
log('sync loop finished first');`,
    lexical: `const outer = 'x';
const inner = () => log(outer); // sees outer`,
    closure: `function makeCounter() {
  let count = 0;
  return () => ++count; // remembers count
}`,
    hoisting: `log(a); // undefined (not error)
var a = 42;`,
    thisBinding: `obj.regular();        // this = obj
const f = obj.regular;
f();                  // this = undefined`,
    higherOrder: `const applyTwice = (fn, n) => fn(fn(n));
applyTwice(x => x + 3, 1); // 7`,
    bindCallApply: `greet.call(user, 'Hi');
greet.apply(user, ['Hello']);
greet.bind(user)('Hey');`,
    params: `(a = 1, ...rest) => ...
Math.max(...[10, 20, 30]);`,
    prototype: `const dog = Object.create(animal);
dog.speak(); // own or inherited`,
    classSyntax: `class Dog extends Animal {
  override speak() { return 'barks'; }
}`,
    destructuring: `const { name, role } = user;
const obj = { id }; // shorthand`,
    promise: `wait(600).then(...).catch(...);`,
    asyncAwait: `await wait(500);
log('done');`,
    asyncError: `try { await failAfter(400); }
catch (e) { log(e.message); }
finally { ... }`,
    esModules: `export class Foo {}
import { Foo } from './foo';`,
    dynamicImport: `loadComponent: () =>
  import('./javascript')
    .then(m => m.JsConcepts)`,
    arrayMethods: `nums.map(n => n * 2)
nums.filter(n => n % 2 === 0)
nums.reduce((a, b) => a + b, 0)`,
    setMap: `new Set([1, 1, 2]);   // -> 1, 2
new Map().set('a', 1);`,
    json: `JSON.stringify(obj);
JSON.parse(str);`,
    controlFlow: `for (const r of roles) { ... }
switch (code) { case 2: ... }`,
    errorHandling: `class ValidationError extends Error {}
try { throw new ValidationError('x'); }
catch (e) { ... }`,
    fallback: `user?.name ?? 'guest'
0 ?? 'd' // 0    0 || 'd' // 'd'`,
    immutability: `const next = { ...state, count: 2 };
state === next; // false`,
    customEvent: `el.dispatchEvent(
  new CustomEvent('greet', { detail: 'hi' })
);`,
  };

  /**
   * Foundational JS facts every architect should recall instantly.
   * Rendered as an expandable quick-reference.
   */
  readonly foundations = [
    {
      q: 'Primitive vs reference types',
      a: "Primitives (string, number, boolean, null, undefined, symbol, bigint) are copied BY VALUE. Objects/arrays/functions are copied BY REFERENCE — mutating one is visible through every reference to it. This is why immutability matters for change detection.",
    },
    {
      q: '== vs === (and coercion)',
      a: "=== compares type + value with no coercion — always prefer it. == coerces first, giving traps (0 == '' is false, but '' == false is true). The one accepted == use is `x == null`, which matches both null and undefined.",
    },
    {
      q: 'Truthy / falsy values',
      a: "Falsy: false, 0, -0, 0n, '', null, undefined, NaN. Everything else is truthy — including [], {}, and '0'. This drives if, &&, ||, and the ?? vs || distinction.",
    },
    {
      q: 'null vs undefined',
      a: "undefined = never assigned. null = intentionally empty. typeof null is 'object' (a historical bug). Use ?? to fall back only on null/undefined without clobbering 0 or ''.",
    },
    {
      q: 'Pass-by-value vs pass-by-reference in functions',
      a: "JS is always pass-by-value — but for objects the 'value' is a reference. So a function can mutate an object's contents (visible outside) yet cannot reassign the caller's variable.",
    },
  ];

  /** Architect-level knowledge packs, rendered as expandable deep-dives per section. */
  readonly packs = {
    execution: {
      hook: 'One thread, one call stack, two queues — microtasks always beat macrotasks.',
      useCases: [
        'Predicting why a heavy sync loop freezes the UI — and fixing it with chunking or a Web Worker.',
        'Reasoning about change-detection timing (Zone.js hooks async tasks to trigger CD).',
        'Sequencing async work: Promise callbacks run before setTimeout when both are pending.',
      ],
      tradeoffs: [
        { title: 'Web Worker vs main thread', detail: 'Offload CPU-heavy work to keep 60fps — costs message serialization and gives no DOM access.' },
        { title: 'Microtask starvation', detail: 'Endlessly queueing Promise.then can starve rendering and macrotasks; yield with setTimeout when looping.' },
      ],
      tips: [
        'await schedules a microtask — code after it runs later than it reads.',
        'Rendering happens between macrotasks, after microtasks drain.',
      ],
      interview: [
        { q: 'Explain the event loop and micro vs macrotasks.', a: 'The call stack runs sync code. When empty, the loop drains ALL microtasks (Promise callbacks, queueMicrotask, MutationObserver), then runs ONE macrotask (setTimeout, events, I/O), with rendering in between. Microtasks always beat the next macrotask.' },
        { q: 'JS is single-threaded — how does it do concurrency?', a: 'The engine runs one thread, but the host (browser/Node) performs timers, network and I/O off-thread and queues their callbacks. So JS is concurrent (interleaved) but not parallel on the main thread.' },
        { q: 'How does Zone.js relate to change detection?', a: 'Zone.js monkey-patches async APIs; when a patched task completes it tells Angular to run change detection. Zoneless/Signals instead trigger CD directly from signal writes — less overhead, more predictable.' },
        { q: 'A CPU-heavy calc freezes the UI — options and trade-offs?', a: 'Chunk it across macrotasks (setTimeout/requestIdleCallback), move to a Web Worker, use WASM, or compute server-side. Workers restore responsiveness but add serialization cost and complexity.' },
      ],
    },
    scope: {
      hook: 'A closure = a function plus the lexical scope it was born in.',
      useCases: [
        'Private state / encapsulation (module pattern, DI factory providers).',
        'Stateful helpers: debounce, throttle, memoize, once — all close over hidden state.',
        'Currying and partial application in functional pipelines.',
      ],
      tradeoffs: [
        { title: 'Convenience vs memory', detail: 'Long-lived closures keep captured variables alive; capturing big objects or DOM can leak. Null refs or use WeakMap.' },
        { title: 'var vs let bindings', detail: 'var shares one binding across a loop (classic bug); let/const create a fresh binding per iteration — always prefer them.' },
      ],
      tips: [
        'Debounce/throttle/memoize and DI factories are all closures.',
        'Use WeakMap/WeakRef for caches so GC can reclaim entries.',
      ],
      interview: [
        { q: 'What is a closure and give an architectural use.', a: 'A function that retains access to its lexical scope after the outer function returns. Used for encapsulation/private state, DI factories, and stateful utilities like debounce.' },
        { q: 'Explain the classic for(var i) setTimeout bug and fix.', a: 'var has one shared binding, so every callback logs the final i. Fix with let (per-iteration binding) or an IIFE that captures i by value.' },
        { q: 'How can closures cause memory leaks in a large app?', a: 'A long-lived closure (listener, subscription, cache) that captures large objects or DOM prevents garbage collection. Fix by unsubscribing, removing listeners, and using weak references.' },
        { q: 'Lexical scope vs the this keyword?', a: 'Lexical scope is fixed at author time by nesting; this is dynamic, set by the call site — except arrow functions, which capture lexical this.' },
      ],
    },
    functions: {
      hook: 'Arrow = lexical this (fixed); regular = call-site this (dynamic).',
      useCases: [
        'Arrow methods as handlers so callbacks keep the component instance as this.',
        'Higher-order functions for RxJS operators, array pipelines, and functional interceptors.',
        'bind / partial application to preset arguments for callbacks.',
      ],
      tradeoffs: [
        { title: 'Arrow field vs prototype method', detail: 'Arrow class fields auto-bind this but allocate a new function per instance and sit off the prototype (harder to override/spy in tests).' },
        { title: 'Spread copies are shallow', detail: 'Spreading params/objects copies one level; nested structures remain shared references.' },
      ],
      tips: [
        'Losing this? Use an arrow, or .bind(this).',
        'Higher-order functions are the backbone of RxJS and middleware.',
      ],
      interview: [
        { q: 'How is this determined?', a: 'By call site: method call -> the object; standalone -> undefined (strict); new -> the new instance; call/apply/bind -> explicit; arrow -> the enclosing lexical this.' },
        { q: 'call vs apply vs bind?', a: 'call and apply invoke immediately (apply takes an args array); bind returns a new function permanently bound to a this and optional preset args.' },
        { q: 'Why do arrow functions matter in Angular components?', a: 'They capture the component instance as this, so callbacks handed to DOM or third-party APIs do not lose context and blow up.' },
        { q: 'What is a higher-order function and where in Angular?', a: 'A function that takes or returns a function — RxJS operators (map, filter, switchMap), functional route guards, and functional HTTP interceptors are all HOFs.' },
      ],
    },
    objects: {
      hook: 'Objects delegate up a prototype chain; class is sugar over that.',
      useCases: [
        'Understanding inheritance in component/service classes and custom Error subclasses.',
        'Composition and mixins over deep inheritance.',
        'Shallow vs deep cloning for immutable updates.',
      ],
      tradeoffs: [
        { title: 'Inheritance vs composition', detail: 'Deep prototype chains are rigid and couple subclasses to base internals; composition + DI scales better for cross-cutting concerns.' },
        { title: 'spread vs structuredClone', detail: 'Spread/Object.assign are shallow and fast; structuredClone deep-copies but costs more and cannot clone functions or class instances.' },
      ],
      tips: [
        'Prefer composition + DI over class inheritance.',
        'Object.freeze gives shallow immutability for config/constants.',
      ],
      interview: [
        { q: 'How does prototypal inheritance work?', a: 'Every object has a hidden [[Prototype]] link; a property lookup walks the chain until found or it hits null. class/extends simply wires those links for you.' },
        { q: 'Is class real inheritance or sugar?', a: 'Sugar over constructor functions + prototypes, with real additions: super, private #fields, static members, and cleaner syntax.' },
        { q: 'Shallow vs deep clone and the risks?', a: 'Shallow (spread/assign) shares nested references — mutating a nested object leaks across copies. Deep (structuredClone/libs) is safe but watch cycles, functions, and class instances.' },
        { q: 'Composition vs inheritance in a large Angular app?', a: 'Favor composition, DI, and interfaces. Inheritance tightly couples to base internals and breaks down when features cut across the hierarchy.' },
      ],
    },
    async: {
      hook: 'Promise = one future value; Observable = a cancellable stream (0..infinity).',
      useCases: [
        'HTTP calls, resolvers, parallel loads (Promise.all), timeouts (Promise.race).',
        'Type-ahead search with cancellation of stale requests (switchMap).',
        'Retry with backoff and graceful failure (allSettled).',
      ],
      tradeoffs: [
        { title: 'Promise vs Observable', detail: 'Promise: simple, eager, one-shot, not cancellable. Observable: lazy, multi-value, cancellable, operator-rich — but a steeper learning curve.' },
        { title: 'await-in-loop vs Promise.all', detail: 'Awaiting in a loop serializes calls (slow). Promise.all parallelizes but fails fast on the first rejection; allSettled is resilient but you must inspect each result.' },
      ],
      tips: [
        'switchMap cancels stale requests — ideal for search-as-you-type.',
        'await in a for-loop is sequential; map to promises + Promise.all for parallel.',
      ],
      interview: [
        { q: 'Promise vs Observable — when do you pick each?', a: 'Promise for a single async result (one HTTP GET). Observable for streams, events, cancellation, or when operators help. Angular HttpClient returns Observables for exactly that flexibility.' },
        { q: 'Promise.all vs allSettled vs race?', a: 'all: wait for all, reject on first failure. allSettled: wait for all, never rejects (array of status). race: first to settle (resolve or reject) wins — handy for timeouts.' },
        { q: 'How do you cancel async work?', a: 'Promises: AbortController with fetch. Observables: unsubscribe or takeUntilDestroyed. Cancellation prevents state updates on destroyed components and wasted work.' },
        { q: 'Common async pitfalls at scale?', a: 'Unhandled rejections, serial awaits, missing error boundaries, and race conditions where a slow earlier response overwrites a newer one (fix with switchMap).' },
      ],
    },
    modules: {
      hook: 'Files are modules; static import = bundle now, dynamic import() = load later.',
      useCases: [
        'Lazy-loading routes/features to shrink the initial bundle.',
        'Tree-shaking: named exports let bundlers drop unused code.',
        'Clean public APIs via barrel files (index.ts) — used carefully.',
      ],
      tradeoffs: [
        { title: 'Static vs dynamic import', detail: 'Static is simple and ships in the main bundle; dynamic shrinks initial load but adds a network round-trip plus loading/error states to manage.' },
        { title: 'Barrel files', detail: 'Convenient re-exports, but can defeat tree-shaking and introduce circular dependencies in large codebases.' },
      ],
      tips: [
        'Lazy-load big or rarely-used features; keep the app shell tiny.',
        'Prefer named exports and mark sideEffects:false to help tree-shaking.',
      ],
      interview: [
        { q: 'How does lazy loading help, and what does it cost?', a: 'It splits code into chunks fetched on demand, shrinking the initial bundle and speeding first paint. The cost is an extra request and handling loading/error UI.' },
        { q: 'What is tree-shaking and what breaks it?', a: 'Static dead-code elimination of unused ES exports. Broken by side-effectful modules, CommonJS interop, or import * patterns; declare sideEffects:false to help.' },
        { q: 'ESM vs CommonJS?', a: 'ESM is static, async, tree-shakeable and browser-native; CommonJS is dynamic and synchronous (Node legacy). Angular targets ESM.' },
      ],
    },
    data: {
      hook: 'map/filter/reduce = transform pipeline; Set/Map = pick the right structure.',
      useCases: [
        'Shaping API payloads into view models for templates.',
        'Dedup with Set; O(1) lookups with Map instead of repeated array.find.',
        'Immutable array updates for Signals/OnPush (map returns a new array).',
      ],
      tradeoffs: [
        { title: 'reduce vs plain loop', detail: 'reduce is expressive but can hurt readability and perf for complex accumulation; a loop is sometimes clearer and faster.' },
        { title: 'Immutability cost', detail: 'Copying on every update adds GC pressure at scale; batch updates or use structural sharing (e.g. Immer) for hot paths.' },
      ],
      tips: [
        'Turn a repeated find() inside a loop into a Map for O(1) lookups.',
        'Prefer pure transforms (map/filter) so OnPush/Signals detect change by identity.',
      ],
      interview: [
        { q: 'map vs forEach?', a: 'map returns a new transformed array and is pure; forEach is for side effects and returns undefined. Use map when you need the result.' },
        { q: 'When do you choose Map/Set over object/array?', a: 'Map for frequent keyed add/remove, non-string keys, and insertion order; Set for uniqueness; plain object for static records; array for ordered sequences.' },
        { q: 'How does immutability help change detection?', a: 'New references let OnPush and Signals detect change by identity (===) rather than deep comparison — cheap, predictable, and cache-friendly.' },
        { q: 'Reduce a list into a lookup — how?', a: 'new Map(arr.map(x => [x.id, x])) or arr.reduce((m, x) => (m[x.id] = x, m), {}). The Map form is cleaner and handles any key type.' },
      ],
    },
    control: {
      hook: 'Fail fast, catch centrally, fall back gracefully with ?. and ??.',
      useCases: [
        'Global ErrorHandler + HTTP interceptor for uniform error UX and logging.',
        'Guard clauses to flatten deeply nested conditionals.',
        'Nullish coalescing for safe defaults that keep 0 and empty string.',
      ],
      tradeoffs: [
        { title: 'Catch granularity', detail: 'Catch too broadly and you hide bugs; too narrowly and you duplicate handling. Centralize cross-cutting errors, handle domain errors locally.' },
        { title: 'Exceptions vs result types', detail: 'Throwing is ergonomic but implicit control flow; returning a Result/Either is explicit and type-safe but more verbose.' },
      ],
      tips: [
        '?? keeps 0 and empty string; || replaces them — a common bug source.',
        'Optional chaining ?. short-circuits to undefined instead of throwing.',
      ],
      interview: [
        { q: 'Design error handling for a large Angular app.', a: 'HTTP interceptor for transport errors + retry/backoff, a global ErrorHandler for uncaught errors, typed domain errors for business rules, user-friendly messaging, and centralized logging to a monitoring service.' },
        { q: '?? vs || — when does it matter?', a: '|| falls back on any falsy value (0, empty string, false); ?? only on null/undefined. Use ?? for numeric/boolean defaults to avoid discarding valid falsy values.' },
        { q: 'Errors in async/await vs Observables?', a: 'await uses try/catch/finally. Observables use the catchError operator (+ retry) and finalize for cleanup. Both should funnel into your central handling.' },
      ],
    },
    perf: {
      hook: 'New references beat deep compares; free what you no longer reference.',
      useCases: [
        'OnPush + immutable data + track/trackBy for large lists.',
        'Event delegation for big or dynamic DOM.',
        'Unsubscribe / takeUntilDestroyed to prevent leaks.',
      ],
      tradeoffs: [
        { title: 'Immutability vs allocation', detail: 'Immutable updates make CD cheap but allocate garbage; very hot write paths may need batching or careful mutation with manual markForCheck.' },
        { title: 'Memoization vs memory', detail: 'Caching computed values trades RAM for CPU; unbounded caches leak — cap size or key with a WeakMap.' },
      ],
      tips: [
        'Most SPA leaks are a forgotten unsubscribe or an un-removed listener.',
        'track / trackBy stops @for from re-rendering an entire list on change.',
      ],
      interview: [
        { q: 'How do you keep a 10k-row grid fast?', a: 'OnPush change detection, stable track identity, virtual scrolling (CDK), immutable data slices, and no function calls in the template hot path.' },
        { q: 'Common memory leaks in SPAs and how to find them?', a: 'Un-removed listeners, un-unsubscribed observables, closures holding DOM, detached nodes, and growing caches. Find them with heap snapshots and retained-size comparisons.' },
        { q: 'How does garbage collection decide what to free?', a: 'Mark-and-sweep from roots (globals, stack, active closures); anything unreachable is collected. You cannot force it — you remove references so it can.' },
        { q: 'Why do architects care about pure functions?', a: 'Same input -> same output, no side effects: testable, cacheable, safe for OnPush/Signals, and parallelizable. They make reasoning about state tractable.' },
      ],
    },
    dom: {
      hook: 'Events capture down then bubble up; delegate on a parent; @Output is a custom event.',
      useCases: [
        'Event delegation: one listener on a parent for many/dynamic children.',
        'Custom events / @Output for child-to-parent communication.',
        'Passive listeners for scroll performance; capture phase to intercept early.',
      ],
      tradeoffs: [
        { title: 'Delegation vs direct listeners', detail: 'Delegation scales for many/dynamic nodes and saves memory, but needs target-matching logic and complicates per-child stopPropagation.' },
        { title: 'Manual DOM vs Angular bindings', detail: 'Direct DOM manipulation bypasses change detection and SSR safety; prefer templates/Renderer2 and only touch the DOM when you must.' },
      ],
      tips: [
        'One delegated listener beats N child listeners for big lists.',
        '@Output/EventEmitter is just a typed, component-level custom event.',
      ],
      interview: [
        { q: 'Capture vs bubble, and stopPropagation vs preventDefault?', a: 'Capture travels root->target, bubble travels target->root. stopPropagation halts that travel; preventDefault cancels the browser default action. They are independent and can be used together.' },
        { q: 'What is event delegation and why use it?', a: 'One listener on an ancestor handles events from many children via bubbling + target checks. It uses less memory and automatically covers dynamically added nodes.' },
        { q: 'How does @Output relate to DOM events?', a: '@Output/EventEmitter is Angular’s component-level custom event — conceptually a CustomEvent carrying a typed payload for the parent to handle.' },
        { q: 'When do you manipulate the DOM directly, and how safely?', a: 'Rarely, and via Renderer2 / ElementRef with care to stay SSR-safe and CD-aware. Prefer bindings and directives first.' },
      ],
    },
  };

  private print(msg: string): void {
    this.log.update((lines) => [...lines, msg]);
  }

  clear(): void {
    this.log.set([]);
  }

  /** Smooth-scroll to a section from the mind-map chips. */
  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ==========================================================================
  // 1 · EXECUTION & RUNTIME
  // ==========================================================================

  // Sync code runs first (call stack), THEN microtasks (Promises),
  // THEN macrotasks (setTimeout). JS is single-threaded — this queue IS
  // how it does "concurrency".
  runEventLoop(): void {
    this.print('1 - sync start');
    setTimeout(() => this.print('4 - setTimeout (macrotask)'), 0);
    Promise.resolve().then(() => this.print('3 - promise.then (microtask)'));
    this.print('2 - sync end');
    // order printed: 1, 2, 3, 4
  }

  // ALL microtasks drain before the NEXT macrotask — even chained ones.
  runMicroMacro(): void {
    this.print('A - sync');
    setTimeout(() => this.print('timeout 1 (macro)'), 0);
    Promise.resolve()
      .then(() => this.print('promise 1 (micro)'))
      .then(() => this.print('promise 2 (micro, chained)'));
    setTimeout(() => this.print('timeout 2 (macro)'), 0);
    this.print('B - sync');
    // order: A, B, promise1, promise2, timeout1, timeout2
  }

  // Single-threaded: one call stack. Heavy sync work BLOCKS everything —
  // the queued task cannot run until the loop drains. Concurrency comes from
  // the queue + host APIs, not extra threads.
  runSingleThread(): void {
    this.print('scheduling a setTimeout(0) task...');
    setTimeout(() => this.print('→ async task ran AFTER sync finished'), 0);
    let sum = 0;
    for (let i = 0; i < 5_000_000; i++) sum += i;
    this.print(`ran 5,000,000 sync iterations first (sum = ${sum})`);
    this.print('one thread → the queued task had to wait');
  }

  // ==========================================================================
  // 2 · SCOPE & CLOSURES
  // ==========================================================================

  // Lexical scope: an inner function can read variables from where it was
  // DEFINED, not where it was called.
  runLexicalScope(): void {
    const outer = 'value-from-outer-scope';
    const inner = () => this.print(`inner() can read: "${outer}"`);
    inner();
  }

  // Closure: the returned function "remembers" `count` after makeCounter ends.
  private counter = this.makeCounter();
  private makeCounter(): () => number {
    let count = 0; // private, kept alive by the closure
    return () => ++count;
  }
  runClosure(): void {
    this.print(`closure counter -> ${this.counter()}`);
  }

  // Hoisting: `var` is moved to the top and auto-initialised to undefined.
  // `let`/`const` are hoisted too but stay in the "temporal dead zone".
  runHoisting(): void {
    var hoisted: number | undefined;
    this.print(`var read BEFORE assignment = ${hoisted}`); // undefined
    hoisted = 42;
    this.print(`var read AFTER assignment  = ${hoisted}`);
    this.print('(with let/const the first read would throw — temporal dead zone)');
  }

  // ==========================================================================
  // 3 · FUNCTIONS & CONTEXT
  // ==========================================================================

  // Arrow functions have NO own `this` — they use the surrounding scope.
  // Regular functions get `this` from HOW they are called (lost when detached).
  runThisBinding(): void {
    const obj = {
      label: 'OBJ',
      regular(): string {
        return this?.label ?? '(this is undefined)';
      },
      arrow: (): string => '(arrow ignores obj, uses outer this)',
    };
    this.print(`obj.regular() -> ${obj.regular()}`);
    const detached = obj.regular; // call site loses the object
    this.print(`detached()    -> ${detached()}`);
    this.print(`obj.arrow()   -> ${obj.arrow()}`);
  }

  // Higher-order function: takes and/or returns a function. Callbacks are the
  // everyday case — a function you hand over to be called later.
  runHigherOrder(): void {
    const applyTwice = (fn: (n: number) => number, n: number) => fn(fn(n));
    this.print(`applyTwice(x => x + 3, 1) = ${applyTwice((x) => x + 3, 1)}`); // 7
    ['saved', 'as', 'callback'].forEach((w, i) => this.print(`callback #${i}: ${w}`));
  }

  // bind / call / apply set `this` explicitly.
  runBindCallApply(): void {
    function greet(this: { name: string }, greeting: string): string {
      return `${greeting}, ${this.name}`;
    }
    const user = { name: 'Siva' };
    this.print(`call:  ${greet.call(user, 'Hi')}`);
    this.print(`apply: ${greet.apply(user, ['Hello'])}`);
    this.print(`bind:  ${greet.bind(user)('Hey')}`);
  }

  // Default, rest, and spread parameters.
  runParams(): void {
    const fn = (a = 1, ...rest: number[]) => `a=${a}, rest=[${rest.join(', ')}]`;
    this.print(`default:  ${fn()}`);
    this.print(`rest:     ${fn(5, 6, 7)}`);
    this.print(`spread:   Math.max(...[10,20,30]) = ${Math.max(...[10, 20, 30])}`);
  }

  // ==========================================================================
  // 4 · OBJECTS & PROTOTYPES
  // ==========================================================================

  // Objects delegate to their prototype. Missing property? JS walks the chain.
  runPrototype(): void {
    const animal = { speak: () => 'generic sound' };
    const dog = Object.create(animal) as { speak: () => string };
    dog.speak = () => 'woof'; // own property overrides
    const cat = Object.create(animal) as { speak: () => string };
    this.print(`dog.speak() = "${dog.speak()}" (own)`);
    this.print(`cat.speak() = "${cat.speak()}" (inherited via prototype)`);
  }

  // `class` is syntactic sugar over that same prototype mechanism.
  runClass(): void {
    class Animal {
      constructor(public name: string) {}
      speak(): string {
        return `${this.name} makes a sound`;
      }
    }
    class Dog extends Animal {
      override speak(): string {
        return `${this.name} barks`;
      }
    }
    this.print(new Animal('Thing').speak());
    this.print(new Dog('Rex').speak());
    this.print('(Angular components ARE classes — same model)');
  }

  // Destructuring + shorthand properties.
  runDestructuring(): void {
    const source = { id: 1, name: 'Siva', role: 'architect' };
    const { name, role } = source;
    this.print(`object destructure: ${name}, ${role}`);
    const [first, , third] = ['a', 'b', 'c'];
    this.print(`array destructure (skip middle): ${first}, ${third}`);
    const id = 7;
    this.print(`shorthand { id } -> ${JSON.stringify({ id })}`);
  }

  // ==========================================================================
  // 5 · ASYNCHRONOUS PROGRAMMING
  // ==========================================================================

  runPromise(): void {
    this.print('promise: asking...');
    this.wait(600)
      .then(() => this.print('promise: resolved after 600ms'))
      .catch(() => this.print('promise: failed'));
  }

  async runAsync(): Promise<void> {
    this.print('async: step 1');
    await this.wait(500);
    this.print('async: step 2 (after 500ms)');
    await this.wait(500);
    this.print('async: step 3 (after another 500ms)');
  }

  // Errors in async code propagate to catch — even across awaits.
  async runAsyncError(): Promise<void> {
    this.print('async error: starting');
    try {
      await this.failAfter(400);
    } catch (e) {
      this.print(`caught: ${(e as Error).message}`);
    } finally {
      this.print('finally: always runs (cleanup)');
    }
  }

  private wait(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  private failAfter(ms: number): Promise<never> {
    return new Promise((_, reject) => setTimeout(() => reject(new Error('boom')), ms));
  }

  // ==========================================================================
  // 7 · DATA STRUCTURES & ARRAY METHODS
  // ==========================================================================

  runArrayMethods(): void {
    const nums = [1, 2, 3, 4, 5, 6];
    this.print(`map (*2):     ${nums.map((n) => n * 2)}`);
    this.print(`filter (even): ${nums.filter((n) => n % 2 === 0)}`);
    this.print(`reduce (sum):  ${nums.reduce((a, b) => a + b, 0)}`);
    this.print(`find (>3):     ${nums.find((n) => n > 3)}`);
    this.print(`some (>5):     ${nums.some((n) => n > 5)}`);
    this.print(`every (>0):    ${nums.every((n) => n > 0)}`);
  }

  runSetMap(): void {
    const set = new Set([1, 1, 2, 2, 3]);
    this.print(`Set removes dupes: [${[...set]}]`);
    const map = new Map<string, number>([['a', 1]]);
    map.set('b', 2);
    this.print(`Map get('b') = ${map.get('b')}, size = ${map.size}`);
  }

  runJson(): void {
    const obj = { id: 1, tags: ['ng', 'js'] };
    const str = JSON.stringify(obj);
    this.print(`stringify -> ${str}`);
    const back = JSON.parse(str) as typeof obj;
    this.print(`parse -> tags[0] = "${back.tags[0]}"`);
  }

  // ==========================================================================
  // 8 · CONTROL FLOW & ERROR HANDLING
  // ==========================================================================

  runControlFlow(): void {
    for (const r of ['admin', 'user', 'guest']) this.print(`for...of: ${r}`);
    const code: number = 2;
    switch (code) {
      case 1:
        this.print('switch: one');
        break;
      case 2:
        this.print('switch: two');
        break;
      default:
        this.print('switch: other');
    }
  }

  runErrorHandling(): void {
    class ValidationError extends Error {
      constructor(message: string) {
        super(message);
        this.name = 'ValidationError';
      }
    }
    try {
      throw new ValidationError('email is required');
    } catch (e) {
      this.print(`caught ${(e as Error).name}: ${(e as Error).message}`);
    } finally {
      this.print('finally: cleanup runs');
    }
  }

  // Graceful fallbacks: optional chaining + nullish coalescing.
  runFallback(): void {
    const data: { user?: { name?: string } } = {};
    this.print(`user?.name ?? fallback -> ${data.user?.name ?? '(no name — fell back)'}`);
    const count = 0;
    this.print(`0 ?? 'default' -> ${count ?? 'default'} (?? keeps 0)`);
    this.print(`0 || 'default' -> ${count || 'default'} (|| replaces 0!)`);
  }

  // ==========================================================================
  // 9 · PERFORMANCE & MEMORY
  // ==========================================================================

  // Immutability: build a NEW object instead of mutating. New reference =
  // cheap change detection (this is why Signals/NgRx love it).
  runImmutability(): void {
    const state = { count: 1, tags: ['a'] };
    const next = { ...state, count: 2 };
    this.print(`original.count = ${state.count} (untouched)`);
    this.print(`next.count     = ${next.count} (brand new object)`);
    this.print(`state === next ? ${state === next} (new ref → CD sees the change)`);
  }

  // ==========================================================================
  // 10 · DOM & EVENTS
  // ==========================================================================

  // Bubbling: a click on inner fires on its parents too (inner→middle→outer).
  onBox(layer: string, event: Event): void {
    const clicked = (event.target as HTMLElement).dataset['layer'];
    this.print(`handler "${layer}" fired (you clicked "${clicked}")`);
    if (this.stopBubbling()) {
      event.stopPropagation();
      this.print(`  ↳ stopPropagation() at "${layer}" — bubbling halted`);
    }
  }
  toggleStop(event: Event): void {
    this.stopBubbling.set((event.target as HTMLInputElement).checked);
  }

  // Delegation: ONE handler on the list catches clicks on any child (thanks to
  // bubbling). This is how you handle dynamic lists efficiently.
  onListClick(event: Event): void {
    const li = (event.target as HTMLElement).closest('li');
    if (li) this.print(`delegation: single handler caught "${li.textContent?.trim()}"`);
  }

  // Custom events: your own named events carrying a `detail` payload.
  runCustomEvent(): void {
    const bus = new EventTarget();
    bus.addEventListener('greet', (e) =>
      this.print(`custom event received: "${(e as CustomEvent<string>).detail}"`),
    );
    bus.dispatchEvent(new CustomEvent('greet', { detail: 'hello from a CustomEvent' }));
  }
}
