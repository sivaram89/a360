//- Markup lifted verbatim from ng-container.html.
export const HTML = `<div class="container">
  <div class="header">
    <h1>ng-container</h1>
    <p>Invisible wrapper for grouping elements ✨</p>
  </div>
  <div class="content">

    <div class="section">
      <h2 class="section-title">What It Is</h2>
      <div class="intro">
        A special Angular element that groups template elements <strong>without creating a DOM node</strong>. Perfect for organizing code without extra wrapper divs.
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
            <td><code>&lt;ng-container&gt;...&lt;/ng-container&gt;</code></td>
            <td>Group elements (no DOM node)</td>
          </tr>
          <tr>
            <td><code>&lt;ng-container *ngIf="condition"&gt;</code></td>
            <td>Conditional without wrapper</td>
          </tr>
          <tr>
            <td><code>&lt;ng-container *ngFor="let item of items"&gt;</code></td>
            <td>Loop without wrapper</td>
          </tr>
          <tr>
            <td><code>&lt;ng-container *ngTemplateOutlet="ref"&gt;</code></td>
            <td>Render template without wrapper</td>
          </tr>
          <tr>
            <td><code>&lt;ng-container [ngComponentOutlet]="comp()"&gt;</code></td>
            <td>Render dynamic component without wrapper</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="section">
      <h2 class="section-title">Common Use Cases</h2>
      <table class="use-case-table">
        <thead>
          <tr>
            <th>Use Case</th>
            <th>Example</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Conditional rendering</td>
            <td><code>&lt;ng-container *ngIf="isDark"&gt;&lt;p&gt;Dark&lt;/p&gt;&lt;/ng-container&gt;</code></td>
          </tr>
          <tr>
            <td>Loops without div wrapper</td>
            <td><code>&lt;ng-container *ngFor="let item of items"&gt;&lt;p&gt;{{ item }}&lt;/p&gt;&lt;/ng-container&gt;</code></td>
          </tr>
          <tr>
            <td>Render template</td>
            <td><code>&lt;ng-container *ngTemplateOutlet="myTemplate"&gt;&lt;/ng-container&gt;</code></td>
          </tr>
          <tr>
            <td>Dynamic components</td>
            <td><code>&lt;ng-container [ngComponentOutlet]="component()"&gt;&lt;/ng-container&gt;</code></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="section">
      <h2 class="section-title">Key Points</h2>
      <div class="remember">
        <ul>
          <li><strong>✅ No DOM node:</strong> &lt;ng-container&gt; itself doesn't render to DOM, only its content</li>
          <li><strong>✅ Use with directives:</strong> Perfect with *ngIf, *ngFor, *ngTemplateOutlet</li>
          <li><strong>❌ No attribute bindings:</strong> Bindings on &lt;ng-container&gt; are ignored</li>
          <li><strong>💡 Common pattern:</strong> Use whenever you need a wrapper without extra HTML</li>
        </ul>
      </div>
    </div>

  </div>
</div>`;
