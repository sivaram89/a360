//- Markup lifted verbatim from 1 runtime-perf-common.html.
export const HTML = `<div class="container">

<header>
    <h1>Runtime Performance: Common Hub</h1>
    <p class="subtitle">Overview + Zone Pollution + Chrome DevTools Profiling. Common summary + architect questions across ALL 5 runtime topics.</p>
</header>

<div class="summary">
    <h3>📌 File Structure (4 Total Files)</h3>
    <ol>
        <li><strong>This file:</strong> Overview + Zone Pollution + Chrome DevTools + Common summary + Cross-topic architect Q&amp;A</li>
        <li><code>runtime-perf-zoneless.html</code> — Zoneless deep dive</li>
        <li><code>runtime-perf-slow-computation.html</code> — Slow computations + pipes + memoization</li>
        <li><code>runtime-perf-onpush-signals.html</code> — OnPush + Signals (most important, 360° depth)</li>
    </ol>
</div>

<!-- ==================== CROSS-TOPIC QUICK SUMMARY ==================== -->
<h2>📌 Cross-Topic Quick Summary (All 5 Runtime Topics)</h2>

<div class="summary">
    <h3>🎯 Key Concepts to Remember Across All Topics</h3>
    <ol>
        <li><strong>Runtime perf = Change Detection optimization.</strong> Angular checks components for changes → updates DOM.</li>
        <li><strong>ZoneJS</strong> (old) = "Something happened → check everything" (over-eager)</li>
        <li><strong>Zoneless</strong> (new, v21+ default) = "State changed → check only what needs checking"</li>
        <li><strong>Signals</strong> = fine-grained state notifications ("this signal changed" → precise CD)</li>
        <li><strong>OnPush</strong> (v22+ default) = skip subtree unless inputs/events/signals notify</li>
        <li><strong>Slow computations</strong> = template functions or lifecycle hooks that run every CD cycle</li>
        <li><strong>Zone Pollution</strong> = 3rd party libs triggering CD unnecessarily → <code>runOutsideAngular</code></li>
        <li><strong>Angular DevTools</strong> profiler = find slow components; <strong>Chrome DevTools Angular track</strong> = visualize CD cycles</li>
    </ol>
</div>

<div class="summary">
    <h3>🧠 Mental Model: 4 Layers of Optimization</h3>
    <div class="flow-diagram">Layer 1: Zoneless          → Eliminate ZoneJS overhead
       ↓
Layer 2: Zone Pollution    → Reduce CD FREQUENCY (fewer cycles start)
       ↓
Layer 3: OnPush            → Reduce CD SCOPE (skip subtrees)
       ↓
Layer 4: Signals           → PRECISE updates (only what changed)
       ↓
Bonus:   Slow Computation  → Speed up what still runs</div>
</div>

<!-- ==================== TOPIC 1: OVERVIEW ==================== -->
<h2>1. Overview: What Angular Optimizes</h2>

<div class="concept">
    <h3>Big Picture</h3>
    <p>Angular's biggest runtime cost is <strong>Change Detection (CD)</strong>. On every triggering event:</p>
    <ul>
        <li>Button click</li>
        <li>HTTP response</li>
        <li>Timer (setTimeout)</li>
        <li>Signal update</li>
        <li>User event</li>
    </ul>
    <p>Angular checks components: <em>"Did any data change? If yes, update DOM."</em></p>

    <div class="mindmap">
        <strong>🎯 Angular's Optimization Philosophy:</strong>
        Reduce unnecessary change detection (zoneless, OnPush, avoid zone pollution) + speed up computations (pipes, memoization) + profile with DevTools to find bottlenecks.
    </div>
</div>

<h3>Your Doubts</h3>

<div class="doubt">
    <div class="doubt-q">Q1: Without Zone, how does Zoneless work?</div>
    <p><strong>ZoneJS way:</strong> Async task finished → run CD</p>
    <p><strong>Zoneless way:</strong> State changed → run CD</p>

    <div class="code-block"><code>// ZoneJS
setTimeout(() =&gt; {
  this.count++;
}, 1000);
// ZoneJS intercepts setTimeout, tells Angular "something happened" → CD runs

// Zoneless
count = signal(0);
setTimeout(() =&gt; {
  count.set(1);
}, 1000);
// setTimeout does NOT trigger CD
// count.set(1) → Signal notifies Angular directly → CD runs</code></div>

    <p><strong>Angular listens to explicit notifications:</strong></p>
    <ul>
        <li>Signals: <code>count.set(10)</code></li>
        <li>Inputs (via template binding)</li>
        <li>Events (bound host/template listeners)</li>
        <li>AsyncPipe</li>
        <li>Manual: <code>cdr.markForCheck()</code></li>
    </ul>
</div>

<div class="doubt">
    <div class="doubt-q">Q2: What does "JavaScript uses mutable data structures" mean?</div>
    <p><strong>Mutable = changeable.</strong> You can modify an object/array's contents WITHOUT replacing it. The reference (memory address) stays the same, but internal values change.</p>

    <div class="code-block"><code>// Object - mutable
const user = { name: "Alice", age: 25 };
user.age = 26;   // changed in place, same reference
console.log(user); // { name: "Alice", age: 26 }

// Array - mutable
const nums = [1, 2, 3];
nums.push(4);    // modifies same array
console.log(nums); // [1, 2, 3, 4]</code></div>

    <p><strong>Why this matters for Angular:</strong> With OnPush, Angular checks input reference. If you mutate <code>user.age</code>, reference is same → Angular thinks nothing changed → no update. You must create a new object: <code>{ ...user, age: 26 }</code>.</p>
</div>

<!-- ==================== TOPIC 2: ZONE POLLUTION ==================== -->
<h2>2. Zone Pollution</h2>

<div class="concept">
    <div class="problem-tag">Problem:</div>
    <p>Third-party libraries (charts, timers, event listeners) run code inside Angular's zone → trigger CD even when your app data didn't change. In DevTools: rapid repeated bars from <code>setTimeout</code>, <code>setInterval</code>, event handlers.</p>

    <div class="solution-tag">Solution:</div>
    <p><code>runOutsideAngular()</code> — tells Angular "don't trigger CD after this code runs".</p>
</div>

<h3>Basic Usage</h3>
<div class="code-block"><code>import { Component, NgZone, OnInit, inject } from '@angular/core';

@Component({...})
class AppComponent implements OnInit {
  private ngZone = inject(NgZone);

  ngOnInit() {
    // Polling won't trigger CD every 500ms
    this.ngZone.runOutsideAngular(() =&gt; {
      setInterval(pollForUpdates, 500);
    });
  }
}</code></div>

<h3>3rd-Party Chart Library Example</h3>
<div class="code-block"><code>import * as Plotly from 'plotly.js-dist-min';

@Component({...})
class AppComponent {
  private ngZone = inject(NgZone);
  plotlyClick = output&lt;Plotly.PlotMouseEvent&gt;();

  ngOnInit() {
    // Initialize chart OUTSIDE Angular zone
    this.ngZone.runOutsideAngular(() =&gt; {
      this.createPlotly();
    });
  }

  private async createPlotly() {
    const plotly = await Plotly.newPlot('chart', data);

    plotly.on('plotly_click', (event) =&gt; {
      // Handler runs OUTSIDE zone (initialization was outside)
      // Need to re-enter for UI updates!
      this.ngZone.run(() =&gt; {
        this.plotlyClick.emit(event); // Now CD runs
      });
    });
  }
}</code></div>

<div class="concept">
    <h3>Common Use Cases</h3>
    <ul>
        <li><strong>Chart libraries:</strong> Plotly, Chart.js, D3</li>
        <li><strong>Map libraries:</strong> Google Maps, Leaflet, Mapbox</li>
        <li><strong>Polling:</strong> setInterval for updates</li>
        <li><strong>Animation loops:</strong> requestAnimationFrame</li>
        <li><strong>Third-party WebSockets</strong> with event handlers</li>
    </ul>
</div>

<h3>Your Doubt</h3>

<div class="doubt">
    <div class="doubt-q">Q: If I use OnPush, why do I care about Zone Pollution?</div>
    <p><strong>Because OnPush does NOT stop CD from starting. It only reduces how much Angular checks AFTER CD starts.</strong></p>

    <div class="flow-diagram">setInterval(() =&gt; { console.log('polling'); }, 1000);

With ZoneJS + OnPush:
  Every 1s: ZoneJS sees async task
             ↓
             Triggers CD cycle
             ↓
             OnPush skips some subtrees
             (but CD already started!)

With runOutsideAngular:
  Every 1s: setInterval runs
             ↓
             NO CD cycle at all ✅</div>

    <div class="mindmap">
        <strong>🧠 They're NOT competitors:</strong>
        <ul>
            <li><strong>Zone Pollution fix</strong> → reduce CD FREQUENCY</li>
            <li><strong>OnPush</strong> → reduce CD SCOPE (skip subtrees)</li>
            <li><strong>Signals</strong> → precise updates</li>
            <li><strong>Zoneless</strong> → eliminate ZoneJS entirely</li>
        </ul>
    </div>
</div>

<div class="action-items">
    <h3>📋 Zone Pollution Action Items</h3>
    <ul>
        <li>✅ Wrap 3rd-party library init in <code>runOutsideAngular</code></li>
        <li>✅ Re-enter zone with <code>ngZone.run()</code> when UI must update</li>
        <li>✅ Use <code>NgZone.isInAngularZone()</code> to debug</li>
        <li>✅ Move polling/setInterval outside zone</li>
        <li>⚠️ Remember: If you go zoneless later, this pattern still works (backwards compatible)</li>
    </ul>
</div>

<!-- ==================== TOPIC 3: DEV TOOLS PROFILING ==================== -->
<h2>3. Chrome DevTools Profiling</h2>

<div class="pending-banner">
    ⏳ PENDING — TO BE COVERED LATER
</div>

<h3>Your Doubt (Kept for Reference)</h3>
<div class="doubt">
    <div class="doubt-q">enableProfiling() vs 'angular' extension in Chrome</div>
    <p><strong>Quick answer:</strong></p>
    <ul>
        <li><code>enableProfiling()</code> — Angular's built-in profiling API. Adds Angular-specific data to Chrome's Performance panel (blue = TS, purple = templates, green = triggers). Use in dev mode: <code>ng.enableProfiling()</code> in console OR <code>enableProfiling()</code> from <code>@angular/core</code> in bootstrap.</li>
        <li><strong>Angular DevTools Chrome extension</strong> — Standalone browser extension with component tree inspector and profiler. Shows CD cycles and per-component time.</li>
    </ul>
    <p><em>Detailed coverage pending — will be added in a dedicated dev tools guide.</em></p>
</div>

<!-- ==================== ARCHITECT LEVEL Q&A (CROSS-TOPIC) ==================== -->
<h2>🏗️ Architect-Level Q&amp;A (Cross-Topic Enterprise Design)</h2>

<div class="arch-question">
    <div class="qa-q">Q1 (Design): You're leading a legacy Angular v14 app with 500+ components. How do you plan migration to Zoneless?</div>
    <ol>
        <li><strong>Audit first:</strong> Run Angular DevTools profiler to find worst change detection cycles</li>
        <li><strong>Adopt signals gradually:</strong> Start with new components. Wrap high-churn state (@Input) in signals</li>
        <li><strong>Convert to OnPush:</strong> Component by component. Test with <code>provideCheckNoChangesConfig</code> in debug mode</li>
        <li><strong>Fix zone pollution:</strong> Wrap all 3rd-party libs (charts, maps) in <code>runOutsideAngular</code></li>
        <li><strong>Add AsyncPipe:</strong> Replace manual <code>subscribe → this.data = x</code> patterns</li>
        <li><strong>Reactive Forms:</strong> Bridge via <code>markForCheck</code> or signals</li>
        <li><strong>Turn on Zoneless:</strong> Test in TestBed first. Enable <code>provideZonelessChangeDetection</code></li>
        <li><strong>Remove zone.js:</strong> Only after all tests pass; monitor for missed CD in production</li>
    </ol>
</div>

<div class="arch-question">
    <div class="qa-q">Q2 (Design): Your enterprise dashboard has 30 real-time widgets updating every second. How do you architect this for performance?</div>
    <ul>
        <li><strong>Use signals</strong> for widget data — precise, no wasted CD</li>
        <li><strong>OnPush</strong> on every widget — skip untouched ones</li>
        <li><strong>Group updates:</strong> Batch signal updates via <code>untracked</code> for related fields</li>
        <li><strong>Virtual scroll</strong> if grid is large (CDK VirtualScroll)</li>
        <li><strong>Debounce/throttle</strong> high-frequency events (chart resize, mouse move)</li>
        <li><strong>Web Workers</strong> for heavy calculations off main thread</li>
        <li><strong>runOutsideAngular</strong> for chart animations / WebSocket ticks that don't affect UI</li>
    </ul>
</div>

<div class="arch-question">
    <div class="qa-q">Q3 (Design): App has 3rd-party components mixed with your OnPush components. Mixed rendering issues. How to architect?</div>
    <ul>
        <li><strong>Wrap 3rd-party in adapter component</strong> — expose only clean signals/inputs</li>
        <li><strong>Boundary CD strategy:</strong> Adapter uses Default (to safely host any child), YOU use OnPush around it</li>
        <li><strong>Explicit markForCheck</strong> when the 3rd-party emits updates you need to react to</li>
        <li><strong>Isolate zone pollution:</strong> If library pollutes zone, wrap only the polluting parts in <code>runOutsideAngular</code></li>
    </ul>
</div>

<div class="arch-question">
    <div class="qa-q">Q4 (Diagnostic): Users complain app "feels slow" but no specific action. Where to start?</div>
    <ol>
        <li><strong>Angular DevTools profiler</strong> → record 5 seconds of interaction</li>
        <li>Look at CD cycles frequency: are they too frequent? (zone pollution)</li>
        <li>Look at CD cycle duration: any cycle &gt; 16ms? (slow computation)</li>
        <li>Click a slow bar → identify culprit component</li>
        <li>Chrome DevTools Angular track → see CD flame chart</li>
        <li>Check for infinite CD cycles (multiple sync passes)</li>
        <li>Test with <code>enableProfiling()</code> for detailed events</li>
    </ol>
</div>

<div class="arch-question">
    <div class="qa-q">Q5 (Design): Multi-team app, 20 developers, mixed skill levels. How to enforce runtime performance best practices?</div>
    <ul>
        <li><strong>Enforce OnPush by default</strong> — via ESLint rules or code review checklist</li>
        <li><strong>Ban .subscribe() in components</strong> for state updates → use AsyncPipe/signals</li>
        <li><strong>Signals as state contract</strong> — mandate signals for all @Input/@Output</li>
        <li><strong>Central "unsafe patterns" doc</strong> — document mutations, direct object modification anti-patterns</li>
        <li><strong>Automated perf CI:</strong> Bundle size checks + Lighthouse budgets</li>
        <li><strong>Code review rubric:</strong> Include CD impact per PR</li>
    </ul>
</div>

<div class="arch-question">
    <div class="qa-q">Q6 (Trade-off): When would you AVOID going Zoneless?</div>
    <ul>
        <li><strong>Old app with many 3rd-party libs</strong> that rely on ZoneJS patching</li>
        <li><strong>Team unfamiliar with signals</strong> — will introduce bugs (missed markForCheck)</li>
        <li><strong>Library authors</strong> — your library components can't force zoneless on consumers</li>
        <li><strong>Reactive Forms heavy app</strong> — reactive forms need manual bridging in zoneless</li>
        <li><strong>Legacy code with template functions</strong> — often depend on frequent CD to update</li>
    </ul>
</div>

<div class="arch-question">
    <div class="qa-q">Q7 (Understanding): OnPush, Zoneless, Signals — do we need all three?</div>
    <table>
        <tbody><tr><th>Feature</th><th>Purpose</th><th>Level of Impact</th></tr>
        <tr><td><strong>OnPush</strong></td><td>Skip subtrees (scope)</td><td>Component-level</td></tr>
        <tr><td><strong>Signals</strong></td><td>Fine-grained "what changed" notifications</td><td>State-level</td></tr>
        <tr><td><strong>Zoneless</strong></td><td>Eliminate over-eager scheduling</td><td>App-level</td></tr>
    </tbody></table>
    <p><strong>They're complementary. Best combo:</strong> Signals + OnPush + Zoneless = fewest checks, precise updates, no ZoneJS overhead.</p>
</div>

<!-- ==================== COMMON MISCONCEPTIONS ==================== -->
<h2>⚠️ Common Misconceptions (All Topics)</h2>

<table>
    <tbody><tr><th>Misconception</th><th>Truth</th></tr>
    <tr><td>"OnPush stops all change detection"</td><td>No — it only skips subtrees. CD still runs.</td></tr>
    <tr><td>"Zoneless = no change detection"</td><td>No — CD still runs, but only when notified (not on every async task).</td></tr>
    <tr><td>"Signals replace OnPush"</td><td>No — they're complementary. Signals notify precisely; OnPush skips subtrees.</td></tr>
    <tr><td>"runOutsideAngular is only for polling"</td><td>No — any 3rd-party lib with timers, listeners, animations benefits.</td></tr>
    <tr><td>"OnPush = performance always"</td><td>No — if you forget markForCheck on updates, UI won't refresh.</td></tr>
    <tr><td>"Zone Pollution is fixed by OnPush"</td><td>No — OnPush reduces scope; zone pollution reduces CD frequency itself.</td></tr>
    <tr><td>"AsyncPipe is slow"</td><td>No — it's optimized. Uses markForCheck internally. Better than manual subscribe.</td></tr>
    <tr><td>"Object mutation works with OnPush if I use markForCheck"</td><td>Yes, but bad practice. Prefer immutable updates for predictability.</td></tr>
</tbody></table>

<!-- ==================== COMMON MISTAKES ==================== -->
<h2>❌ Common Mistakes</h2>

<ul>
    <li>❌ Mutating <code>@Input</code> objects (<code>this.user.name = 'X'</code>) with OnPush — no update</li>
    <li>❌ Calling functions in templates (<code>{{ compute() }}</code>) → runs every CD cycle</li>
    <li>❌ Heavy work in <code>ngDoCheck</code>, <code>ngAfterViewChecked</code> → blocks all CD</li>
    <li>❌ Subscribing in components without unsubscribing → memory leaks + wrong CD</li>
    <li>❌ Not using OnPush because "it's complex" — Angular v22+ makes it default</li>
    <li>❌ Ignoring zone pollution warnings in profiler</li>
    <li>❌ Using <code>fixture.detectChanges()</code> in tests instead of <code>whenStable()</code></li>
    <li>❌ Direct DOM manipulation with <code>querySelector</code> — bypasses Angular, hard to test</li>
</ul>

<!-- ==================== ACTION ITEMS ==================== -->
<h2>📋 Action Items</h2>

<div class="action-items">
    <h3>For Architects</h3>
    <ul>
        <li>✅ Set OnPush as team default (via ESLint or CLI schematic)</li>
        <li>✅ Define signal-based state contracts for all shared services</li>
        <li>✅ Migrate to Zoneless (v21+) — plan quarterly</li>
        <li>✅ Enforce <code>runOutsideAngular</code> pattern for 3rd-party wrapping</li>
        <li>✅ Add performance budgets to CI (bundle size, LCP)</li>
        <li>✅ Regular Angular DevTools profiling sessions (monthly)</li>
        <li>✅ Document "unsafe patterns" wiki for team</li>
        <li>✅ Train team on <code>markForCheck</code> triggers</li>
    </ul>
</div>

<div class="action-items">
    <h3>For Developers</h3>
    <ul>
        <li>✅ Use OnPush on every new component</li>
        <li>✅ Prefer signals over BehaviorSubject for local state</li>
        <li>✅ Use AsyncPipe over manual <code>.subscribe()</code></li>
        <li>✅ Immutable object updates: <code>{ ...obj, field: newVal }</code></li>
        <li>✅ Wrap 3rd-party lib init in <code>runOutsideAngular</code></li>
        <li>✅ Profile before optimizing — use Angular DevTools</li>
        <li>✅ Move heavy computations to pure pipes or memoization</li>
        <li>✅ Avoid function calls in templates</li>
    </ul>
</div>

<!-- ==================== INTERVIEW QUESTIONS ==================== -->
<h2>🎯 Interview Questions (Cross-Topic)</h2>

<div class="qa">
    <div class="qa-q">Q: What triggers change detection in Angular?</div>
    <p><strong>With ZoneJS:</strong> Any async task — setTimeout, Promise, fetch, event handlers, XHR.</p>
    <p><strong>Zoneless:</strong> Signal updates, ComponentRef.setInput, host/template listeners, AsyncPipe, ChangeDetectorRef.markForCheck, attaching a marked-dirty view.</p>
</div>

<div class="qa">
    <div class="qa-q">Q: OnPush vs Default — when Angular checks the component?</div>
    <ul>
        <li><strong>Default:</strong> Every CD cycle from any trigger</li>
        <li><strong>OnPush:</strong> Only when — input reference changes, event fires in it/descendants, signals it reads change, or markForCheck is called</li>
    </ul>
</div>

<div class="qa">
    <div class="qa-q">Q: What is Zone Pollution and how do you fix it?</div>
    <p>Third-party libs (setInterval, chart libs) trigger CD unnecessarily via ZoneJS. Fix with <code>runOutsideAngular</code>. Re-enter zone with <code>ngZone.run()</code> only when UI must update.</p>
</div>

<div class="qa">
    <div class="qa-q">Q: Difference between AsyncPipe and manual subscribe?</div>
    <p><strong>AsyncPipe:</strong> Auto-subscribe/unsubscribe, calls <code>markForCheck</code> on emissions (works with OnPush), handles component destruction.</p>
    <p><strong>Manual subscribe:</strong> You handle everything → memory leaks, must call <code>markForCheck</code> yourself in OnPush, more code.</p>
</div>

<div class="qa">
    <div class="qa-q">Q: How to avoid ExpressionChangedAfterItHasBeenCheckedError?</div>
    <p>Don't update state DURING change detection. If necessary, wrap in <code>Promise.resolve().then(() =&gt; ...)</code> or use <code>afterNextRender</code> to defer to next cycle. Signals help by decoupling notification from evaluation timing.</p>
</div>

<!-- ==================== ONE-LINER SUMMARY ==================== -->
<div class="summary">
    <h3>🎯 One-Line Summary (For Interviews)</h3>
    <p>Angular runtime performance is about minimizing change detection cost. Use <strong>Zoneless</strong> to eliminate over-eager triggers, <strong>OnPush</strong> to skip untouched subtrees, <strong>Signals</strong> for fine-grained precise updates, <strong>runOutsideAngular</strong> to prevent zone pollution from third-party libraries, and <strong>pure pipes/memoization</strong> to speed up expensive computations. Always profile with Angular DevTools before optimizing.</p>
</div>

</div>`;
