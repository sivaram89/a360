//- Markup lifted verbatim from ng-template.html.
export const HTML = `<div class="container">
  <div class="header">
    <h1>ng-template</h1>
    <p>Define template fragments and render them dynamically 📋</p>
  </div>
  <div class="content">
    <div class="section">
      <h2 class="section-title">🔑 Key Idea</h2>
      <div class="key-idea">
        <ul>
          <li><code>&lt;ng-template&gt;</code> defines a template fragment that is <strong>NOT rendered by default</strong>.</li>
          <li>Angular represents it as a <code>TemplateRef</code> object, which you can render dynamically when needed.</li>
          <li>Inspired by the native HTML <code>&lt;template&gt;</code> element.</li>
        </ul>
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">Getting a Template Reference</h2>
      <div class="example-block">
        <div class="example-title">Option A: Template Reference Variable</div>
        <div class="code">&lt;ng-template #message&gt;
  &lt;p&gt;Hello User&lt;/p&gt;
&lt;/ng-template&gt;</div>
      </div>

      <div class="example-block">
        <div class="example-title">Option B: ViewChild Query</div>
        <div class="code">message = viewChild&lt;TemplateRef&lt;unknown&gt;&gt;('message');</div>
      </div>

      <div class="example-block">
        <div class="example-title">Option C: Injecting in a Directive</div>
        <div class="code">templateRef = inject(TemplateRef);</div>
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">Rendering Template Fragments</h2>

      <div class="example-block">
        <div class="example-title">Method 1: NgTemplateOutlet (Preferred)</div>
        <div class="code">&lt;ng-template #myFragment&gt;
  &lt;p&gt;This is a fragment&lt;/p&gt;
&lt;/ng-template&gt;

&lt;ng-container *ngTemplateOutlet="myFragment"&gt;
&lt;/ng-container&gt;</div>
      </div>

      <div class="example-block">
        <div class="example-title">Method 2: ViewContainerRef (Programmatic)</div>
        <div class="code">export class MyOutlet {
  private viewContainer = inject(ViewContainerRef);
  fragment = input&lt;TemplateRef&lt;unknown&gt;&gt;();

  showFragment() {
    this.viewContainer.createEmbeddedView(this.fragment());
  }
}</div>
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">Passing Parameters to Fragments</h2>

      <div class="example-block">
        <div class="example-title">Template with Context Variable</div>
        <div class="code">&lt;ng-template #myFragment let-item="value"&gt;
  &lt;p&gt;You selected: {{ item }}&lt;/p&gt;
&lt;/ng-template&gt;</div>
      </div>

      <div class="example-block">
        <div class="example-title">Rendering with NgTemplateOutlet</div>
        <div class="code">&lt;ng-container
  *ngTemplateOutlet="myFragment; context: {value: 'pizza'}"&gt;
&lt;/ng-container&gt;</div>
      </div>

      <div class="example-block">
        <div class="example-title">Rendering with ViewContainerRef</div>
        <div class="code">this.viewContainer.createEmbeddedView(
  this.myFragment,
  {value: 'pizza'}
);</div>
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">Common Questions</h2>
      <p style="margin-bottom: 12px; color: #666; font-size: 13px;">Click to reveal answers.</p>
      <div class="drill-section">
        <div class="drill-q" onclick="this.classList.toggle('open')">
          <p>❓ Why doesn't &lt;ng-template&gt; render by default?</p>
          <div class="drill-answer">
            Because it's a template definition, not an instantiation. Angular compiles it but doesn't add it to the DOM. You must explicitly render it using <code>NgTemplateOutlet</code> or <code>ViewContainerRef.createEmbeddedView()</code>.
          </div>
        </div>
        <div class="drill-q" onclick="this.classList.toggle('open')">
          <p>❓ What's the difference between NgTemplateOutlet and ViewContainerRef?</p>
          <div class="drill-answer">
            <strong>NgTemplateOutlet:</strong> Declarative, used in templates. Cleaner for simple cases.<br>
            <strong>ViewContainerRef:</strong> Programmatic, imperative. More control over when/how many times fragments render.
          </div>
        </div>
        <div class="drill-q" onclick="this.classList.toggle('open')">
          <p>❓ How do you pass data into a fragment?</p>
          <div class="drill-answer">
            Use a <strong>context object</strong>. In the template, declare <code>let-varName="contextKey"</code>. When rendering, pass <code>context: {contextKey: value}</code>. Example: <code>let-item="value"</code> matches <code>context: {value: 'pizza'}</code>.
          </div>
        </div>
        <div class="drill-q" onclick="this.classList.toggle('open')">
          <p>❓ Can you render the same template multiple times?</p>
          <div class="drill-answer">
            YES. Call <code>createEmbeddedView()</code> multiple times or use <code>*ngTemplateOutlet</code> inside loops. Each call creates a new instance of the fragment.
          </div>
        </div>
        <div class="drill-q" onclick="this.classList.toggle('open')">
          <p>❓ Is &lt;ng-template&gt; the same as &lt;ng-container&gt;?</p>
          <div class="drill-answer">
            NO. <code>&lt;ng-template&gt;</code> = NOT rendered by default, used for dynamic rendering. <code>&lt;ng-container&gt;</code> = rendered immediately, used as a wrapper to avoid extra DOM nodes.
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">Key Syntax</h2>
      <table class="reference-table">
        <thead>
          <tr>
            <th>Pattern</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>&lt;ng-template #ref&gt;...&lt;/ng-template&gt;</code></td>
            <td>Define a template fragment</td>
          </tr>
          <tr>
            <td><code>viewChild&lt;TemplateRef&gt;('ref')</code></td>
            <td>Query template reference programmatically</td>
          </tr>
          <tr>
            <td><code>&lt;ng-container *ngTemplateOutlet="ref"&gt;</code></td>
            <td>Render template declaratively</td>
          </tr>
          <tr>
            <td><code>*ngTemplateOutlet="ref; context: {key: val}"</code></td>
            <td>Render with context data</td>
          </tr>
          <tr>
            <td><code>let-varName="contextKey"</code></td>
            <td>Declare template variable from context</td>
          </tr>
          <tr>
            <td><code>viewContainer.createEmbeddedView(ref)</code></td>
            <td>Render programmatically (imperative)</td>
          </tr>
          <tr>
            <td><code>createEmbeddedView(ref, {key: val})</code></td>
            <td>Render programmatically with context</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="section">
      <h2 class="section-title">🎯 Deep Dive: Your 7 Key Questions</h2>

      <div class="example-block">
        <div class="example-title">Q1: Structural Directives meaning? Custom Injectors?</div>
        <div class="code">STRUCTURAL DIRECTIVES:
  • Control DOM structure (add/remove elements)
  • Use @Input TemplateRef + ViewContainerRef
  • Syntax: *ngIf, *ngFor, *myDirective

  Example: &lt;div *ngIf="condition"&gt;Show&lt;/div&gt;

CUSTOM INJECTORS:
  • Provide different dependency values
  • Override default values from "warehouse"
  • Used for different configs in different parts

  Example: darkInjector provides THEME='dark'</div>
      </div>

      <div class="example-block">
        <div class="example-title">Q2: How to use query without reference variable?</div>
        <div class="code">// WITHOUT #variable
  @Component({
    template: \`&lt;ng-template&gt;...&lt;/ng-template&gt;\`
  })
  export class MyComponent {
    templateRef = viewChild&lt;TemplateRef&gt;(TemplateRef);
  }

// FOR MULTIPLE templates, use #variable + query
  templateOne = viewChild&lt;TemplateRef&gt;('templateOne');
  templateTwo = viewChild&lt;TemplateRef&gt;('templateTwo');</div>
        <p style="margin-top: 8px; color: #51cf66; font-size: 13px;">
          <strong>Key:</strong> viewChild() finds templates without #variable
        </p>
      </div>

      <div class="example-block">
        <div class="example-title">Q3: For inject understanding</div>
        <div class="code">inject() = "Ask warehouse for value instead of @Input"

WITHOUT inject:
  @Input() currency: string;  // Have to declare
  @Input() language: string;  // Have to declare

WITH inject:
  currency = inject(CURRENCY);   // Just ask!
  language = inject(LANGUAGE);   // Just ask!

WHY: Avoid prop drilling in deeply nested components</div>
        <p style="margin-top: 8px; color: #51cf66; font-size: 13px;">
          <strong>Key:</strong> Get value from warehouse automatically
        </p>
      </div>

      <div class="example-block">
        <div class="example-title">Q4: Why only ng-container, how ng-template Out works?</div>
        <div class="code">WHY ng-container (not &lt;div&gt; or &lt;span&gt;):
  • ng-container is INVISIBLE in final DOM
  • &lt;div&gt; creates unwanted wrapper ❌
  • &lt;span&gt; creates unwanted wrapper ❌

HOW ngTemplateOutlet WORKS:
  1. Takes template reference
  2. Renders template at location
  3. Removes ng-container itself
  4. Leaves only template content

EXAMPLE:
  &lt;ng-template #pizza&gt;
    &lt;div class="pizza"&gt;Margherita&lt;/div&gt;
  &lt;/ng-template&gt;

  &lt;ng-container *ngTemplateOutlet="pizza"&gt;
  &lt;/ng-container&gt;

RESULT IN DOM:
  &lt;div class="pizza"&gt;Margherita&lt;/div&gt;
  // No &lt;ng-container&gt; visible! ✅</div>
      </div>

      <div class="example-block">
        <div class="example-title">Q5: Dark mode toggle + CSS vs inject?</div>
        <div class="code">SIMPLE DARK MODE (NO inject needed):
  isDarkMode = signal(false);

  &lt;div [class.dark-mode]="isDarkMode()"&gt;
    &lt;app-header&gt;&lt;/app-header&gt;
    &lt;app-main&gt;&lt;/app-main&gt;
  &lt;/div&gt;

  Everything changes when clicked! 🔄

COMPLEX MULTIPLE THEMES (USE inject):
  Render SAME component with DIFFERENT themes
  at the SAME TIME (not toggling)

  Why? Different "warehouses" for different parts</div>
        <p style="margin-top: 8px; color: #51cf66; font-size: 13px;">
          <strong>Key:</strong> Toggle = CSS class. Simultaneous themes = inject()
        </p>
      </div>

      <div class="example-block">
        <div class="example-title">Q6: Show different parts with different theme?</div>
        <div class="code">SCENARIO A - Simple Toggle:
  Click Button → isDarkMode = true
  ENTIRE app becomes dark ✅

SCENARIO B - Different Sections (inject):
  Same template, rendered 3 times:
  • Section 1 (darkInjector): Header Dark, Main Dark
  • Section 2 (lightInjector): Header Light, Main Light
  • Section 3 (darkInjector): Header Dark, Main Dark

  Different themes SIMULTANEOUSLY (no click)

CODE:
  export const THEME = new InjectionToken('THEME');

  @Component({
    template: \`&lt;div [class]="theme()"&gt;Content&lt;/div&gt;\`
  })
  export class Card {
    theme = inject(THEME);
  }

  // Parent renders with different injectors
  &lt;ng-container *ngTemplateOutlet="card;
    injector: darkInjector"&gt;
  &lt;/ng-container&gt;

  &lt;ng-container *ngTemplateOutlet="card;
    injector: lightInjector"&gt;
  &lt;/ng-container&gt;</div>
      </div>

      <div class="example-block">
        <div class="example-title">Q7: inject() instead of @Input everywhere?</div>
        <div class="code">✅ EXACTLY!

@Input = Manual delivery (pass to each)
inject() = Auto-delivery (available everywhere)

WITHOUT inject (@Input everywhere):
  &lt;app-card [currency]="c"&gt;&lt;/app-card&gt;
  &lt;app-sidebar [currency]="c"&gt;&lt;/app-sidebar&gt;
  &lt;app-header [currency]="c"&gt;&lt;/app-header&gt;
  // ❌ Repeat for EVERY component

WITH inject (One warehouse):
  const warehouse = Injector.create({
    providers: [CURRENCY: '$']
  })

  All components: currency = inject(CURRENCY)
  // ✅ Just ask, no props needed!</div>
        <p style="margin-top: 8px; color: #51cf66; font-size: 13px;">
          <strong>Key:</strong> inject() = automatic @Input for all
        </p>
      </div>

      <h3 style="font-size: 16px; color: #667eea; margin-top: 25px; margin-bottom: 12px;">One-Line Summary</h3>
      <table class="reference-table">
        <thead>
          <tr>
            <th>Question</th>
            <th>Answer</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Q1: Structural Directives?</td>
            <td>Control DOM by injecting TemplateRef with ViewContainerRef</td>
          </tr>
          <tr>
            <td>Q2: Query without #variable?</td>
            <td>Use viewChild(TemplateRef) to query templates directly</td>
          </tr>
          <tr>
            <td>Q3: What is inject()?</td>
            <td>Get values from warehouse instead of passing @Input everywhere</td>
          </tr>
          <tr>
            <td>Q4: Why ng-container?</td>
            <td>It's invisible in final DOM, unlike &lt;div&gt; or &lt;span&gt;</td>
          </tr>
          <tr>
            <td>Q5: Dark mode + inject?</td>
            <td>Only if different sections need different themes simultaneously</td>
          </tr>
          <tr>
            <td>Q6: Different parts + themes?</td>
            <td>Render same component multiple times with different injectors</td>
          </tr>
          <tr>
            <td>Q7: inject() vs @Input?</td>
            <td>inject() = automatic everywhere, @Input = manual per component</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="section">
      <h2 class="section-title">Key Syntax</h2>
      <table class="reference-table">
        <thead>
          <tr>
            <th>Pattern</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr style="background: #f0f4ff;">
            <td colspan="2" style="text-align: left; padding-top: 12px; font-weight: 600; color: #667eea;">Creating &amp; Getting References</td>
          </tr>
          <tr>
            <td><code>&lt;ng-template #myFragment&gt;...&lt;/ng-template&gt;</code></td>
            <td>Template fragment with reference variable</td>
          </tr>
          <tr>
            <td><code>templateRef = viewChild&lt;TemplateRef&gt;(TemplateRef)</code></td>
            <td>Query TemplateRef by type (no #variable)</td>
          </tr>
          <tr>
            <td><code>frag = viewChild&lt;TemplateRef&gt;('myFragment')</code></td>
            <td>Query TemplateRef by reference variable name</td>
          </tr>
          <tr>
            <td><code>private frag = inject(TemplateRef)</code></td>
            <td>Inject TemplateRef in directive</td>
          </tr>
          <tr style="background: #f0f4ff;">
            <td colspan="2" style="text-align: left; padding-top: 12px; font-weight: 600; color: #667eea;">Rendering Templates</td>
          </tr>
          <tr>
            <td><code>&lt;ng-container *ngTemplateOutlet="ref"&gt;</code></td>
            <td>Render template fragment declaratively</td>
          </tr>
          <tr>
            <td><code>private viewContainer = inject(ViewContainerRef)</code></td>
            <td>Inject ViewContainerRef for programmatic rendering</td>
          </tr>
          <tr>
            <td><code>viewContainer.createEmbeddedView(ref)</code></td>
            <td>Render template fragment programmatically</td>
          </tr>
          <tr style="background: #f0f4ff;">
            <td colspan="2" style="text-align: left; padding-top: 12px; font-weight: 600; color: #667eea;">Passing Context/Parameters</td>
          </tr>
          <tr>
            <td><code>&lt;ng-template let-item="value"&gt;</code></td>
            <td>Declare context variable in template</td>
          </tr>
          <tr>
            <td><code>*ngTemplateOutlet="ref; context: {value: 'data'}"</code></td>
            <td>Pass context object with NgTemplateOutlet</td>
          </tr>
          <tr>
            <td><code>createEmbeddedView(ref, {value: 'data'})</code></td>
            <td>Pass context object programmatically</td>
          </tr>
          <tr style="background: #f0f4ff;">
            <td colspan="2" style="text-align: left; padding-top: 12px; font-weight: 600; color: #667eea;">Injectors</td>
          </tr>
          <tr>
            <td><code>*ngTemplateOutlet="ref; injector: customInjector"</code></td>
            <td>Render with custom injector</td>
          </tr>
          <tr>
            <td><code>createEmbeddedView(ref, context, {injector: inj})</code></td>
            <td>Render programmatically with custom injector</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="more-info">
      For more detail, check out the <a href="./components.html#ng-template">&lt;ng-template&gt; in-depth guide</a> for advanced patterns and use cases.
    </div>
  </div>
</div>`;
