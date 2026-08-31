//- Hand-written addition to the ported cookbook: a quick summary of every directive
//- concept and its syntax, injected at the top of the page (see cookbook-guide.ts).
//- Uses the source doc's own classes so it looks native to that page.
//- Lives outside the generated page folder so `node tools/port-reference-docs.js` cannot wipe it.
export const QUICK_SUMMARY = `
<section>
  <h2>📌 Quick Summary — every concept &amp; syntax</h2>

  <div class="section-intro">
    The whole directive surface on one screen: what the three kinds are, every built-in,
    and the exact syntax for writing your own. Skim this first, then use the problems below to drill.
  </div>

  <h3>1. The three kinds of directive</h3>
  <table class="comparison-table">
    <thead>
      <tr><th>Kind</th><th>What it is</th><th>Selector</th><th>Owns a template?</th><th>Example</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Component</strong></td>
        <td>A directive <em>with</em> a template — the only kind that renders its own markup</td>
        <td><code>app-card</code></td>
        <td>Yes</td>
        <td><code>@Component</code></td>
      </tr>
      <tr>
        <td><strong>Attribute directive</strong></td>
        <td>Changes the look or behaviour of an element that already exists</td>
        <td><code>[appHighlight]</code></td>
        <td>No</td>
        <td><code>ngClass</code>, <code>ngModel</code></td>
      </tr>
      <tr>
        <td><strong>Structural directive</strong></td>
        <td>Adds or removes elements from the DOM by stamping a template</td>
        <td><code>[appIf]</code> used as <code>*appIf</code></td>
        <td>Renders one it is handed</td>
        <td><code>*ngIf</code>, <code>*ngFor</code></td>
      </tr>
    </tbody>
  </table>

  <div class="key-point">
    <strong>One sentence:</strong> a component brings its own HTML, an attribute directive decorates
    someone else's HTML, and a structural directive decides whether that HTML exists at all.
  </div>

  <h3>2. Built-ins cheat sheet</h3>
  <table class="comparison-table">
    <thead>
      <tr><th>Current</th><th>Legacy equivalent</th><th>Use it for</th></tr>
    </thead>
    <tbody>
      <tr><td><code>&#64;if</code> / <code>&#64;else if</code> / <code>&#64;else</code></td><td><code>*ngIf</code>, <code>ngIfElse</code></td><td>Conditional rendering</td></tr>
      <tr><td><code>&#64;for (x of xs; track x.id)</code> + <code>&#64;empty</code></td><td><code>*ngFor</code> + <code>trackBy</code></td><td>Lists — <code>track</code> is required</td></tr>
      <tr><td><code>&#64;switch</code> / <code>&#64;case</code> / <code>&#64;default</code></td><td><code>[ngSwitch]</code>, <code>*ngSwitchCase</code></td><td>Multi-branch rendering</td></tr>
      <tr><td><code>&#64;defer (on viewport)</code></td><td>—</td><td>Lazy-load a block and its imports</td></tr>
      <tr><td><code>[class.x]</code> / <code>[style.x]</code></td><td><code>[ngClass]</code> / <code>[ngStyle]</code></td><td>Single class or style — cheaper than the map form</td></tr>
      <tr><td><code>[ngClass]</code> / <code>[ngStyle]</code></td><td>same</td><td>Still right when the whole map is dynamic</td></tr>
      <tr><td><code>[(ngModel)]</code></td><td>same</td><td>Template-driven forms only</td></tr>
      <tr><td><code>NgOptimizedImage</code> (<code>ngSrc</code>)</td><td><code>src</code></td><td>Images — see §7</td></tr>
      <tr><td><code>[ngTemplateOutlet]</code></td><td>same</td><td>Render a <code>&lt;ng-template&gt;</code> you were handed</td></tr>
      <tr><td><code>[ngComponentOutlet]</code></td><td>same</td><td>Render a component chosen at runtime</td></tr>
    </tbody>
  </table>

  <h3>3. Attribute directive — full syntax</h3>
  <span class="code-label">Attribute directive</span>
  <div class="code-block"><code>import { Directive, ElementRef, Renderer2, inject, input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',      // used as &lt;tr appHighlight&gt;
  standalone: true,                // the default since v19 — no NgModule
  host: {                          // preferred over @HostBinding / @HostListener
    '[class.is-active]': 'active()',           // host binding
    '[attr.aria-current]': 'active() ? "true" : null',
    '(mouseenter)': 'paint(color())',          // host listener
    '(mouseleave)': 'paint(null)',
  },
})
export class HighlightDirective {
  //- signal inputs: alias with { alias: 'x' }, make required with input.required
  readonly color = input('yellow', { alias: 'appHighlight' });
  readonly active = input(false, { transform: booleanAttribute });

  private readonly el = inject(ElementRef&lt;HTMLElement&gt;);
  private readonly renderer = inject(Renderer2);

  private paint(c: string | null): void {
    //- Renderer2, not el.nativeElement.style — works with SSR and hydration
    this.renderer.setStyle(this.el.nativeElement, 'background-color', c);
  }
}</code></div>

  <div class="gotcha">
    <strong>Don't:</strong> touch <code>el.nativeElement.style</code> directly. It breaks server-side
    rendering and anything that runs outside a browser. Use <code>Renderer2</code>, or better, a host binding.
  </div>

  <h3>4. Structural directive — full syntax</h3>
  <span class="code-label">Structural directive</span>
  <div class="code-block"><code>import { Directive, TemplateRef, ViewContainerRef, inject, effect, input } from '@angular/core';

@Directive({ selector: '[appIf]' })
export class AppIfDirective {
  private readonly tpl = inject(TemplateRef&lt;unknown&gt;);   // the markup to stamp
  private readonly vcr = inject(ViewContainerRef);        // where to stamp it

  readonly appIf = input.required&lt;boolean&gt;();

  constructor() {
    effect(() =&gt; {
      this.vcr.clear();
      if (this.appIf()) this.vcr.createEmbeddedView(this.tpl);
    });
  }
}</code></div>

  <div class="quick-ref">
    <div class="quick-ref-item">
      <div class="quick-ref-title">The <code>*</code> is only sugar</div>
      <code>&lt;div *appIf="ready"&gt;Hi&lt;/div&gt;</code> is compiled to
      <code>&lt;ng-template [appIf]="ready"&gt;&lt;div&gt;Hi&lt;/div&gt;&lt;/ng-template&gt;</code>.
      That is why the directive receives a <code>TemplateRef</code> and the element never exists until you stamp it.
    </div>
    <div class="quick-ref-item">
      <div class="quick-ref-title">Microsyntax</div>
      <code>*appFor="let item of items; let i = index; trackBy: byId"</code> — each clause after the
      first becomes an input named <code>appForOf</code>, <code>appForTrackBy</code>, … and
      <code>let x</code> pulls a value out of the context object you pass to <code>createEmbeddedView</code>.
    </div>
    <div class="quick-ref-item">
      <div class="quick-ref-title">Typing the context</div>
      A <code>static ngTemplateContextGuard</code> tells the compiler what <code>let-</code> variables
      are, so the template stays type-checked.
    </div>
  </div>

  <h3>5. Host bindings &amp; listeners</h3>
  <table class="comparison-table">
    <thead><tr><th>Goal</th><th>Modern (<code>host</code> object)</th><th>Decorator form</th></tr></thead>
    <tbody>
      <tr><td>Set a class</td><td><code>'[class.open]': 'isOpen()'</code></td><td><code>&#64;HostBinding('class.open')</code></td></tr>
      <tr><td>Set an attribute</td><td><code>'[attr.role]': '"button"'</code></td><td><code>&#64;HostBinding('attr.role')</code></td></tr>
      <tr><td>Static attribute</td><td><code>'role': 'button'</code></td><td>—</td></tr>
      <tr><td>Listen on the host</td><td><code>'(click)': 'onClick($event)'</code></td><td><code>&#64;HostListener('click', ['$event'])</code></td></tr>
      <tr><td>Listen on window/document</td><td>—</td><td><code>&#64;HostListener('window:resize')</code></td></tr>
    </tbody>
  </table>

  <h3>6. Directive composition API</h3>
  <span class="code-label">hostDirectives</span>
  <div class="code-block"><code>@Component({
  selector: 'app-menu',
  hostDirectives: [
    CdkTrapFocus,                                  // apply as-is
    {
      directive: HasColor,
      inputs: ['color: menuColor'],                // expose HasColor.color as menuColor
      outputs: ['colorChange'],                    // re-emit its output
    },
  ],
  template: '...',
})
export class Menu {}</code></div>
  <div class="key-point">
    Composition beats inheritance here: behaviour is applied to the <em>host</em> element, several
    directives can be stacked, and only the inputs you list are re-exposed. Host directives must be
    standalone, and they run <strong>before</strong> the component's own bindings.
  </div>

  <h3>7. NgOptimizedImage</h3>
  <table class="comparison-table">
    <thead><tr><th>Attribute</th><th>What it does</th><th>When</th></tr></thead>
    <tbody>
      <tr><td><code>ngSrc</code></td><td>Replaces <code>src</code> and turns the optimiser on</td><td>Always (it is the selector)</td></tr>
      <tr><td><code>width</code> + <code>height</code></td><td>Reserves space — kills layout shift</td><td>Required unless <code>fill</code></td></tr>
      <tr><td><code>fill</code></td><td>Image stretches to a positioned parent instead</td><td>Unknown intrinsic size</td></tr>
      <tr><td><code>priority</code></td><td><code>fetchpriority=high</code>, eager load, adds a preload hint</td><td>The LCP image only — never more than one or two</td></tr>
      <tr><td><code>loading</code></td><td><code>lazy</code> by default for everything not <code>priority</code></td><td>Below the fold</td></tr>
      <tr><td><code>sizes</code> + <code>srcset</code></td><td>Serves the right resolution per viewport</td><td>Responsive images</td></tr>
      <tr><td><code>placeholder</code></td><td>Blurred low-res stand-in while loading</td><td>Slow networks, hero images</td></tr>
      <tr><td><code>provideImgixLoader(...)</code></td><td>Rewrites URLs for your CDN</td><td>Images served from a CDN</td></tr>
    </tbody>
  </table>
  <div class="gotcha">
    <strong>Marking everything <code>priority</code> is the same as marking nothing:</strong> the browser
    can only prioritise a few requests. One LCP image gets it; the rest stay lazy.
  </div>

  <h3>8. Inputs, outputs &amp; DI inside a directive</h3>
  <div class="code-block"><code>readonly size  = input&lt;'sm' | 'lg'&gt;('sm');   // signal input
readonly value = model&lt;string&gt;('');          // two-way: [(value)]
readonly opened = output&lt;void&gt;();            // (opened)="..."

//- what a directive usually injects
inject(ElementRef);        // the host element
inject(Renderer2);         // safe DOM writes
inject(TemplateRef);       // structural only — the markup to stamp
inject(ViewContainerRef);  // structural only — where to stamp it
inject(NgControl);         // form directives — reach the control it is attached to</code></div>

  <h3>9. Selector forms</h3>
  <table class="comparison-table">
    <thead><tr><th>Selector</th><th>Matches</th></tr></thead>
    <tbody>
      <tr><td><code>[appFoo]</code></td><td>Any element with that attribute — the normal case</td></tr>
      <tr><td><code>button[appFoo]</code></td><td>Only that attribute on a <code>&lt;button&gt;</code></td></tr>
      <tr><td><code>.foo</code></td><td>Any element with the class</td></tr>
      <tr><td><code>[appFoo]:not(a)</code></td><td>Everything except anchors</td></tr>
      <tr><td><code>[appA], [appB]</code></td><td>Either attribute (comma = OR)</td></tr>
      <tr><td><code>img[ngSrc]</code></td><td>How <code>NgOptimizedImage</code> hooks itself in silently</td></tr>
    </tbody>
  </table>

  <h3>10. Which one do I reach for?</h3>
  <div class="quick-ref">
    <div class="quick-ref-item">
      <div class="quick-ref-title">Changing how one existing element looks or behaves</div>
      Attribute directive. If it is a single class or style, a plain <code>[class.x]</code> binding is enough — don't write a directive.
    </div>
    <div class="quick-ref-item">
      <div class="quick-ref-title">Deciding whether markup exists, or repeating it</div>
      Built-in control flow (<code>&#64;if</code> / <code>&#64;for</code>) first. Write a structural directive only for a rule you reuse — permissions, feature flags, lazy stamping.
    </div>
    <div class="quick-ref-item">
      <div class="quick-ref-title">Same behaviour needed on several components</div>
      <code>hostDirectives</code> — not a base class.
    </div>
    <div class="quick-ref-item">
      <div class="quick-ref-title">It needs its own markup</div>
      That is a component, not a directive.
    </div>
  </div>
</section>
`;
