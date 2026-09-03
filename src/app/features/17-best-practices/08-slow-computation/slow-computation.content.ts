//- Markup lifted verbatim from 3 runtime-perf-slow-computation.html.
export const HTML = `<div class="container">

<header>
    <h1>Slow Computations</h1>
    <p class="subtitle">Sometimes Angular is not the problem. Your code is.</p>
</header>

<!-- QUICK SUMMARY -->
<div class="summary">
    <h3>📌 Quick Summary</h3>
    <ol>
        <li>On every CD cycle, Angular <strong>synchronously</strong> runs ALL template expressions + <code>ngDoCheck</code>, <code>ngAfterContentChecked</code>, <code>ngAfterViewChecked</code>, <code>ngOnChanges</code>.</li>
        <li>ONE slow function = entire app slows down.</li>
        <li>Fix: <strong>Algorithm &gt; Pure Pipe &gt; Memoization &gt; Avoid Repaints in Hooks</strong></li>
        <li>Find with Angular DevTools profiler.</li>
        <li>Pure pipes cache LAST result; memoization caches MULTIPLE results.</li>
    </ol>
</div>

<!-- ==================== THE PROBLEM ==================== -->
<h2>1. The Problem</h2>

<div class="concept">
    <p>Angular runs on every CD cycle, sequentially:</p>
    <ul>
        <li>Every <code>{{ expression }}</code> in every template</li>
        <li><code>ngDoCheck</code>, <code>ngAfterContentChecked</code>, <code>ngAfterViewChecked</code>, <code>ngOnChanges</code></li>
    </ul>
    <p>One slow function = blocks the whole app.</p>

    <div class="bad">
        <div class="code-block"><code>&lt;!-- BAD: Runs on EVERY CD cycle --&gt;
&lt;div&gt;{{ calculateTotal(items) }}&lt;/div&gt;

// If CD runs 60 times → calculateTotal runs 60 times
// Even if items didn't change!</code></div>
    </div>
</div>

<!-- ==================== IDENTIFYING ==================== -->
<h2>2. Identifying Slow Computations</h2>

<div class="concept">
    <p><strong>Angular DevTools Profiler:</strong></p>
    <ul>
        <li>Each bar = one CD cycle</li>
        <li>Click bar → see time per component</li>
        <li>Click component → template time vs lifecycle hook time</li>
    </ul>
    <div class="flow-diagram">Example finding:
  EmployeeListComponent
  ├─ Template: 297ms  ← slow!
  └─ Lifecycle: 12ms</div>
</div>

<!-- ==================== FIXES TABLE ==================== -->
<h2>3. The 4 Fixes (Ordered by Priority)</h2>

<table>
    <tbody><tr><th>#</th><th>Technique</th><th>How It Helps</th><th>Trade-off</th></tr>
    <tr>
        <td>1</td>
        <td><strong>Fix the algorithm</strong></td>
        <td>Fastest computation = fastest CD</td>
        <td>Requires refactoring</td>
    </tr>
    <tr>
        <td>2</td>
        <td><strong>Pure pipe</strong></td>
        <td>Angular skips re-run if inputs unchanged</td>
        <td>Only caches LAST result</td>
    </tr>
    <tr>
        <td>3</td>
        <td><strong>Memoization</strong></td>
        <td>Caches MULTIPLE results by arguments</td>
        <td>Higher memory usage</td>
    </tr>
    <tr>
        <td>4</td>
        <td><strong>Avoid repaints in hooks</strong></td>
        <td>Prevents browser layout recalculation</td>
        <td>Needs discipline</td>
    </tr>
</tbody></table>

<!-- ==================== FIX 1: ALGORITHM ==================== -->
<h2>4. Fix #1: Optimize the Algorithm (Best)</h2>

<div class="concept">
    <p><strong>Rule:</strong> O(n²) → O(n). Replace nested loops with Maps/Sets.</p>
</div>

<h3>Example 1: Finding Common Users</h3>
<div class="grid-2">
    <div class="bad">
        <div class="code-block"><code>// O(n²) - Nested loops
for (user of users) {
  for (admin of admins) {
    if (user.id === admin.id) {
      // ...
    }
  }
}

// 1000 users × 1000 admins
// = 1,000,000 comparisons ❌</code></div>
    </div>
    <div class="good">
        <div class="code-block"><code>// O(n) - Set for lookup
const adminIds = new Set(
  admins.map(a =&gt; a.id)
);

for (user of users) {
  if (adminIds.has(user.id)) {
    // ...
  }
}

// 1000 + 1000 = 2000 ops ✅</code></div>
    </div>
</div>

<h3>Example 2: Product Lookup</h3>
<div class="grid-2">
    <div class="bad">
        <div class="code-block"><code>// O(n) EVERY search
products.find(p =&gt; p.id === id);</code></div>
    </div>
    <div class="good">
        <div class="code-block"><code>// Build Map ONCE
const productMap = new Map(
  products.map(p =&gt; [p.id, p])
);

// O(1) lookup
productMap.get(id);</code></div>
    </div>
</div>

<h3>How Set Works Visually (Your Doubt Q6B)</h3>

<div class="concept">
    <h4>Without Set (linear search):</h4>
    <div class="flow-diagram">Find 8 in [2, 3, 5, 8]
   2 ? No
   3 ? No
   5 ? No
   8 ? YES → after 4 steps</div>

    <h4>With Set (hash lookup):</h4>
    <div class="flow-diagram">Find 8 in Set{2, 3, 5, 8}
   hash(8) → jump directly to bucket
   YES → 1 step</div>

    <div class="mindmap">
        <strong>🧠 Memory Trick:</strong>
        <ul>
            <li><strong>Array = "Do you have X? Let me scan..."</strong></li>
            <li><strong>Set = "Do you have X? Instant answer."</strong></li>
        </ul>
    </div>
</div>

<h3>How Set is Stored Internally (Your Doubt Q6C)</h3>

<div class="concept">
    <p><strong>Under the hood (Hash Table):</strong></p>
    <ol>
        <li>Set uses a <strong>hash function</strong> to convert value → array index</li>
        <li>Value stored at that array position (like a "bucket")</li>
        <li>Lookup: hash the value → jump directly to bucket → check if present</li>
        <li>Collisions handled via chaining (linked list) or open addressing</li>
    </ol>

    <table>
        <tbody><tr><th>Operation</th><th>Array</th><th>Set</th><th>Map</th></tr>
        <tr><td>Lookup</td><td>O(n) — scan</td><td>O(1) avg</td><td>O(1) avg</td></tr>
        <tr><td>Insert</td><td>O(1) end</td><td>O(1) avg</td><td>O(1) avg</td></tr>
        <tr><td>Delete</td><td>O(n)</td><td>O(1) avg</td><td>O(1) avg</td></tr>
        <tr><td>Order</td><td>Preserved</td><td>Insertion order</td><td>Insertion order</td></tr>
        <tr><td>Memory</td><td>Minimal</td><td>~2x hash overhead</td><td>~2x + value storage</td></tr>
    </tbody></table>

    <p><strong>Time complexity:</strong> Linear search is O(n). Hash lookup is O(1) average. That's why for 1M items, Set is ~1M times faster on average lookup.</p>
</div>

<h3>Set vs Map (Your Doubt Q6D)</h3>
<table>
    <tbody><tr><th></th><th>Set</th><th>Map</th></tr>
    <tr><td><strong>Stores</strong></td><td>Unique values only</td><td>Key/value pairs</td></tr>
    <tr><td><strong>Use for</strong></td><td>"Does X exist?"</td><td>"What's the value for X?"</td></tr>
    <tr><td><strong>Example</strong></td><td><code>adminIds.has(userId)</code></td><td><code>productMap.get(productId)</code></td></tr>
</tbody></table>

<!-- ==================== FIX 2: PURE PIPES ==================== -->
<h2>5. Fix #2: Pure Pipes</h2>

<div class="concept">
    <p><strong>Pipe runs only when input changes.</strong></p>
</div>

<div class="grid-2">
    <div class="bad">
        <div class="code-block"><code>&lt;!-- Function: every CD cycle --&gt;
&lt;div&gt;{{ calculateTotal(items) }}&lt;/div&gt;</code></div>
    </div>
    <div class="good">
        <div class="code-block"><code>&lt;!-- Pipe: only when items ref changes --&gt;
&lt;div&gt;{{ items | total }}&lt;/div&gt;</code></div>
    </div>
</div>

<div class="code-block"><code>@Pipe({ name: 'total', pure: true }) // pure is default
export class TotalPipe implements PipeTransform {
  transform(items: Item[]): number {
    return items.reduce((sum, i) =&gt; sum + i.price, 0);
  }
}</code></div>

<h3>Your Doubts on Pure Pipes</h3>

<div class="doubt">
    <div class="doubt-q">Q: What is Pure Pipe? Why the term "Pure"?</div>
    <p><strong>Pure function definition:</strong> Same input → same output. No side effects.</p>
    <ul>
        <li><strong>Pure pipe:</strong> Angular caches result. Re-runs only when input reference changes.</li>
        <li><strong>Impure pipe:</strong> Runs on every CD cycle (like a template function).</li>
    </ul>

    <div class="mindmap">
        <strong>🧠 Easy Memory:</strong>
        <ul>
            <li>Template function = execute every CD cycle ❌</li>
            <li>Pure pipe = execute only when input changes ✅</li>
        </ul>
    </div>
</div>

<div class="doubt">
    <div class="doubt-q">Q: How does input change in pure pipe?</div>
    <p>Angular checks input reference with <code>===</code>:</p>
    <ul>
        <li><strong>Primitives</strong> (string, number, boolean) — value comparison, always fresh</li>
        <li><strong>Objects/Arrays</strong> — reference comparison. If you mutate, reference is same → pipe DOESN'T re-run!</li>
    </ul>

    <div class="code-block"><code>// ❌ Won't re-run
this.items.push(newItem); // same array reference

// ✅ Will re-run
this.items = [...this.items, newItem]; // new reference</code></div>
</div>

<div class="doubt">
    <div class="doubt-q">Q: Why the term pure/impure function?</div>
    <table>
        <tbody><tr><th>Pure Function</th><th>Impure Function</th></tr>
        <tr><td>Same input → same output</td><td>Same input → different outputs</td></tr>
        <tr><td>No side effects</td><td>Has side effects</td></tr>
        <tr><td><code>add(2, 3) → 5</code> always</td><td><code>getCurrentTime() → new Date()</code></td></tr>
    </tbody></table>

    <div class="code-block"><code>// PURE
function add(a: number, b: number) {
  return a + b; // always same output for same input
}

// IMPURE (uses external state)
function getCurrentTime() {
  return new Date(); // different output every call
}

let count = 0;
function nextValue() {
  return ++count; // different every call
}</code></div>

    <p><strong>Why this matters:</strong> Pure functions are safe to cache, memoize, parallelize. Impure functions require caution — they can break with caching.</p>
</div>

<div class="doubt">
    <div class="doubt-q">Q: Why would anyone use Impure Pipe? Use cases</div>

    <p><strong>Almost never.</strong> But sometimes needed when output depends on external state.</p>

    <h4>Use Case 1: timeAgo</h4>
    <p>Input (date) doesn't change, but output changes as time passes:</p>
    <div class="code-block"><code>@Pipe({ name: 'timeAgo', pure: false })
export class TimeAgoPipe {
  transform(date: Date): string {
    const diff = Date.now() - date.getTime();
    // "2 minutes ago", "3 minutes ago", ...
  }
}</code></div>

    <h4>Use Case 2: Locale-dependent formatting</h4>
    <p>Same input, but output depends on external state (language):</p>
    <div class="code-block"><code>@Pipe({ name: 'translate', pure: false })
export class TranslatePipe {
  transform(key: string): string {
    return this.i18n.translate(key); // depends on current lang
  }
}</code></div>

    <div class="mindmap">
        <strong>🧠 Easy Memory:</strong>
        <ul>
            <li>Pure Pipe: Output depends only on inputs</li>
            <li>Impure Pipe: Output depends on inputs + external state</li>
        </ul>
    </div>
</div>

<!-- ==================== FIX 3: MEMOIZATION ==================== -->
<h2>6. Fix #3: Memoization</h2>

<div class="concept">
    <p><strong>Cache results for multiple inputs.</strong> Pure pipe stores LAST result. Memoization stores MANY.</p>
</div>

<h3>Basic Pattern</h3>
<div class="code-block"><code>const cache = new Map&lt;number, number&gt;();

function calculateSquare(n: number) {
  if (cache.has(n)) {
    return cache.get(n)!; // instant return
  }
  const result = n * n;
  cache.set(n, result);
  return result;
}

// First call for 5: computes → caches
// Second call for 5: returns cached
// First call for 6: computes → caches</code></div>

<h3>Your Doubt: More on Memoization</h3>

<div class="doubt">
    <div class="doubt-q">Q: More use cases for memoization in Angular apps</div>
    <ul>
        <li><strong>Report generation</strong> — same filter combinations run repeatedly</li>
        <li><strong>Statistics</strong> — expensive calculations by date range</li>
        <li><strong>Search results</strong> — user types same query multiple times</li>
        <li><strong>Recursive calculations</strong> — Fibonacci, tax slabs, discounts</li>
        <li><strong>API calls</strong> — cache GET responses by URL</li>
        <li><strong>Data transformations</strong> — CSV → JSON conversion for same input</li>
    </ul>
</div>

<h3>Pure Pipe vs Memoization (Your Doubt Q7)</h3>

<table>
    <tbody><tr><th></th><th>Pure Pipe</th><th>Memoization</th></tr>
    <tr><td><strong>Stores</strong></td><td>LAST input/result only</td><td>MANY inputs/results</td></tr>
    <tr><td><strong>Memory</strong></td><td>Minimal (1 entry)</td><td>Grows with unique args</td></tr>
    <tr><td><strong>Best for</strong></td><td>Same input repeated</td><td>Different inputs but repeated</td></tr>
    <tr><td><strong>Cache invalidation</strong></td><td>Automatic (on input change)</td><td>You manage (Map.clear)</td></tr>
    <tr><td><strong>Where</strong></td><td>Templates</td><td>Any function</td></tr>
</tbody></table>

<div class="mindmap">
    <strong>🧠 Decision:</strong>
    <ul>
        <li>Template-based, single value stream → <strong>Pure Pipe</strong></li>
        <li>Called with many different args, want to cache all → <strong>Memoization</strong></li>
    </ul>
</div>

<!-- ==================== FIX 4: AVOID REPAINTS ==================== -->
<h2>7. Fix #4: Avoid Repaints/Reflows in Lifecycle Hooks</h2>

<div class="concept">
    <p><strong>Reflow:</strong> Browser recalculates page layout.</p>
    <p><strong>Repaint:</strong> Browser re-renders pixels.</p>
    <p>Both are SLOW. Don't force them on every CD cycle.</p>
</div>

<h3>Example 1: Auto-resizing Table (Your Doubt)</h3>
<div class="grid-2">
    <div class="bad">
        <div class="code-block"><code>ngAfterViewChecked() {
  resizeColumns();
}
// Runs many times per second
// Forces reflow every time</code></div>
    </div>
    <div class="good">
        <div class="code-block"><code>afterNextRender(() =&gt; {
  resizeColumns();
});
// Only when component renders next
// One-time cost</code></div>
    </div>
</div>

<h3>Example 2: Tooltip Positioning (Your Doubt)</h3>
<div class="grid-2">
    <div class="bad">
        <div class="code-block"><code>ngAfterViewChecked() {
  positionTooltip();
}
// Every CD cycle
// Reads getBoundingClientRect
// → forces reflow ❌</code></div>
    </div>
    <div class="good">
        <div class="code-block"><code>showTooltip.set(true);
afterNextRender(() =&gt; {
  positionTooltip();
});
// Only when tooltip appears</code></div>
    </div>
</div>

<h3>Operations That Force Reflow (Avoid in CD)</h3>
<ul>
    <li><code>element.offsetWidth</code>, <code>offsetHeight</code>, <code>offsetLeft</code>, <code>offsetTop</code></li>
    <li><code>element.clientWidth</code>, <code>clientHeight</code></li>
    <li><code>element.scrollWidth</code>, <code>scrollHeight</code>, <code>scrollTop</code></li>
    <li><code>element.getBoundingClientRect()</code></li>
    <li><code>getComputedStyle()</code></li>
    <li><code>window.innerHeight</code>, <code>innerWidth</code></li>
</ul>

<!-- ==================== ARCHITECT Q&A ==================== -->
<h2>🏗️ Architect-Level Q&amp;A</h2>

<div class="arch-question">
    <div class="qa-q">Q1: You have a data grid with 10,000 rows, each with a computed cell. How to architect?</div>
    <ol>
        <li><strong>Virtual scrolling</strong> — CDK VirtualScroll (only render visible rows)</li>
        <li><strong>OnPush</strong> on row components</li>
        <li><strong>Signals</strong> for row data (precise reactivity)</li>
        <li><strong>Pure pipes</strong> for cell computations</li>
        <li><strong>trackBy</strong> in @for/*ngFor</li>
        <li><strong>Move heavy calculations to Web Workers</strong> for truly big data</li>
        <li><strong>Server-side aggregation</strong> for statistics</li>
    </ol>
</div>

<div class="arch-question">
    <div class="qa-q">Q2 (Design): Complex financial calculation shared across 20 components. Where does it go?</div>
    <ul>
        <li><strong>Not in components:</strong> Duplicate work</li>
        <li><strong>Not in template functions:</strong> Runs every CD</li>
        <li><strong>Best: Memoized service method</strong> — one calculation, many callers</li>
        <li>Or <strong>signal computed()</strong> if depends on reactive state</li>
        <li>Or <strong>pure pipe</strong> if used in templates</li>
    </ul>

    <div class="code-block"><code>@Injectable({ providedIn: 'root' })
export class TaxService {
  private cache = new Map&lt;string, number&gt;();

  calculate(amount: number, region: string) {
    const key = \`\${amount}-\${region}\`;
    if (this.cache.has(key)) return this.cache.get(key)!;
    const result = /* heavy calc */;
    this.cache.set(key, result);
    return result;
  }
}</code></div>
</div>

<div class="arch-question">
    <div class="qa-q">Q3 (Diagnostic): Angular DevTools shows a CD cycle taking 500ms. How do you find the culprit?</div>
    <ol>
        <li>Click that CD bar → see per-component time</li>
        <li>Sort by duration → top offenders visible</li>
        <li>Click top component → see template vs lifecycle breakdown</li>
        <li>Template slow? Check for function calls, complex expressions, nested loops in template</li>
        <li>Lifecycle slow? Check <code>ngDoCheck</code>, <code>ngAfterViewChecked</code>, <code>ngOnChanges</code></li>
        <li>Chrome DevTools flame chart → see exact JS function</li>
    </ol>
</div>

<div class="arch-question">
    <div class="qa-q">Q4: Enterprise app has legacy code with heavy template functions everywhere. Migration strategy?</div>
    <ol>
        <li>Profile first — identify TOP 10 offenders</li>
        <li>Convert top offenders to pure pipes</li>
        <li>Convert stateful ones to memoized services</li>
        <li>Add ESLint rule: warn on function calls in templates</li>
        <li>Team training on why templates should be data-only</li>
    </ol>
</div>

<!-- ==================== COMMON MISCONCEPTIONS ==================== -->
<h2>⚠️ Common Misconceptions</h2>

<ul>
    <li>❌ "Pipes are always faster" — Impure pipes run every CD too</li>
    <li>❌ "Memoization caches forever" — Grows memory; needs eviction strategy</li>
    <li>❌ "Adding OnPush fixes slow templates" — Slow function still slow when it runs</li>
    <li>❌ "getBoundingClientRect is cheap" — Forces reflow, very expensive in loops</li>
    <li>❌ "Signals eliminate need for pipes" — Signals notify; pipes cache. Complementary.</li>
</ul>

<!-- ==================== ACTION ITEMS ==================== -->
<h2>📋 Action Items</h2>

<div class="action-items">
    <h3>For Architects</h3>
    <ul>
        <li>✅ Enforce virtual scrolling for lists &gt; 100 items</li>
        <li>✅ Ban template function calls (ESLint rule)</li>
        <li>✅ Establish memoization patterns for cross-cutting calculations</li>
        <li>✅ Web Workers strategy for CPU-heavy tasks</li>
        <li>✅ Regular profiling in sprint retrospectives</li>
    </ul>
</div>

<div class="action-items">
    <h3>For Developers</h3>
    <ul>
        <li>✅ Use pure pipes instead of template functions</li>
        <li>✅ Use Map/Set instead of nested loops for lookups</li>
        <li>✅ Move DOM reads to <code>afterNextRender</code></li>
        <li>✅ Avoid heavy work in <code>ngDoCheck</code>, <code>ngAfterViewChecked</code></li>
        <li>✅ Profile before optimizing</li>
        <li>✅ Use <code>trackBy</code> in @for loops</li>
    </ul>
</div>

<!-- ==================== INTERVIEW ==================== -->
<h2>🎯 Interview Questions</h2>

<div class="qa">
    <div class="qa-q">Q: Why is <code>{{ calculateSomething() }}</code> bad in templates?</div>
    <p>Runs on every change detection cycle, even if inputs didn't change. Use pure pipe or computed signal instead.</p>
</div>

<div class="qa">
    <div class="qa-q">Q: Difference between Pure Pipe and Memoization?</div>
    <p>Pure pipe caches only LAST result. Memoization caches multiple results by input. Pure pipe = template-friendly, memoization = general JS.</p>
</div>

<div class="qa">
    <div class="qa-q">Q: Why is O(n²) bad?</div>
    <p>For 1000 items, that's 1M operations. Even fast JS engines slow noticeably. Replace with Map/Set lookups (O(1) average).</p>
</div>

<div class="qa">
    <div class="qa-q">Q: How to identify slow computations?</div>
    <p>Angular DevTools profiler → click slow CD bar → see per-component template &amp; lifecycle time. Chrome DevTools flame chart for lower-level detail.</p>
</div>

<!-- ==================== ONE-LINER SUMMARY ==================== -->
<div class="summary">
    <h3>🎯 One-Line Summary (For Interviews)</h3>
    <p>Angular's change detection runs template expressions and lifecycle hooks synchronously on every cycle, so slow computations block the entire app. Optimize by fixing algorithms first (O(n²) → O(n) with Maps/Sets), then use pure pipes for template caching, memoization for multi-input caching, and avoid layout-forcing operations in lifecycle hooks.</p>
</div>

</div>`;
