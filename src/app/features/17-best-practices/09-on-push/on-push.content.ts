//- Markup lifted verbatim from 4 runtime-perf-onpush-signals.html.
export const HTML = `<div class="container">

<header>
    <h1>OnPush + Signals: 360° Deep Dive</h1>
    <p class="subtitle">The most important runtime performance concept. Multiple angles for deep understanding + tons of Q&amp;A.</p>
</header>

<!-- QUICK SUMMARY -->
<div class="summary">
    <h3>📌 Quick Summary</h3>
    <ol>
        <li><strong>OnPush</strong> = "check this component's subtree only when relevant to it changed"</li>
        <li><strong>Angular v22+</strong> — OnPush is the DEFAULT</li>
        <li><strong>Triggers CD for OnPush:</strong> Input reference changes, event fires in/below, signal read updates, markForCheck called</li>
        <li><strong>Signal</strong> = fine-grained, self-notifying state</li>
        <li><strong>OnPush + Signals</strong> = complementary. OnPush reduces scope. Signals precisely notify.</li>
        <li><strong>Biggest gotcha:</strong> Mutating objects (<code>user.name = 'X'</code>) — reference same → no update. Use immutable: <code>user = {...user, name: 'X'}</code></li>
    </ol>
</div>

<!-- ==================== VISUAL DIAGRAMS FROM ANGULAR OFFICIAL ==================== -->
<h2>📊 Visual Change Detection Scenarios (Angular Official)</h2>

<style>
.cd-diagram { background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: 8px; padding: 20px; margin: 15px 0; text-align: center; }
.cd-diagram svg { max-width: 100%; height: auto; }
.checked-legend { display: inline-block; padding: 4px 10px; background: #ec4899; color: white; border-radius: 3px; font-size: 0.85em; font-weight: 600; margin: 5px; }
.skipped-legend { display: inline-block; padding: 4px 10px; background: transparent; color: var(--text-primary); border: 2px solid var(--text-secondary); border-radius: 3px; font-size: 0.85em; font-weight: 600; margin: 5px; }
</style>

<div class="concept">
    <p><strong>Legend:</strong></p>
    <span class="checked-legend">Pink = Angular CHECKS this component</span>
    <span class="skipped-legend">White = Angular SKIPS this component</span>
</div>

<!-- SCENARIO A: Event in Eager component -->
<h3>Scenario A: Event handled by component with EAGER change detection</h3>

<div class="concept">
    <p>Angular runs CD on the entire component tree. But SKIPS descendant OnPush subtrees that haven't received new inputs. Event happened inside <code>ButtonComponent</code>.</p>

    <div class="cd-diagram">
        <svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg">
            <!-- Style definitions -->
            <defs>
                <style>
                    .checked { fill: #ec4899; stroke: #ec4899; }
                    .checked-text { fill: white; font-family: monospace; font-size: 11px; font-weight: bold; }
                    .skipped { fill: transparent; stroke: currentColor; stroke-width: 1.5; }
                    .skipped-text { fill: currentColor; font-family: monospace; font-size: 11px; }
                    .line { stroke: currentColor; stroke-width: 1; fill: none; }
                    .event-label { fill: #f59e0b; font-family: sans-serif; font-size: 12px; font-weight: bold; }
                </style>
            </defs>

            <!-- AppComponent (checked) -->
            <rect x="240" y="20" width="120" height="30" rx="3" class="checked"></rect>
            <text x="300" y="40" text-anchor="middle" class="checked-text">AppComponent</text>

            <!-- Lines to children -->
            <line x1="300" y1="50" x2="150" y2="90" class="line"></line>
            <line x1="300" y1="50" x2="300" y2="90" class="line"></line>
            <line x1="300" y1="50" x2="450" y2="90" class="line"></line>

            <!-- MainComponent (OnPush, SKIPPED - white) -->
            <rect x="90" y="90" width="140" height="30" rx="3" class="skipped"></rect>
            <text x="160" y="110" text-anchor="middle" class="skipped-text">MainComponent (OnPush)</text>

            <!-- HeaderComponent (checked) -->
            <rect x="240" y="90" width="120" height="30" rx="3" class="checked"></rect>
            <text x="300" y="110" text-anchor="middle" class="checked-text">HeaderComponent</text>

            <!-- Event marker -->
            <text x="475" y="107" class="event-label">⚡ Event</text>

            <!-- Lines from MainComponent -->
            <line x1="130" y1="120" x2="90" y2="160" class="line"></line>
            <line x1="190" y1="120" x2="230" y2="160" class="line"></line>

            <!-- Lines from HeaderComponent -->
            <line x1="270" y1="120" x2="230" y2="180" class="line"></line>
            <line x1="330" y1="120" x2="370" y2="180" class="line"></line>

            <!-- DetailsComponent (skipped - descendant of skipped OnPush) -->
            <rect x="20" y="160" width="140" height="30" rx="3" class="skipped"></rect>
            <text x="90" y="180" text-anchor="middle" class="skipped-text">DetailsComponent</text>

            <!-- LoginComponent (OnPush, skipped) -->
            <rect x="170" y="160" width="140" height="30" rx="3" class="skipped"></rect>
            <text x="240" y="180" text-anchor="middle" class="skipped-text">LoginComponent (OnPush)</text>

            <!-- ButtonComponent (checked - event here) -->
            <rect x="160" y="180" width="140" height="30" rx="3" class="checked"></rect>
            <text x="230" y="200" text-anchor="middle" class="checked-text">ButtonComponent</text>

            <!-- SearchComponent (checked) -->
            <rect x="310" y="180" width="140" height="30" rx="3" class="checked"></rect>
            <text x="380" y="200" text-anchor="middle" class="checked-text">SearchComponent</text>
        </svg>
    </div>

    <p><strong>Result:</strong> <code>MainComponent</code> and its descendants are SKIPPED (OnPush, no new inputs). All others are CHECKED.</p>
</div>

<!-- SCENARIO B: Event in OnPush component -->
<h3>Scenario B: Event handled by a component with OnPush</h3>

<div class="concept">
    <p>Event handled inside <code>MainComponent</code> (OnPush). Angular runs CD on the tree BUT ignores subtrees with OnPush root that didn't receive inputs and are OUTSIDE the event scope. <code>LoginComponent</code> subtree is skipped.</p>

    <div class="cd-diagram">
        <svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg">
            <!-- AppComponent (checked) -->
            <rect x="240" y="20" width="120" height="30" rx="3" class="checked"></rect>
            <text x="300" y="40" text-anchor="middle" class="checked-text">AppComponent</text>

            <!-- Lines -->
            <line x1="300" y1="50" x2="150" y2="90" class="line"></line>
            <line x1="300" y1="50" x2="450" y2="90" class="line"></line>

            <!-- HeaderComponent (checked) -->
            <rect x="90" y="90" width="120" height="30" rx="3" class="checked"></rect>
            <text x="150" y="110" text-anchor="middle" class="checked-text">HeaderComponent</text>

            <!-- MainComponent (checked - event here) -->
            <rect x="390" y="90" width="140" height="30" rx="3" class="checked"></rect>
            <text x="460" y="110" text-anchor="middle" class="checked-text">MainComponent (OnPush)</text>

            <!-- Event marker -->
            <text x="335" y="107" class="event-label">⚡ Event</text>

            <!-- Lines to MainComponent children -->
            <line x1="430" y1="120" x2="290" y2="180" class="line"></line>
            <line x1="460" y1="120" x2="460" y2="180" class="line"></line>
            <line x1="500" y1="120" x2="560" y2="180" class="line"></line>

            <!-- SearchComponent (checked) -->
            <rect x="220" y="180" width="140" height="30" rx="3" class="checked"></rect>
            <text x="290" y="200" text-anchor="middle" class="checked-text">SearchComponent</text>

            <!-- LoginComponent (OnPush - SKIPPED, outside event scope, no new inputs) -->
            <rect x="390" y="180" width="140" height="30" rx="3" class="skipped"></rect>
            <text x="460" y="200" text-anchor="middle" class="skipped-text">LoginComponent (OnPush)</text>

            <!-- ButtonComponent (checked) -->
            <rect x="490" y="220" width="120" height="30" rx="3" class="checked"></rect>
            <text x="550" y="240" text-anchor="middle" class="checked-text">ButtonComponent</text>

            <!-- Descendants of Login (skipped by extension) -->
            <line x1="460" y1="210" x2="410" y2="245" class="line"></line>
            <rect x="340" y="245" width="140" height="30" rx="3" class="skipped"></rect>
            <text x="410" y="265" text-anchor="middle" class="skipped-text">DetailsComponent</text>
        </svg>
    </div>

    <p><strong>Result:</strong> <code>LoginComponent</code> (OnPush) is skipped because it's OUTSIDE the event scope and didn't receive new inputs.</p>
</div>

<!-- SCENARIO C: Event in descendant of OnPush -->
<h3>Scenario C: Event handled by a descendant of an OnPush component</h3>

<div class="concept">
    <p>Event fires inside <code>LoginComponent</code> (which is OnPush). Angular checks the entire tree INCLUDING all ancestors up to root — because <code>LoginComponent</code> is part of <code>MainComponent</code>'s view.</p>

    <div class="cd-diagram">
        <svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg">
            <!-- AppComponent (checked) -->
            <rect x="240" y="20" width="120" height="30" rx="3" class="checked"></rect>
            <text x="300" y="40" text-anchor="middle" class="checked-text">AppComponent</text>

            <!-- Lines -->
            <line x1="300" y1="50" x2="150" y2="90" class="line"></line>
            <line x1="300" y1="50" x2="450" y2="90" class="line"></line>

            <!-- HeaderComponent (checked) -->
            <rect x="90" y="90" width="120" height="30" rx="3" class="checked"></rect>
            <text x="150" y="110" text-anchor="middle" class="checked-text">HeaderComponent</text>

            <!-- MainComponent (checked - ancestor of event) -->
            <rect x="390" y="90" width="140" height="30" rx="3" class="checked"></rect>
            <text x="460" y="110" text-anchor="middle" class="checked-text">MainComponent (OnPush)</text>

            <!-- Lines from MainComponent -->
            <line x1="430" y1="120" x2="290" y2="180" class="line"></line>
            <line x1="500" y1="120" x2="560" y2="180" class="line"></line>

            <!-- SearchComponent (checked) -->
            <rect x="220" y="180" width="140" height="30" rx="3" class="checked"></rect>
            <text x="290" y="200" text-anchor="middle" class="checked-text">SearchComponent</text>

            <!-- LoginComponent (checked - event source) -->
            <rect x="490" y="180" width="140" height="30" rx="3" class="checked"></rect>
            <text x="560" y="200" text-anchor="middle" class="checked-text">LoginComponent (OnPush)</text>

            <!-- Event -->
            <text x="425" y="197" class="event-label">⚡ Event</text>

            <!-- DetailsComponent (checked) -->
            <line x1="560" y1="210" x2="510" y2="245" class="line"></line>
            <rect x="440" y="245" width="140" height="30" rx="3" class="checked"></rect>
            <text x="510" y="265" text-anchor="middle" class="checked-text">DetailsComponent</text>
        </svg>
    </div>

    <p><strong>Result:</strong> ALL components checked. Event in <code>LoginComponent</code> propagates up to ancestors (MainComponent, AppComponent) because the event is part of their view hierarchy.</p>
</div>

<!-- SCENARIO D: New inputs to OnPush -->
<h3>Scenario D: New inputs to component with OnPush</h3>

<div class="concept">
    <p><code>AppComponent</code> passes a new input reference to <code>MainComponent</code> (OnPush). Only <code>MainComponent</code> gets checked. <code>LoginComponent</code> (OnPush) doesn't unless it also received new inputs.</p>

    <div class="cd-diagram">
        <svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg">
            <!-- AppComponent (checked) -->
            <rect x="240" y="20" width="120" height="30" rx="3" class="checked"></rect>
            <text x="300" y="40" text-anchor="middle" class="checked-text">AppComponent</text>

            <!-- "New input" label -->
            <text x="360" y="70" class="event-label">📥 New input →</text>

            <!-- Lines -->
            <line x1="300" y1="50" x2="150" y2="90" class="line"></line>
            <line x1="300" y1="50" x2="450" y2="90" class="line"></line>

            <!-- HeaderComponent (skipped - no relevant change) -->
            <rect x="90" y="90" width="120" height="30" rx="3" class="skipped"></rect>
            <text x="150" y="110" text-anchor="middle" class="skipped-text">HeaderComponent</text>

            <!-- MainComponent (checked - received new input) -->
            <rect x="390" y="90" width="140" height="30" rx="3" class="checked"></rect>
            <text x="460" y="110" text-anchor="middle" class="checked-text">MainComponent (OnPush)</text>

            <!-- Lines from MainComponent -->
            <line x1="430" y1="120" x2="290" y2="180" class="line"></line>
            <line x1="500" y1="120" x2="560" y2="180" class="line"></line>

            <!-- SearchComponent (skipped) -->
            <rect x="220" y="180" width="140" height="30" rx="3" class="skipped"></rect>
            <text x="290" y="200" text-anchor="middle" class="skipped-text">SearchComponent</text>

            <!-- LoginComponent (skipped - no new inputs to IT) -->
            <rect x="490" y="180" width="140" height="30" rx="3" class="skipped"></rect>
            <text x="560" y="200" text-anchor="middle" class="skipped-text">LoginComponent (OnPush)</text>

            <!-- DetailsComponent (skipped) -->
            <line x1="560" y1="210" x2="510" y2="245" class="line"></line>
            <rect x="440" y="245" width="140" height="30" rx="3" class="skipped"></rect>
            <text x="510" y="265" text-anchor="middle" class="skipped-text">DetailsComponent</text>
        </svg>
    </div>

    <p><strong>Result:</strong> Only <code>MainComponent</code> is checked. All other OnPush components (including <code>LoginComponent</code>) are skipped because they didn't receive new inputs.</p>
</div>

<div class="mindmap">
    <strong>🧠 Master Rule (across all 4 scenarios):</strong>
    <ul>
        <li>Angular walks tree top-down for CD</li>
        <li>OnPush subtree skipped UNLESS: new input reference, event fires inside, signal read updates, or markForCheck</li>
        <li>Events "bubble up" — ancestors of event source ALSO get checked</li>
        <li>Descendants of a checked OnPush component also checked (subtree processed)</li>
    </ul>
</div>

<!-- ==================== DEFAULT vs ONPUSH ==================== -->
<h2>1. Default vs OnPush (Foundation)</h2>

<h3>Default Strategy (Old)</h3>
<div class="tree-diagram">Event occurs
     ↓
Angular checks ENTIRE tree

App
├─ Header      ← check
├─ Menu        ← check
├─ Dashboard   ← check
└─ Profile     ← check
All 10,000 components checked ❌</div>

<h3>OnPush Strategy</h3>
<div class="code-block"><code>@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})</code></div>

<p>Now: <em>"If nothing relevant changed, skip this subtree."</em></p>

<div class="mindmap">
    <strong>🧠 One-line definition:</strong>
    OnPush = "only check this component when something RELEVANT to it changed"
</div>

<!-- ==================== WHEN ONPUSH CHECKS ==================== -->
<h2>2. When Does OnPush Actually Check? (4 Scenarios)</h2>

<table>
    <tbody><tr><th>Scenario</th><th>Angular Checks</th></tr>
    <tr>
        <td><strong>Event in Eager (Default) component</strong></td>
        <td>Entire tree, SKIPS unrelated OnPush subtrees</td>
    </tr>
    <tr>
        <td><strong>Event in OnPush component</strong></td>
        <td>Full tree, skips SIBLING OnPush subtrees</td>
    </tr>
    <tr>
        <td><strong>Event in CHILD of OnPush</strong></td>
        <td>Child + ALL ancestors up the tree</td>
    </tr>
    <tr>
        <td><strong>New input to OnPush (via template)</strong></td>
        <td>That component only</td>
    </tr>
</tbody></table>

<h3>Visual Example (Angular Official Scenarios)</h3>

<div class="concept">
    <h4>Scenario A: Event handled by component with EAGER strategy</h4>
    <div class="tree-diagram">AppComponent (Default)
├─ HeaderComponent (Default)
├─ MainComponent (OnPush) ← SKIPPED (no new inputs)
│  ├─ SearchComponent
│  └─ ButtonComponent
└─ LoginComponent (OnPush) ← Event happens here
   └─ DetailsComponent

Result: Angular checks
  - AppComponent, HeaderComponent
  - LoginComponent + DetailsComponent (event source + descendants)
  - Skips MainComponent subtree (OnPush, no reason to check)</div>
</div>

<div class="concept">
    <h4>Scenario B: Event handled inside an OnPush component</h4>
    <p>If event fires within OnPush component, that entire component + descendants + ancestors get checked. Other OnPush subtrees skipped.</p>
</div>

<div class="concept">
    <h4>Scenario C: Event in child of OnPush</h4>
    <p>Angular checks: the child + all ancestors up the tree (parent OnPush inclusive because event is part of parent's view).</p>
</div>

<div class="concept">
    <h4>Scenario D: New input to OnPush (via template binding)</h4>
    <div class="code-block"><code>&lt;main-component [data]="parentData"&gt;&lt;/main-component&gt;
&lt;!-- If parentData reference changes,
     MainComponent gets checked --&gt;</code></div>
</div>

<!-- ==================== HOW ONPUSH SKIPS ==================== -->
<h2>3. How OnPush Skips Subtrees (Under the Hood)</h2>

<div class="concept">
    <p>Every component has a <strong>dirty flag</strong>. During CD:</p>
    <ol>
        <li>Angular walks the tree top-down</li>
        <li>For each OnPush component: check if dirty (marked)</li>
        <li>If dirty: check the component AND continue into its children</li>
        <li>If NOT dirty: SKIP entire subtree (don't even walk into children)</li>
    </ol>

    <p><strong>Component gets dirty when:</strong></p>
    <ul>
        <li>Its <code>@Input</code> reference changes (via template binding)</li>
        <li>Event fires in it or descendants</li>
        <li>Signal it reads updates</li>
        <li>Explicit <code>markForCheck()</code> called</li>
        <li>Async pipe emits (internally calls markForCheck)</li>
    </ul>

    <div class="mindmap">
        <strong>🧠 Efficiency:</strong>
        With 10,000 components, only ~120 relevant ones typically get checked. Massive win.
    </div>
</div>

<!-- ==================== EDGE CASES ==================== -->
<h2>4. Edge Cases (Easy to Miss)</h2>

<h3>Edge Case 1: Manual @Input via @ViewChild</h3>
<div class="concept">
    <p>If you get a component ref via <code>@ViewChild</code> and set an @Input directly in TypeScript, Angular WON'T detect it.</p>

    <div class="grid-2">
        <div class="bad">
            <div class="code-block"><code>@ViewChild(Child) child!: Child;

save() {
  this.child.data = newData;
  // OnPush component won't update ❌
}</code></div>
        </div>
        <div class="good">
            <div class="code-block"><code>@ViewChild(Child) child!: Child;
private cdr = inject(ChangeDetectorRef);

save() {
  this.child.data = newData;
  this.child.cdr.markForCheck(); ✅
}</code></div>
        </div>
    </div>
</div>

<h3>Edge Case 2: Object Mutation (BIGGEST GOTCHA)</h3>
<div class="concept">
    <p>Angular compares input by reference. Mutating an object keeps the same reference → no update.</p>

    <div class="grid-2">
        <div class="bad">
            <div class="code-block"><code>this.user.name = 'John';
// OnPush sees: same reference
// No update ❌</code></div>
        </div>
        <div class="good">
            <div class="code-block"><code>this.user = {
  ...this.user,
  name: 'John'
};
// New reference
// Input changed
// Update ✅</code></div>
        </div>
    </div>

    <div class="flow-diagram">BAD (mutation):
this.user.name = 'John'
        ↓
Angular checks input:
  oldRef === newRef → TRUE
        ↓
Skip component ❌

GOOD (immutable):
this.user = { ...user, name: 'John' }
        ↓
Angular checks input:
  oldRef === newRef → FALSE
        ↓
Mark dirty → refresh ✅</div>
</div>

<!-- ==================== YOUR DOUBTS (Multiple Sub-Questions) ==================== -->
<h2>Your Doubts: 360° Deep Dive</h2>

<div class="doubt">
    <div class="doubt-q">Q1: OnPush deep dive — how it works, use cases, more details</div>

    <h4>How OnPush Actually Works (Sub-Question 1a)</h4>
    <p>Each component has a "views" LView structure with a <strong>dirty flag</strong>. Angular's CD walker:</p>
    <ol>
        <li>Starts at root</li>
        <li>For each child: is it OnPush AND not dirty? → skip entirely</li>
        <li>Otherwise: check bindings, run lifecycle, continue to children</li>
    </ol>

    <h4>Use Cases (Sub-Question 1b)</h4>
    <ul>
        <li><strong>Data grids</strong> — thousands of row components, only visible ones need updates</li>
        <li><strong>Widget dashboards</strong> — each widget independent, don't check on unrelated events</li>
        <li><strong>Immutable state stores</strong> — Redux/NgRx patterns naturally work with OnPush</li>
        <li><strong>Any component receiving observables</strong> — pair with AsyncPipe</li>
    </ul>

    <h4>Simple mental model (Sub-Question 1c)</h4>
    <p>Think of OnPush as a "please knock before entering" sign. Angular won't walk in unless someone actually knocked (input change, event, signal, markForCheck).</p>
</div>

<div class="doubt">
    <div class="doubt-q">Q2: How do Signals help performance?</div>

    <h4>Sub-Q 2a: The Basic Idea</h4>
    <p>A signal is a reactive value. When you <code>signal.set(x)</code>, Angular knows: "This exact signal changed. Only components that READ this signal need to re-render."</p>

    <h4>Sub-Q 2b: Fine-Grained Tracking</h4>
    <div class="code-block"><code>userName = signal('Alice');
userAge = signal(25);

// Template: {{ userName() }}

// Only userName changing affects this component
userName.set('Bob');  // ✅ CD scheduled
userAge.set(26);      // ✅ CD scheduled (also read)

// But if template only reads userName:
userAge.set(26);      // ⚠️ still triggers because
                      // signal tracking is component-level
                      // (in current Angular)</code></div>

    <h4>Sub-Q 2c: Why Signals Beat Traditional Change Detection</h4>
    <table>
        <tbody><tr><th>Before Signals</th><th>With Signals</th></tr>
        <tr><td>"Something changed. Check everything and diff."</td><td>"THIS signal changed. Refresh what reads it."</td></tr>
        <tr><td>Reactive from OUTSIDE (zone tells us)</td><td>Reactive from INSIDE (self-notify)</td></tr>
        <tr><td>Diffing = slow</td><td>Direct notification = fast</td></tr>
    </tbody></table>

    <h4>Sub-Q 2d: computed() saves work</h4>
    <div class="code-block"><code>total = computed(() =&gt; price() * qty());
// Runs only when price or qty changes
// Caches result</code></div>

    <h4>Sub-Q 2e: effect() replaces subscribe</h4>
    <div class="code-block"><code>effect(() =&gt; {
  console.log('Total is:', total());
});
// Runs when any read signal changes
// Auto-cleanup on component destroy</code></div>
</div>

<div class="doubt">
    <div class="doubt-q">Q3a: Signal and OnPush look the same to me — what's the difference?</div>

    <div class="grid-2">
        <div class="bad">
            <p><strong>OnPush WITHOUT signals:</strong></p>
            <div class="code-block"><code>user: User;

updateUser(u: User) {
  this.user = u;
  this.cdr.markForCheck();
  // Need explicit call ❌
}</code></div>
        </div>
        <div class="good">
            <p><strong>OnPush WITH signals:</strong></p>
            <div class="code-block"><code>user = signal&lt;User&gt;(null);

updateUser(u: User) {
  this.user.set(u);
  // Signal notifies automatically ✅
}</code></div>
        </div>
    </div>

    <h4>Sub-Q 3a-i: What OnPush gives you</h4>
    <ul>
        <li>Controls WHEN Angular checks</li>
        <li>Skips component subtrees</li>
        <li>Performance optimization</li>
    </ul>

    <h4>Sub-Q 3a-ii: What Signals give you</h4>
    <ul>
        <li>Controls WHAT changed</li>
        <li>Automatically notifies Angular</li>
        <li>Enables zoneless</li>
        <li>Fine-grained reactivity</li>
        <li>Auto-cleanup with effects</li>
    </ul>

    <h4>Sub-Q 3a-iii: Best combo</h4>
    <p><strong>OnPush + Signals = complementary</strong></p>
    <ul>
        <li>OnPush = "Don't check everything" (scope)</li>
        <li>Signals = "Know exactly what changed" (precision)</li>
    </ul>

    <div class="mindmap">
        <strong>🎯 Architect Summary:</strong>
        Signals reduce the amount of state Angular tracks and provide precise change notifications. OnPush reduces the number of components Angular checks. Using both = fewer components checked, precise updates.
    </div>
</div>

<div class="doubt">
    <div class="doubt-q">Q3b: OnPush without vs with signals</div>

    <div class="code-block"><code>// WITHOUT signals (imperative)
@Component({ changeDetection: OnPush })
export class UserProfile {
  @Input() user!: User;
  private cdr = inject(ChangeDetectorRef);

  updateName(name: string) {
    this.user = { ...this.user, name }; // must create new ref
    this.cdr.markForCheck(); // must call manually
  }
}

// WITH signals
@Component({ changeDetection: OnPush })
export class UserProfile {
  user = input.required&lt;User&gt;(); // signal-based input
  private newName = signal('');

  updateName(name: string) {
    this.newName.set(name); // signal handles everything
  }
}</code></div>
</div>

<div class="doubt">
    <div class="doubt-q">Q4: When to use markForCheck? Why in API response?</div>

    <p><strong>Use markForCheck when:</strong></p>
    <ul>
        <li>You subscribe to an observable (without AsyncPipe)</li>
        <li>You update state outside Angular's normal flow (setTimeout, 3rd-party events)</li>
        <li>You modify data via @ViewChild reference</li>
        <li>Your component uses OnPush and data changed from external source</li>
    </ul>

    <h4>Why in API responses?</h4>
    <div class="code-block"><code>@Component({ changeDetection: OnPush })
export class Users {
  users: User[] = [];
  private cdr = inject(ChangeDetectorRef);

  loadUsers() {
    this.http.get('/users').subscribe(users =&gt; {
      this.users = users;
      this.cdr.markForCheck(); // ← REQUIRED
      // Otherwise UI shows empty list forever
    });
  }
}</code></div>

    <p>The <code>.subscribe()</code> callback runs OUTSIDE any Angular event → OnPush doesn't know to check. <code>markForCheck</code> tells Angular "I updated something, please check on next cycle".</p>

    <p><strong>Better:</strong> Use AsyncPipe which calls markForCheck automatically:</p>
    <div class="code-block"><code>users$ = this.http.get&lt;User[]&gt;('/users');
// Template: *ngFor="let u of users$ | async"</code></div>
</div>

<div class="doubt">
    <div class="doubt-q">Q4b: Why use markForCheck() at all — what does it actually do?</div>

    <p>It's a method on <code>ChangeDetectorRef</code>. It tells Angular <em>"this component needs to be checked on the next CD cycle"</em> — even if it's OnPush and would normally be skipped.</p>

    <p>OnPush skips a component unless Angular sees a trigger (new input, event, signal). But some data changes happen <strong>outside Angular's awareness</strong> — so you flag the component manually.</p>

    <h4>When to use it — real scenarios</h4>
    <table>
        <tbody><tr><th>Scenario</th><th>Why markForCheck() is needed</th></tr>
        <tr><td>Manual <code>@Input</code> via <code>@ViewChild</code></td><td>Angular doesn't detect TS-level property changes</td></tr>
        <tr><td>Observable / RxJS subscription</td><td><code>.subscribe()</code> callback is outside Angular's CD awareness</td></tr>
        <tr><td><code>setTimeout</code> / <code>setInterval</code> callback</td><td>Async callback not tracked by signals or AsyncPipe</td></tr>
        <tr><td>WebSocket data push</td><td>External data arriving asynchronously</td></tr>
        <tr><td>Third-party library callback</td><td>Callback happens outside Angular's zone</td></tr>
    </tbody></table>

    <h4>1. Observable subscription (most common)</h4>
    <div class="code-block"><code>ngOnInit() {
  this.userService.getUser().subscribe(user =&gt; {
    this.user = user;
    this.cdr.markForCheck(); // ← tell Angular to check this component
  });
}</code></div>

    <h4>2. Manual @Input via @ViewChild</h4>
    <div class="code-block"><code>// parent component
this.childRef.someInput = 'new value';
this.childRef.changeDetectorRef.markForCheck(); // ← Angular won't auto-detect this</code></div>

    <h4>3. setTimeout</h4>
    <div class="code-block"><code>setTimeout(() =&gt; {
  this.title = 'Updated';
  this.cdr.markForCheck(); // ← needed if using OnPush
}, 1000);</code></div>
</div>

<div class="doubt">
    <div class="doubt-q">Q4c: But why for an input? Angular detects those, right?</div>

    <p>It does — <strong>as long as the input is set through a template binding</strong>.</p>

    <h4>Normal @Input via template binding — Angular DOES detect it ✅</h4>
    <div class="code-block"><code>&lt;!-- parent template --&gt;
&lt;child-component [user]="currentUser"&gt;&lt;/child-component&gt;</code></div>
    <p>Angular detects this and runs CD on the child — even with OnPush. No <code>markForCheck()</code> needed.</p>

    <h4>The ONE case where markForCheck() IS needed</h4>
    <p>When you bypass the template and set the <code>@Input</code> directly in TypeScript through <code>@ViewChild</code>:</p>
    <div class="code-block"><code>// parent component TypeScript
@ViewChild(ChildComponent) childRef!: ChildComponent;

ngAfterViewInit() {
  this.childRef.user = newUser; // ← set directly in TS, not via template
  // Angular has NO idea this changed on an OnPush child
  this.childRef.cdr.markForCheck(); // ← needed here
}</code></div>

    <h4>Why the difference?</h4>
    <table>
        <tbody><tr><th>Method</th><th>How Angular knows</th><th>CD triggered?</th></tr>
        <tr><td><code>[user]="currentUser"</code> in template</td><td>Angular controls the binding</td><td>✅ Auto</td></tr>
        <tr><td><code>this.childRef.user = x</code> in TypeScript</td><td>Angular has no hook here</td><td>❌ Manual needed</td></tr>
    </tbody></table>

    <div class="mindmap">
        <strong>🧠 TL;DR:</strong>
        <ul>
            <li>Normal <code>@Input</code> via template binding → Angular detects it automatically ✅</li>
            <li><code>@Input</code> set manually in TypeScript via <code>@ViewChild</code> → Angular is bypassed → need <code>markForCheck()</code> ⚠️</li>
        </ul>
    </div>
</div>

<div class="doubt">
    <div class="doubt-q">Q5: Explain subtrees</div>

    <p><strong>A subtree = a component + all its descendants.</strong></p>

    <div class="tree-diagram">        App
       / \\
      A   B  ← Subtree "B" = B + its children
     /   / \\
    C   D   E  ← Subtree "D" = just D
            |
            F</div>

    <p>If <strong>B is OnPush</strong> and nothing relevant changed, Angular <strong>skips B and all descendants</strong> (D, E, F) → an entire subtree skipped.</p>

    <p><strong>Why "subtree" matters:</strong> Efficiency scales exponentially. Skipping a subtree with 100 descendants = skipping 100 checks.</p>
</div>

<div class="doubt">
    <div class="doubt-q">Q6: OnPush object mutation gotcha — details</div>

    <h4>The trap</h4>
    <div class="code-block"><code>// Parent
this.child.user.name = 'John'; // mutate

// Child (OnPush)
@Input() user: User;
// Angular checks: oldRef === newRef?
// TRUE (both point to same object)
// Skip component ❌
// UI doesn't update</code></div>

    <h4>The fix — always create new references</h4>
    <div class="code-block"><code>// Objects
this.user = { ...this.user, name: 'John' };

// Arrays
this.items = [...this.items, newItem]; // add
this.items = this.items.filter(i =&gt; i.id !== 2); // remove
this.items = this.items.map(i =&gt; i.id === 2 ? {...i, name: 'X'} : i); // update

// Nested
this.state = {
  ...this.state,
  user: {
    ...this.state.user,
    address: { ...this.state.user.address, city: 'NYC' }
  }
};</code></div>

    <div class="mindmap">
        <strong>🧠 Golden Rule:</strong>
        With OnPush, treat all objects as IMMUTABLE. Every "change" = new reference.
    </div>
</div>

<div class="doubt">
    <div class="doubt-q">Q6b: Common OnPush mistakes and how to avoid</div>

    <ul>
        <li>❌ Mutating objects: <code>user.name = 'X'</code></li>
        <li>❌ Mutating arrays: <code>arr.push()</code>, <code>arr.sort()</code>, <code>arr.splice()</code></li>
        <li>❌ Updating @Input via ViewChild without markForCheck</li>
        <li>❌ Setting state in setTimeout without markForCheck</li>
        <li>❌ Async operations without AsyncPipe or markForCheck</li>
    </ul>

    <p><strong>How to keep in mind:</strong></p>
    <ol>
        <li>Prefer signals — no manual markForCheck needed</li>
        <li>Use AsyncPipe for observables</li>
        <li>Use spread <code>{...}</code>, <code>[...]</code> always</li>
        <li>ESLint rule: <code>no-param-reassign</code>, <code>immutable-data</code></li>
        <li>Use immer.js or ngrx-immer for deep updates</li>
    </ol>
</div>

<div class="doubt">
    <div class="doubt-q">Q8: Do I need OnPush in ALL components?</div>
    <p><strong>Yes, but Angular v22+ makes OnPush the DEFAULT for new components.</strong></p>
    <ul>
        <li>Set for all new components (default in v22+)</li>
        <li>Migrate old components incrementally</li>
        <li>Exception: Library components hosting arbitrary user components (leave Default)</li>
    </ul>
</div>

<!-- ==================== ARCHITECT Q&A ==================== -->
<h2>🏗️ Architect-Level Q&amp;A (Enterprise Design)</h2>

<div class="arch-question">
    <div class="qa-q">Q1: Enterprise app has 500 legacy components without OnPush. Migration plan?</div>
    <ol>
        <li>Enable v22 → OnPush becomes default for NEW components</li>
        <li>Profile TOP offenders (Angular DevTools)</li>
        <li>Focus on high-frequency-change components first (dashboards, grids)</li>
        <li>Add OnPush + fix mutation bugs revealed</li>
        <li>Use <code>provideCheckNoChangesConfig</code> to catch missed markForCheck</li>
        <li>Convert leaf components before parents (leaf → parent flow)</li>
    </ol>
</div>

<div class="arch-question">
    <div class="qa-q">Q2 (Design): State management with signals vs BehaviorSubject in an enterprise app?</div>

    <table>
        <tbody><tr><th></th><th>Signals</th><th>BehaviorSubject</th></tr>
        <tr><td>Change detection</td><td>Automatic in template</td><td>Need AsyncPipe or markForCheck</td></tr>
        <tr><td>Composition</td><td><code>computed()</code></td><td>RxJS operators</td></tr>
        <tr><td>Zoneless friendly</td><td>✅ Yes</td><td>⚠️ Needs AsyncPipe</td></tr>
        <tr><td>Async streams</td><td>Weaker (need effect + async)</td><td>Strong</td></tr>
        <tr><td>Learning curve</td><td>Simple</td><td>Steep (RxJS)</td></tr>
    </tbody></table>

    <p><strong>Recommendation:</strong> Signals for local UI state. Observables/BehaviorSubject for async streams. Bridge with <code>toSignal</code> and <code>toObservable</code>.</p>
</div>

<div class="arch-question">
    <div class="qa-q">Q3 (Design): Complex form with 100 fields — signals or reactive forms?</div>
    <ul>
        <li><strong>Structure:</strong> Reactive Forms (validation, groups, dynamic add/remove)</li>
        <li><strong>UI state:</strong> Signals (which section is expanded, which tab is active)</li>
        <li><strong>Bridge:</strong> <code>toSignal(form.valueChanges)</code></li>
        <li><strong>Performance:</strong> OnPush on section components, signal-based show/hide</li>
    </ul>
</div>

<div class="arch-question">
    <div class="qa-q">Q4 (Design): Micro-frontend architecture — OnPush + Signals across boundaries?</div>
    <ul>
        <li>Signals stay LOCAL to each MFE — don't share signal instances</li>
        <li>Cross-MFE state via events or shared service (BehaviorSubject/signal store)</li>
        <li>Each MFE handles its own OnPush strategy</li>
        <li>Bridge with <code>@Input</code> for shell → MFE state passing</li>
    </ul>
</div>

<div class="arch-question">
    <div class="qa-q">Q5 (Trade-off): OnPush pitfalls at scale?</div>
    <ul>
        <li>Missing markForCheck → invisible bugs (UI stops updating)</li>
        <li>Object mutation gotcha → hardest to spot</li>
        <li>Third-party components not OnPush-compatible → break assumptions</li>
        <li>Increased boilerplate WITHOUT signals</li>
        <li>Testing complexity — need to simulate exact triggers</li>
    </ul>
</div>

<div class="arch-question">
    <div class="qa-q">Q6 (Diagnostic): Component using OnPush + signals — UI doesn't update. Debug?</div>
    <ol>
        <li>Is the signal READ in the template? (must be called: <code>{{ mySignal() }}</code>)</li>
        <li>Is the signal being SET via .set() or .update()? (not mutated)</li>
        <li>Is the value a new reference for objects/arrays?</li>
        <li>Enable <code>provideCheckNoChangesConfig</code> — throws on missed notifications</li>
        <li>Angular DevTools → check if component is marked dirty when expected</li>
        <li>Chrome debugger → breakpoint on signal.set → verify called</li>
    </ol>
</div>

<div class="arch-question">
    <div class="qa-q">Q7 (Design): OnPush component with expensive @Input calculation — architecture?</div>
    <div class="code-block"><code>// BAD
@Input() rawData: any[];
get processedData() {
  return this.expensiveTransform(this.rawData);
  // Runs on every CD!
}

// GOOD - computed signal
rawData = input&lt;any[]&gt;();
processedData = computed(() =&gt; this.expensiveTransform(this.rawData()));
// Runs only when rawData changes</code></div>
</div>

<div class="arch-question">
    <div class="qa-q">Q8: Team has issues with "OnPush confusion" — how to make it simpler?</div>
    <ol>
        <li>Adopt signals — most confusion goes away</li>
        <li>Ban direct object mutation in team style guide</li>
        <li>Use ngxs/ngrx for centralized immutable state</li>
        <li>Prefer AsyncPipe over manual subscribes</li>
        <li>Code review checklist: "Any OnPush concerns in this PR?"</li>
    </ol>
</div>

<!-- ==================== INTERVIEW QUESTIONS (MANY) ==================== -->
<h2>🎯 Interview Questions (Lots of Angles)</h2>

<div class="qa">
    <div class="qa-q">Q1: What is OnPush change detection strategy?</div>
    <p>A CD strategy that instructs Angular to only run change detection on a component subtree when: input reference changes, an event fires in the component or its children, a signal read updates, or markForCheck is called explicitly.</p>
</div>

<div class="qa">
    <div class="qa-q">Q2: What is the biggest gotcha with OnPush?</div>
    <p>Object mutation. <code>user.name = 'X'</code> keeps the same reference. OnPush compares by reference → thinks nothing changed → skips update. Fix: create new object <code>user = {...user, name: 'X'}</code>.</p>
</div>

<div class="qa">
    <div class="qa-q">Q3: What is a signal in Angular?</div>
    <p>A reactive primitive that holds a value and notifies subscribers when it changes. Enables fine-grained reactivity. Angular tracks which signals are read where.</p>
</div>

<div class="qa">
    <div class="qa-q">Q4: OnPush vs Signals — do we need both?</div>
    <p>Yes — complementary. OnPush controls the SCOPE (which subtrees are checked). Signals control PRECISION (when to notify). Best combo.</p>
</div>

<div class="qa">
    <div class="qa-q">Q5: What is markForCheck?</div>
    <p>Tells Angular to check this component (and ancestors up to root) on the next CD cycle. Needed when state changes outside a component's normal trigger (subscribe, setTimeout, external event).</p>
</div>

<div class="qa">
    <div class="qa-q">Q6: markForCheck vs detectChanges — difference?</div>
    <table>
        <tbody><tr><th>markForCheck</th><th>detectChanges</th></tr>
        <tr><td>Marks dirty, waits for next CD cycle</td><td>Runs CD synchronously NOW</td></tr>
        <tr><td>Includes ancestors</td><td>Only this component + descendants</td></tr>
        <tr><td>Safe, preferred</td><td>Can cause ExpressionChangedError</td></tr>
    </tbody></table>
</div>

<div class="qa">
    <div class="qa-q">Q7: What is computed() signal?</div>
    <p>A derived signal calculated from other signals. Only recomputes when dependencies change. Automatically caches result.</p>
    <div class="code-block"><code>a = signal(1); b = signal(2);
sum = computed(() =&gt; a() + b()); // sum() = 3
a.set(5);
sum(); // 7 - recomputed only when a or b changes</code></div>
</div>

<div class="qa">
    <div class="qa-q">Q8: What is effect() in signals?</div>
    <p>Runs a side effect when read signals change. Auto-cleanup on component destroy. Similar to <code>subscribe</code> but for signals.</p>
</div>

<div class="qa">
    <div class="qa-q">Q9: How to convert Observable to Signal?</div>
    <p><code>toSignal(observable$)</code> — creates a signal that stays in sync with the observable. Handles subscription cleanup.</p>
</div>

<div class="qa">
    <div class="qa-q">Q10: When does OnPush component NOT get checked?</div>
    <ul>
        <li>Event in an unrelated component (sibling subtree, no input changes)</li>
        <li>Input reference unchanged (mutation only)</li>
        <li>Signals it reads didn't update</li>
        <li>No markForCheck called</li>
        <li>No AsyncPipe emission</li>
    </ul>
</div>

<div class="qa">
    <div class="qa-q">Q11: Can OnPush component detect object mutation?</div>
    <p>No. Angular compares by reference (<code>===</code>). Mutation keeps same reference. Angular skips the component.</p>
</div>

<div class="qa">
    <div class="qa-q">Q12: How OnPush + AsyncPipe work together?</div>
    <p>AsyncPipe calls <code>markForCheck</code> internally when observable emits. This marks OnPush component dirty → Angular checks on next cycle. Perfect pairing.</p>
</div>

<div class="qa">
    <div class="qa-q">Q13: Signal vs Observable — when to use what?</div>
    <table>
        <tbody><tr><th>Signal</th><th>Observable</th></tr>
        <tr><td>Local state, values you READ</td><td>Async streams, time-based</td></tr>
        <tr><td>Simple synchronous updates</td><td>Complex async chains</td></tr>
        <tr><td>Auto-tracking</td><td>Explicit subscribe</td></tr>
        <tr><td>Sync read anytime</td><td>Only in subscription callback</td></tr>
    </tbody></table>
</div>

<div class="qa">
    <div class="qa-q">Q14: What triggers OnPush component to re-render?</div>
    <ol>
        <li>Input reference change (via template binding, not manual assignment)</li>
        <li>Event fires in component or descendants</li>
        <li>Signal read in template updates</li>
        <li><code>markForCheck</code> called</li>
        <li>AsyncPipe emits new value</li>
    </ol>
</div>

<div class="qa">
    <div class="qa-q">Q15: Angular v22 default is OnPush — implications?</div>
    <p>New components auto-get OnPush. Old code migrating to v22 might see UI issues if it relied on Default CD to catch mutations. Must fix mutations or add markForCheck.</p>
</div>

<div class="qa">
    <div class="qa-q">Q16: What's the difference between OnPush and Zoneless?</div>
    <ul>
        <li><strong>OnPush</strong> = when CD runs, skip subtrees (component-level)</li>
        <li><strong>Zoneless</strong> = decide WHETHER CD runs at all (app-level)</li>
    </ul>
</div>

<div class="qa">
    <div class="qa-q">Q17: Immutable state — why does it matter with OnPush?</div>
    <p>OnPush uses reference equality. Immutable updates always create new references, guaranteeing Angular detects changes. Mutation breaks OnPush.</p>
</div>

<div class="qa">
    <div class="qa-q">Q18: How to test OnPush components?</div>
    <p>Trigger the CD manually with events/inputs. Use <code>fixture.detectChanges()</code> only after real triggers (signal set, input change, event dispatch). Prefer <code>fixture.whenStable()</code>.</p>
</div>

<div class="qa">
    <div class="qa-q">Q19: What happens if a parent is Default and child is OnPush?</div>
    <p>Parent gets checked every CD. Child (OnPush) gets skipped unless it received new input, event fired, signal read, or markForCheck. Perfectly valid pattern.</p>
</div>

<div class="qa">
    <div class="qa-q">Q20: Can you have OnPush parent with Default child?</div>
    <p>Yes, but child still needs parent to be checked first (OnPush parent skipped = child never reached). If parent gets checked, child (Default) checks every time.</p>
</div>

<!-- ==================== COMMON MISCONCEPTIONS ==================== -->
<h2>⚠️ Common Misconceptions</h2>

<ul>
    <li>❌ "OnPush automatically detects mutations" — No. It checks references.</li>
    <li>❌ "Signals replace OnPush" — No. Complementary.</li>
    <li>❌ "Signals eliminate need for immutability" — Partially. Signal internals track set(), but objects INSIDE signals still benefit from immutability.</li>
    <li>❌ "markForCheck runs CD immediately" — No, marks dirty; runs on NEXT cycle.</li>
    <li>❌ "OnPush = always faster" — Only if you have many components. Small apps see no benefit.</li>
    <li>❌ "AsyncPipe leaks memory" — No, it auto-unsubscribes on component destroy.</li>
    <li>❌ "Signals work only with OnPush" — Work with both. Bigger benefit with OnPush.</li>
</ul>

<!-- ==================== ACTION ITEMS ==================== -->
<h2>📋 Action Items</h2>

<div class="action-items">
    <h3>For Architects</h3>
    <ul>
        <li>✅ Signal-first strategy for all new components</li>
        <li>✅ OnPush by default (v22+ does this)</li>
        <li>✅ Immutable state patterns (ngrx, ngxs, immer)</li>
        <li>✅ Ban object mutation in code review</li>
        <li>✅ Team training: "reference equality" mental model</li>
        <li>✅ Migration plan: convert BehaviorSubject → signals gradually</li>
        <li>✅ Enable <code>provideCheckNoChangesConfig</code> in dev</li>
    </ul>
</div>

<div class="action-items">
    <h3>For Developers</h3>
    <ul>
        <li>✅ Always use spread <code>{...}</code>, <code>[...]</code> for updates</li>
        <li>✅ Prefer signals for local state</li>
        <li>✅ Use AsyncPipe over manual subscribe</li>
        <li>✅ Call markForCheck ONLY when you must (subscribe callbacks, timers)</li>
        <li>✅ Use computed() for derived values</li>
        <li>✅ Use effect() for side effects on signal changes</li>
        <li>✅ Test with real triggers (dispatch events, set signals) not detectChanges</li>
    </ul>
</div>

<!-- ==================== ONE-LINER SUMMARY ==================== -->
<div class="summary">
    <h3>🎯 One-Line Summary (For Interviews)</h3>
    <p>OnPush change detection skips checking a component subtree unless something relevant changes (input reference, event, signal read, or markForCheck). Signals provide fine-grained reactivity by auto-notifying Angular when specific state changes. Together, they minimize Angular's work: OnPush reduces the SCOPE of checks; signals provide the PRECISION of what changed. Combined with Zoneless, this is Angular's modern performance stack.</p>
</div>

</div>`;
