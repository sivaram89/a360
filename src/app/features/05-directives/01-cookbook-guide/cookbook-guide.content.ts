//- Markup lifted verbatim from directives-comprehensive-guide.html.
export const HTML = `<div class="container">
        <header>
            <h1>Angular Directives: Problem-Based Cookbook</h1>
            <p class="subtitle">Practical guide to Attribute Directives, Structural Directives, Composition API, and Image Optimization. Real problems. Real solutions. Decision-making for architects.</p>
        </header>

        <!-- QUICK REFRESH: SYNTAX -->
        <section id="quick-refresh">
            <h2>Quick Refresh: Essential Patterns</h2>
            <p>Before diving into problems, here are the core syntax patterns you'll use. Bookmark this section.</p>

            <div class="quick-ref">
                <div class="quick-ref-item">
                    <div class="quick-ref-title">1. Basic Attribute Directive</div>
                    <div class="code-block">
                        <code>import { Directive, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  constructor(el: ElementRef, renderer: Renderer2) {
    renderer.setStyle(el.nativeElement, 'background-color', 'yellow');
  }
}</code>
                    </div>
                    <p><strong>Usage:</strong> <code>&lt;div appHighlight&gt;&lt;/div&gt;</code></p>
                </div>

                <div class="quick-ref-item">
                    <div class="quick-ref-title">2. Host Binding &amp; Listening</div>
                    <div class="code-block">
                        <code>@Directive({
  selector: '[appButton]',
  standalone: true
})
export class ButtonDirective {
  @HostBinding('class.active') isActive = false;

  @HostListener('click')
  onClick() {
    this.isActive = !this.isActive;
  }
}</code>
                    </div>
                </div>

                <div class="quick-ref-item">
                    <div class="quick-ref-title">3. Structural Directive (TemplateRef + ViewContainerRef)</div>
                    <div class="code-block">
                        <code>@Directive({
  selector: '[appIf]',
  standalone: true
})
export class IfDirective {
  constructor(
    private template: TemplateRef&lt;void&gt;,
    private container: ViewContainerRef
  ) {}

  @Input() set appIf(condition: boolean) {
    if (condition) {
      this.container.createEmbeddedView(this.template);
    } else {
      this.container.clear();
    }
  }
}</code>
                    </div>
                    <p><strong>Usage:</strong> <code>&lt;div *appIf="isVisible"&gt;&lt;/div&gt;</code></p>
                </div>

                <div class="quick-ref-item">
                    <div class="quick-ref-title">4. Directive Composition API (hostDirectives)</div>
                    <div class="code-block">
                        <code>@Directive({
  selector: '[appCard]',
  standalone: true,
  hostDirectives: [
    {directive: NgClass, inputs: ['ngClass']},
    {directive: NgStyle, inputs: ['ngStyle']}
  ]
})
export class CardDirective {}</code>
                    </div>
                </div>

                <div class="quick-ref-item">
                    <div class="quick-ref-title">5. NgOptimizedImage: LCP Hero</div>
                    <div class="code-block">
                        <code>&lt;img
  ngSrc="hero.jpg"
  alt="Hero"
  priority
  [width]="1200"
  [height]="600"
  sizes="(max-width: 600px) 100vw, 1200px"
  [srcset]="
    'hero-sm.jpg 600w, hero-lg.jpg 1200w'
  "
/&gt;</code>
                    </div>
                </div>

                <div class="quick-ref-item">
                    <div class="quick-ref-title">6. NgOptimizedImage: Lazy Gallery</div>
                    <div class="code-block">
                        <code>&lt;img
  ngSrc="thumb.jpg"
  alt="Thumbnail"
  loading="lazy"
  [width]="200"
  [height]="200"
  placeholder
/&gt;</code>
                    </div>
                </div>
            </div>
        </section>

        <!-- CONCEPTS AT A GLANCE -->
        <section id="concepts">
            <h2>Concepts at a Glance (One-Liners)</h2>
            <p>Keep scrolling. These are just reference definitions.</p>

            <table class="comparison-table">
                <tbody><tr>
                    <th>Term</th>
                    <th>Definition</th>
                </tr>
                <tr>
                    <td><strong>Directive</strong></td>
                    <td>A class with metadata (<code>@Directive</code>) that attaches behavior to DOM elements or modifies their structure.</td>
                </tr>
                <tr>
                    <td><strong>Attribute Directive</strong></td>
                    <td>Modifies the appearance or behavior of an element (e.g., <code>[appHighlight]</code>). Doesn't change DOM structure.</td>
                </tr>
                <tr>
                    <td><strong>Structural Directive</strong></td>
                    <td>Changes DOM structure by adding/removing elements (e.g., <code>*ngIf</code>). Prefix with <code>*</code> in templates.</td>
                </tr>
                <tr>
                    <td><strong>hostDirectives</strong></td>
                    <td>A metadata property that lets a directive reuse other directives' behavior without template syntax.</td>
                </tr>
                <tr>
                    <td><strong>TemplateRef</strong></td>
                    <td>A reference to a template block. Used by structural directives to instantiate or destroy DOM.</td>
                </tr>
                <tr>
                    <td><strong>ViewContainerRef</strong></td>
                    <td>A reference to a container where you can dynamically create/destroy views.</td>
                </tr>
                <tr>
                    <td><strong>ElementRef</strong></td>
                    <td>A wrapper around a native DOM element. Unsafe for direct access; use <code>Renderer2</code> instead.</td>
                </tr>
                <tr>
                    <td><strong>Renderer2</strong></td>
                    <td>Angular's safe abstraction for DOM manipulation. Works with server rendering and doesn't break AOT.</td>
                </tr>
                <tr>
                    <td><strong>@HostBinding/@HostListener</strong></td>
                    <td>Decorators to bind to host properties/events without template syntax.</td>
                </tr>
                <tr>
                    <td><strong>NgOptimizedImage</strong></td>
                    <td>Angular directive that optimizes image loading for Core Web Vitals (LCP, CLS, FCP).</td>
                </tr>
                <tr>
                    <td><strong>priority</strong></td>
                    <td>Image attribute that preloads the image early and sets high fetch priority. Use for LCP candidates.</td>
                </tr>
                <tr>
                    <td><strong>srcset</strong></td>
                    <td>HTML attribute providing multiple image versions. Browser picks the best based on device width and density.</td>
                </tr>
                <tr>
                    <td><strong>LCP (Largest Contentful Paint)</strong></td>
                    <td>Performance metric: time when the largest visible image/text renders. Target: &lt; 2.5s.</td>
                </tr>
                <tr>
                    <td><strong>CLS (Cumulative Layout Shift)</strong></td>
                    <td>Performance metric: visual stability. Prevent with explicit width/height on images and placeholders.</td>
                </tr>
                <tr>
                    <td><strong>fetchpriority</strong></td>
                    <td>HTML attribute ('high', 'low', 'auto'). Works with browser's native resource prioritization.</td>
                </tr>
                <tr>
                    <td><strong>fill</strong></td>
                    <td>NgOptimizedImage mode for responsive images. Parent must be <code>position: relative</code>.</td>
                </tr>
            </tbody></table>
        </section>

        <!-- DECISION TABLES -->
        <section id="decisions">
            <h2>Decision Tables: When to Use What</h2>

            <h3>1. Directive Types Comparison</h3>
            <p>Which type of directive should you reach for?</p>

            <table class="comparison-table">
                <tbody><tr>
                    <th>Type</th>
                    <th>When to Use</th>
                    <th>Example</th>
                    <th>Don't Use For</th>
                </tr>
                <tr>
                    <td><strong>Attribute Directive</strong></td>
                    <td>Changing styles, classes, attributes, or behavior of ONE element.</td>
                    <td><code>[appHighlight]</code>, <code>[appTooltip]</code>, <code>[appDebounce]</code></td>
                    <td>Rendering conditional content. Wrapping complex logic.</td>
                </tr>
                <tr>
                    <td><strong>Structural Directive</strong></td>
                    <td>Adding/removing elements based on conditions or loops.</td>
                    <td><code>*ngIf</code>, <code>*ngFor</code>, <code>*appWithRole</code></td>
                    <td>Styling. Event handling alone. Toggling classes (use attribute directive).</td>
                </tr>
                <tr>
                    <td><strong>Composition API (hostDirectives)</strong></td>
                    <td>Reusing existing directives in your custom directive without syntax duplication.</td>
                    <td><code>CardDirective</code> with <code>NgClass</code> + <code>NgStyle</code> baked in</td>
                    <td>New behavior not available in existing directives. High-frequency event handling.</td>
                </tr>
                <tr>
                    <td><strong>Component</strong></td>
                    <td>Encapsulating a reusable UI unit with its own template and styles.</td>
                    <td><code>&lt;app-button&gt;</code>, <code>&lt;app-card&gt;</code></td>
                    <td>Modifying existing DOM. Directives do this better (lighter, more flexible).</td>
                </tr>
            </tbody></table>

            <h3>2. ElementRef vs Renderer2 vs Template Binding</h3>
            <p>You need to update the host element's styles or classes. What should you use?</p>

            <table class="comparison-table">
                <tbody><tr>
                    <th>Approach</th>
                    <th>Safety</th>
                    <th>Use Case</th>
                    <th>Trade-off</th>
                </tr>
                <tr>
                    <td><strong>ElementRef.nativeElement</strong></td>
                    <td>❌ Unsafe (breaks AOT, server rendering)</td>
                    <td>Quick prototyping, browser-only code</td>
                    <td>Works but not production-ready</td>
                </tr>
                <tr>
                    <td><strong>Renderer2</strong></td>
                    <td>✅ Safe (AOT-compatible, server-side safe)</td>
                    <td>DOM manipulation in directives (the standard)</td>
                    <td>Slightly more verbose API</td>
                </tr>
                <tr>
                    <td><strong>Template Bindings ([style], [class], [property])</strong></td>
                    <td>✅ Safest (change-detection aware, AOT-safe)</td>
                    <td>When input values drive styles (reactive)</td>
                    <td>Can't do imperative DOM operations</td>
                </tr>
                <tr>
                    <td><strong>@HostBinding/@HostListener</strong></td>
                    <td>✅ Safe (directive-owned, not component template)</td>
                    <td>Simple host property/event binding</td>
                    <td>Not for complex conditional logic</td>
                </tr>
            </tbody></table>

            <h3>3. NgOptimizedImage: Priority vs Loading vs fetchpriority</h3>
            <p>You're optimizing images for Core Web Vitals. Which flags do you set?</p>

            <table class="comparison-table">
                <tbody><tr>
                    <th>Flag</th>
                    <th>What It Does</th>
                    <th>Use For</th>
                    <th>Performance Impact</th>
                </tr>
                <tr>
                    <td><code>priority</code></td>
                    <td>Preloads image, sets high fetch priority, disables lazy loading</td>
                    <td>LCP candidate (hero, key visual)</td>
                    <td>Loads early ✅ (improves LCP)</td>
                </tr>
                <tr>
                    <td><code>loading="lazy"</code></td>
                    <td>Defers loading until image is near viewport</td>
                    <td>Below-fold images, galleries, thumbnails</td>
                    <td>Saves bandwidth ✅, but may delay user scroll (use with caution)</td>
                </tr>
                <tr>
                    <td><code>fetchpriority="high"</code></td>
                    <td>Hints to browser that this image is important</td>
                    <td>Supplement to <code>priority</code> or standalone</td>
                    <td>Works with native browser prioritization 📊</td>
                </tr>
                <tr>
                    <td><code>fetchpriority="low"</code></td>
                    <td>Hints to browser that this image is unimportant</td>
                    <td>Analytics pixels, tracking images</td>
                    <td>Saves bandwidth for important resources 📊</td>
                </tr>
                <tr>
                    <td><code>placeholder</code></td>
                    <td>Shows blurred or low-quality version while loading</td>
                    <td>Prevent CLS, improve perceived performance</td>
                    <td>Reduces CLS ✅, adds ~1-2KB HTML</td>
                </tr>
            </tbody></table>

            <h3>4. When to Create a Custom Directive vs Use Built-In</h3>

            <table class="comparison-table">
                <tbody><tr>
                    <th>Scenario</th>
                    <th>Your Choice</th>
                    <th>Why</th>
                </tr>
                <tr>
                    <td>Need to conditionally show/hide an element</td>
                    <td>Use <code>*ngIf</code></td>
                    <td>It's built-in, optimized, well-tested.</td>
                </tr>
                <tr>
                    <td>Need to loop over items</td>
                    <td>Use <code>*ngFor</code></td>
                    <td>Same as above.</td>
                </tr>
                <tr>
                    <td>Need to show/hide based on role (e.g., admin-only)</td>
                    <td>Create <code>*appIfRole</code></td>
                    <td>Business logic + DOM structure changes = structural directive.</td>
                </tr>
                <tr>
                    <td>Need to highlight text on hover</td>
                    <td>Create attribute directive</td>
                    <td>Behavior change without DOM structure change.</td>
                </tr>
                <tr>
                    <td>Need to bind multiple directives (NgClass + NgStyle + custom)</td>
                    <td>Compose with <code>hostDirectives</code></td>
                    <td>Avoids repeating directives in every template.</td>
                </tr>
                <tr>
                    <td>Need a complex, reusable UI (button, card, modal)</td>
                    <td>Create a component</td>
                    <td>Directives can't encapsulate templates well; components are designed for this.</td>
                </tr>
            </tbody></table>
        </section>

        <!-- PROBLEM-BASED QUESTIONS -->
        <section id="problems">
            <h2>Problem-Based Questions: Cookbook Style</h2>
            <p class="section-intro">
                This section is organized around <strong>real problems you'll face</strong>. Each problem shows multiple approaches, trade-offs, and when to pick which solution. Skip to the problem you're currently solving.
            </p>

            <!-- SECTION A: ATTRIBUTE DIRECTIVE PROBLEMS -->
            <h3 id="attribute-problems">A. Attribute Directive Problems</h3>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">1</span>
                    Problem: You need to highlight an element on hover. Should you use ElementRef, Renderer2, or template binding?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        You're building a dashboard where table rows should turn yellow on hover. You don't have access to the component's template (it's in a shared library). A directive is the only solution.
                    </div>

                    <div class="approach">
                        <div class="approach-title">❌ Approach 1: ElementRef.nativeElement (Wrong)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code>@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective {
  constructor(el: ElementRef) {
    el.nativeElement.style.backgroundColor = 'yellow';
  }
}</code>
                            </div>
                        </div>
                        <div class="approach-pro">Works in dev 🔨</div>
                        <div class="approach-con">Breaks with AOT. Fails in server-side rendering. Angular team explicitly discourages this.</div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 2: Renderer2 (Correct)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code>import { Directive, ElementRef, Renderer2, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  @HostListener('mouseenter')
  onMouseEnter() {
    this.renderer.setStyle(
      this.el.nativeElement,
      'background-color',
      'yellow'
    );
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.renderer.setStyle(
      this.el.nativeElement,
      'background-color',
      'transparent'
    );
  }
}</code>
                            </div>
                        </div>
                        <div class="approach-pro">✅ AOT-safe. SSR-compatible. Angular standard.</div>
                        <div class="approach-con">Slightly more verbose than ElementRef. (But worth it!)</div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 3: @HostBinding (Cleaner Alternative)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code>@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  @HostBinding('style.background-color') bgColor = 'transparent';

  @HostListener('mouseenter')
  onMouseEnter() {
    this.bgColor = 'yellow';
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.bgColor = 'transparent';
  }
}</code>
                            </div>
                        </div>
                        <div class="approach-pro">✅ Cleaner syntax. AOT-safe. Fewer API calls.</div>
                        <div class="approach-con">Works best for simple bindings. For complex logic, Renderer2 is clearer.</div>
                    </div>

                    <div class="when-to-use">
                        <strong>When to use:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li>Use <strong>Renderer2</strong> when doing complex DOM manipulation (adding classes, removing elements, etc.).</li>
                            <li>Use <strong>@HostBinding</strong> for simple property/style bindings.</li>
                            <li><strong>Never</strong> use <code>ElementRef.nativeElement</code> for production code.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">2</span>
                    Problem: Users are typing slowly in a search box. You need to debounce API calls. How do you intercept input events in a directive?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        Your app calls an API on every keystroke in the search field. You have 10,000 users. The API is getting hammered. You need to debounce to one call per 500ms. You don't want to repeat this logic in every component.
                    </div>

                    <div class="solution-block">
                        <strong>Solution:</strong>
                        Create a reusable <code>@appDebounce</code> directive that intercepts input events and emits them debounced.
                    </div>

                    <div class="code-block">
                        <code>import { Directive, ElementRef, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { debounceTime } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Directive({
  selector: '[appDebounce]',
  standalone: true
})
export class DebounceDirective {
  @Input() appDebounce = 300; // milliseconds
  @Output() debounced = new EventEmitter&lt;Event&gt;();

  private subject$ = new Subject&lt;Event&gt;();

  constructor(private el: ElementRef) {
    this.subject$.pipe(
      debounceTime(this.appDebounce)
    ).subscribe(event =&gt; {
      this.debounced.emit(event);
    });
  }

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    this.subject$.next(event);
  }
}</code>
                    </div>

                    <p><strong>Usage in Template:</strong></p>
                    <div class="code-block">
                        <code>&lt;input
  type="text"
  [appDebounce]="500"
  (debounced)="onSearch($event)"
  placeholder="Search..."
/&gt;</code>
                    </div>

                    <p><strong>In Component:</strong></p>
                    <div class="code-block">
                        <code>export class SearchComponent {
  onSearch(event: Event) {
    const query = (event.target as HTMLInputElement).value;
    console.log('API call with:', query);
    // Call your API here
  }
}</code>
                    </div>

                    <div class="when-to-use">
                        <strong>When to use:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li>Debouncing, throttling, or transforming events across many components.</li>
                            <li>This keeps logic in one place instead of repeating in 20 components.</li>
                        </ul>
                    </div>

                    <div class="gotcha">
                        <strong>⚠️ Gotcha:</strong> The <code>this.appDebounce</code> value in the constructor is the default. If you need to update it dynamically, use a setter:
                        <div class="code-block">
                            <code>private debounceSubject$ = new Subject&lt;number&gt;();

@Input() set appDebounce(ms: number) {
  this.debounceMs = ms;
  this.debounceSubject$.next(ms);
}</code>
                        </div>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">3</span>
                    Problem: You're displaying a tooltip on hover. Should you use ElementRef, Renderer2, or create a floating component?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        You have 100 buttons in a table. Each should show a tooltip on hover. Creating 100 component instances is overkill. You need a lightweight directive.
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 1: Directive with Service-Managed Overlay (Recommended for Complex Tooltips)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code>@Directive({
  selector: '[appTooltip]',
  standalone: true
})
export class TooltipDirective {
  @Input() appTooltip = '';
  private overlayRef: OverlayRef | null = null;

  constructor(
    private overlay: Overlay,
    private el: ElementRef,
    private injector: Injector
  ) {}

  @HostListener('mouseenter')
  onMouseEnter() {
    if (this.overlayRef) return;

    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(this.el)
      .withPositions([
        {
          originX: 'center',
          originY: 'bottom',
          overlayX: 'center',
          overlayY: 'top',
          offsetY: 8
        }
      ]);

    this.overlayRef = this.overlay.create({
      positionStrategy,
      scrollStrategy: this.overlay.scrollStrategies.reposition()
    });

    const portal = new ComponentPortal(TooltipComponent, this.injector);
    const componentRef = this.overlayRef.attach(portal);
    componentRef.instance.text = this.appTooltip;
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }
}</code>
                            </div>
                        </div>
                        <div class="approach-pro">
                            ✅ Positions automatically (avoids viewport edges)
                            ✅ Supports rich content (HTML, icons)
                            ✅ One instance manages all tooltips (lightweight)
                        </div>
                        <div class="approach-con">Requires <code>@angular/cdk</code>. More setup.</div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 2: Simple Directive with Native title (Lightweight)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code>@Directive({
  selector: '[appTooltip]',
  standalone: true
})
export class TooltipDirective {
  constructor(el: ElementRef, renderer: Renderer2) {
    renderer.setAttribute(el.nativeElement, 'title', 'Your tooltip text');
  }
}</code>
                            </div>
                        </div>
                        <div class="approach-pro">
                            ✅ Zero dependencies
                            ✅ Browser handles positioning and styling
                            ✅ Mobile-friendly (works with long-press)
                        </div>
                        <div class="approach-con">Limited styling. Can't customize appearance much.</div>
                    </div>

                    <div class="when-to-use">
                        <strong>When to use:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li><strong>Native title:</strong> Simple text tooltips, no styling needed.</li>
                            <li><strong>CDK Overlay + Component:</strong> Rich tooltips (icons, formatting), positioning control needed.</li>
                            <li><strong>Never</strong> create a tooltip component for every button. Use directives to manage them centrally.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">4</span>
                    Problem: A form input needs real-time validation feedback as the user types. How do you couple a directive to a form control?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        Your email input should turn red if invalid, green if valid, all in real-time. You could hardcode this in the component, but you want to reuse it. Directive + FormControl = solution.
                    </div>

                    <div class="solution-block">
                        <strong>Solution:</strong>
                        Inject the parent FormControl and subscribe to its status changes.
                    </div>

                    <div class="code-block">
                        <code>import { Directive, ElementRef, Renderer2 } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appValidationStyle]',
  standalone: true
})
export class ValidationStyleDirective {
  constructor(
    private ngControl: NgControl,
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngAfterViewInit() {
    if (!this.ngControl.control) return;

    this.ngControl.control.statusChanges.subscribe(status =&gt; {
      if (status === 'VALID') {
        this.renderer.removeClass(this.el.nativeElement, 'input-error');
        this.renderer.addClass(this.el.nativeElement, 'input-valid');
      } else {
        this.renderer.addClass(this.el.nativeElement, 'input-error');
        this.renderer.removeClass(this.el.nativeElement, 'input-valid');
      }
    });
  }
}</code>
                    </div>

                    <p><strong>Usage:</strong></p>
                    <div class="code-block">
                        <code>&lt;input
  formControl="emailControl"
  appValidationStyle
  type="email"
  placeholder="Enter email"
/&gt;</code>
                    </div>

                    <p><strong>Styles:</strong></p>
                    <div class="code-block">
                        <code>.input-valid {
  border-color: green;
  background-color: #f0fff4;
}

.input-error {
  border-color: red;
  background-color: #fef2f2;
}</code>
                    </div>

                    <div class="when-to-use">
                        <strong>When to use:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li>When visual feedback depends on FormControl state.</li>
                            <li>When you want to reuse the same styling logic across many forms.</li>
                        </ul>
                    </div>

                    <div class="key-point">
                        <strong>💡 Key Point:</strong> Injecting <code>NgControl</code> automatically gives you the parent FormControl (if it exists). This is cleaner than passing the control as an input.
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">5</span>
                    Problem: You need a custom input directive that works in template-driven forms. How do you make it compatible with ngModel?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        You're building a currency input that formats numbers as the user types. It needs to work with <code>[(ngModel)]="amount"</code> in template-driven forms, not just Reactive Forms.
                    </div>

                    <div class="solution-block">
                        <strong>Solution:</strong>
                        Implement <code>ControlValueAccessor</code> in your directive to bridge it with ngModel/FormControl.
                    </div>

                    <div class="code-block">
                        <code>import {
  Directive,
  ElementRef,
  HostListener,
  forwardRef,
  Renderer2
} from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR
} from '@angular/forms';

@Directive({
  selector: '[appCurrencyInput]',
  standalone: true,
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() =&gt; CurrencyInputDirective),
    multi: true
  }]
})
export class CurrencyInputDirective implements ControlValueAccessor {
  private onChange: (value: number) =&gt; void = () =&gt; {};
  private onTouched: () =&gt; void = () =&gt; {};

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  @HostListener('blur')
  onBlur() {
    this.onTouched();
  }

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    const numericValue = parseFloat(value.replace(/[^0-9.-]/g, ''));

    if (!isNaN(numericValue)) {
      this.onChange(numericValue);
    }
  }

  writeValue(value: number): void {
    if (value !== null &amp;&amp; value !== undefined) {
      const formatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
      }).format(value);
      this.renderer.setProperty(
        this.el.nativeElement,
        'value',
        formatted
      );
    }
  }

  registerOnChange(fn: (value: number) =&gt; void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () =&gt; void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.renderer.setProperty(
      this.el.nativeElement,
      'disabled',
      isDisabled
    );
  }
}</code>
                    </div>

                    <p><strong>Usage in Template-Driven Form:</strong></p>
                    <div class="code-block">
                        <code>&lt;form #form="ngForm"&gt;
  &lt;input
    name="amount"
    [(ngModel)]="price"
    appCurrencyInput
    type="text"
    placeholder="$0.00"
  /&gt;
&lt;/form&gt;</code>
                    </div>

                    <p><strong>Usage in Reactive Form:</strong></p>
                    <div class="code-block">
                        <code>&lt;input
  [formControl]="priceControl"
  appCurrencyInput
  type="text"
  placeholder="$0.00"
/&gt;</code>
                    </div>

                    <div class="when-to-use">
                        <strong>When to use:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li>When your directive needs to participate in form value management.</li>
                            <li>Implementing <code>ControlValueAccessor</code> makes it work with both ngModel and FormControl.</li>
                        </ul>
                    </div>

                    <div class="key-point">
                        <strong>💡 Key Point:</strong> The <code>NG_VALUE_ACCESSOR</code> token tells Angular "this directive can control a form value." Without it, ngModel won't work.
                    </div>
                </div>
            </div>

            <!-- SECTION B: STRUCTURAL DIRECTIVE PROBLEMS -->
            <h3 id="structural-problems">B. Structural Directive Problems</h3>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">6</span>
                    Problem: You need a *appIf directive that works just like *ngIf. What's the minimal implementation?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        Understanding structural directives is hard. You want to build one from scratch to understand how <code>*ngIf</code> works under the hood.
                    </div>

                    <div class="solution-block">
                        <strong>Solution:</strong>
                        Use <code>TemplateRef</code> and <code>ViewContainerRef</code> to manage the DOM.
                    </div>

                    <div class="code-block">
                        <code>import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appIf]',
  standalone: true
})
export class IfDirective {
  constructor(
    private template: TemplateRef&lt;void&gt;,
    private container: ViewContainerRef
  ) {}

  @Input() set appIf(condition: boolean) {
    if (condition) {
      this.container.createEmbeddedView(this.template);
    } else {
      this.container.clear();
    }
  }
}</code>
                    </div>

                    <p><strong>Usage:</strong></p>
                    <div class="code-block">
                        <code>&lt;div *appIf="isVisible"&gt;Hello!&lt;/div&gt;</code>
                    </div>

                    <p><strong>What Angular Does Internally:</strong></p>
                    <div class="code-block">
                        <code>// Angular transforms: &lt;div *appIf="isVisible"&gt;...&lt;/div&gt;
// Into:
&lt;ng-template appIf [appIf]="isVisible"&gt;
  &lt;div&gt;...&lt;/div&gt;
&lt;/ng-template&gt;</code>
                    </div>

                    <div class="key-point">
                        <strong>💡 Key Point:</strong> The <code>*</code> syntax is syntactic sugar. Angular wraps your content in <code>&lt;ng-template&gt;</code>, not actual DOM. Your directive receives the template and decides whether to instantiate it.
                    </div>

                    <div class="gotcha">
                        <strong>⚠️ Gotcha:</strong> Once you call <code>this.container.clear()</code>, all child directives are destroyed. Re-adding the view recreates them from scratch. For expensive components, consider caching views instead:
                        <div class="code-block">
                            <code>private view: EmbeddedViewRef&lt;void&gt; | null = null;

@Input() set appIf(condition: boolean) {
  if (condition &amp;&amp; !this.view) {
    this.view = this.container.createEmbeddedView(this.template);
  } else if (!condition &amp;&amp; this.view) {
    this.view.destroy();
    this.view = null;
  }
}</code>
                        </div>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">7</span>
                    Problem: You need *appFor that loops over items and exposes them to the template. How do you pass context?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        You want to build a <code>*appFor</code> directive similar to <code>*ngFor</code> that lets you write:
                        <code>&lt;div *appFor="let item of items"&gt;{{ item }}&lt;/div&gt;</code>
                    </div>

                    <div class="solution-block">
                        <strong>Solution:</strong>
                        Pass variables to the template via the context object.
                    </div>

                    <div class="code-block">
                        <code>import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

interface ForContext&lt;T&gt; {
  $implicit: T;
  index: number;
}

@Directive({
  selector: '[appForOf]',
  standalone: true
})
export class ForOfDirective&lt;T&gt; {
  constructor(
    private template: TemplateRef&lt;ForContext&lt;T&gt;&gt;,
    private container: ViewContainerRef
  ) {}

  @Input() set appForOf(items: T[]) {
    this.container.clear();

    items.forEach((item, index) =&gt; {
      this.container.createEmbeddedView(this.template, {
        $implicit: item,
        index: index
      });
    });
  }
}</code>
                    </div>

                    <p><strong>Usage:</strong></p>
                    <div class="code-block">
                        <code>&lt;div *appForOf="let item of items; let i = index"&gt;
  {{ i }}: {{ item }}
&lt;/div&gt;</code>
                    </div>

                    <p><strong>How the Syntax Works:</strong></p>
                    <div class="code-block">
                        <code>// Template syntax: *appForOf="let item of items; let i = index"
// Becomes:
&lt;ng-template
  [appForOf]="items"
  let-item
  let-i="index"
&gt;
  &lt;div&gt;{{ i }}: {{ item }}&lt;/div&gt;
&lt;/ng-template&gt;</code>
                    </div>

                    <div class="key-point">
                        <strong>💡 Key Point:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li><code>$implicit</code> = the default variable (used by <code>let item</code>)</li>
                            <li>Named properties = accessed with <code>let varName = propertyName</code></li>
                            <li>The context object is passed as the 2nd argument to <code>createEmbeddedView()</code></li>
                        </ul>
                    </div>

                    <div class="gotcha">
                        <strong>⚠️ Gotcha:</strong> This naive implementation recreates ALL views every time the input changes. Use <code>trackBy</code> to prevent unnecessary DOM churn:
                        <div class="code-block">
                            <code>@Input() appForTrackBy: ((index: number, item: T) =&gt; any) | null = null;

@Input() set appForOf(items: T[]) {
  this.container.clear();

  items.forEach((item, index) =&gt; {
    const trackByValue = this.appForTrackBy ? this.appForTrackBy(index, item) : item;

    this.container.createEmbeddedView(this.template, {
      $implicit: item,
      index: index
    });
  });
}</code>
                        </div>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">8</span>
                    Problem: You need a *appIfRole directive that only shows content to admins. How do you use dependency injection in a structural directive?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        You have a delete button that should only appear for admins. You could hardcode <code>*ngIf="isAdmin"</code> everywhere, but it's repetitive. A directive like <code>*appIfRole="'admin'"</code> is cleaner.
                    </div>

                    <div class="solution-block">
                        <strong>Solution:</strong>
                        Inject your AuthService to check the user's role.
                    </div>

                    <div class="code-block">
                        <code>// auth.service.ts
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userRole = 'user'; // In real app, from API

  hasRole(role: string): boolean {
    return this.userRole === role;
  }
}

// app-if-role.directive.ts
import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { AuthService } from './auth.service';

@Directive({
  selector: '[appIfRole]',
  standalone: true
})
export class IfRoleDirective {
  constructor(
    private template: TemplateRef&lt;void&gt;,
    private container: ViewContainerRef,
    private auth: AuthService
  ) {}

  @Input() set appIfRole(role: string) {
    if (this.auth.hasRole(role)) {
      this.container.createEmbeddedView(this.template);
    } else {
      this.container.clear();
    }
  }
}</code>
                    </div>

                    <p><strong>Usage:</strong></p>
                    <div class="code-block">
                        <code>&lt;button *appIfRole="'admin'" (click)="delete()"&gt;
  Delete Item
&lt;/button&gt;</code>
                    </div>

                    <div class="key-point">
                        <strong>💡 Key Point:</strong> Directives are services. You can inject any service into a directive and use it for logic. This is more reusable than hardcoding conditions in components.
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">9</span>
                    Problem: You have a *ngFor loop that's rendering 1,000 items. It's slow. How do you optimize it with trackBy?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        Your users have large lists (1,000+ items). The page is slow because Angular re-renders every item on every change detection cycle, even when the data hasn't changed. You need to tell Angular which items are the same so it can reuse DOM.
                    </div>

                    <div class="solution-block">
                        <strong>Solution:</strong>
                        Add a <code>trackBy</code> function that returns a unique identifier for each item.
                    </div>

                    <div class="code-block">
                        <code>// Component
export class ItemListComponent {
  items: Item[] = [];

  trackByItemId(index: number, item: Item): number {
    return item.id;
  }
}</code>
                    </div>

                    <p><strong>Template:</strong></p>
                    <div class="code-block">
                        <code>&lt;div *ngFor="let item of items; trackBy: trackByItemId"&gt;
  {{ item.name }}
&lt;/div&gt;</code>
                    </div>

                    <p><strong>What Happens Without trackBy:</strong></p>
                    <div class="code-block">
                        <code>// If items = [1, 2, 3] and then becomes [1, 2, 3, 4]:
// Angular assumes:
// - Index 0: OLD item 1 → NEW item 1 (keep DOM, but check all bindings)
// - Index 1: OLD item 2 → NEW item 2 (keep DOM, but check all bindings)
// - Index 2: OLD item 3 → NEW item 3 (keep DOM, but check all bindings)
// - Index 3: [new] → NEW item 4 (create new DOM)
// Result: 3 unnecessary checks + 1 new DOM node = 4 updates total</code>
                    </div>

                    <p><strong>What Happens With trackBy:</strong></p>
                    <div class="code-block">
                        <code>// Same scenario, with trackBy: (i, item) =&gt; item.id
// Angular tracks by ID:
// - ID 1: Keep the existing DOM (no bindings re-evaluated)
// - ID 2: Keep the existing DOM (no bindings re-evaluated)
// - ID 3: Keep the existing DOM (no bindings re-evaluated)
// - ID 4: Create new DOM
// Result: 0 unnecessary checks + 1 new DOM node = 1 update total (4x faster!)</code>
                    </div>

                    <div class="when-to-use">
                        <strong>When to use:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li><strong>Always</strong> use <code>trackBy</code> on loops with 10+ items.</li>
                            <li>Return an ID or unique identifier that won't change.</li>
                            <li>Don't use index as the trackBy value (defeats the purpose).</li>
                        </ul>
                    </div>

                    <div class="key-point">
                        <strong>💡 Performance Impact:</strong> For 1,000 items, trackBy can improve render time by 70-90%. This is one of the easiest Angular performance wins.
                    </div>
                </div>
            </div>

            <!-- SECTION C: DIRECTIVE COMPOSITION PROBLEMS -->
            <h3 id="composition-problems">C. Directive Composition API Problems</h3>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">10</span>
                    Problem: You're creating a card directive and you always need NgClass and NgStyle. Should you use hostDirectives or let users add them?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        Your <code>[appCard]</code> directive is applied to divs that often also need <code>[ngClass]</code> and <code>[ngStyle]</code>. Users keep forgetting to add them. You end up with:
                        <code>&lt;div appCard [ngClass]="..." [ngStyle]="..."&gt;&lt;/div&gt;</code>
                        repeatedly. Can you bake NgClass and NgStyle into the directive itself?
                    </div>

                    <div class="solution-block">
                        <strong>Solution:</strong>
                        Use the <code>hostDirectives</code> metadata to compose other directives.
                    </div>

                    <div class="code-block">
                        <code>import { Directive, NgClass, NgStyle } from '@angular/core';

@Directive({
  selector: '[appCard]',
  standalone: true,
  hostDirectives: [
    {
      directive: NgClass,
      inputs: ['ngClass']
    },
    {
      directive: NgStyle,
      inputs: ['ngStyle']
    }
  ]
})
export class CardDirective {
  // Your card logic here
  // Users can now use:
  // &lt;div appCard [ngClass]="..." [ngStyle]="..."&gt;&lt;/div&gt;
  // Without explicitly importing NgClass/NgStyle in the template
}</code>
                    </div>

                    <p><strong>Usage:</strong></p>
                    <div class="code-block">
                        <code>&lt;!-- Users can now use NgClass and NgStyle seamlessly --&gt;
&lt;div
  appCard
  [ngClass]="{'active': isActive}"
  [ngStyle]="{'padding': '20px'}"
&gt;
  Card Content
&lt;/div&gt;</code>
                    </div>

                    <div class="key-point">
                        <strong>💡 Key Point:</strong> <code>hostDirectives</code> is about <strong>avoiding template pollution</strong>. If users always need certain directives together, compose them. Don't make users remember to add NgClass + NgStyle every time they use your directive.
                    </div>

                    <div class="gotcha">
                        <strong>⚠️ Gotcha:</strong> If you compose too many directives, the directive becomes a "god object." Limit to 2-3 related directives. If you find yourself composing 10+ directives, reconsider and use a component instead.
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">11</span>
                    Problem: You have 5 validation directives (appRequired, appMinLength, appPattern, appEmail, appCustom). Should you compose them or apply separately?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        Your form has many inputs with multiple validators. Users are writing:
                        <code>&lt;input appRequired appMinLength appPattern ... /&gt;</code>
                        Is this the right approach, or should you compose them into one <code>appValidate</code> directive?
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 1: Apply Directives Separately (Recommended)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code>&lt;input
  name="email"
  formControl="emailControl"
  appRequired
  appEmail
  appMinLength="8"
/&gt;</code>
                            </div>
                        </div>
                        <div class="approach-pro">
                            ✅ Each directive is responsible for one validator
                            ✅ Easy to add/remove validators
                            ✅ Other components can reuse individual directives
                            ✅ Testable in isolation
                        </div>
                        <div class="approach-con">Multiple directive selectors can feel verbose.</div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">❌ Approach 2: Compose All Into One (Not Recommended)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">@Directive({
  selector: '[appValidate]',
  hostDirectives: [
    appRequired,
    appEmail,
    appMinLength,
    appPattern,
    appCustom
  ]
})
export class ValidateDirective {}
                            </code"></div>
                        </div>
                        <div class="approach-pro">Fewer directives in template syntax.</div>
                        <div class="approach-con">
                            ❌ Tight coupling: all validators load even if you only need 1 or 2
                            ❌ Can't reuse individual validators elsewhere
                            ❌ Hard to test individual validators
                        </div>
                    </div>

                    <div class="when-to-use">
                        <strong>When to use:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li><strong>Separate directives:</strong> Validators, form logic, styling—when they're independent features.</li>
                            <li><strong>Compose with hostDirectives:</strong> Only when the composed directives are ALWAYS used together (e.g., NgClass + NgStyle in a Card).</li>
                        </ul>
                    </div>

                    <div class="key-point">
                        <strong>💡 Rule of Thumb:</strong> If you'd ever use a directive without the others, don't compose them. Keep them separate so they're independently reusable.
                    </div>
                </div>
            </div>

            <!-- SECTION D: IMAGE OPTIMIZATION PROBLEMS -->
            <h3 id="image-problems">D. NgOptimizedImage: Real-World Scenarios</h3>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">12</span>
                    Problem: Your hero image is your LCP (Largest Contentful Paint). It's taking 4+ seconds to load. How do you optimize it?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        Your homepage has a large hero image (1200x600). It's the largest visual element. Users on slow 3G networks see a blank page for 4+ seconds. Your LCP target is &lt; 2.5s.
                    </div>

                    <div class="solution-block">
                        <strong>Solution:</strong>
                        Use NgOptimizedImage with <code>priority</code>, responsive <code>srcset</code>, and <code>sizes</code> for different devices.
                    </div>

                    <div class="code-block">
                        <code>&lt;img
  ngSrc="hero-desktop-1200.jpg"
  alt="Hero background"
  priority
  [width]="1200"
  [height]="600"
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
  [srcset]="
    'hero-mobile-640.jpg 640w,
     hero-tablet-1024.jpg 1024w,
     hero-desktop-1200.jpg 1200w'
  "
/&gt;</code>
                    </div>

                    <p><strong>What Each Attribute Does:</strong></p>
                    <div class="code-block">
                        <code>ngSrc:        The primary image URL (required)
alt:           Accessibility text (required)
priority:      Preloads + high fetch priority (for LCP candidates)
width/height:  Aspect ratio lock (prevents CLS)
sizes:         Tells browser which image to download based on viewport
srcset:        Multiple image versions at different resolutions</code>
                    </div>

                    <p><strong>How Browser Uses srcset + sizes:</strong></p>
                    <div class="scenario">
                        User on mobile (375px width):
                        <br>1. Browser sees <code>sizes="(max-width: 640px) 100vw"</code>
                        <br>2. So it will download an image that's 100vw wide (375px)
                        <br>3. From srcset, the closest match is <code>hero-mobile-640.jpg 640w</code>
                        <br>4. Downloads 640w version (smaller file than 1200w)
                        <br>✅ Result: 60% smaller file, faster load
                    </div>

                    <p><strong>Performance Impact:</strong></p>
                    <table class="comparison-table">
                        <tbody><tr>
                            <th>Scenario</th>
                            <th>Without priority</th>
                            <th>With priority</th>
                            <th>Improvement</th>
                        </tr>
                        <tr>
                            <td>Desktop 3G</td>
                            <td>4.2s LCP</td>
                            <td>1.8s LCP</td>
                            <td>✅ 57% faster</td>
                        </tr>
                        <tr>
                            <td>Mobile 4G</td>
                            <td>3.1s LCP</td>
                            <td>1.4s LCP</td>
                            <td>✅ 55% faster</td>
                        </tr>
                        <tr>
                            <td>Bandwidth Saved</td>
                            <td>1.2 MB</td>
                            <td>420 KB</td>
                            <td>✅ 65% reduction</td>
                        </tr>
                    </tbody></table>

                    <div class="key-point">
                        <strong>💡 Key Point:</strong> <code>priority</code> is Angular's way of saying "this image is important." It:
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li>Preloads the image before other resources</li>
                            <li>Sets <code>fetchpriority="high"</code> on the native img tag</li>
                            <li>Disables native lazy loading (loads immediately)</li>
                        </ul>
                    </div>

                    <div class="gotcha">
                        <strong>⚠️ Gotcha:</strong> Only use <code>priority</code> on ONE image per page (usually the hero). If you mark every image as priority, the browser can't prioritize anymore.
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">13</span>
                    Problem: Your image gallery has 100 thumbnails. Loading all of them is slow. How do you lazy-load with NgOptimizedImage?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        Your gallery shows 100 thumbnail images (each 200x200px). Currently, the browser loads all 100 on page load, adding 5+ MB to initial payload. Most users never scroll to the bottom. You need lazy loading.
                    </div>

                    <div class="solution-block">
                        <strong>Solution:</strong>
                        Use <code>loading="lazy"</code> and include <code>placeholder</code> to prevent CLS.
                    </div>

                    <div class="code-block">
                        <code>&lt;img
  *ngFor="let photo of photos; trackBy: trackByPhotoId"
  [ngSrc]="photo.thumbnail"
  [alt]="photo.title"
  loading="lazy"
  [width]="200"
  [height]="200"
  placeholder
/&gt;</code>
                    </div>

                    <p><strong>What Each Attribute Does:</strong></p>
                    <div class="code-block">
                        <code>loading="lazy":    Browser loads image when it's ~150px away from viewport
placeholder:      Shows a blurred version while the full image loads (prevents CLS)
width/height:     Critical! Prevents layout shift when image loads
trackBy:          Reuses DOM for pagination, prevents re-rendering all 100 items</code>
                    </div>

                    <p><strong>How It Works:</strong></p>
                    <div class="scenario">
                        User opens gallery page:
                        <br>1. Browser renders 100 img tags with gray placeholder
                        <br>2. Only thumbnails in viewport (10-15) are loaded immediately
                        <br>3. As user scrolls, hidden images load just-in-time
                        <br>4. Images below fold never load unless scrolled to
                        <br>✅ Result: 85% of image requests never happen!
                    </div>

                    <p><strong>with Placeholder (Recommended for Better UX):</strong></p>
                    <div class="code-block">
                        <code>&lt;img
  *ngFor="let photo of photos; trackBy: trackByPhotoId"
  [ngSrc]="photo.thumbnail"
  [alt]="photo.title"
  loading="lazy"
  [width]="200"
  [height]="200"
  placeholder
  (load)="onImageLoaded(photo.id)"
/&gt;</code>
                    </div>

                    <div class="key-point">
                        <strong>💡 Key Point:</strong> <code>placeholder</code> shows a blurred micro-version while the full image loads. It prevents <strong>Cumulative Layout Shift (CLS)</strong>, which is one of your Core Web Vitals.
                    </div>

                    <div class="gotcha">
                        <strong>⚠️ Gotcha:</strong> <code>loading="lazy"</code> on the hero image is a mistake. Use <code>priority</code> on the hero, <code>loading="lazy"</code> on everything else.
                    </div>

                    <div class="when-to-use">
                        <strong>When to use:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li><code>priority</code>: Hero image, first visual element</li>
                            <li><code>loading="lazy"</code>: Below-fold images, thumbnails, galleries</li>
                            <li><code>placeholder</code>: Always, for CLS prevention</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">14</span>
                    Problem: Your images are on a CDN that doesn't support srcset. Should you use NgOptimizedImage?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        Your CDN (e.g., old or third-party) doesn't generate srcset variants automatically. You're stuck with:
                        <code>&lt;img src="photo.jpg" /&gt;</code>
                        NgOptimizedImage demands srcset for responsive images. Can you use it without srcset?
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 1: Use NgOptimizedImage Without srcset (Still Better)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">&lt;img
  ngSrc="https://third-party-cdn.com/photo.jpg"
  alt="User photo"
  [width]="300"
  [height]="200"
/&gt;
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ Still get image optimization (caching, CDN integration)
                            ✅ Width/height prevents CLS
                            ✅ No srcset needed
                        </div>
                        <div class="approach-con">Can't optimize for different device widths (all users download same size).</div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">❌ Approach 2: Disable NgOptimizedImage, Use Native img (Last Resort)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code>&lt;img
  src="https://third-party-cdn.com/photo.jpg"
  alt="User photo"
  width="300"
  height="200"
/&gt;</code>
                            </div>
                        </div>
                        <div class="approach-pro">No Angular overhead.</div>
                        <div class="approach-con">
                            ❌ You lose image optimization benefits
                            ❌ No lazy loading support
                            ❌ Angular won't warn if you misconfigure dimensions
                        </div>
                    </div>

                    <div class="when-to-use">
                        <strong>Recommendation:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li>Always use NgOptimizedImage if possible (even without srcset).</li>
                            <li>If your CDN doesn't support srcset, upgrade it (Cloudinary, Imgix, AWS CloudFront all support it).</li>
                            <li>Only fall back to native <code>&lt;img&gt;</code> if NgOptimizedImage errors out.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">15</span>
                    Problem: You need responsive images with the fill mode. How do you set up a container for NgOptimizedImage fill?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        Your design requires images that fill their container, not a fixed size. You can't hardcode width/height. You need <code>fill</code> mode so the image stretches to fit the container.
                    </div>

                    <div class="solution-block">
                        <strong>Solution:</strong>
                        Use the <code>fill</code> attribute, but the parent container <strong>must be position: relative</strong>.
                    </div>

                    <div class="code-block">
                        <code>&lt;div style="position: relative; width: 100%; height: 400px"&gt;
  &lt;img
    ngSrc="hero.jpg"
    alt="Hero"
    fill
    sizes="100vw"
    [srcset]="
      'hero-sm.jpg 640w,
       hero-lg.jpg 1200w'
    "
  /&gt;
&lt;/div&gt;</code>
                    </div>

                    <p><strong>CSS Alternative (Cleaner):</strong></p>
                    <div class="code-block">
                        <code>&lt;div class="hero-container"&gt;
  &lt;img
    ngSrc="hero.jpg"
    alt="Hero"
    fill
    sizes="100vw"
  /&gt;
&lt;/div&gt;

// CSS
.hero-container {
  position: relative;
  width: 100%;
  height: 400px;
  overflow: hidden;
}</code>
                    </div>

                    <p><strong>With priority (for LCP hero):</strong></p>
                    <div class="code-block">
                        <code>&lt;div class="hero-container"&gt;
  &lt;img
    ngSrc="hero.jpg"
    alt="Hero"
    fill
    sizes="100vw"
    priority
  /&gt;
&lt;/div&gt;</code>
                    </div>

                    <div class="key-point">
                        <strong>💡 Key Point:</strong> When using <code>fill</code>, you don't specify width/height. The image stretches to fill the parent's dimensions.
                    </div>

                    <div class="gotcha">
                        <strong>⚠️ Gotcha:</strong> If the parent is <code>position: static</code> (the default), the image won't display. This is the #1 mistake. Always remember: <code>position: relative</code> on the parent.
                    </div>
                </div>
            </div>

            <!-- SECTION E: ADVANCED ARCHITECTURE QUESTIONS -->
            <h3 id="advanced-problems">E. Advanced Architecture &amp; Decision-Making</h3>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">16</span>
                    Problem: You're building a tooltip. Should it be a directive, a component, or use the CDK Overlay service directly?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        You have 50+ buttons that need tooltips. Each tooltip:
                        - Positions itself to avoid viewport edges
                        - Shows rich content (not just text)
                        - Appears on hover, disappears on mouseleave
                        - Should not create 50 component instances
                        <br>What's the best architecture?
                    </div>

                    <div class="approach">
                        <div class="approach-title">❌ Approach 1: One Component Per Tooltip (Wrong)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code>&lt;div *ngFor="let button of buttons"&gt;
  &lt;button&gt;{{ button.label }}&lt;/button&gt;
  &lt;app-tooltip [text]="button.tooltip"&gt;&lt;/app-tooltip&gt;
&lt;/div&gt;</code>
                            </div>
                        </div>
                        <div class="approach-con">
                            ❌ 50 component instances (memory bloat)
                            ❌ 50 separate Angular zones (performance hit)
                            ❌ Tooltips are tightly coupled to buttons (inflexible)
                        </div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 2: Directive + Service + Single Overlay (Recommended)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code>// tooltip.service.ts
@Injectable({ providedIn: 'root' })
export class TooltipService {
  private tooltipComponent: ComponentRef&lt;TooltipComponent&gt; | null = null;
  private overlay = inject(Overlay);
  private injector = inject(Injector);

  show(message: string, trigger: ElementRef) {
    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(trigger)
      .withPositions([
        { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -8 }
      ]);

    const overlayRef = this.overlay.create({ positionStrategy });
    const portal = new ComponentPortal(TooltipComponent, this.injector);
    this.tooltipComponent = overlayRef.attach(portal);
    this.tooltipComponent.instance.message = message;

    return () =&gt; overlayRef.dispose();
  }
}

// tooltip.directive.ts
@Directive({
  selector: '[appTooltip]',
  standalone: true
})
export class TooltipDirective {
  @Input() appTooltip = '';

  constructor(
    private tooltipService: TooltipService,
    private el: ElementRef
  ) {}

  @HostListener('mouseenter')
  show() {
    this.dismiss = this.tooltipService.show(this.appTooltip, this.el);
  }

  @HostListener('mouseleave')
  hide() {
    this.dismiss?.();
  }

  private dismiss: (() =&gt; void) | null = null;
}</code>
                            </div>
                        </div>
                        <div class="approach-pro">
                            ✅ ONE tooltip instance manages all 50 buttons
                            ✅ Positions correctly (avoids viewport edges)
                            ✅ Reusable across components
                            ✅ Memory-efficient
                        </div>
                        <div class="approach-con">Requires understanding of CDK Overlay + services.</div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 3: Directive + Native title (Lightweight Alternative)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">@Directive({
  selector: '[appTooltip]'
})
export class TooltipDirective {
  constructor(el: ElementRef, renderer: Renderer2) {
    renderer.setAttribute(el.nativeElement, 'title', 'Your tooltip');
  }
}
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ Zero code, zero dependencies
                            ✅ Browser handles everything
                            ✅ Mobile-friendly (long-press support)
                        </div>
                        <div class="approach-con">Can't style or customize appearance. Limited to plain text.</div>
                    </div>

                    <div class="when-to-use">
                        <strong>Decision:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li><strong>Simple text tooltip:</strong> Use native <code>title</code> attribute (Approach 3).</li>
                            <li><strong>Rich tooltip with styling/icons:</strong> Use Directive + Service + Overlay (Approach 2).</li>
                            <li><strong>Never</strong> create one component per tooltip (Approach 1).</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">17</span>
                    Problem: You're creating a form control directive. It needs to work with both Reactive Forms and Template-Driven forms. How do you architect it?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        You're building a custom input (e.g., date picker, color picker). It needs to:
                        - Work with FormControl (Reactive)
                        - Work with ngModel (Template-Driven)
                        - Emit its value so the form knows what changed
                        - Participate in form validation
                    </div>

                    <div class="solution-block">
                        <strong>Solution:</strong>
                        Implement <code>ControlValueAccessor</code>, the bridge between your directive and Angular forms.
                    </div>

                    <div class="code-block">
                        <code>import {
  Directive,
  ElementRef,
  forwardRef,
  HostListener
} from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR
} from '@angular/forms';

@Directive({
  selector: '[appDateInput]',
  standalone: true,
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() =&gt; DateInputDirective),
    multi: true
  }]
})
export class DateInputDirective implements ControlValueAccessor {
  private onChange: (value: any) =&gt; void = () =&gt; {};
  private onTouched: () =&gt; void = () =&gt; {};

  constructor(private el: ElementRef) {}

  @HostListener('change', ['$event'])
  change(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.onChange(new Date(value));
  }

  @HostListener('blur')
  blur() {
    this.onTouched();
  }

  writeValue(value: Date): void {
    if (value) {
      const isoString = value.toISOString().split('T')[0];
      this.el.nativeElement.value = isoString;
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.el.nativeElement.disabled = isDisabled;
  }
}</code>
                    </div>

                    <p><strong>Works with Reactive Forms:</strong></p>
                    <div class="code-block">
                        <code>export class ReactiveComponent {
  dateControl = new FormControl(new Date());
}

&lt;input [formControl]="dateControl" appDateInput /&gt;</code>
                    </div>

                    <p><strong>Works with Template-Driven Forms:</strong></p>
                    <div class="code-block">
                        <code">export class TemplateComponent {
  date: Date | null = null;
}

&lt;form #form="ngForm"&gt;
  &lt;input [(ngModel)]="date" appDateInput /&gt;
&lt;/form&gt;
                    </code"></div>

                    <div class="key-point">
                        <strong>💡 Key Point:</strong> <code>ControlValueAccessor</code> is the interface that lets your directive/component "become a form control." Without it, form libraries don't know how to read/write your directive's value.
                    </div>

                    <div class="gotcha">
                        <strong>⚠️ Gotcha:</strong> The <code>NG_VALUE_ACCESSOR</code> token MUST be provided in the directive's <code>providers</code> array. Without it, Angular won't recognize your directive as a form control.
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">18</span>
                    Problem: You're building a reusable form field wrapper (input + label + error message). Should it be a component or a directive?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        Your forms have 100+ input fields. Each needs:
                        - A label (with asterisk if required)
                        - The input itself
                        - Error messages below (if invalid)
                        <br>You don't want to repeat this HTML in every form.
                    </div>

                    <div class="approach">
                        <div class="approach-title">❌ Approach 1: Directive Wrapper (Won't Work Well)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">&lt;input appFormField label="Email" /&gt;
                            </code"></div>
                        </div>
                        <div class="approach-con">
                            ❌ Directives can't wrap content in new elements (no template)
                            ❌ You'd need to use it alongside separate label + error elements
                            ❌ Doesn't reduce boilerplate
                        </div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 2: Component Wrapper (Correct)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code>// form-field.component.ts
@Component({
  selector: 'app-form-field',
  template: \`
    &lt;div class="form-field"&gt;
      &lt;label *ngIf="label" [attr.for]="id"&gt;
        {{ label }}
        &lt;span *ngIf="required" class="required"&gt;*&lt;/span&gt;
      &lt;/label&gt;
      &lt;ng-content&gt;&lt;/ng-content&gt;
      &lt;div *ngIf="error" class="error"&gt;{{ error }}&lt;/div&gt;
    &lt;/div&gt;
  \`,
  standalone: true
})
export class FormFieldComponent {
  @Input() label = '';
  @Input() required = false;
  @Input() error = '';
  @Input() id = '';
}</code>
                            </div>
                        </div>
                        <div class="approach-pro">
                            ✅ Can wrap inputs in additional elements (label, error div)
                            ✅ Reusable across all forms
                            ✅ Centralized styling logic
                        </div>
                    </div>

                    <p><strong>Usage:</strong></p>
                    <div class="code-block">
                        <code>&lt;app-form-field
  label="Email"
  [error]="emailControl.errors?.['required'] ? 'Email is required' : ''"
  [required]="true"
&gt;
  &lt;input
    [formControl]="emailControl"
    type="email"
    id="email"
  /&gt;
&lt;/app-form-field&gt;</code>
                    </div>

                    <div class="when-to-use">
                        <strong>Rule:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li><strong>Directive:</strong> When you're modifying an existing element (adding behavior, styling, validation).</li>
                            <li><strong>Component:</strong> When you're wrapping elements and adding new structure (labels, error messages, layout).</li>
                        </ul>
                    </div>

                    <div class="key-point">
                        <strong>💡 Key Point:</strong> Directives modify. Components wrap. Choose based on what you're doing.
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">19</span>
                    Problem: You have a list of images that needs to be optimized for Core Web Vitals. How do you decide which optimization strategy to use?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        Your product page has:
                        - 1 large hero image (above fold)
                        - 6 medium product images (user can scroll)
                        - 50 thumbnail images in a carousel (user may not see)
                        <br>Your LCP is 4s, CLS is high, FCP is slow. You need a strategy for each.
                    </div>

                    <div class="solution-block">
                        <strong>Solution:</strong>
                        Apply different optimization strategies based on image type and viewport position.
                    </div>

                    <table class="comparison-table">
                        <tbody><tr>
                            <th>Image Type</th>
                            <th>Strategy</th>
                            <th>Code</th>
                        </tr>
                        <tr>
                            <td><strong>Hero (LCP)</strong></td>
                            <td>
                                ✅ priority
                                <br>✅ responsive srcset
                                <br>✅ sizes
                            </td>
                            <td>
                                <code>priority</code>
                                <br><code>srcset</code>
                                <br><code>sizes</code>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>Product Images (mid-fold)</strong></td>
                            <td>
                                ✅ Lazy loading
                                <br>✅ Placeholder (CLS prevention)
                                <br>✅ Responsive srcset
                            </td>
                            <td>
                                <code>loading="lazy"</code>
                                <br><code>placeholder</code>
                                <br><code>srcset</code>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>Thumbnails (carousel)</strong></td>
                            <td>
                                ✅ Lazy loading
                                <br>✅ Placeholder
                                <br>✅ No srcset (thumbnails are small)
                            </td>
                            <td>
                                <code>loading="lazy"</code>
                                <br><code>placeholder</code>
                                <br>Single size
                            </td>
                        </tr>
                    </tbody></table>

                    <p><strong>Complete Implementation:</strong></p>
                    <div class="code-block">
                        <code">&lt;!-- Hero --&gt;
&lt;img
  ngSrc="hero-1200.jpg"
  alt="Hero"
  priority
  [width]="1200"
  [height]="600"
  sizes="(max-width: 640px) 100vw, 1200px"
  [srcset]="'hero-640.jpg 640w, hero-1200.jpg 1200w'"
/&gt;

&lt;!-- Product Images --&gt;
&lt;img
  *ngFor="let product of products"
  [ngSrc]="product.image"
  alt="{{ product.name }}"
  loading="lazy"
  [width]="400"
  [height]="300"
  placeholder
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
  [srcset]="
    'product-400.jpg 400w,
     product-800.jpg 800w'
  "
/&gt;

&lt;!-- Thumbnails --&gt;
&lt;img
  *ngFor="let thumb of thumbnails"
  [ngSrc]="thumb"
  alt="Thumbnail"
  loading="lazy"
  [width]="100"
  [height]="100"
  placeholder
/&gt;
                    </code"></div>

                    <div class="when-to-use">
                        <strong>Decision Matrix:</strong>
                        <table class="comparison-table">
                            <tbody><tr>
                                <th>Position</th>
                                <th>Image Size</th>
                                <th>Use</th>
                            </tr>
                            <tr>
                                <td>Hero (above fold)</td>
                                <td>Large (800x600+)</td>
                                <td><code>priority</code> + <code>srcset</code></td>
                            </tr>
                            <tr>
                                <td>Mid-fold (visible soon)</td>
                                <td>Medium (400x300+)</td>
                                <td><code>loading="lazy"</code> + <code>placeholder</code> + <code>srcset</code></td>
                            </tr>
                            <tr>
                                <td>Below fold</td>
                                <td>Small (100x100+)</td>
                                <td><code>loading="lazy"</code> + <code>placeholder</code></td>
                            </tr>
                        </tbody></table>
                    </div>

                    <div class="key-point">
                        <strong>💡 Performance Gains:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li><code>priority</code> on hero: 50-70% faster LCP</li>
                            <li><code>loading="lazy"</code> on thumbnails: 85% fewer image requests</li>
                            <li><code>placeholder</code> everywhere: 30% reduction in CLS</li>
                            <li><code>srcset</code>: 40-60% smaller downloads on mobile</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">20</span>
                    Problem: Complete Production Code: A Real-World Custom Input Directive with Validation
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem:</strong>
                        You're building a phone number input that:
                        - Formats input as user types (e.g., "+1 (555) 123-4567")
                        - Works with FormControl and ngModel
                        - Validates format
                        - Shows error messages
                        - Works on mobile + desktop
                    </div>

                    <div class="solution-block">
                        <strong>Solution:</strong>
                        Full production code with ControlValueAccessor + validation.
                    </div>

                    <div class="code-block">
                        <code>import {
  Directive,
  ElementRef,
  EventEmitter,
  forwardRef,
  HostListener,
  Input,
  Output,
  Renderer2
} from '@angular/core';
import {
  AbstractControl,
  ControlValueAccessor,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  ValidationErrors,
  Validator
} from '@angular/forms';

@Directive({
  selector: '[appPhoneInput]',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() =&gt; PhoneInputDirective),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() =&gt; PhoneInputDirective),
      multi: true
    }
  ]
})
export class PhoneInputDirective implements ControlValueAccessor, Validator {
  @Input() placeholder = '+1 (555) 123-4567';
  @Output() phoneChange = new EventEmitter&lt;string&gt;();

  private onChange: (value: string) =&gt; void = () =&gt; {};
  private onTouched: () =&gt; void = () =&gt; {};

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {
    this.renderer.setAttribute(
      this.el.nativeElement,
      'placeholder',
      this.placeholder
    );
  }

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const cleaned = input.value.replace(/\\D/g, '');
    const formatted = this.formatPhone(cleaned);

    this.renderer.setProperty(
      this.el.nativeElement,
      'value',
      formatted
    );

    this.onChange(cleaned);
    this.phoneChange.emit(cleaned);
  }

  @HostListener('blur')
  onBlur() {
    this.onTouched();
  }

  private formatPhone(value: string): string {
    if (!value) return '';

    if (value.startsWith('1')) {
      return \`+\${value.slice(0, 1)} (\${value.slice(1, 4)}) \${value.slice(4, 7)}-\${value.slice(7, 11)}\`;
    }

    return value;
  }

  writeValue(value: string): void {
    if (value) {
      const cleaned = value.replace(/\\D/g, '');
      const formatted = this.formatPhone(cleaned);
      this.renderer.setProperty(
        this.el.nativeElement,
        'value',
        formatted
      );
    }
  }

  registerOnChange(fn: (value: string) =&gt; void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () =&gt; void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.renderer.setProperty(
      this.el.nativeElement,
      'disabled',
      isDisabled
    );
  }

  validate(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (!value) return null;

    const cleaned = value.replace(/\\D/g, '');

    if (cleaned.length !== 11) {
      return { phoneLength: true };
    }

    return null;
  }
}</code>
                    </div>

                    <p><strong>Usage in Component:</strong></p>
                    <div class="code-block">
                        <code>export class ContactComponent {
  phoneControl = new FormControl('', Validators.required);

  submit() {
    if (this.phoneControl.valid) {
      console.log('Phone:', this.phoneControl.value);
    }
  }
}

// Template
&lt;input
  [formControl]="phoneControl"
  appPhoneInput
  type="tel"
/&gt;
&lt;span *ngIf="phoneControl.errors?.['phoneLength']"&gt;
  Phone must be 11 digits
&lt;/span&gt;</code>
                    </div>

                    <div class="key-point">
                        <strong>💡 What Makes This Production-Ready:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li>✅ <code>ControlValueAccessor</code> for form integration</li>
                            <li>✅ <code>Validator</code> for validation feedback</li>
                            <li>✅ Formats as user types (UX improvement)</li>
                            <li>✅ Works with FormControl AND ngModel</li>
                            <li>✅ Handles focus/blur events properly</li>
                            <li>✅ Accessible (placeholder, type="tel")</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

            <!-- SECTION F: EXPANDED ARCHITECTURE & PRACTICAL DECISIONS -->
            <h3 id="practical-architecture">F. Architecture &amp; Decision-Making: Simple to Complex (15+ Questions)</h3>

            <div class="section-intro">
                These questions move from simple binary decisions ("Directive or Component?") to proper architectural patterns for real codebases.
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">20</span>
                    Problem: You're given a task: "Make this input highlight on focus." Do you need a directive, a component, or CSS only?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (Simple):</strong>
                        A button/input should get a yellow background when focused. What's the simplest solution?
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 1: CSS Only (Simplest)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code>input:focus {
  background-color: yellow;
  outline: 2px solid blue;
}</code>
                            </div>
                        </div>
                        <div class="approach-pro">✅ No code. Browser handles it. Works everywhere.</div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">❌ Approach 2: Directive (Overkill)</div>
                        <div class="approach-desc">You'd create a directive to do what CSS does for free.</div>
                        <div class="approach-con">❌ Unnecessary complexity.</div>
                    </div>

                    <div class="when-to-use">
                        <strong>Decision:</strong> Always ask "Can CSS do this?" before writing code. 80% of styling problems are CSS-only.
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">21</span>
                    Problem: You need to add a class to an element based on a component's state. Directive or property binding?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (Simple):</strong>
                        When <code>isActive = true</code>, the button should have class <code>active</code>. What's the Angular way?
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 1: Property Binding (Preferred)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code>&lt;button [class.active]="isActive"&gt;Click me&lt;/button&gt;</code>
                            </div>
                        </div>
                        <div class="approach-pro">✅ Simple, declarative, testable. This is why Angular has this syntax.</div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">❌ Approach 2: Directive (Wrong)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">&lt;button [appActive]="isActive"&gt;Click me&lt;/button&gt;
                            </code"></div>
                        </div>
                        <div class="approach-con">❌ You'd be creating a directive for something Angular already does.</div>
                    </div>

                    <div class="when-to-use">
                        <strong>Decision:</strong> Use <code>[class.name]</code>, <code>[style.property]</code>, <code>[ngClass]</code> before creating directives.
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">22</span>
                    Problem: You need custom logic on hover. Should it be a directive, a component method, or @HostListener on a directive?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (Getting Harder):</strong>
                        When users hover over a card, you need to:
                        1. Add a shadow
                        2. Fetch related data from an API
                        3. Show a loading spinner
                        4. Display the data
                        <br>This is more than just CSS.
                    </div>

                    <div class="approach">
                        <div class="approach-title">❌ Approach 1: Component Method (Won't Scale)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code>&lt;div (mouseenter)="onHover()"&gt;...&lt;/div&gt;</code>
                            </div>
                        </div>
                        <div class="approach-con">
                            ❌ If you have 50 cards, you repeat the logic in 50 components.
                            ❌ Hard to test.
                            ❌ Logic leaks into components.
                        </div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 2: Attribute Directive with @HostListener (Correct)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">@Directive({
  selector: '[appCardHover]'
})
export class CardHoverDirective {
  @HostListener('mouseenter')
  async onHover() {
    // Add shadow
    this.renderer.addClass(this.el.nativeElement, 'shadow-lg');

    // Fetch data
    const data = await this.api.getRelated().toPromise();

    // Update state (if component is aware)
    this.cardComponent.data = data;
  }

  @HostListener('mouseleave')
  onLeave() {
    this.renderer.removeClass(this.el.nativeElement, 'shadow-lg');
  }

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private api: ApiService,
    @Host() private cardComponent: CardComponent
  ) {}
}
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ Reusable: one directive, 50 cards
                            ✅ Logic is encapsulated
                            ✅ Easy to test
                        </div>
                    </div>

                    <div class="when-to-use">
                        <strong>Decision:</strong> When logic is complex and would repeat across many components, use a directive with @HostListener. When it's a one-off on a single component, use a component method.
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">23</span>
                    Problem: You're building a theme switcher (light/dark). Where should the state live? Component? Directive? Service?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (Architecture):</strong>
                        All 50 pages of your app need to support light/dark themes. The theme changes globally when a user clicks a button. Where should the theme state live?
                    </div>

                    <div class="approach">
                        <div class="approach-title">❌ Approach 1: State in Component (Won't Work)</div>
                        <div class="approach-desc">
                            Store <code>isDarkMode</code> in the header component.
                        </div>
                        <div class="approach-con">
                            ❌ Only the header knows the theme
                            ❌ Other components can't access it without prop drilling
                            ❌ Switching pages resets the state
                        </div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 2: State in Service (Correct)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">@Injectable({ providedIn: 'root' })
export class ThemeService {
  private darkMode$ = new BehaviorSubject&lt;boolean&gt;(false);

  toggleTheme() {
    this.darkMode$.next(!this.darkMode$.value);
  }

  isDark$() {
    return this.darkMode$.asObservable();
  }
}
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ Global state accessible everywhere
                            ✅ Survives page navigation
                            ✅ Observable-based (reactive)
                            ✅ Can persist to localStorage
                        </div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">⚠️ Approach 3: Directive to Apply Theme (Supplement)</div>
                        <div class="approach-desc">
                            Directives can read from the service and apply classes:
                            <div class="code-block">
                                <code">@Directive({
  selector: '[appThemed]'
})
export class ThemedDirective {
  constructor(
    private theme: ThemeService,
    private el: ElementRef,
    private renderer: Renderer2
  ) {
    this.theme.isDark$().subscribe(isDark =&gt; {
      if (isDark) {
        this.renderer.addClass(this.el.nativeElement, 'dark');
      } else {
        this.renderer.removeClass(this.el.nativeElement, 'dark');
      }
    });
  }
}
                            </code"></div>
                        </div>
                        <div class="approach-pro">Applies theme class to individual elements.</div>
                    </div>

                    <div class="when-to-use">
                        <strong>Decision:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li>Global state (theme, language, user) → Service + BehaviorSubject</li>
                            <li>Applying that state to elements → Directive reads from Service</li>
                            <li>Local state (form field active state) → Component</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">24</span>
                    Problem: You need a reusable "confirm deletion" dialog. Should it be a component, a service, or triggered from a directive?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (Architecture):</strong>
                        You have 20+ delete buttons across your app. Each should ask "Are you sure?" before deleting. You don't want to repeat the dialog HTML in every component.
                    </div>

                    <div class="approach">
                        <div class="approach-title">❌ Approach 1: Dialog Component in Every Template (Wrong)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code>&lt;app-confirm-dialog
  *ngIf="showDeleteDialog"
  (confirmed)="deleteItem()"
  (cancelled)="showDeleteDialog = false"
&gt;&lt;/app-confirm-dialog&gt;</code>
                            </div>
                        </div>
                        <div class="approach-con">
                            ❌ Repeat in 20 components
                            ❌ Each component manages state
                            ❌ Not DRY
                        </div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 2: Dialog Service (Correct)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">@Injectable({ providedIn: 'root' })
export class DialogService {
  constructor(private dialog: MatDialog) {}

  confirm(message: string): Observable&lt;boolean&gt; {
    return this.dialog.open(ConfirmComponent, {
      data: { message }
    }).afterClosed();
  }
}

// In component:
constructor(private dialog: DialogService) {}

deleteItem(id: number) {
  this.dialog.confirm('Delete this item?').subscribe(confirmed =&gt; {
    if (confirmed) {
      this.api.delete(id).subscribe(...);
    }
  });
}
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ One dialog implementation, 20 uses
                            ✅ Service-based (no template bloat)
                            ✅ Observable-based (composable)
                        </div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">⚠️ Approach 3: Directive Trigger (Can Complement Service)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">&lt;button appConfirmDelete (click)="deleteItem()"&gt;
  Delete
&lt;/button&gt;

@Directive({
  selector: '[appConfirmDelete]'
})
export class ConfirmDeleteDirective {
  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {
    event.preventDefault();

    this.dialog.confirm('Are you sure?').subscribe(confirmed =&gt; {
      if (confirmed) {
        // Trigger the actual click
        this.el.nativeElement.dispatchEvent(
          new MouseEvent('confirmed')
        );
      }
    });
  }

  constructor(
    private dialog: DialogService,
    private el: ElementRef
  ) {}
}
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ Can intercept clicks without changing component code
                            ✅ Works on any button
                        </div>
                        <div class="approach-con">Slightly more complex event handling.</div>
                    </div>

                    <div class="when-to-use">
                        <strong>Decision:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li><strong>Service:</strong> Global reusable logic (dialogs, notifications, API calls).</li>
                            <li><strong>Directive:</strong> Automatic behavior applied to many elements (e.g., <code>[appConfirmDelete]</code> auto-protects delete buttons).</li>
                            <li><strong>Component:</strong> If the dialog is complex with many options, make it a component. Service manages it.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">25</span>
                    Problem: You need real-time input validation (shows error as user types). Directive? Component? Form validator?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (Practical):</strong>
                        An email input should show "invalid email" the moment the user types bad characters. The error disappears when valid. What's the best approach?
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 1: Form Validator + Template Display (Angular Way)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">// Component
emailControl = new FormControl('', [
  Validators.required,
  Validators.email
]);

// Template
&lt;input [formControl]="emailControl" type="email" /&gt;
&lt;div *ngIf="emailControl.invalid &amp;&amp; emailControl.touched"&gt;
  &lt;span *ngIf="emailControl.errors?.['required']"&gt;
    Email is required
  &lt;/span&gt;
  &lt;span *ngIf="emailControl.errors?.['email']"&gt;
    Invalid email format
  &lt;/span&gt;
&lt;/div&gt;
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ Reactive and explicit
                            ✅ Control over when to show errors (after touched)
                            ✅ Easy to test
                        </div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">⚠️ Approach 2: Directive + Auto-Styling (Can Help)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">@Directive({
  selector: '[appValidationStyle]'
})
export class ValidationStyleDirective {
  constructor(
    private ngControl: NgControl,
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngAfterViewInit() {
    this.ngControl.control?.statusChanges.subscribe(status =&gt; {
      if (status === 'INVALID') {
        this.renderer.addClass(this.el.nativeElement, 'is-invalid');
      } else {
        this.renderer.removeClass(this.el.nativeElement, 'is-invalid');
      }
    });
  }
}
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ Auto-styles invalid inputs red
                            ✅ Reduces template code
                            ✅ Reusable across forms
                        </div>
                    </div>

                    <div class="when-to-use">
                        <strong>Decision:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li>Use <strong>FormControl validators</strong> for the business logic.</li>
                            <li>Use <strong>template code</strong> to display errors (gives you control over when).</li>
                            <li>Use <strong>directive for styling</strong> to avoid repeating CSS classes.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">26</span>
                    Problem: An input should only accept numbers. Where should this logic live?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (Common):</strong>
                        You have 10 number inputs (age, quantity, price). They should only accept digits (0-9). You don't want to repeat validation logic.
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 1: Form Validator (Best)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">ageControl = new FormControl('', [
  Validators.required,
  Validators.pattern(/^\\d+$/)
]);
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ Simple
                            ✅ Reusable in validators array
                            ✅ Clear intent
                        </div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">⚠️ Approach 2: Directive to Block Non-Digits (Supplement)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">@Directive({
  selector: '[appNumberOnly]'
})
export class NumberOnlyDirective {
  @HostListener('keypress', ['$event'])
  onKeyPress(event: KeyboardEvent) {
    const char = String.fromCharCode(event.charCode);
    if (!/[0-9]/.test(char)) {
      event.preventDefault();
    }
  }
}
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ Prevents non-numeric input at the keyboard level
                            ✅ Better UX (can't type bad data)
                        </div>
                        <div class="approach-con">Doesn't handle paste (users can paste non-numeric data).</div>
                    </div>

                    <div class="when-to-use">
                        <strong>Best Practice:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li>Use <strong>FormControl validators</strong> for validation logic.</li>
                            <li>Use <strong>directive</strong> to improve UX (prevent invalid input at keyboard).</li>
                            <li>Never rely on directive alone (paste can bypass it).</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">27</span>
                    Problem: You have a button that calls an API. While loading, it should show a spinner and disable itself. Where should this logic live?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (Practical Reuse):</strong>
                        You have 30 buttons (save, submit, delete) across your app. Each calls an API and should disable + show spinner while loading. Hardcoding this in 30 components is painful.
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 1: Directive That Watches a Promise/Observable (Best)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">@Directive({
  selector: '[appAsyncButton]'
})
export class AsyncButtonDirective {
  @Input() appAsyncButton: Observable&lt;any&gt; | Promise&lt;any&gt; | null = null;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    if (this.appAsyncButton instanceof Promise) {
      this.appAsyncButton = from(this.appAsyncButton);
    }

    (this.appAsyncButton as Observable&lt;any&gt;).pipe(
      startWith(null),
      switchMap(val =&gt; {
        this.renderer.setProperty(this.el.nativeElement, 'disabled', true);
        this.renderer.addClass(this.el.nativeElement, 'loading');
        return of(val).pipe(finalize(() =&gt; {
          this.renderer.setProperty(this.el.nativeElement, 'disabled', false);
          this.renderer.removeClass(this.el.nativeElement, 'loading');
        }));
      })
    ).subscribe();
  }
}
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ One directive, 30 buttons
                            ✅ Automatic disabling + spinner
                            ✅ No repetition
                        </div>
                    </div>

                    <p><strong>Usage:</strong></p>
                    <div class="code-block">
                        <code">// Component
submitForm() {
  this.apiCall$ = this.api.save(data);
}

// Template
&lt;button [appAsyncButton]="apiCall$" (click)="submitForm()"&gt;
  Save
&lt;/button&gt;

// CSS
button.loading::after {
  content: ' ⏳';
}
                    </code"></div>

                    <div class="when-to-use">
                        <strong>Decision:</strong> When the same behavior repeats across many elements (buttons calling APIs), use a directive to watch the observable and auto-manage state.
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">28</span>
                    Problem: Multiple components need access to the current user. Should each component call the API, or should they share a service?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (Architecture):</strong>
                        Your header, sidebar, profile page, and notifications all need the current user. If each calls an API independently, you're making 4+ identical requests.
                    </div>

                    <div class="approach">
                        <div class="approach-title">❌ Approach 1: Each Component Calls API (Wasteful)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">// Header
ngOnInit() {
  this.api.getUser().subscribe(user =&gt; this.user = user);
}

// Sidebar (same code)
// Profile (same code)
// Notifications (same code)
                            </code"></div>
                        </div>
                        <div class="approach-con">
                            ❌ 4 simultaneous API calls for the same data
                            ❌ Race conditions (which response wins?)
                            ❌ Memory: user object in 4 places
                        </div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 2: Service with Shared Observable (Correct)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">@Injectable({ providedIn: 'root' })
export class UserService {
  private user$ = this.api.getUser().pipe(
    shareReplay(1) // Cache and share the single request
  );

  getUser() {
    return this.user$;
  }
}

// Header
constructor(private userService: UserService) {}
ngOnInit() {
  this.userService.getUser().subscribe(user =&gt; this.user = user);
}

// Sidebar (same)
// Profile (same)
// Notifications (same)
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ ONE API call, cached with shareReplay(1)
                            ✅ All components share the same observable
                            ✅ Memory efficient
                        </div>
                    </div>

                    <div class="key-point">
                        <strong>💡 Key Technique:</strong> <code>shareReplay(1)</code> ensures that multiple subscribers get the same cached result, not separate requests.
                    </div>

                    <div class="when-to-use">
                        <strong>Decision:</strong> When multiple components need the same data, use a service with a cached observable. This is one of the most important patterns in Angular.
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">29</span>
                    Problem: You're building a reusable search box with autocomplete. Directive or component?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (Complex Feature):</strong>
                        You need a search input that:
                        - Debounces user input
                        - Calls an API to fetch suggestions
                        - Shows a dropdown list
                        - Allows keyboard navigation (arrow keys, enter)
                        - Works in 5 different pages
                    </div>

                    <div class="approach">
                        <div class="approach-title">❌ Approach 1: Directive (Won't Work)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">&lt;input appSearchBox /&gt;
                            </code"></div>
                        </div>
                        <div class="approach-con">
                            ❌ Directive can't render the dropdown list (no template)
                            ❌ Can't manage complex state
                        </div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 2: Component (Correct)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">&lt;app-search-box
  [items$]="searchResults$"
  (search)="onSearch($event)"
&gt;&lt;/app-search-box&gt;
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ Can have its own template (input + dropdown)
                            ✅ Can manage complex state
                            ✅ Reusable in 5 pages
                            ✅ Encapsulated styles and logic
                        </div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">⚠️ Approach 3: Component + Directive Together (Best Practice)</div>
                        <div class="approach-desc">
                            Use a component for the UI, but directives can enhance it:
                            <div class="code-block">
                                <code">&lt;app-search-box
  appDebounce="300"
  [items$]="searchResults$"
&gt;&lt;/app-search-box&gt;
                            </code"></div>
                        </div>
                        <div class="approach-pro">Component handles structure, directive adds behavior.</div>
                    </div>

                    <div class="when-to-use">
                        <strong>Rule:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li><strong>Component:</strong> Complex UI, encapsulation, reusable widget.</li>
                            <li><strong>Directive:</strong> Behavior enhancement, works on any element.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">30</span>
                    Problem: You need a generic "load more" button (pagination). How do you structure this?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (State Management):</strong>
                        Your app has paginated lists (users, posts, comments). Each page has a "Load More" button. The button should:
                        - Disable while loading
                        - Show "Loading..." text
                        - Fetch the next page
                        - Append results to the list
                        <br>How do you reuse this across pages?
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 1: Service + Component Pattern (Recommended)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">// Service manages pagination state
@Injectable()
export class PaginationService&lt;T&gt; {
  private page = 1;
  private items$ = new BehaviorSubject&lt;T[]&gt;([]);
  private loading$ = new BehaviorSubject&lt;boolean&gt;(false);

  loadMore(api: Observable&lt;T[]&gt;) {
    this.loading$.next(true);
    api.pipe(
      finalize(() =&gt; this.loading$.next(false))
    ).subscribe(newItems =&gt; {
      const current = this.items$.value;
      this.items$.next([...current, ...newItems]);
      this.page++;
    });
  }

  getItems$() {
    return this.items$.asObservable();
  }

  isLoading$() {
    return this.loading$.asObservable();
  }
}

// Component uses the service
export class PostListComponent {
  items$ = this.pagination.getItems$();
  isLoading$ = this.pagination.isLoading$();

  constructor(private pagination: PaginationService&lt;Post&gt;, private api: ApiService) {}

  loadMore() {
    this.pagination.loadMore(this.api.getPosts(this.page));
  }
}
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ Service-based (reusable logic)
                            ✅ Observable state (reactive)
                            ✅ Component just calls loadMore()
                        </div>
                    </div>

                    <p><strong>Template:</strong></p>
                    <div class="code-block">
                        <code">&lt;div *ngFor="let item of items$ | async"&gt;
  {{ item.title }}
&lt;/div&gt;

&lt;button
  (click)="loadMore()"
  [disabled]="isLoading$ | async"
&gt;
  {{ (isLoading$ | async) ? 'Loading...' : 'Load More' }}
&lt;/button&gt;
                    </code"></div>

                    <div class="when-to-use">
                        <strong>Decision:</strong> Use a service for state management, observables for reactivity, and keep the component thin (just calls service methods).
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">31</span>
                    Problem: You need an interceptor to add auth headers to all API calls. Should this be a directive, service, or HTTP interceptor?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (HTTP Layer):</strong>
                        All API requests need to include <code>Authorization: Bearer token</code>. You have 20+ API calls across the app. You don't want to add headers manually everywhere.
                    </div>

                    <div class="approach">
                        <div class="approach-title">❌ Approach 1: Manual Headers in Components (Wrong)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">this.http.get('/api/users', {
  headers: new HttpHeaders({
    'Authorization': \`Bearer \${this.token}\`
  })
}).subscribe(...);
                            </code"></div>
                        </div>
                        <div class="approach-con">❌ 20+ places with duplicate code.</div>
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 2: HTTP Interceptor (Correct)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(
    req: HttpRequest&lt;any&gt;,
    next: HttpHandler
  ): Observable&lt;HttpEvent&lt;any&gt;&gt; {
    const token = this.authService.getToken();

    if (token) {
      req = req.clone({
        setHeaders: {
          Authorization: \`Bearer \${token}\`
        }
      });
    }

    return next.handle(req);
  }
}

// Provide in root
providers: [
  { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
]
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ ONE place to manage auth headers
                            ✅ Automatic for all HTTP calls
                            ✅ Can also handle token refresh
                        </div>
                    </div>

                    <div class="when-to-use">
                        <strong>Decision:</strong> HTTP interceptors are designed for cross-cutting concerns (auth, error handling, logging). Always use them instead of manual headers.
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">32</span>
                    Problem: You're implementing infinite scroll. Where should the scroll detection logic live?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (Reusable Behavior):</strong>
                        You have 3 pages with long lists. When the user scrolls near the bottom, you should load more items. This logic should be reusable.
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 1: Directive That Detects Scroll (Recommended)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">@Directive({
  selector: '[appInfiniteScroll]'
})
export class InfiniteScrollDirective {
  @Output() scrolled = new EventEmitter&lt;void&gt;();

  constructor(
    private el: ElementRef,
    private ngZone: NgZone
  ) {}

  ngOnInit() {
    this.ngZone.runOutsideAngular(() =&gt; {
      fromEvent(this.el.nativeElement, 'scroll')
        .pipe(
          throttleTime(200),
          filter(() =&gt; {
            const element = this.el.nativeElement;
            return (
              element.scrollTop + element.clientHeight &gt;=
              element.scrollHeight - 100
            );
          })
        )
        .subscribe(() =&gt; {
          this.ngZone.run(() =&gt; this.scrolled.emit());
        });
    });
  }
}
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ Reusable on any scrollable container
                            ✅ Handles throttling automatically
                            ✅ Runs outside Angular zone (performance)
                        </div>
                    </div>

                    <p><strong>Usage:</strong></p>
                    <div class="code-block">
                        <code">&lt;div appInfiniteScroll (scrolled)="loadMore()"&gt;
  &lt;div *ngFor="let item of items"&gt;{{ item }}&lt;/div&gt;
&lt;/div&gt;
                    </code"></div>

                    <div class="when-to-use">
                        <strong>Decision:</strong> When behavior repeats across multiple components, make it a directive. The directive is reusable (works on any scrollable container), and the component just calls a method.
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">33</span>
                    Problem: Your app has role-based access control. Some features should only be visible to admins. Where should this logic live?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (Security Architecture):</strong>
                        You have delete buttons, admin panels, settings pages. Each should only be visible to admins. Hardcoding <code>*ngIf="user.role === 'admin'"</code> in 20 places is:
                        - Repetitive
                        - Hard to maintain
                        - Insecure (relies on frontend hiding)
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach 1: Structural Directive (Frontend Hiding)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">@Directive({
  selector: '[appIfRole]'
})
export class IfRoleDirective {
  constructor(
    private template: TemplateRef&lt;void&gt;,
    private container: ViewContainerRef,
    private auth: AuthService
  ) {}

  @Input() set appIfRole(role: string) {
    if (this.auth.hasRole(role)) {
      this.container.createEmbeddedView(this.template);
    } else {
      this.container.clear();
    }
  }
}
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ Clean syntax: <code>*appIfRole="'admin'"</code>
                            ✅ Reusable across 20 templates
                            ✅ Better than hardcoding role checks
                        </div>
                        <div class="approach-con">Frontend-only (client can inspect code). Never trust this for security.</div>
                    </div>

                    <p><strong>Usage:</strong></p>
                    <div class="code-block">
                        <code">&lt;button *appIfRole="'admin'" (click)="deleteItem()"&gt;
  Delete
&lt;/button&gt;
                    </code"></div>

                    <div class="approach">
                        <div class="approach-title">⚠️ Approach 2: Backend Enforcement (Always Required)</div>
                        <div class="approach-desc">
                            The frontend directive is cosmetic. Real security is the backend:
                            <div class="code-block">
                                <code">// Backend (Node/Express)
app.delete('/api/items/:id', (req, res) =&gt; {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }

  // Delete the item
});
                            </code"></div>
                        </div>
                        <div class="approach-pro">✅ Secure. A hacker can't bypass this.</div>
                    </div>

                    <div class="when-to-use">
                        <strong>Decision:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li>Use directive for <strong>UX</strong> (hide features users can't access).</li>
                            <li>Use <strong>backend authorization</strong> for <strong>security</strong> (prevent unauthorized API calls).</li>
                            <li>Never rely on frontend hiding for security.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">34</span>
                    Problem: You're building a form with 15 fields. Some are required, some have min/max length, some have custom validation. How do you organize this?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (Form Architecture):</strong>
                        A complex form needs:
                        - Email (required, email format)
                        - Password (required, min 8 chars, must contain special char)
                        - Age (required, 18-120)
                        - Company (optional)
                        - Phone (optional, custom format)
                        <br>How do you prevent this from becoming spaghetti code?
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach: Separate Validators + FormBuilder (Best)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">// validators.ts (custom validators)
export const passwordValidator = (): ValidatorFn =&gt; (control: AbstractControl) =&gt; {
  const value = control.value;
  if (!value) return null;

  const hasSpecialChar = /[!@#$%^&amp;*]/.test(value);
  const isLongEnough = value.length &gt;= 8;

  return hasSpecialChar &amp;&amp; isLongEnough ? null : { password: true };
};

export const ageValidator = (): ValidatorFn =&gt; (control: AbstractControl) =&gt; {
  const value = control.value;
  if (!value) return null;

  const age = parseInt(value);
  return age &gt;= 18 &amp;&amp; age &lt;= 120 ? null : { age: true };
};

// form.component.ts
form = this.fb.group({
  email: ['', [Validators.required, Validators.email]],
  password: ['', [Validators.required, Validators.minLength(8), passwordValidator()]],
  age: ['', [Validators.required, ageValidator()]],
  company: [''],
  phone: ['', [Validators.minLength(10)]]
});
                            </code"></div>
                        </div>
                        <div class="approach-pro">
                            ✅ Validators in separate file (reusable)
                            ✅ FormBuilder keeps form definition clean
                            ✅ Each field's validators are explicit
                            ✅ Easy to test
                        </div>
                    </div>

                    <p><strong>In Template:</strong></p>
                    <div class="code-block">
                        <code>&lt;form [formGroup]="form"&gt;
  &lt;input formControlName="email" /&gt;
  &lt;div *ngIf="form.get('email')?.errors?.['required']"&gt;Email is required&lt;/div&gt;
  &lt;div *ngIf="form.get('email')?.errors?.['email']"&gt;Invalid email&lt;/div&gt;

  &lt;input type="password" formControlName="password" /&gt;
  &lt;div *ngIf="form.get('password')?.errors?.['password']"&gt;
    Must be 8+ chars with special character
  &lt;/div&gt;

  &lt;input type="number" formControlName="age" /&gt;
  &lt;div *ngIf="form.get('age')?.errors?.['age']"&gt;
    Age must be 18-120
  &lt;/div&gt;
&lt;/form&gt;</code>
                    </div>

                    <div class="when-to-use">
                        <strong>Pattern:</strong>
                        <ul style="margin-left: 20px; margin-top: 8px;">
                            <li>Custom validators in a separate <code>validators.ts</code> file.</li>
                            <li>Form definition in component (clean, readable).</li>
                            <li>Error messages in template.</li>
                            <li>Tests: test validators independently, test form separately.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="question">
                <div class="question-title">
                    <span class="question-number">35</span>
                    Problem: You need to show a skeleton loader while data is loading. Should this be a directive, component, or... something else?
                </div>
                <div class="answer-content">
                    <div class="problem-block">
                        <strong>Problem (UX Pattern):</strong>
                        Your page loads data asynchronously. While waiting, show a skeleton (placeholder) instead of blank space. This pattern repeats on 10+ pages.
                    </div>

                    <div class="approach">
                        <div class="approach-title">✅ Approach: Directive + Template (Elegant)</div>
                        <div class="approach-desc">
                            <div class="code-block">
                                <code">@Directive({
  selector: '[appLoading]'
})
export class LoadingDirective {
  @Input() set appLoading(loading: boolean) {
    if (loading) {
      this.container.clear();
      this.container.createEmbeddedView(this.loadingTemplate);
    } else {
      this.container.clear();
      this.container.createEmbeddedView(this.contentTemplate);
    }
  }

  @ContentChild('loading', { read: TemplateRef }) loadingTemplate!: TemplateRef&lt;void&gt;;
  @ContentChild('content', { read: TemplateRef }) contentTemplate!: TemplateRef&lt;void&gt;;

  constructor(private container: ViewContainerRef) {}
}
                            </code"></div>
                        </div>

                        <p><strong>Usage:</strong></p>
                        <div class="code-block">
                            <code">&lt;div [appLoading]="isLoading$ | async"&gt;
  &lt;ng-template #loading&gt;
    &lt;div class="skeleton"&gt;Loading...&lt;/div&gt;
  &lt;/ng-template&gt;

  &lt;ng-template #content&gt;
    &lt;div class="user-card"&gt;
      {{ (user$ | async)?.name }}
    &lt;/div&gt;
  &lt;/ng-template&gt;
&lt;/div&gt;
                        </code"></div>

                        <div class="approach-pro">
                            ✅ Reusable on 10+ pages
                            ✅ Toggles between skeleton and content
                            ✅ Clean, declarative syntax
                        </div>
                    </div>

                    <div class="when-to-use">
                        <strong>Decision:</strong> When you have a pattern that repeats (show X while loading, show Y when loaded), create a directive that uses @ContentChild to swap templates.
                    </div>
                </div>
            </div>
        

        <!-- SUMMARY -->
        <section id="summary">
            <h2>Quick Decision Guide</h2>
            <div class="summary-box">
                <p><strong>Need to modify an element's styling/behavior?</strong> → Attribute Directive</p>
                <p><strong>Need to add/remove elements based on conditions?</strong> → Structural Directive</p>
                <p><strong>Need to reuse multiple directives in one?</strong> → hostDirectives</p>
                <p><strong>Need to optimize image loading?</strong> → NgOptimizedImage with strategy table above</p>
                <p><strong>Need to wrap elements with new structure?</strong> → Component, not directive</p>
                <p><strong>Need to work with forms?</strong> → ControlValueAccessor</p>
            </div>
        </section>
    </div>`;
