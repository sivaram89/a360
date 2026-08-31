//- Markup lifted verbatim from angular-concepts-mindmap.html.
export const HTML = `<div class="container">
  <div class="header">
    <h1>Angular Concepts Mind-Map</h1>
    <p>Differentiate, understand, and choose the right pattern 🧠</p>
  </div>
  <div class="content">

    <!-- QUESTION 1 & 4 -->
    <div class="comparison-section">
      <h2>Structural Directives vs Templates</h2>
      <div class="vs-box">
        <div class="vs-item">
          <h4>Structural Directives (*ngIf, *ngFor)</h4>
          <p>Control what renders in the DOM. Simple conditional/loop rendering.</p>
          <div class="code-snippet">*ngIf="isDark"
*ngFor="let item of items"</div>
        </div>
        <div class="vs-label">VS</div>
        <div class="vs-item">
          <h4>Templates (ng-template)</h4>
          <p>Define fragments NOT rendered by default. Render on-demand, reusable.</p>
          <div class="code-snippet">&lt;ng-template #myTemplate&gt;
  Content
&lt;/ng-template&gt;</div>
        </div>
      </div>
      <div style="background: white; padding: 14px; border-radius: 8px; border-left: 4px solid #51cf66; color: #555; font-size: 13px;">
        <strong style="color: #51cf66;">Rule:</strong> Use directives for simple logic. Use templates for complex, reusable layouts.
      </div>
    </div>

    <!-- QUESTION 2 -->
    <div class="comparison-section">
      <h2>ViewChild Query: With vs Without Reference</h2>
      <div class="vs-box">
        <div class="vs-item">
          <h4>WITH Template Reference</h4>
          <p>Name the template in HTML, query by name.</p>
          <div class="code-snippet">&lt;ng-template #myTpl&gt;...
myTpl = viewChild&lt;TemplateRef&gt;(
  'myTpl'
);</div>
        </div>
        <div class="vs-label">VS</div>
        <div class="vs-item">
          <h4>WITHOUT Reference (By Type)</h4>
          <p>Query a component/directive by its type, no name needed.</p>
          <div class="code-snippet">myTpl = viewChild(
  SomeComponent
);</div>
        </div>
      </div>
      <div style="background: white; padding: 14px; border-radius: 8px; border-left: 4px solid #51cf66; color: #555; font-size: 13px;">
        <strong style="color: #51cf66;">When to use without reference:</strong> Query a child component's template by its class type.
      </div>
    </div>

    <!-- QUESTION 3 -->
    <div class="comparison-section">
      <h2>Constructor Injection vs Signal Inject()</h2>
      <div class="vs-box">
        <div class="vs-item">
          <h4>Constructor Injection (Old)</h4>
          <p>Dependencies passed to constructor. Initialized at build time.</p>
          <div class="code-snippet">constructor(
  private service: MyService
) {}</div>
        </div>
        <div class="vs-label">VS</div>
        <div class="vs-item">
          <h4>Signal inject() (Modern)</h4>
          <p>Cleaner, works with signals, injected where needed.</p>
          <div class="code-snippet">private service =
  inject(MyService);</div>
        </div>
      </div>
      <div style="background: white; padding: 14px; border-radius: 8px; border-left: 4px solid #51cf66; color: #555; font-size: 13px;">
        <strong style="color: #51cf66;">Modern Angular:</strong> Prefer inject(). Cleaner, more testable.
      </div>
    </div>

    <!-- QUESTION 5 & 6 -->
    <div class="comparison-section">
      <h2>Dark Mode: CSS Class vs Passing Theme vs Inject</h2>
      <div class="vs-box">
        <div class="vs-item">
          <h4>1. CSS Class (Simplest)</h4>
          <p>Parent toggles class, child inherits CSS automatically. No communication needed.</p>
          <div class="code-snippet">&lt;div [class.dark]="isDark"&gt;
  &lt;child&gt;&lt;/child&gt;
&lt;/div&gt;</div>
        </div>
        <div class="vs-label">→</div>
        <div class="vs-item">
          <h4>2. Pass via @Input</h4>
          <p>Parent explicitly tells child the theme. Child reacts to it.</p>
          <div class="code-snippet">@Input() theme: string;

&lt;child [theme]="theme"&gt;
&lt;/child&gt;</div>
        </div>
      </div>
      <div class="vs-box">
        <div class="vs-item">
          <h4>3. Use inject()</h4>
          <p>Child asks for theme from a service. Works everywhere, no prop drilling.</p>
          <div class="code-snippet">private theme =
  inject(ThemeService);</div>
        </div>
        <div class="vs-label"></div>
        <div class="vs-item">
          <h4>4. ng-template + *ngIf</h4>
          <p>Define theme-specific layouts, switch between them.</p>
          <div class="code-snippet">&lt;ng-template #dark&gt;...
&lt;ng-template #light&gt;...

*ngIf="isDark; then dark"</div>
        </div>
      </div>
      <div style="background: white; padding: 14px; border-radius: 8px; border-left: 4px solid #51cf66; color: #555; font-size: 13px; margin-top: 14px;">
        <strong style="color: #51cf66;">Rule:</strong> CSS class for inheritance. @Input for config. inject() for services. ng-template for alternative layouts.
      </div>
    </div>

    <!-- QUESTION 7 -->
    <div class="comparison-section">
      <h2>@Input vs inject() - When to Use Which</h2>
      <div class="vs-box">
        <div class="vs-item">
          <h4>@Input (Parent → Child)</h4>
          <p><strong>Explicit contract.</strong> Parent decides what to pass. Child declares expectations.</p>
          <div class="code-snippet">@Input() config: string;
@Input() theme: string;</div>
        </div>
        <div class="vs-label">VS</div>
        <div class="vs-item">
          <h4>inject() (Global Access)</h4>
          <p><strong>Implicit dependency.</strong> Child fetches what it needs from services.</p>
          <div class="code-snippet">config = inject(ConfigSvc);
theme = inject(ThemeSvc);</div>
        </div>
      </div>
      <div style="background: white; padding: 14px; border-radius: 8px; border-left: 4px solid #51cf66; color: #555; font-size: 13px; margin-top: 14px;">
        <strong style="color: #51cf66;">Philosophy:</strong> Input = data flows down. Inject = dependencies flow everywhere.
      </div>
    </div>

    <!-- DECISION TREE -->
    <div class="decision-tree">
      <h3>⚡ Quick Decision Tree</h3>
      <div class="tree-item">
        <strong>Do you need to hide/show content conditionally?</strong>
        <p>→ Use <code>*ngIf</code> (structural directive)</p>
      </div>
      <div class="tree-item">
        <strong>Do you need to reuse the same template in multiple places?</strong>
        <p>→ Use <code>&lt;ng-template&gt;</code> + <code>*ngTemplateOutlet</code></p>
      </div>
      <div class="tree-item">
        <strong>Do you need different HTML for different themes?</strong>
        <p>→ Use <code>&lt;ng-template&gt;</code> with <code>*ngIf</code> to switch</p>
      </div>
      <div class="tree-item">
        <strong>Does child need data from parent?</strong>
        <p>→ Use <code>@Input()</code> for explicit contract</p>
      </div>
      <div class="tree-item">
        <strong>Does child need a service?</strong>
        <p>→ Use <code>inject(ServiceClass)</code></p>
      </div>
      <div class="tree-item">
        <strong>Does every component need the theme, deeply nested?</strong>
        <p>→ Use <code>inject(ThemeService)</code>. No prop drilling!</p>
      </div>
    </div>

    <!-- PATTERN SUMMARY -->
    <div class="pattern-section">
      <h3>Pattern Summary: When &amp; Why</h3>
      <div class="pattern-row">
        <strong>Structural Directives (*ngIf, *ngFor)</strong>
        <p>Render/hide content based on conditions. Simple, built-in.</p>
      </div>
      <div class="pattern-row">
        <strong>ng-template + NgTemplateOutlet</strong>
        <p>Reusable template fragments. Render on-demand, pass context.</p>
      </div>
      <div class="pattern-row">
        <strong>ViewChild Query</strong>
        <p>Access template/component from component class. Programmatic control.</p>
      </div>
      <div class="pattern-row">
        <strong>inject()</strong>
        <p>Access services globally. No prop drilling, cleaner code.</p>
      </div>
      <div class="pattern-row">
        <strong>@Input</strong>
        <p>Explicit parent → child communication. Clear contract.</p>
      </div>
      <div class="pattern-row">
        <strong>ng-template with *ngIf</strong>
        <p>Alternative layouts based on conditions (light/dark theme).</p>
      </div>
    </div>

  </div>
</div>`;
