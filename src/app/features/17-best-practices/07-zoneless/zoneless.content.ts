//- Markup lifted verbatim from 2 runtime-perf-zoneless.html.
export const HTML = `<div class="container">

<header>
    <h1>Zoneless Angular</h1>
    <p class="subtitle">Angular v21+ default. Change detection driven by state, not by "something happened".</p>
</header>

<!-- QUICK SUMMARY -->
<div class="summary">
    <h3>📌 Quick Summary</h3>
    <ol>
        <li><strong>Zoneless = ZoneJS-free Angular.</strong> Removes ~30KB bundle + patching overhead.</li>
        <li><strong>Angular v21+</strong> — default (no setup needed).</li>
        <li><strong>Angular v20</strong> — add <code>provideZonelessChangeDetection()</code>.</li>
        <li><strong>Change detection triggers:</strong> Signals, ComponentRef.setInput, host/template listeners, AsyncPipe, markForCheck.</li>
        <li><strong>Benefits:</strong> Better performance, smaller bundle, cleaner stack traces, better ecosystem compatibility.</li>
    </ol>
</div>

<!-- ==================== WHY ==================== -->
<h2>1. Why Zoneless? (Problem It Solves)</h2>

<div class="concept">
    <div class="problem-tag">Problem with ZoneJS:</div>
    <ul>
        <li>ZoneJS <strong>can't know</strong> if application state actually changed</li>
        <li>It only knows "async task happened" → triggers CD anyway</li>
        <li>Adds ~30KB bundle + startup overhead</li>
        <li>Patches browser APIs — some (async/await) can't be patched → downleveled</li>
        <li>Stack traces harder to read</li>
        <li>Some libraries incompatible with monkey-patching</li>
    </ul>
</div>

<div class="grid-2">
    <div class="bad">
        <p><strong>ZoneJS way:</strong></p>
        <div class="code-block"><code>setTimeout(() =&gt; {
  console.log('hello');
}, 1000);

// No UI update, but ZoneJS still says:
// "Something happened → run CD"
// Unnecessary work ❌</code></div>
    </div>
    <div class="good">
        <p><strong>Zoneless way:</strong></p>
        <div class="code-block"><code>count = signal(0);

setTimeout(() =&gt; {
  count.set(1); // Signal notifies Angular
}, 1000);

// setTimeout: no CD
// count.set(): triggers CD ✅
// Only when STATE changes</code></div>
    </div>
</div>

<div class="mindmap">
    <strong>🧠 Real Difference:</strong>
    <table>
        <tbody><tr><th>ZoneJS</th><th>Zoneless</th></tr>
        <tr><td>Async finished → run CD</td><td>State changed → run CD</td></tr>
        <tr><td>Reactive to browser events</td><td>Reactive to your data</td></tr>
    </tbody></table>
</div>

<!-- ==================== HOW ZONELESS WORKS ==================== -->
<h2>2. What Triggers CD in Zoneless?</h2>

<div class="concept">
    <p>Angular listens for these <strong>explicit notifications</strong>:</p>

    <table>
        <tbody><tr><th>Trigger</th><th>Example</th></tr>
        <tr>
            <td><strong>Signal updates</strong> (read in template)</td>
            <td><code>count.set(10)</code></td>
        </tr>
        <tr>
            <td><strong>AsyncPipe</strong> (auto calls markForCheck)</td>
            <td><code>{{ data$ | async }}</code></td>
        </tr>
        <tr>
            <td><strong>Input changes</strong> (via template binding)</td>
            <td><code>&lt;child [data]="parentData()"&gt;</code></td>
        </tr>
        <tr>
            <td><strong>Host/template listeners</strong></td>
            <td><code>(click)</code>, <code>@HostListener</code></td>
        </tr>
        <tr>
            <td><strong>ComponentRef.setInput</strong></td>
            <td>Dynamic components</td>
        </tr>
        <tr>
            <td><strong>Manual markForCheck</strong></td>
            <td><code>cdr.markForCheck()</code></td>
        </tr>
        <tr>
            <td><strong>Attaching a dirty view</strong></td>
            <td>Attaching to ViewContainerRef</td>
        </tr>
    </tbody></table>
</div>

<!-- ==================== SETUP ==================== -->
<h2>3. Enabling Zoneless</h2>

<h3>Angular v21+ (Default)</h3>
<p>Nothing to do. Just verify <code>provideZoneChangeDetection</code> is NOT overriding.</p>

<h3>Angular v20 (Explicit)</h3>
<div class="code-block"><code>// Standalone
bootstrapApplication(MyApp, {
  providers: [provideZonelessChangeDetection()]
});

// NgModule
@NgModule({
  providers: [provideZonelessChangeDetection()]
})
export class AppModule {}</code></div>

<h3>Remove ZoneJS from Build</h3>
<ol>
    <li>Remove <code>zone.js</code> and <code>zone.js/testing</code> from <code>polyfills</code> in <code>angular.json</code></li>
    <li>If using <code>polyfills.ts</code>, remove <code>import 'zone.js'</code></li>
    <li><code>npm uninstall zone.js</code></li>
</ol>

<!-- ==================== REQUIREMENTS ==================== -->
<h2>4. Requirements for Zoneless Compatibility</h2>

<div class="concept">
    <h3>OnPush-Compatible Components (Recommended)</h3>
    <p>Not strictly required, but recommended. OnPush enforces the right notification patterns.</p>
    <p><strong>Exception:</strong> Library components that host user-provided components can't use OnPush (would break user's non-OnPush components).</p>
</div>

<div class="concept">
    <h3>Remove NgZone.onStable / onUnstable / isStable</h3>
    <p>These never emit in Zoneless mode.</p>

    <div class="grid-2">
        <div class="bad">
            <div class="code-block"><code>// Old (ZoneJS)
ngZone.onStable.subscribe(() =&gt; {
  measureLayout();
});</code></div>
        </div>
        <div class="good">
            <div class="code-block"><code>// New (Zoneless)
afterNextRender(() =&gt; {
  measureLayout();
});</code></div>
        </div>
    </div>
</div>

<div class="concept">
    <h3>NgZone.run / runOutsideAngular Still Work</h3>
    <p>Backward compatible. Don't remove them from libraries — they help apps still using ZoneJS.</p>
</div>

<div class="concept">
    <h3>Reactive Forms</h3>
    <p>Reactive form updates (<code>setValue</code>, <code>patchValue</code>, etc.) update form state and emit observables but <strong>do NOT auto-schedule CD in Zoneless</strong>.</p>

    <p><strong>Fix:</strong></p>
    <div class="code-block"><code>// Option 1: markForCheck when form value changes
this.form.valueChanges.subscribe(() =&gt; {
  this.cdr.markForCheck();
});

// Option 2: Bridge to signals
formValue = toSignal(this.form.valueChanges);</code></div>
</div>

<div class="concept">
    <h3>PendingTasks for SSR</h3>
    <p>SSR needs to know when app is "stable" to serialize. Without ZoneJS, use <code>PendingTasks</code>:</p>

    <div class="code-block"><code>const taskService = inject(PendingTasks);

// Simple usage
taskService.run(async () =&gt; {
  const result = await doAsyncWork();
  this.someState.set(result);
});

// Manual add/remove
const cleanup = taskService.add();
try {
  await doWork();
} finally {
  cleanup();
}

// RxJS helper
readonly state = someObservable.pipe(pendingUntilEvent());</code></div>
</div>

<!-- ==================== YOUR DOUBTS ==================== -->
<h2>Your Doubts</h2>

<div class="doubt">
    <div class="doubt-q">Q1: What triggers CD in Zoneless (more details)?</div>
    <p>Already covered in <strong>Section 2</strong> — 7 trigger types.</p>
    <p><strong>Key insight:</strong> Angular runs CD only when it's <em>explicitly told</em> something changed. This is why Signals are so powerful — they self-notify.</p>

    <h4>Related concept: How AsyncPipe helps</h4>
    <div class="code-block"><code>// AsyncPipe internally does:
users$.subscribe(value =&gt; {
  this.value = value;
  this.cdr.markForCheck(); // ← Angular knows to check
});
// On destroy: unsubscribe automatically</code></div>
</div>

<div class="doubt">
    <div class="doubt-q">Q2: Zone vs Zoneless — how they differ internally</div>

    <div class="flow-diagram">ZONE-BASED
--------------
setTimeout(fn) → ZoneJS patched setTimeout
                 ↓ runs fn
                 ↓ ZoneJS knows "task done"
                 ↓ signal to Angular scheduler
                 ↓ Angular runs CD

ZONELESS
--------------
setTimeout(fn) → normal browser setTimeout
                 ↓ runs fn (no ZoneJS)
                 ↓ if fn calls signal.set() OR
                    cdr.markForCheck() OR
                    triggers bound event
                 ↓ Angular scheduler notified
                 ↓ Angular runs CD

If fn does neither → NO CD (correct!)</div>

    <p><strong>ZoneJS internals:</strong> Wraps every async API (setTimeout, Promise, fetch, DOM events) at startup. When any wrapper fires, ZoneJS notifies subscribers → Angular's zone triggers CD.</p>

    <p><strong>Zoneless internals:</strong> Angular has a simple scheduler. When markForCheck-like APIs are called, scheduler queues a CD cycle for the next microtask. No browser API patching.</p>
</div>

<div class="doubt">
    <div class="doubt-q">Q3a: Old onStable/onUnstable/onMicrotaskEmpty vs Modern afterNextRender/afterEveryRender</div>

    <table>
        <tbody><tr><th>Old (ZoneJS)</th><th>Modern (Zoneless-safe)</th></tr>
        <tr><td><code>ngZone.onStable</code></td><td><code>afterNextRender()</code></td></tr>
        <tr><td><code>ngZone.onUnstable</code></td><td>(check pending tasks or signal state)</td></tr>
        <tr><td><code>ngZone.onMicrotaskEmpty</code></td><td><code>afterEveryRender()</code> or MutationObserver</td></tr>
        <tr><td><code>ngZone.isStable</code></td><td>Not directly — restructure code</td></tr>
    </tbody></table>

    <div class="mindmap">
        <strong>🧠 Why the change?</strong>
        Old APIs told you "Angular finished a cycle." Modern APIs tell you "DOM was just rendered" — more specific and framework-agnostic.
    </div>
</div>

<div class="doubt">
    <div class="doubt-q">Q3b: afterNextRender alone — more use cases, alternatives, why not ngAfterViewInit?</div>

    <h4>What is afterNextRender?</h4>
    <p>Runs a callback <strong>ONCE</strong> after the next render cycle. Runs only in the browser (skipped on server).</p>

    <div class="code-block"><code>import { Component, afterNextRender } from '@angular/core';

@Component({...})
export class MyCmp {
  constructor() {
    afterNextRender(() =&gt; {
      console.log('DOM is rendered!');
      this.measureElement();
    });
  }
}</code></div>

    <h4>Use Cases</h4>
    <ul>
        <li><strong>Third-party DOM libraries:</strong> Init Chart.js, Plotly after DOM ready</li>
        <li><strong>Focus management:</strong> Focus input after dynamic dialog opens</li>
        <li><strong>Measure element sizes:</strong> Read <code>getBoundingClientRect()</code></li>
        <li><strong>Scroll to element:</strong> After route change or content loads</li>
        <li><strong>Wait for browser paint:</strong> Before capturing screenshot with html2canvas</li>
    </ul>

    <h4>Alternatives</h4>
    <table>
        <tbody><tr><th>API</th><th>When It Runs</th><th>Use For</th></tr>
        <tr><td><code>afterNextRender</code></td><td>ONCE after next render</td><td>One-time DOM measurement/init</td></tr>
        <tr><td><code>afterEveryRender</code></td><td>After EVERY render</td><td>Continuous position tracking</td></tr>
        <tr><td><code>ngOnInit</code></td><td>After input bindings (before render)</td><td>Setup subscriptions, data init</td></tr>
        <tr><td><code>ngAfterViewInit</code></td><td>Once, after initial view init</td><td>ViewChild access (initial only)</td></tr>
        <tr><td><code>MutationObserver</code></td><td>When specific DOM changes</td><td>Watch external DOM manipulation</td></tr>
    </tbody></table>
</div>

<div class="doubt">
    <div class="doubt-q">Q3c: afterNextRender vs ngAfterViewInit — key difference</div>

    <table>
        <tbody><tr><th>ngAfterViewInit</th><th>afterNextRender</th></tr>
        <tr><td>Called ONCE after component's view is initialized</td><td>Can be scheduled anytime (constructor, effect, event)</td></tr>
        <tr><td>Only for INITIAL view</td><td>Works for ANY future render</td></tr>
        <tr><td>Sync with lifecycle</td><td>Async — schedules for next render</td></tr>
        <tr><td>Runs on server too (SSR)</td><td>Skipped on server</td></tr>
    </tbody></table>

    <h4>Example 1: Static Input Focus</h4>
    <p>Input already exists in template → <code>ngAfterViewInit</code> works perfectly:</p>
    <div class="code-block"><code>@Component({ template: \`&lt;input #inp&gt;\` })
export class Form {
  @ViewChild('inp') inp!: ElementRef;

  ngAfterViewInit() {
    this.inp.nativeElement.focus(); // ✅ Fine
  }
}</code></div>

    <h4>Example 2: Dynamic Dialog Focus (afterNextRender needed)</h4>
    <div class="problem-tag">Problem:</div>
    <p>Dialog opens on button click. When it opens, need to focus input inside. ngAfterViewInit already fired (component was created earlier).</p>

    <div class="code-block"><code>@Component({...})
export class Dialog {
  isOpen = signal(false);

  open() {
    this.isOpen.set(true);
    // Dialog content will render on next cycle
    afterNextRender(() =&gt; {
      // NOW dialog input exists in DOM
      document.querySelector&lt;HTMLElement&gt;('#dialogInput')?.focus();
    });
  }
}</code></div>

    <div class="mindmap">
        <strong>🧠 Rule:</strong>
        <ul>
            <li><strong>Static content, initial render only</strong> → ngAfterViewInit</li>
            <li><strong>Dynamic content, any render time</strong> → afterNextRender</li>
        </ul>
    </div>
</div>

<!-- ==================== TESTING ==================== -->
<h2>5. Testing &amp; Debugging Zoneless</h2>

<div class="concept">
    <h3>TestBed Setup</h3>
    <div class="code-block"><code>TestBed.configureTestingModule({
  providers: [provideZonelessChangeDetection()]
});

const fixture = TestBed.createComponent(MyComponent);
await fixture.whenStable(); // Prefer over detectChanges()</code></div>

    <p><strong>Best practice:</strong> Use <code>whenStable()</code> not <code>detectChanges()</code> — mimics production behavior.</p>
</div>

<div class="concept">
    <h3>Debug: Detect Missed Notifications</h3>
    <p>Use <code>provideCheckNoChangesConfig</code> to catch bindings updated without notification:</p>
    <div class="code-block"><code>provideCheckNoChangesConfig({
  exhaustive: true,
  interval: 100 // check every 100ms
})</code></div>
    <p>Throws <code>ExpressionChangedAfterItHasBeenCheckedError</code> if state changed without markForCheck.</p>
</div>

<!-- ==================== BENEFITS ==================== -->
<h2>6. Benefits</h2>

<table>
    <tbody><tr><th>Benefit</th><th>Impact</th></tr>
    <tr><td><strong>Performance</strong></td><td>Fewer unnecessary CD cycles (100 events → maybe 5 CDs)</td></tr>
    <tr><td><strong>Bundle size</strong></td><td>~30KB smaller (no zone.js)</td></tr>
    <tr><td><strong>Startup time</strong></td><td>No monkey-patching → faster boot</td></tr>
    <tr><td><strong>Core Web Vitals</strong></td><td>Better LCP, FID due to smaller bundle</td></tr>
    <tr><td><strong>Debugging</strong></td><td>Cleaner stack traces (no zone wrappers)</td></tr>
    <tr><td><strong>Ecosystem</strong></td><td>Better compat with modern APIs (async/await native)</td></tr>
</tbody></table>

<!-- ==================== ARCHITECT Q&A ==================== -->
<h2>🏗️ Architect-Level Q&amp;A</h2>

<div class="arch-question">
    <div class="qa-q">Q1: Migrating a v14 app to Zoneless — biggest risks and how to mitigate?</div>
    <p><strong>Risks:</strong></p>
    <ul>
        <li>3rd-party libs relying on ZoneJS (Angular Material older versions, ng2-charts)</li>
        <li>Reactive forms not triggering CD without ZoneJS</li>
        <li>Templates using inline functions expecting CD every tick</li>
        <li>Manual subscribes not calling markForCheck</li>
    </ul>
    <p><strong>Mitigation:</strong></p>
    <ol>
        <li>Update all Angular ecosystem libs first</li>
        <li>Adopt signals in phases (per feature)</li>
        <li>Bridge reactive forms via <code>toSignal(form.valueChanges)</code></li>
        <li>ESLint rule: ban <code>.subscribe()</code> in components</li>
        <li>Enable <code>provideCheckNoChangesConfig</code> in dev to catch bugs</li>
    </ol>
</div>

<div class="arch-question">
    <div class="qa-q">Q2 (Trade-off): When NOT to go Zoneless?</div>
    <ul>
        <li>You're a library author — can't force zoneless on consumers</li>
        <li>Heavy AngularJS hybrid (uses ZoneJS bridge)</li>
        <li>Team unfamiliar with signals — will introduce missed-update bugs</li>
        <li>App with many 3rd-party integrations that depend on zone patching</li>
    </ul>
</div>

<div class="arch-question">
    <div class="qa-q">Q3 (Design): SSR + Zoneless — how do you handle async operations that must complete before render?</div>
    <p>Use <code>PendingTasks</code> service:</p>
    <div class="code-block"><code>const taskService = inject(PendingTasks);

// Route resolver
resolve() {
  return taskService.run(async () =&gt; {
    return await this.api.getUser();
  });
}</code></div>
    <p>Angular delays serialization until all pending tasks complete.</p>
</div>

<div class="arch-question">
    <div class="qa-q">Q4: Enterprise library — how do you design components to work in BOTH zone-based and zoneless apps?</div>
    <ol>
        <li>Use OnPush (unless hosting arbitrary user components)</li>
        <li>Always call <code>markForCheck</code> on state changes</li>
        <li>Prefer signals for internal state</li>
        <li>Use AsyncPipe for observables in templates</li>
        <li>Keep <code>NgZone.runOutsideAngular</code> for polling/animations (backward compat)</li>
        <li>Test in both modes: <code>provideZonelessChangeDetection()</code> in some tests, ZoneJS in others</li>
    </ol>
</div>

<!-- ==================== COMMON MISTAKES ==================== -->
<h2>❌ Common Mistakes</h2>

<ul>
    <li>❌ Assuming <code>.subscribe()</code> triggers CD in zoneless — it doesn't unless you call markForCheck</li>
    <li>❌ Using <code>ngZone.isStable</code> as a condition — always true in zoneless</li>
    <li>❌ Removing <code>NgZone.runOutsideAngular</code> from libraries — hurts ZoneJS consumers</li>
    <li>❌ Forgetting reactive form bridging — form updates without markForCheck won't refresh UI</li>
    <li>❌ Using <code>fixture.detectChanges()</code> in zoneless tests — bypasses zoneless behavior check</li>
    <li>❌ Direct DOM state changes assuming CD picks them up (never worked, but zoneless makes it obvious)</li>
</ul>

<!-- ==================== ACTION ITEMS ==================== -->
<h2>📋 Action Items</h2>

<div class="action-items">
    <h3>For Architects</h3>
    <ul>
        <li>✅ Audit 3rd-party dependencies for Zoneless compatibility</li>
        <li>✅ Migration plan by feature module</li>
        <li>✅ Add <code>provideCheckNoChangesConfig</code> in dev builds</li>
        <li>✅ Define signal patterns for team</li>
        <li>✅ Document reactive forms bridging patterns</li>
    </ul>
</div>

<div class="action-items">
    <h3>For Developers</h3>
    <ul>
        <li>✅ Use signals for new components</li>
        <li>✅ Use AsyncPipe over manual subscribe</li>
        <li>✅ Call <code>markForCheck</code> after subscribe if you MUST subscribe</li>
        <li>✅ Bridge reactive forms with <code>toSignal</code></li>
        <li>✅ Use <code>afterNextRender</code> instead of <code>onStable</code></li>
        <li>✅ Test with <code>whenStable()</code> not <code>detectChanges()</code></li>
    </ul>
</div>

<!-- ==================== INTERVIEW ==================== -->
<h2>🎯 Interview Questions</h2>

<div class="qa">
    <div class="qa-q">Q: What is Zoneless mode in Angular?</div>
    <p>Zoneless removes the ZoneJS dependency. Change detection is driven by explicit notifications (signals, markForCheck, AsyncPipe, template events) instead of async task interception. Default in Angular v21+.</p>
</div>

<div class="qa">
    <div class="qa-q">Q: What are the requirements for Zoneless compatibility?</div>
    <ol>
        <li>Components must notify Angular of state changes (markForCheck / signals / AsyncPipe)</li>
        <li>Remove NgZone.onStable / onUnstable / isStable usage</li>
        <li>Bridge Reactive Forms via markForCheck or signals</li>
        <li>Use PendingTasks for SSR async work</li>
    </ol>
</div>

<div class="qa">
    <div class="qa-q">Q: In Zoneless, what happens if I update state without markForCheck?</div>
    <p>UI doesn't refresh. Angular doesn't know state changed. In debug mode with <code>provideCheckNoChangesConfig</code>, throws <code>ExpressionChangedAfterItHasBeenCheckedError</code>.</p>
</div>

<div class="qa">
    <div class="qa-q">Q: Do I need OnPush for Zoneless?</div>
    <p>Not strictly required, but strongly recommended. Default components still need notifications — OnPush enforces good habits.</p>
</div>

<!-- ==================== ONE-LINER SUMMARY ==================== -->
<div class="summary">
    <h3>🎯 One-Line Summary (For Interviews)</h3>
    <p>Zoneless Angular replaces ZoneJS-based "async task detected → run CD" with explicit "state changed → run CD" — driven by signals, AsyncPipe, template events, and markForCheck — resulting in smaller bundles, better performance, and cleaner debugging.</p>
</div>

</div>`;
