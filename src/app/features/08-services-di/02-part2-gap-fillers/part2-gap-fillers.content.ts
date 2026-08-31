//- Markup lifted verbatim from di-cookbook-guide-part2.html.
export const HTML = `<div class="container">

<header>
    <h1>Angular DI: Part 2 — Gap Fillers</h1>
    <p class="subtitle">Minimal companion to Part 1. Fills the 7 identified gaps + 3 items from Angular docs not in Part 1. No repetition.</p>
</header>

<div class="quick-note">
    <strong>📖 How to Use:</strong> Read Part 1 first for foundations. This is only the missing pieces for holistic coverage.
</div>

<!-- GAP 1 -->
<div class="gap">
    <div class="gap-title"><span class="gap-num">Gap 1</span>Injector.get() vs forwardRef() — Head-to-Head</div>

    <table>
        <tbody><tr>
            <th>Aspect</th>
            <th><code>injector.get()</code></th>
            <th><code>forwardRef()</code></th>
        </tr>
        <tr>
            <td><strong>Purpose</strong></td>
            <td>Defer service <em>retrieval</em></td>
            <td>Defer class <em>reference</em></td>
        </tr>
        <tr>
            <td><strong>Problem solved</strong></td>
            <td>Getting a service outside injection context</td>
            <td>Referring to a class before it's declared</td>
        </tr>
        <tr>
            <td><strong>Where used</strong></td>
            <td>Callbacks, event handlers, setTimeout</td>
            <td><code>providers: []</code>, self-referencing classes</td>
        </tr>
        <tr>
            <td><strong>When</strong></td>
            <td>Runtime (later)</td>
            <td>Config declaration time</td>
        </tr>
    </tbody></table>

    <div class="mindmap">
        <strong>🧠 Simple Rule:</strong>
        <ul>
            <li><code>injector.get()</code> = "Get the instance later"</li>
            <li><code>forwardRef()</code> = "Refer to the class later"</li>
        </ul>
    </div>
</div>

<!-- GAP 2 -->
<div class="gap">
    <div class="gap-title"><span class="gap-num">Gap 2</span>Route-Level Providers (Real Architecture)</div>

    <p>Services scoped to a route — instantiated only when that route loads, destroyed when navigating away.</p>

    <div class="code-block"><code>// routes.ts
export const routes: Routes = [
  {
    path: 'admin',
    providers: [
      AdminService,              // Only exists in /admin routes
      { provide: FEATURE_FLAGS, useValue: { adminMode: true } }
    ],
    loadChildren: () =&gt; import('./admin/admin.routes')
  },
  {
    path: 'shop',
    providers: [
      ShoppingCartService,       // Isolated shopping cart state
      PaymentService             // Only loaded on /shop
    ],
    loadChildren: () =&gt; import('./shop/shop.routes')
  }
];</code></div>

    <div class="mindmap">
        <strong>🧠 When to Use Route Providers:</strong>
        <ul>
            <li>Feature-specific services (admin panel only)</li>
            <li>Lazy-load heavy services with their routes</li>
            <li>Isolated feature state (shopping cart per session)</li>
        </ul>
    </div>

    <div class="quick-note">
        <strong>⚠️ Note:</strong> Route providers are available to <strong>all components, guards, and resolvers</strong> under that route. But they can't access route-specific data directly (like <code>route.params</code>).
    </div>
</div>

<!-- GAP 3 -->
<div class="gap">
    <div class="gap-title"><span class="gap-num">Gap 3</span>All Modifiers — Complete With/Without Pairs</div>

    <h3>self: true</h3>
    <div class="grid-2">
        <div class="without">
            <div class="code-block"><code>// Parent provides Log = "root"
// Child provides Log = "child"

@Component({
  providers: [{provide: LOG, useValue: 'child'}]
})
export class Child {
  log = inject(LOG); // "child"
}</code></div>
        </div>
        <div class="with">
            <div class="code-block"><code>// Same setup

@Component({
  providers: [{provide: LOG, useValue: 'child'}]
})
export class Child {
  log = inject(LOG, {self: true});
  // "child" — same result here
  // But if child DIDN'T provide → error
}</code></div>
        </div>
    </div>

    <h3>skipSelf: true</h3>
    <div class="grid-2">
        <div class="without">
            <div class="code-block"><code>@Component({
  providers: [{provide: LOG, useValue: 'child'}]
})
export class Child {
  log = inject(LOG); // "child"
}</code></div>
        </div>
        <div class="with">
            <div class="code-block"><code>@Component({
  providers: [{provide: LOG, useValue: 'child'}]
})
export class Child {
  log = inject(LOG, {skipSelf: true});
  // "root" — skips own provider!
}</code></div>
        </div>
    </div>

    <h3>host: true</h3>
    <div class="grid-2">
        <div class="without">
            <div class="code-block"><code>// Directive on Component
@Directive({...})
export class MyDir {
  svc = inject(HostSvc);
  // Walks up the whole tree
  // Finds it anywhere → OK
}</code></div>
        </div>
        <div class="with">
            <div class="code-block"><code>@Directive({...})
export class MyDir {
  svc = inject(HostSvc, {host: true});
  // Stops at host component
  // If host doesn't have it → error
}</code></div>
        </div>
    </div>

    <div class="mindmap">
        <strong>🧠 Mind Map — Direction of Search:</strong>
        <ul>
            <li><code>self</code> = "Look HERE only" (no going up)</li>
            <li><code>skipSelf</code> = "Look UP only" (skip me)</li>
            <li><code>host</code> = "Stop at HOST" (don't cross view boundary)</li>
            <li><code>optional</code> = "null if not found" (never crash)</li>
        </ul>
    </div>
</div>

<!-- GAP 4 -->
<div class="gap">
    <div class="gap-title"><span class="gap-num">Gap 4</span>useExisting — Alias Pattern</div>

    <p><strong>Use case:</strong> Rename a service without breaking old consumers, or map a token to a concrete class.</p>

    <div class="code-block"><code>// Old: Everyone used OldLogger
// New: Renamed to NewLogger, but 100 places still inject OldLogger

providers: [
  NewLogger,                                    // The real service
  { provide: OldLogger, useExisting: NewLogger } // Alias — same instance!
]

// Both work, return SAME instance
const a = inject(NewLogger);
const b = inject(OldLogger);
console.log(a === b); // true</code></div>

    <div class="mindmap">
        <strong>🧠 useClass vs useExisting:</strong>
        <ul>
            <li><code>useClass</code> = Create <strong>separate</strong> instances</li>
            <li><code>useExisting</code> = <strong>Same</strong> singleton (alias)</li>
        </ul>
    </div>

    <div class="quick-note">
        <strong>💡 Real Use Cases:</strong>
        Backward compatibility · Interface token → concrete class · Multiple names for one service.
    </div>
</div>

<!-- GAP 5 -->
<div class="gap">
    <div class="gap-title"><span class="gap-num">Gap 5</span>EnvironmentInjector vs ElementInjector</div>

    <table>
        <tbody><tr>
            <th></th>
            <th>EnvironmentInjector</th>
            <th>ElementInjector</th>
        </tr>
        <tr>
            <td><strong>Where</strong></td>
            <td>App / Route / Platform level</td>
            <td>Per DOM element (component/directive)</td>
        </tr>
        <tr>
            <td><strong>Created by</strong></td>
            <td><code>bootstrapApplication</code>, route <code>providers</code></td>
            <td>Auto for every component/directive</td>
        </tr>
        <tr>
            <td><strong>Configure via</strong></td>
            <td><code>@Injectable({providedIn: 'root'})</code>, <code>ApplicationConfig</code></td>
            <td><code>@Component({providers: []})</code></td>
        </tr>
        <tr>
            <td><strong>Resolution</strong></td>
            <td>Checked LAST (fallback)</td>
            <td>Checked FIRST (nearest wins)</td>
        </tr>
    </tbody></table>

    <div class="code-block"><code>// Angular resolution order:

Component asks for service
        ↓
1. ElementInjector (current component)
        ↓
2. Parent ElementInjector
        ↓
3. Grandparent ElementInjector...
        ↓ (all element injectors exhausted)
4. Route EnvironmentInjector
        ↓
5. Root EnvironmentInjector
        ↓
6. Platform EnvironmentInjector
        ↓
7. NullInjector → ERROR</code></div>

    <div class="mindmap">
        <strong>🧠 Mental Model:</strong>
        <ul>
            <li><strong>ElementInjector</strong> = Per component (DOM-based)</li>
            <li><strong>EnvironmentInjector</strong> = Global/route (config-based)</li>
        </ul>
    </div>
</div>

<!-- GAP 6 -->
<div class="gap">
    <div class="gap-title"><span class="gap-num">Gap 6</span>Directive-Scoped Providers</div>

    <p>Directives can have providers too — scoped to their host element.</p>

    <div class="code-block"><code>@Directive({
  selector: '[appFormField]',
  providers: [FieldValidationService] // Scoped to this directive's element
})
export class FormFieldDirective {
  private validator = inject(FieldValidationService);
  // Each element with [appFormField] gets its own validator instance
}

// Usage
&lt;input appFormField /&gt; &lt;!-- own validator --&gt;
&lt;input appFormField /&gt; &lt;!-- own validator --&gt;</code></div>

    <div class="quick-note">
        <strong>⚠️ Gotcha:</strong> If multiple directives on the SAME element provide the same token, one wins — but which one is <strong>undefined behavior</strong>. Avoid conflicts.
    </div>
</div>

<!-- GAP 7 -->
<div class="gap">
    <div class="gap-title"><span class="gap-num">Gap 7</span>assertInInjectionContext() + HOST_TAG_NAME</div>

    <h3>assertInInjectionContext()</h3>
    <p>Verifies you're in an injection context. For utility functions that need <code>inject()</code>.</p>

    <div class="code-block"><code>import { assertInInjectionContext, inject, ElementRef } from '@angular/core';

// Reusable helper — throws clear error if misused
export function injectNativeElement&lt;T extends Element&gt;(): T {
  assertInInjectionContext(injectNativeElement); // Points to THIS function in error
  return inject(ElementRef).nativeElement;
}

// Usage
@Component({...})
export class MyCmp {
  el = injectNativeElement&lt;HTMLElement&gt;(); // ✅ Field initializer

  onClick() {
    const el2 = injectNativeElement(); // ❌ Clear error message
  }
}</code></div>

    <h3>HOST_TAG_NAME</h3>
    <p>Get the tag name of the element a directive is attached to.</p>

    <div class="code-block"><code>@Directive({ selector: '[roleButton]' })
export class RoleButtonDirective {
  private tagName = inject(HOST_TAG_NAME);

  onAction() {
    switch (this.tagName) {
      case 'button': /* handle button */ break;
      case 'a': /* handle anchor */ break;
    }
  }
}</code></div>
</div>

<!-- BONUS: Angular Docs Items Not in Part 1 -->
<h2>Bonus: 3 Items from Angular Docs (Not in Part 1)</h2>

<div class="gap">
    <div class="gap-title"><span class="gap-num">B1</span>Lightweight Injection Tokens (Library Authors)</div>

    <p><strong>Problem:</strong> When library components reference each other via <code>contentChild(ChildComponent)</code>, the child can't be tree-shaken even if unused.</p>

    <div class="code-block"><code>// Solution: Use small abstract class as token
abstract class LibHeaderToken {}

@Component({
  selector: 'lib-header',
  providers: [{ provide: LibHeaderToken, useExisting: LibHeader }]
})
class LibHeader extends LibHeaderToken {}

@Component({ selector: 'lib-card' })
class LibCard {
  header = contentChild(LibHeaderToken); // Refs token, not LibHeader!
  // LibHeader can now be tree-shaken if unused ✅
}</code></div>

    <div class="mindmap">
        <strong>🧠 Only for library authors.</strong> Skip if you're building apps.
    </div>
</div>

<div class="gap">
    <div class="gap-title"><span class="gap-num">B2</span>Platform Injector (Multi-App)</div>

    <p>Above the root injector — shared config across MULTIPLE apps on the same page.</p>

    <div class="code-block"><code>// Rarely used. Config here shared across all Angular apps.
// Example: Multiple micro-frontends on one page share DomSanitizer

providedIn: 'platform' // Very rare - only for platform-level services</code></div>

    <div class="quick-note">
        <strong>💡 You almost never use this.</strong> Just know it exists for micro-frontend scenarios.
    </div>
</div>

<div class="gap">
    <div class="gap-title"><span class="gap-num">B3</span>Angular DevTools Injector Inspector</div>

    <p>When debugging DI issues, use Angular DevTools:</p>
    <ul>
        <li>Select any component → see its <strong>Injector Tree</strong></li>
        <li>See which providers are available at each level</li>
        <li>Identify if service is provided at wrong scope</li>
        <li>Detect multiple instances of "singleton" services</li>
    </ul>

    <div class="quick-note">
        <strong>💡 Debug Tip:</strong> If you get <code>NullInjectorError</code>, open DevTools → select component → check Injector section. If service isn't listed anywhere → not provided; if listed at wrong level → move it up.
    </div>
</div>

<!-- FINAL MERGED CHEAT SHEET -->
<h2>Merged Cheat Sheet (Part 1 + Part 2)</h2>

<table>
    <tbody><tr>
        <th>Question</th>
        <th>Answer</th>
    </tr>
    <tr>
        <td>Need service outside constructor?</td>
        <td><code>injector.get()</code></td>
    </tr>
    <tr>
        <td>Refer to class before declared?</td>
        <td><code>forwardRef(() =&gt; X)</code></td>
    </tr>
    <tr>
        <td>Service only for one feature area?</td>
        <td>Route <code>providers</code></td>
    </tr>
    <tr>
        <td>Rename service without breaking?</td>
        <td><code>useExisting</code></td>
    </tr>
    <tr>
        <td>Verify in injection context?</td>
        <td><code>assertInInjectionContext()</code></td>
    </tr>
    <tr>
        <td>Get host element's tag?</td>
        <td><code>inject(HOST_TAG_NAME)</code></td>
    </tr>
    <tr>
        <td>Multi-app shared config?</td>
        <td><code>providedIn: 'platform'</code></td>
    </tr>
    <tr>
        <td>Library tree-shaking?</td>
        <td>Lightweight injection token (abstract class)</td>
    </tr>
</tbody></table>

<div class="mindmap">
    <strong>🎯 Coverage Status: ~95% Holistic</strong>
    <p>Part 1 + Part 2 together cover interview prep, real system architecture, and library authoring for Angular DI.</p>
</div>

</div>`;
