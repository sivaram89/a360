//- Markup lifted verbatim from variables-in-templates.html.
export const HTML = `<div class="container">
  <div class="header">
    <h1>Variables in Templates</h1>
    <p>Master @let, template references, and scope 🎯</p>
  </div>
  <div class="content">

    <!-- BIG PICTURE -->
    <div class="section">
      <h2 class="section-title">🔭 Big Picture: Why They Exist</h2>
      <div class="big-picture">
        <strong>The Problem:</strong> Templates need to store temporary values, reference DOM elements, and manage data flow. Without variables, you'd repeat complex expressions and lose track of dynamic references.
        <br><br>
        <strong>The Solution:</strong> Angular provides two types of template variables:
        <ul>
          <li><strong>@let declarations:</strong> Local, reactive variables scoped to the current view and descendants. Automatically update when their source changes.</li>
          <li><strong>Template reference variables (#var):</strong> Direct references to DOM elements, components, directives, or ng-template instances. Access them programmatically.</li>
        </ul>
        Together, they eliminate the need for excessive component logic and make templates more readable and maintainable.
      </div>
    </div>

    <!-- KEY IDEA -->
    <div class="section">
      <h2 class="section-title">💡 Key Idea</h2>
      <div class="key-idea">
        <strong>@let</strong> creates reactive local variables in templates. <strong>Template reference variables (#var)</strong> reference DOM elements, components, or templates. Both are scoped to where they're declared and available to descendant views, but NOT to siblings or parents. Variables declared with @let are read-only—they cannot be reassigned after creation, but they auto-update reactively.
      </div>
    </div>

    <!-- @LET SECTION -->
    <div class="section">
      <h2 class="section-title">📝 @let Declarations</h2>

      <h3 class="subsection-title">What @let Does</h3>
      <div class="example-block">
        <div class="example-title">Basic @let Usage</div>
        <div class="code">@let isEven = (count() % 2) === 0;
@let firstName = user().name.split(' ')[0];

&lt;p&gt;Count: {{ count() }}&lt;/p&gt;
&lt;p&gt;Is even? {{ isEven }}&lt;/p&gt;
&lt;p&gt;Hello, {{ firstName }}!&lt;/p&gt;</div>
      </div>

      <h3 class="subsection-title">Reactivity: The Key Feature</h3>
      <div class="example-block">
        <div class="example-title">@let Automatically Updates</div>
        <div class="code">@Component({
  selector: 'app-counter',
  template: \`
    @let doubled = count() * 2;
    &lt;p&gt;Count: {{ count() }}&lt;/p&gt;
    &lt;p&gt;Doubled: {{ doubled }}&lt;/p&gt;
    &lt;button (click)="increment()"&gt;
      Increment
    &lt;/button&gt;
  \`
})
export class Counter {
  count = signal(5);
  increment() {
    this.count.update(v =&gt; v + 1);
  }
}</div>
      </div>
      <div class="key-points">
        When <code>count()</code> changes, <code>doubled</code> automatically recalculates. No manual updates needed.
      </div>

      <h3 class="subsection-title">@let with Pipes and Expressions</h3>
      <div class="example-block">
        <div class="example-title">Clean Up Complex Expressions</div>
        <div class="code">@let fullName = (user().first + ' ' + user().last)
                | titlecase;
@let itemCount = items().length;
@let isVisible = (itemCount &gt; 0) &amp;&amp; user().isAdmin;

&lt;div *ngIf="isVisible"&gt;
  &lt;h1&gt;{{ fullName }}&lt;/h1&gt;
  &lt;p&gt;Found {{ itemCount }} items&lt;/p&gt;
&lt;/div&gt;</div>
      </div>
    </div>

    <!-- TEMPLATE REFERENCE VARIABLES -->
    <div class="section">
      <h2 class="section-title">🎯 Template Reference Variables (#var)</h2>

      <h3 class="subsection-title">Getting Template References</h3>
      <div class="example-block">
        <div class="example-title">Option 1: Reference DOM Elements</div>
        <div class="code">&lt;input #nameInput type="text" /&gt;
&lt;button (click)="greet(nameInput.value)"&gt;
  Greet
&lt;/button&gt;</div>
      </div>

      <div class="example-block">
        <div class="example-title">Option 2: Reference Components</div>
        <div class="code">&lt;app-counter #counter&gt;&lt;/app-counter&gt;
&lt;button (click)="counter.increment()"&gt;
  Parent Increment
&lt;/button&gt;</div>
      </div>

      <div class="example-block">
        <div class="example-title">Option 3: Reference ng-template</div>
        <div class="code">&lt;ng-template #myTemplate&gt;
  &lt;p&gt;This is a template&lt;/p&gt;
&lt;/ng-template&gt;

&lt;ng-container
  *ngTemplateOutlet="myTemplate"&gt;
&lt;/ng-container&gt;</div>
      </div>

      <h3 class="subsection-title">Programmatic Access via @ViewChild</h3>
      <div class="example-block">
        <div class="example-title">Query Template Reference from Component</div>
        <div class="code">@Component({
  selector: 'app-form',
  template: \`
    &lt;input #emailInput type="email" /&gt;
    &lt;button (click)="submitForm()"&gt;
      Submit
    &lt;/button&gt;
  \`
})
export class FormComponent {
  emailInput = viewChild&lt;ElementRef&gt;('emailInput');

  submitForm() {
    const email = this.emailInput()?.nativeElement.value;
    console.log('Submitting:', email);
  }
}</div>
      </div>

      <div class="example-block">
        <div class="example-title">Query Component Type (No Reference Name)</div>
        <div class="code">@Component({
  selector: 'app-parent',
  template: \`&lt;app-counter&gt;&lt;/app-counter&gt;\`,
  imports: [CounterComponent]
})
export class ParentComponent {
  // Query by component type, no #ref needed
  counter = viewChild(CounterComponent);

  doSomething() {
    this.counter()?.increment();
  }
}</div>
      </div>
    </div>

    <!-- ASSIGNABILITY -->
    <div class="section">
      <h2 class="section-title">🔒 Assignability: Read-Only Variables</h2>

      <div class="example-block">
        <div class="example-title">JavaScript vs Angular @let</div>
        <div class="code">// JavaScript: let CAN be reassigned
let count = 5;
count = 10;  // ✅ Allowed

// Angular template: @let CANNOT be reassigned
@let count = signal(5);
count = 10;  // ❌ NOT allowed (compile error)</div>
      </div>

      <div class="key-points">
        <ul>
          <li><strong>@let variables are read-only:</strong> Once declared, they cannot be reassigned.</li>
          <li><strong>But signals update reactively:</strong> If @let references a signal, changes to that signal automatically update the variable.</li>
          <li><strong>This prevents accidents:</strong> You cannot accidentally overwrite a variable mid-template.</li>
        </ul>
      </div>

      <div class="example-block">
        <div class="example-title">Reactivity Without Reassignment</div>
        <div class="code">count = signal(5);

@let doubled = count() * 2;  // doubled = 10
&lt;p&gt;{{ doubled }}&lt;/p&gt;

// Later, when count changes:
// count.set(7);
// doubled auto-updates to 14 ✅
// NO reassignment needed!</div>
      </div>
    </div>

    <!-- SCOPE AND HOISTING -->
    <div class="section">
      <h2 class="section-title">📌 Scope and Hoisting</h2>

      <h3 class="subsection-title">Variables Are NOT Hoisted</h3>
      <div class="example-block">
        <div class="example-title">Cannot Access Before Declaration</div>
        <div class="code">// ❌ ERROR: Cannot use 'firstName' here
&lt;p&gt;{{ firstName }}&lt;/p&gt;

@let firstName = user().name.split(' ')[0];

// ✅ OK: Can use 'firstName' here
&lt;p&gt;Hello, {{ firstName }}!&lt;/p&gt;</div>
      </div>

      <div class="key-points">
        <ul>
          <li><strong>No hoisting:</strong> Unlike JavaScript <code>var</code>, @let variables must be declared before use.</li>
          <li><strong>This ensures predictability:</strong> You always know where variables are defined.</li>
          <li><strong>Readability:</strong> Code is read top-to-bottom with no surprises.</li>
        </ul>
      </div>

      <h3 class="subsection-title">Scope: Descendants, Not Siblings</h3>
      <div class="example-block">
        <div class="example-title">Scope Rules</div>
        <div class="code">@let count = 5;

&lt;div&gt;
  &lt;p&gt;{{ count }}&lt;/p&gt;  // ✅ Accessible (descendant)

  @if (count &gt; 3) {
    &lt;p&gt;{{ count }}&lt;/p&gt;  // ✅ Accessible (nested)
  }
&lt;/div&gt;

&lt;div&gt;
  &lt;p&gt;{{ count }}&lt;/p&gt;  // ❌ NOT accessible (sibling)</div>
      </div>

      <div class="remember">
        <ul>
          <li><strong>Variables are block-scoped:</strong> Declared in one view, available to descendants.</li>
          <li><strong>Siblings cannot access:</strong> Each block is isolated.</li>
          <li><strong>Parent cannot access:</strong> Outer views don't see inner variables.</li>
        </ul>
      </div>
    </div>

    <!-- PARENT VS CHILD VIEWS -->
    <div class="section">
      <h2 class="section-title">👥 Parent vs Child Views</h2>

      <h3 class="subsection-title">Structural Directives Create New Views</h3>
      <div class="example-block">
        <div class="example-title">Views Created by Directives</div>
        <div class="code">@let title = 'Dashboard';

// Outer view (parent)
&lt;h1&gt;{{ title }}&lt;/h1&gt;

@if (isLoggedIn()) {
  // Inner view (child) - can see parent variables
  &lt;p&gt;Welcome, {{ title }}!&lt;/p&gt;

  @let userName = user().name;
  // userName only exists in this inner view
}

// Back to outer view
&lt;p&gt;{{ title }}&lt;/p&gt;      // ✅ OK
&lt;p&gt;{{ userName }}&lt;/p&gt;   // ❌ ERROR</div>
      </div>

      <div class="key-points">
        <ul>
          <li><strong>*ngIf, *ngFor, etc. create new template scopes.</strong></li>
          <li><strong>Child views inherit parent variables.</strong></li>
          <li><strong>Parent views don't see child variables.</strong></li>
          <li><strong>Prevents variable pollution and accidental overwrites.</strong></li>
        </ul>
      </div>
    </div>

    <!-- KEY SYNTAX TABLE -->
    <div class="section">
      <h2 class="section-title">🔑 Key Syntax Patterns</h2>
      <table class="reference-table">
        <thead>
          <tr>
            <th>Pattern</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>@let varName = expression;</code></td>
            <td>Declare a local, reactive variable</td>
          </tr>
          <tr>
            <td><code>@let doubled = count() * 2;</code></td>
            <td>@let with signals for automatic updates</td>
          </tr>
          <tr>
            <td><code>@let filtered = items() | filter;</code></td>
            <td>@let with pipes</td>
          </tr>
          <tr>
            <td><code>#refName</code></td>
            <td>Create a template reference variable</td>
          </tr>
          <tr>
            <td><code>&lt;input #myInput /&gt;</code></td>
            <td>Reference a DOM element</td>
          </tr>
          <tr>
            <td><code>&lt;app-comp #comp&gt;&lt;/app-comp&gt;</code></td>
            <td>Reference a child component</td>
          </tr>
          <tr>
            <td><code>&lt;ng-template #template&gt;...&lt;/ng-template&gt;</code></td>
            <td>Reference a template</td>
          </tr>
          <tr>
            <td><code>myVar = viewChild('refName')</code></td>
            <td>Query template ref by name from component</td>
          </tr>
          <tr>
            <td><code>myComp = viewChild(SomeComponent)</code></td>
            <td>Query component by type (no #ref needed)</td>
          </tr>
          <tr>
            <td><code>myContent = contentChild()</code></td>
            <td>Query projected content</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- COMMON USE CASES -->
    <div class="section">
      <h2 class="section-title">💼 Common Use Cases</h2>
      <table class="use-case-table">
        <thead>
          <tr>
            <th>Use Case</th>
            <th>Which To Use</th>
            <th>Example</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Cache computed values</td>
            <td>@let</td>
            <td><code>@let total = items().reduce((sum, item) =&gt; sum + item.price, 0);</code></td>
          </tr>
          <tr>
            <td>Simplify complex conditions</td>
            <td>@let</td>
            <td><code>@let canEdit = user().role === 'admin' &amp;&amp; item().owner === user().id;</code></td>
          </tr>
          <tr>
            <td>Access form input value</td>
            <td>Template Ref</td>
            <td><code>&lt;input #email /&gt; {{ email.value }}</code></td>
          </tr>
          <tr>
            <td>Call component method from template</td>
            <td>Template Ref</td>
            <td><code>&lt;app-modal #modal&gt;&lt;/app-modal&gt; &lt;button (click)="modal.open()"&gt;</code></td>
          </tr>
          <tr>
            <td>Render template conditionally</td>
            <td>Template Ref + ng-template</td>
            <td><code>&lt;ng-template #empty&gt; *ngIf="list.length; then content; else empty"</code></td>
          </tr>
          <tr>
            <td>Avoid prop drilling in deep hierarchy</td>
            <td>@let + signal</td>
            <td><code>@let theme = themeService.currentTheme();</code></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- DRILL QUESTIONS -->
    <div class="section">
      <h2 class="section-title">🧠 Architect-Level Drill Questions</h2>

      <div class="drill-question">
        <strong>Q1: Can you reassign @let variables after creation?</strong>
      </div>
      <div class="drill-answer">
        No. @let variables are read-only. Once declared, they cannot be reassigned. However, if the @let references a signal, the variable will automatically update when that signal changes. This is by design—it prevents accidental overwrites and ensures predictability.
      </div>

      <div class="drill-question">
        <strong>Q2: Why does @let auto-update when a signal changes?</strong>
      </div>
      <div class="drill-answer">
        Because @let re-evaluates its expression whenever the dependency (signal) changes. It's not reassignment—it's re-calculation. The expression <code>@let doubled = count() * 2;</code> depends on <code>count()</code>. When count changes, Angular marks doubled for update, and the new value is computed. This is reactivity without mutability.
      </div>

      <div class="drill-question">
        <strong>Q3: Can a @let variable declared in an outer view be accessed by an inner view?</strong>
      </div>
      <div class="drill-answer">
        Yes. Inner views (created by *ngIf, *ngFor, etc.) inherit all variables from parent views. However, the opposite is NOT true—outer views cannot access variables declared in inner views. This is a one-way, hierarchical scope.
      </div>

      <div class="drill-question">
        <strong>Q4: What's the difference between @let and a JavaScript let variable in component code?</strong>
      </div>
      <div class="drill-answer">
        <strong>JavaScript let:</strong> Mutable, hoisted (with temporal dead zone), reassignable, scoped to block/function. <br>
        <strong>@let (template):</strong> Immutable (read-only), NOT hoisted, auto-reactive, scoped to view hierarchy. <br>
        Use @let in templates for reactive local variables; use JavaScript let in component code for standard variable handling.
      </div>

      <div class="drill-question">
        <strong>Q5: When should you use template reference variables vs ViewChild?</strong>
      </div>
      <div class="drill-answer">
        <strong>Template reference:</strong> When you need simple access directly in the template (e.g., <code>#input</code> in a button click). <br>
        <strong>@ViewChild:</strong> When you need programmatic access from component code (e.g., calling methods, setting focus). ViewChild is stronger and more explicit, but @ViewChild is unavailable in inline templates—use reference variables there.
      </div>

      <div class="drill-question">
        <strong>Q6: Can you declare multiple @let variables at once?</strong>
      </div>
      <div class="drill-answer">
        Yes. Each @let is independent. You can declare several in sequence:
        <div class="code">@let fullName = firstName + ' ' + lastName;
@let initials = fullName.split(' ').map(n =&gt; n[0]).join('');
@let displayName = initials.toUpperCase();</div>
        Each depends on what comes before it in scope.
      </div>

      <div class="drill-question">
        <strong>Q7: What happens if a @let variable shadows an outer variable?</strong>
      </div>
      <div class="drill-answer">
        The inner @let takes precedence. The outer variable is hidden within that inner scope. This is intentional encapsulation—inner views can override outer definitions for isolation and control. However, this is generally avoided for clarity.
      </div>
    </div>

    <!-- TLDR SUMMARY -->
    <div class="section">
      <h2 class="section-title">📌 Too Long, Didn't Read</h2>
      <div class="tldr-section">
        <strong>@let declarations:</strong> Create reactive, read-only local variables in templates. Declare before use, access by descendants only. Auto-update when signals change—no reassignment needed. <br><br>
        <strong>Template reference variables (#var):</strong> Direct references to DOM elements, components, or templates. Use in templates for simple access; use @ViewChild in code for programmatic control. Query by name or by type. <br><br>
        <strong>Assignability:</strong> @let is read-only (no reassignment), but signals auto-update reactively. This prevents mistakes and keeps code predictable. <br><br>
        <strong>Scope &amp; hoisting:</strong> Variables are block-scoped, not hoisted. Must be declared before use. Descendants inherit, parents don't. Each structural directive creates a new view with isolated scope. <br><br>
        <strong>When to use what:</strong> Use @let to cache computations, simplify expressions, and avoid prop drilling. Use template refs to access form inputs, call component methods, or reference templates. Together, they eliminate boilerplate and keep templates clean.
      </div>
    </div>

    <!-- COOKBOOK -->
    <div class="section">
      <h2 class="section-title">📚 Cookbook: Why These Features Exist</h2>

      <h3 class="subsection-title">Problem 1: Template Expressions Get Complex</h3>
      <div class="example-block">
        <div class="example-title">Without @let (Repetitive, Hard to Read)</div>
        <div class="code">&lt;h1&gt;{{ (user().firstName + ' ' + user().lastName) | titlecase }}&lt;/h1&gt;
&lt;p&gt;{{ (user().firstName + ' ' + user().lastName) | titlecase }},
   welcome!&lt;/p&gt;

@if ((user().firstName + ' ' + user().lastName).length &gt; 10) {
  &lt;span&gt;Name is long&lt;/span&gt;
}</div>
      </div>

      <div class="example-block">
        <div class="example-title">With @let (Clean, DRY)</div>
        <div class="code">@let fullName = (user().firstName + ' ' + user().lastName) | titlecase;

&lt;h1&gt;{{ fullName }}&lt;/h1&gt;
&lt;p&gt;{{ fullName }}, welcome!&lt;/p&gt;

@if (fullName.length &gt; 10) {
  &lt;span&gt;Name is long&lt;/span&gt;
}</div>
      </div>

      <strong>Why it exists:</strong> Eliminates expression duplication and makes templates readable. One place to maintain logic.

      <h3 class="subsection-title">Problem 2: You Need to Access DOM Elements Directly</h3>
      <div class="example-block">
        <div class="example-title">Without Template Refs (Requires Component Code)</div>
        <div class="code">@Component({
  selector: 'app-form',
  template: \`
    &lt;input id="emailInput" type="email" /&gt;
    &lt;button (click)="submit()"&gt;Submit&lt;/button&gt;
  \`
})
export class FormComponent {
  submit() {
    const input = document.getElementById('emailInput');
    const email = (input as HTMLInputElement).value;
  }
}</div>
      </div>

      <div class="example-block">
        <div class="example-title">With Template Refs (Type-Safe, Simple)</div>
        <div class="code">@Component({
  selector: 'app-form',
  template: \`
    &lt;input #email type="email" /&gt;
    &lt;button (click)="submit(email.value)"&gt;Submit&lt;/button&gt;
  \`
})
export class FormComponent {
  submit(emailValue: string) {
    console.log('Email:', emailValue);
  }
}</div>
      </div>

      <strong>Why it exists:</strong> Type-safe, Angular-native way to reference DOM without query selectors. Prevents DOM API misuse.

      <h3 class="subsection-title">Problem 3: Computed Values Should Auto-Update</h3>
      <div class="example-block">
        <div class="example-title">Without @let (Manual Updates)</div>
        <div class="code">export class CartComponent {
  items = signal([...]);
  total = signal(0);

  constructor() {
    // Must manually recalculate whenever items change
    effect(() =&gt; {
      this.total.set(
        this.items().reduce((sum, item) =&gt;
          sum + item.price, 0)
      );
    });
  }
}</div>
      </div>

      <div class="example-block">
        <div class="example-title">With @let (Auto-Reactive)</div>
        <div class="code">@Component({
  template: \`
    @let total = items().reduce((sum, item) =&gt;
      sum + item.price, 0);
    &lt;p&gt;Total: {{ total }}&lt;/p&gt;
  \`
})
export class CartComponent {
  items = signal([...]);
}</div>
      </div>

      <strong>Why it exists:</strong> Eliminates boilerplate effects and manual tracking. Expressions auto-update with signals—more intuitive and less error-prone.

      <h3 class="subsection-title">Problem 4: Deep Component Hierarchies Need Shared Data</h3>
      <div class="example-block">
        <div class="example-title">Without Smart Scoping (Prop Drilling)</div>
        <div class="code">// Parent must pass theme to every level
&lt;app-layout [theme]="theme"&gt;
  &lt;app-sidebar [theme]="theme"&gt;
    &lt;app-menu [theme]="theme"&gt;
      &lt;app-button [theme]="theme"&gt;&lt;/app-button&gt;
    &lt;/app-menu&gt;
  &lt;/app-sidebar&gt;
&lt;/app-layout&gt;</div>
      </div>

      <div class="example-block">
        <div class="example-title">With @let Scoping (Clean, Encapsulated)</div>
        <div class="code">@let theme = themeService.currentTheme();

&lt;app-layout&gt;
  &lt;app-sidebar&gt;
    &lt;app-menu&gt;
      &lt;app-button&gt;&lt;/app-button&gt;
      // All descendants automatically see 'theme'
    &lt;/app-menu&gt;
  &lt;/app-sidebar&gt;
&lt;/app-layout&gt;</div>
      </div>

      <strong>Why it exists:</strong> Scope rules ensure variables flow down naturally to descendants. No manual prop drilling. Encapsulation prevents accidental overwrites.
    </div>

  </div>
</div>`;
