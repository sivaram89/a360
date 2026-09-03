//- Markup lifted verbatim from 3 angular-accessibility-summary.html.
export const HTML = `<div class="container">

<header>
    <h1>Angular Accessibility: Quick Guide</h1>
    <p class="subtitle">Simple, practical accessibility patterns. Small and focused.</p>
</header>

<!-- QUICK SUMMARY (from your notes) -->
<div class="summary">
    <h3>📌 Quick Memory Sheet</h3>
    <ol>
        <li><strong>ARIA</strong> = Extra info for screen readers</li>
        <li><strong>Prefer native</strong> <code>&lt;button&gt;</code>, <code>&lt;input&gt;</code>, <code>&lt;a&gt;</code> instead of clickable divs</li>
        <li><strong>LiveAnnouncer</strong> = Read messages aloud</li>
        <li><strong>cdkTrapFocus</strong> = Keep keyboard inside modal</li>
        <li><strong>Focus should move</strong> after route navigation</li>
        <li><strong>aria-current</strong> = Identify active menu links</li>
        <li><strong>Custom components</strong> need <code>role</code> and <code>aria-*</code></li>
        <li><strong>aria-label</strong> = For icon-only buttons</li>
        <li><strong>Labels</strong> = For all form fields</li>
        <li><strong>Lazy content</strong> (<code>@defer</code>) needs live region to announce</li>
    </ol>
</div>

<!-- MAIN CONTENT -->
<h2>1. ARIA Labels for Icon Buttons</h2>

<div class="concept">
    <div class="problem">Problem:</div>
    <p>Screen readers can't understand a button with only an icon (no text).</p>
    <div class="solution">Solution:</div>
    <div class="code-block"><code>&lt;!-- Static --&gt;
&lt;button aria-label="Save"&gt;💾&lt;/button&gt;

&lt;!-- Dynamic (data-driven) --&gt;
&lt;button [aria-label]="actionLabel"&gt;💾&lt;/button&gt;</code></div>

    <div class="action-items">
        <strong>📋 Dev TODO:</strong>
        Audit icon buttons → add <code>aria-label</code> to each.
    </div>
</div>

<h2>2. Use Native Elements (Not Fake Divs)</h2>

<div class="concept">
    <div class="grid-2">
        <div class="bad">
            <div class="code-block"><code>&lt;!-- Div "button" --&gt;
&lt;div (click)="save()"&gt;
  Save
&lt;/div&gt;

&lt;!-- Problems:
- Not keyboard-focusable
- No Enter/Space activation
- Screen reader: "Div" --&gt;</code></div>
        </div>
        <div class="good">
            <div class="code-block"><code>&lt;!-- Real button --&gt;
&lt;button (click)="save()"&gt;
  Save
&lt;/button&gt;

&lt;!-- Free:
- Keyboard access
- Enter/Space works
- Screen reader: "Save, button" --&gt;</code></div>
        </div>
    </div>

    <p><strong>Same for custom components:</strong> Build on top of native, not from scratch.</p>
    <div class="code-block"><code>&lt;!-- ✅ Wraps real button --&gt;
&lt;button appMyFancyButton&gt;Click me&lt;/button&gt;

&lt;!-- Uses attribute selector on native &lt;button&gt; --&gt;</code></div>

    <div class="action-items">
        <strong>📋 Dev TODO:</strong>
        Grep for <code>&lt;div (click)&gt;</code> → replace with <code>&lt;button&gt;</code>.
    </div>
</div>

<h2>3. LiveAnnouncer (Screen Reader Announcements)</h2>

<div class="concept">
    <div class="problem">Problem:</div>
    <p>User clicks Save. A toast appears visually. Blind users don't know.</p>
    <div class="solution">Solution:</div>
    <div class="code-block"><code>import { LiveAnnouncer } from '@angular/cdk/a11y';

export class SaveComponent {
  private announcer = inject(LiveAnnouncer);

  save() {
    // ...save logic
    this.announcer.announce('Data saved successfully');
    // Screen reader reads this immediately
  }
}</code></div>

    <div class="action-items">
        <strong>📋 Dev TODO:</strong>
        Announce important events (save, error, delete, form submit).
    </div>
</div>

<h2>4. cdkTrapFocus (Modal Focus Trap)</h2>

<div class="concept">
    <div class="problem">Problem:</div>
    <p>User opens modal. Presses Tab. Focus moves behind the modal. Confusion.</p>
    <div class="solution">Solution:</div>
    <div class="code-block"><code>&lt;div cdkTrapFocus&gt;
  &lt;h2&gt;Confirm Delete&lt;/h2&gt;
  &lt;button&gt;Cancel&lt;/button&gt;
  &lt;button&gt;Delete&lt;/button&gt;
&lt;/div&gt;

&lt;!-- Tab now cycles inside modal only --&gt;</code></div>

    <div class="action-items">
        <strong>📋 Dev TODO:</strong>
        Add to modals, dialogs, dropdowns. Also handle Escape to close.
    </div>
</div>

<h2>5. Accessible Custom Components (role + aria-*)</h2>

<div class="concept">
    <p>Custom progress bar example:</p>

    <div class="code-block"><code>@Component({
  selector: 'app-progress-bar',
  template: '&lt;div class="bar" [style.width.%]="value()"&gt;&lt;/div&gt;',
  host: {
    role: 'progressbar',
    'aria-valuemin': '0',
    'aria-valuemax': '100',
    '[attr.aria-valuenow]': 'value()'
  }
})
export class ProgressBarComponent {
  value = input(0);
}</code></div>

    <p>Screen reader now says: <em>"Progress bar, 50 percent"</em></p>

    <div class="action-items">
        <strong>📋 Dev TODO:</strong>
        For every custom component with a role → add <code>role</code> + relevant <code>aria-*</code>.
    </div>
</div>

<h2>6. Focus Management After Navigation</h2>

<div class="concept">
    <div class="problem">Problem:</div>
    <p>Route changes. Visual users see new page. Screen reader users are still stuck on old nav link.</p>
    <div class="solution">Solution:</div>
    <div class="code-block"><code>import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

constructor() {
  this.router.events.pipe(
    filter(e =&gt; e instanceof NavigationEnd)
  ).subscribe(() =&gt; {
    document.querySelector&lt;HTMLElement&gt;('#main-content-header')?.focus();
  });
}</code></div>

    <p><strong>Example:</strong> User clicks "Terminal Games" → Focus jumps to the "Terminal Games" heading instead of staying in the nav.</p>

    <div class="action-items">
        <strong>📋 Dev TODO:</strong>
        Add <code>id="main-content-header"</code> + <code>tabindex="-1"</code> to page headings. Set up router subscriber once at app level.
    </div>
</div>

<h2>7. Active Link with aria-current</h2>

<div class="concept">
    <p>Visual highlight isn't enough. Add <code>aria-current</code>:</p>

    <div class="code-block"><code>&lt;nav&gt;
  &lt;a routerLink="home"
     routerLinkActive="active-page"
     ariaCurrentWhenActive="page"&gt;Home&lt;/a&gt;

  &lt;a routerLink="about"
     routerLinkActive="active-page"
     ariaCurrentWhenActive="page"&gt;About&lt;/a&gt;
&lt;/nav&gt;</code></div>

    <p>Screen reader says: <em>"Home, current page"</em></p>

    <div class="action-items">
        <strong>📋 Dev TODO:</strong>
        Add <code>ariaCurrentWhenActive="page"</code> to all <code>routerLinkActive</code> links.
    </div>
</div>

<h2>8. Announce Deferred Content (@defer)</h2>

<div class="concept">
    <div class="problem">Problem:</div>
    <p>Content loaded via <code>@defer</code>. Screen reader has no idea it appeared.</p>
    <div class="solution">Solution:</div>
    <p>Wrap in a live region:</p>

    <div class="code-block"><code>&lt;div aria-live="polite"&gt;
  @defer {
    &lt;app-report-table /&gt;
  } @placeholder {
    Loading reports...
  }
&lt;/div&gt;</code></div>

    <p><strong>Screen reader hears:</strong></p>
    <ul>
        <li>First: "Loading reports..."</li>
        <li>Then: "Report table loaded"</li>
    </ul>

    <div class="action-items">
        <strong>📋 Dev TODO:</strong>
        For every <code>@defer</code> block with meaningful content → wrap in <code>aria-live="polite"</code>.
    </div>
</div>

<!-- YOUR DOUBT -->
<h2>Your Doubt</h2>

<div class="doubt">
    <div class="doubt-q">Q: HTML Attributes vs Properties — what's the difference?</div>

    <table>
        <tbody><tr>
            <th></th>
            <th>Attribute</th>
            <th>Property</th>
        </tr>
        <tr>
            <td><strong>Where</strong></td>
            <td>HTML markup</td>
            <td>DOM object in JavaScript</td>
        </tr>
        <tr>
            <td><strong>Naming</strong></td>
            <td>lowercase: <code>tabindex</code></td>
            <td>camelCase: <code>tabIndex</code></td>
        </tr>
        <tr>
            <td><strong>Static value</strong></td>
            <td><code>aria-label="Save"</code></td>
            <td>—</td>
        </tr>
        <tr>
            <td><strong>Dynamic binding</strong></td>
            <td><code>[attr.aria-label]="label"</code></td>
            <td><code>[aria-label]="label"</code></td>
        </tr>
        <tr>
            <td><strong>Structured values</strong></td>
            <td>❌ Strings only</td>
            <td>✅ Arrays, objects (e.g., <code>[ariaLabelledByElements]="[el1, el2]"</code>)</td>
        </tr>
    </tbody></table>

    <p><strong>Rule of thumb:</strong></p>
    <ul>
        <li><strong>Static string</strong> → HTML attribute: <code>aria-label="Save"</code></li>
        <li><strong>Dynamic string</strong> → Property binding: <code>[aria-label]="label"</code></li>
        <li><strong>Non-string values (arrays, objects)</strong> → Property binding: <code>[ariaLabelledByElements]="[title, desc]"</code></li>
    </ul>

    <div class="code-block"><code>&lt;!-- Property binding uses element reference array --&gt;
&lt;h2 #dialogTitle&gt;Attention&lt;/h2&gt;
&lt;p #dialogDescription&gt;Please review your answers&lt;/p&gt;
&lt;section role="dialog"
         [ariaLabelledByElements]="[dialogTitle, dialogDescription]"&gt;
  &lt;ng-content /&gt;
&lt;/section&gt;</code></div>
</div>

<!-- MINIMAL DIAGNOSTIC/DESIGN -->
<h2>Quick Design &amp; Diagnostic Notes</h2>

<div class="concept">
    <div class="concept-title">🏗️ Design</div>
    <ul>
        <li><strong>Container pattern:</strong> Wrap native <code>&lt;input&gt;</code> in your custom component, expose it via content projection (like <code>MatFormField</code>)</li>
        <li><strong>Attribute selector on native:</strong> <code>&lt;button appMyDirective&gt;</code> keeps all native accessibility</li>
        <li><strong>Angular Aria / CDK a11y:</strong> Use for accordion, combobox, listbox, menu, tabs — pre-built accessible patterns</li>
    </ul>
</div>

<div class="concept">
    <div class="concept-title">🔍 Diagnostic</div>
    <ul>
        <li><strong>Test with keyboard only:</strong> Can you Tab through everything? Enter/Space works?</li>
        <li><strong>Test with screen reader:</strong> macOS VoiceOver (Cmd+F5), NVDA on Windows</li>
        <li><strong>DevTools Accessibility tab:</strong> Chrome shows computed ARIA properties</li>
        <li><strong>Lighthouse audit:</strong> Runs automated a11y checks</li>
        <li><strong>angular-eslint</strong> a11y rules: catch issues at build time</li>
    </ul>
</div>

<!-- FINAL CHECKLIST -->
<h2>Cheat Sheet</h2>

<div class="concept">
    <div class="grid-2">
        <div>
            <strong>✅ DO</strong>
            <ul>
                <li>Use native <code>&lt;button&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;input&gt;</code></li>
                <li>Add <code>aria-label</code> to icon buttons</li>
                <li>Trap focus in modals (<code>cdkTrapFocus</code>)</li>
                <li>Move focus after navigation</li>
                <li>Use <code>ariaCurrentWhenActive</code></li>
                <li>Wrap <code>@defer</code> in <code>aria-live</code></li>
                <li>Announce actions (<code>LiveAnnouncer</code>)</li>
                <li>Add <code>role</code> + <code>aria-*</code> to custom components</li>
                <li>Label all form fields</li>
            </ul>
        </div>
        <div>
            <strong>❌ DON'T</strong>
            <ul>
                <li>Use <code>&lt;div (click)&gt;</code> as button</li>
                <li>Leave icon-only buttons unlabeled</li>
                <li>Rely on visual cues alone</li>
                <li>Skip focus management after navigation</li>
                <li>Forget <code>aria-current</code> for active links</li>
                <li>Load content silently with <code>@defer</code></li>
                <li>Fake components (build on native)</li>
                <li>Skip Lighthouse a11y audit</li>
            </ul>
        </div>
    </div>
</div>

</div>`;
