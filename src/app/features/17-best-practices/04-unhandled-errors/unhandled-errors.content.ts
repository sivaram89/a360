//- Markup lifted verbatim from angular-error-handling-summary.html.
export const HTML = `<div class="container">

<header>
    <h1>Angular Unhandled Errors: Quick Guide</h1>
    <p class="subtitle">Simple, practical error handling. When Angular handles, when you do. ErrorHandler setup, try/catch rules.</p>
</header>

<!-- OVERALL CONCEPTS -->
<div class="summary">
    <h3>📌 Overall Concepts (In a Few Lines)</h3>
    <p><strong>Core Principle:</strong> Angular follows an <strong>ownership-based error handling model</strong>.</p>
    <ul>
        <li><strong>You call it → You handle it</strong> (services, subscriptions, awaits) using try/catch or catchError</li>
        <li><strong>Angular calls it → Angular catches it</strong> (constructors, lifecycle hooks, templates, AsyncPipe) and forwards to <code>ErrorHandler</code></li>
        <li><strong>ErrorHandler is for LOGGING, not user messages</strong> — it's a smoke detector, not a firefighter</li>
        <li><strong>Global listeners</strong> (<code>provideBrowserGlobalErrorListeners()</code>) = last-resort safety net for anything else that escapes</li>
        <li><strong>Async errors</strong> need special handling — try/catch doesn't work with observables/promises</li>
    </ul>
</div>

<!-- ACTION ITEMS - as user requested, right after summary -->
<div class="action-items">
    <h3>📋 Action Items — What To Do In Your Projects</h3>
    <ul>
        <li>✅ Put try/catch or catchError/error-callback <strong>right at the risky operation</strong> (API calls, parsing, storage) — this is YOUR responsibility, not Angular's</li>
        <li>✅ Set up a <strong>custom ErrorHandler early</strong> in every project — wire it to Sentry/Datadog/analytics, NOT user-facing messages</li>
        <li>✅ Keep <code>provideBrowserGlobalErrorListeners()</code> in app config (CLI adds by default — don't remove unless replacing with custom)</li>
        <li>✅ Don't disable TestBed's error rethrowing — you'll hide real bugs in tests</li>
        <li>✅ Distinguish error types:
            <ul>
                <li><strong>Recoverable</strong> (API failed, bad input) → handle locally, show message, maybe retry</li>
                <li><strong>Unexpected/fatal</strong> (corrupted state, framework failure) → let it flow to ErrorHandler for logging</li>
            </ul>
        </li>
    </ul>
</div>

<!-- CORE CONCEPT: TWO WORLDS -->
<h2>1. Core Concept: Two Worlds of Execution</h2>

<div class="concept">
    <p>Every piece of code lives in one of two worlds:</p>

    <table>
        <tbody><tr>
            <th>World</th>
            <th>Examples</th>
            <th>Who Handles Errors?</th>
        </tr>
        <tr>
            <td><strong>Angular-owned</strong></td>
            <td>constructor, ngOnInit, ngAfterViewInit, template expressions <code>{{ }}</code>, <code>| async</code></td>
            <td>Angular catches → forwards to <code>ErrorHandler</code></td>
        </tr>
        <tr>
            <td><strong>Developer-owned</strong></td>
            <td><code>service.method()</code>, <code>subscribe()</code>, <code>await</code>, event handlers</td>
            <td>YOU handle with try/catch or catchError</td>
        </tr>
    </tbody></table>

    <p><strong>Mental Model:</strong> Angular can wrap its own calls internally like this:</p>
    <div class="code-block"><code>try {
  yourCode();  // ngOnInit, template, etc.
} catch(e) {
  errorHandler.handleError(e);
}</code></div>
    <p>But it has no way to wrap YOUR calls (button clicks, service methods).</p>
</div>

<!-- ASYNC ERRORS -->
<h2>2. Async Errors (The Tricky Part)</h2>

<div class="concept">
    <div class="problem-tag">Common Mistake:</div>
    <p>Developers assume try/catch catches async errors. It DOESN'T for promises/observables.</p>

    <div class="bad">
        <div class="code-block"><code>// ❌ try/catch does NOT catch subscribe errors
try {
  this.http.get('/api/data').subscribe(data =&gt; this.data = data);
} catch (e) {
  // NEVER runs on HTTP failure
}</code></div>
    </div>

    <div class="good">
        <div class="code-block"><code>// ✅ Handle in subscribe error callback
this.http.get('/api/data').subscribe({
  next: data =&gt; this.data = data,
  error: err =&gt; this.handleError(err)
});

// ✅ Or use catchError operator
this.http.get('/api/data').pipe(
  catchError(err =&gt; {
    this.toast.error('Unable to load');
    return EMPTY;
  })
).subscribe();</code></div>
    </div>

    <h3>The 3 Async Patterns</h3>
    <table>
        <tbody><tr>
            <th>Pattern</th>
            <th>How Errors Reach You</th>
        </tr>
        <tr>
            <td><code>subscribe()</code> directly</td>
            <td>YOU handle via error callback / catchError</td>
        </tr>
        <tr>
            <td><code>| async</code> pipe in template</td>
            <td>Angular auto-forwards to <code>ErrorHandler</code> (owns the subscription)</td>
        </tr>
        <tr>
            <td><code>resource()</code> (Signals-based)</td>
            <td>Error becomes STATE — check <code>status()</code> and <code>error()</code></td>
        </tr>
    </tbody></table>
</div>

<!-- ERROR LAYERS DIAGRAM -->
<h2>3. Three Layers of Error Handling</h2>

<div class="concept">
    <div class="layer-diagram">Layer 1: Your try/catch / catchError     ← Best, most specific
    ↓ (if not caught)
Layer 2: Angular's ErrorHandler          ← Logs unexpected errors
    ↓ (if not caught)
Layer 3: Global listeners (window)       ← Absolute last resort
    (provideBrowserGlobalErrorListeners)</div>

    <p>Each layer is a safety net catching what the previous missed.</p>
</div>

<!-- ERROR HANDLER SETUP -->
<h2>4. ErrorHandler — Setup &amp; Use</h2>

<div class="concept">
    <h3>What if you don't create a custom one?</h3>
    <p>Angular has a default ErrorHandler → logs to console only. No email alerts, no Sentry, no user tracking.</p>

    <h3>How to Create &amp; Register</h3>
    <div class="code-block"><code>// 1. Create your custom handler
import { ErrorHandler, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AnalyticsService } from './analytics.service';

export class GlobalErrorHandler implements ErrorHandler {
  private analytics = inject(AnalyticsService);
  private router = inject(Router);

  handleError(error: any) {
    const url = this.router.url;
    const message = error?.message ?? 'unknown';

    // Log to Sentry / Datadog / analytics
    this.analytics.trackEvent({
      eventName: 'exception',
      description: \`Screen: \${url} | \${message}\`
    });

    console.error('GlobalErrorHandler:', error);
  }
}

// 2. Register in app config
bootstrapApplication(AppComponent, {
  providers: [
    { provide: ErrorHandler, useClass: GlobalErrorHandler }
  ]
});</code></div>

    <h3>How Angular Uses It (Automatic)</h3>
    <p>Angular calls <code>handleError()</code> automatically when framework-caught errors occur:</p>
    <div class="code-block"><code>// If ngOnInit throws → Angular catches → calls handleError()
ngOnInit() {
  throw new Error('Boom');
}</code></div>

    <h3>Can You Call It Manually? (Rare)</h3>
    <div class="code-block"><code>constructor(private errorHandler: ErrorHandler) {}

save() {
  try {
    this.service.save();
  } catch (error) {
    this.errorHandler.handleError(error); // Manually forward
  }
}</code></div>
</div>

<!-- GLOBAL BROWSER LISTENERS -->
<h2>5. provideBrowserGlobalErrorListeners() — Last Resort</h2>

<div class="concept">
    <p><strong>Purpose:</strong> Catches errors that escape Angular entirely — like errors inside <code>setTimeout</code>, unhandled promise rejections, or errors from 3rd-party scripts.</p>

    <div class="code-block"><code>bootstrapApplication(AppComponent, {
  providers: [
    provideBrowserGlobalErrorListeners(), // ← Adds window 'error' + 'unhandledrejection' listeners
    { provide: ErrorHandler, useClass: GlobalErrorHandler }
  ]
});</code></div>

    <p><strong>Flow:</strong></p>
    <div class="layer-diagram">Angular Error → ErrorHandler
Browser Global Error (setTimeout, promise reject, 3rd party)
    ↓
provideBrowserGlobalErrorListeners()
    ↓
ErrorHandler (same one!)</div>

    <p><strong>Rules:</strong></p>
    <ul>
        <li>✅ Angular CLI adds this by default in new projects</li>
        <li>✅ Keep it unless you have custom listeners replacing it</li>
        <li>✅ Both Angular AND browser-global errors funnel to the SAME <code>ErrorHandler</code></li>
    </ul>
</div>

<!-- TRY CATCH RULES -->
<h2>6. When to Use try/catch (Your Doubt #1)</h2>

<div class="concept">
    <h3>✅ USE try/catch for:</h3>
    <ul>
        <li><strong>Unpredictable operations:</strong> JSON parsing, external calls, browser APIs</li>
        <li><strong>Things outside your control:</strong> localStorage, file reads, 3rd-party libraries</li>
    </ul>

    <div class="code-block"><code>// ✅ Parsing that could fail
try {
  const data = JSON.parse(rawString);
} catch (e) {
  console.error('Invalid JSON', e);
}

// ✅ localStorage that could throw (full/disabled)
try {
  localStorage.setItem('key', value);
} catch (e) {
  // handle gracefully
}</code></div>

    <h3>❌ DON'T USE try/catch for:</h3>
    <ul>
        <li><strong>Regular logic</strong> that shouldn't fail — hides bugs</li>
        <li><strong>Async HTTP calls</strong> — try/catch doesn't catch subscribe errors</li>
        <li><strong>Every method "just in case"</strong> — trap you should avoid</li>
    </ul>

    <div class="code-block"><code>// ❌ Unnecessary — math can't throw
try {
  this.total = this.price * this.quantity;
} catch (e) { }

// ❌ Wrong — try/catch does NOT catch async errors
try {
  this.http.get('/api').subscribe(data =&gt; this.data = data);
} catch (e) { } // never runs</code></div>

    <p><strong>Simple Rule:</strong> Use try/catch only around specific lines that can realistically throw. For async, use <code>catchError</code> or error callback.</p>
</div>

<!-- PROBLEM BASED Q&A -->
<h2>7. Problem-Based Q&amp;A</h2>

<div class="qa">
    <div class="qa-q">Q1: I want to show a toast when API fails. Where do I put the error handling?</div>
    <div class="problem-tag">Problem:</div>
    <p>Bad approach: Rely on global ErrorHandler to show user-facing toasts.</p>
    <div class="solution-tag">Solution:</div>
    <p>Handle at the callsite with <code>catchError</code>. ErrorHandler is for logging only.</p>
    <div class="code-block"><code>loadUsers() {
  this.http.get('/users').pipe(
    catchError(error =&gt; {
      this.toastService.error('Unable to load users');
      return EMPTY;
    })
  ).subscribe();
}</code></div>
</div>

<div class="qa">
    <div class="qa-q">Q2: My app throws inside a setTimeout. Angular doesn't catch it. Why?</div>
    <p><strong>Because:</strong> setTimeout callback runs outside Angular's execution context. Angular can't wrap it.</p>
    <p><strong>Fix:</strong> Ensure <code>provideBrowserGlobalErrorListeners()</code> is in your config — it catches window-level errors and forwards to ErrorHandler.</p>
</div>

<div class="qa">
    <div class="qa-q">Q3: Should every service method have try/catch?</div>
    <p><strong>No.</strong> Wrapping every method:</p>
    <ul>
        <li>Hides real bugs during development</li>
        <li>Makes debugging harder</li>
        <li>Adds noise, not safety</li>
    </ul>
    <p>Only wrap the specific risky line — not the whole method.</p>
</div>

<div class="qa">
    <div class="qa-q">Q4: When does Angular catch vs when do I catch?</div>
    <table>
        <tbody><tr>
            <th>Situation</th>
            <th>Who Catches?</th>
        </tr>
        <tr>
            <td>Component constructor throws</td>
            <td>Angular → ErrorHandler</td>
        </tr>
        <tr>
            <td>ngOnInit throws</td>
            <td>Angular → ErrorHandler</td>
        </tr>
        <tr>
            <td>Template expression <code>{{ x.y }}</code> throws</td>
            <td>Angular → ErrorHandler</td>
        </tr>
        <tr>
            <td><code>| async</code> pipe observable errors</td>
            <td>Angular → ErrorHandler</td>
        </tr>
        <tr>
            <td>Button click handler throws</td>
            <td>YOU (try/catch)</td>
        </tr>
        <tr>
            <td><code>subscribe()</code> observable errors</td>
            <td>YOU (error callback / catchError)</td>
        </tr>
        <tr>
            <td><code>await</code> promise rejects</td>
            <td>YOU (try/catch with async/await)</td>
        </tr>
        <tr>
            <td><code>resource()</code> errors</td>
            <td>Check state: <code>resource.status() === 'error'</code></td>
        </tr>
    </tbody></table>
</div>

<div class="qa">
    <div class="qa-q">Q5: What's this resource() thing and how are its errors different?</div>
    <p><strong>resource()</strong> is Angular's Signals-based async state management API.</p>
    <p><strong>Instead of throwing errors, it exposes them as STATE:</strong></p>
    <div class="code-block"><code>const userResource = resource(...);

// Traditional way:
try {
  const user = await getUser();
} catch (error) { ... }

// Resource way:
if (userResource.status() === 'error') {
  console.log(userResource.error());
}</code></div>

    <p><strong>Template pattern:</strong></p>
    <div class="code-block"><code>@if (user.status() === 'loading') { Loading... }
@if (user.status() === 'error')   { Could not load user. }
@if (user.status() === 'resolved') { {{ user.value().name }} }</code></div>

    <p><strong>Why not send to ErrorHandler?</strong> Because API failures are expected business scenarios, not bugs. Angular treats them as data, not exceptions.</p>
</div>

<!-- BAD VS GOOD PATTERNS -->
<h2>8. Common Patterns: Bad vs Good</h2>

<div class="grid-2">
    <div class="bad">
        <div class="code-block"><code>// Silent subscribe
this.http.get('/users')
  .subscribe(users =&gt; {
    this.users = users;
  });
// No error handling → user sees blank UI</code></div>
    </div>
    <div class="good">
        <div class="code-block"><code>// With catchError
this.http.get('/users').pipe(
  catchError(err =&gt; {
    this.toast.error('Load failed');
    return EMPTY;
  })
).subscribe(users =&gt; this.users = users);</code></div>
    </div>
</div>

<div class="grid-2">
    <div class="bad">
        <div class="code-block"><code>// Blanket try/catch hides bugs
try {
  this.calculateTotal();
  this.updateUI();
  this.saveState();
} catch (e) { console.log(e); }</code></div>
    </div>
    <div class="good">
        <div class="code-block"><code>// Only wrap risky operations
this.calculateTotal();  // safe
this.updateUI();        // safe
try {
  localStorage.setItem('state', data);
} catch (e) { /* handle */ }</code></div>
    </div>
</div>

<!-- CHEAT SHEET -->
<h2>9. Cheat Sheet</h2>

<div class="concept">
    <div class="grid-2">
        <div>
            <strong>✅ DO</strong>
            <ul>
                <li>Handle at the callsite (where error occurs)</li>
                <li>Use <code>try/catch</code> for parsing, storage, sync</li>
                <li>Use <code>catchError</code> for observables</li>
                <li>Use error callback in <code>subscribe()</code></li>
                <li>Set up custom ErrorHandler → Sentry</li>
                <li>Keep <code>provideBrowserGlobalErrorListeners()</code></li>
                <li>Let TestBed rethrow errors in tests</li>
                <li>Use <code>resource.status()</code> for signals</li>
            </ul>
        </div>
        <div>
            <strong>❌ DON'T</strong>
            <ul>
                <li>Rely on ErrorHandler for user messages</li>
                <li>Wrap every function in try/catch</li>
                <li>Use try/catch around <code>.subscribe()</code></li>
                <li>Swallow errors silently</li>
                <li>Ignore async errors</li>
                <li>Disable TestBed error rethrow</li>
                <li>Remove global listeners without replacement</li>
                <li>Forget to check <code>resource</code> error state</li>
            </ul>
        </div>
    </div>
</div>

<!-- ONE LINER -->
<div class="summary">
    <h3>🎯 One-Line Interview Answer</h3>
    <p>Angular follows an ownership-based error handling model. Expected errors (HTTP failures) should be handled locally using try/catch or RxJS catchError, while unexpected errors in Angular-managed contexts (lifecycle hooks, templates, AsyncPipe) are forwarded to the global ErrorHandler — primarily for logging/telemetry, not recovery.</p>
</div>

</div>`;
