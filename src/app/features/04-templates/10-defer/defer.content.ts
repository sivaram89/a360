//- Markup lifted verbatim from defer-loading.html.
export const HTML = `<div class="container">
  <div class="header">
    <h1>@defer - Deferred Loading</h1>
    <p>Lazy-load parts of your template for faster initial renders ⚡</p>
  </div>
  <div class="content">

    <!-- BIG PICTURE -->
    <div class="section">
      <h2 class="section-title">🔭 Big Picture: Why @defer Exists</h2>
      <div class="big-picture">
        <strong>The Problem:</strong> Large applications bundle everything upfront. Components, directives, and pipes inside a template are eagerly loaded, even if they're not needed on the initial page render. This increases the initial bundle size, slows Time to First Byte (TTFB), and delays Largest Contentful Paint (LCP).
        <br><br>
        <strong>The Solution:</strong> @defer blocks allow you to declaratively defer loading entire components and their dependencies until they're actually needed—either when the browser is idle, the user scrolls into view, clicks, or after a specific delay.
        <br><br>
        <strong>The Result:</strong> Smaller initial JavaScript bundle, faster page load, better Core Web Vitals, and a responsive user experience.
        <br><br>
        <strong>Practical Use Cases:</strong>
        <ul>
          <li><strong>Heavy charts/graphs:</strong> Defer chart libraries until the user scrolls to that section.</li>
          <li><strong>Modal dialogs:</strong> Load modal code only when the user clicks "Open".</li>
          <li><strong>Comment sections:</strong> Defer comments until viewport or user interaction.</li>
          <li><strong>Advanced filters:</strong> Load complex filter UI only on demand.</li>
          <li><strong>Analytics dashboards:</strong> Defer widgets that aren't in the initial fold.</li>
          <li><strong>Product recommendations:</strong> Load recommendation engine when user scrolls down.</li>
        </ul>
      </div>
    </div>

    <!-- KEY IDEA -->
    <div class="section">
      <h2 class="section-title">💡 Key Idea</h2>
      <div class="key-idea">
        <strong>@defer blocks split deferred code into a separate JavaScript chunk</strong> that loads only when needed. The block can show placeholder content while waiting, loading state while fetching, and an error state if loading fails. You control when loading starts (triggers: idle, viewport, interaction, hover, timer, custom logic) and can optionally prefetch resources before the trigger fires.
      </div>
    </div>

    <!-- IMPORTANT RULE -->
    <div class="section">
      <div class="remember">
        <ul>
          <li><strong>Only standalone components, directives, and pipes can be deferred.</strong> NgModule-based dependencies are eagerly loaded even inside @defer blocks.</li>
          <li><strong>Dependencies cannot be referenced outside @defer.</strong> If a dependency is used elsewhere in the same file, it's eagerly loaded.</li>
        </ul>
      </div>
    </div>

    <!-- TLDR SUMMARY -->
    <div class="section">
      <h2 class="section-title">📌 Too Long, Didn't Read</h2>
      <div class="tldr-section">
        <strong>@defer blocks:</strong> Defer loading template sections into separate chunks, loaded on-demand. Default trigger is idle; supports viewport, interaction, hover, timer, immediate, and custom when conditions. <br><br>
        <strong>Stages:</strong> @placeholder shows while waiting (optional, eagerly loaded), @loading during fetch (with timing controls), @error on failure (optional).<br><br>
        <strong>Prefetching:</strong> Download chunks early (on idle) while showing trigger (on click). Eliminates perceived lag. Use for modals, below-fold content, anticipated interactions.<br><br>
        <strong>Important rules:</strong> Only standalone components/directives/pipes defer. If referenced outside @defer, eagerly loaded. Avoid nesting with same triggers.<br><br>
        <strong>When to use:</strong> Below-fold content, modals, heavy components, comments, filters, dashboards. Avoid deferred content in initial viewport (layout shift). Use prefetch to warm resources without blocking interaction.
      </div>
    </div>

    <!-- MANAGING STAGES -->
    <div class="section">
      <h2 class="section-title">📊 Managing Deferred Loading Stages</h2>

      <h3 class="subsection-title">@defer: The Main Block</h3>
      <div class="example-block">
        <div class="example-title">Basic @defer Block</div>
        <div class="code">@defer {
  <large-component>
}</large-component></div>
      </div>
      <div class="key-points">
        <ul>
          <li>By default, triggered when the browser becomes <strong>idle</strong>.</li>
          <li>Content is NOT rendered initially—only deferred content loads.</li>
          <li>Code is split into a separate JavaScript file.</li>
        </ul>
      </div>

      <h3 class="subsection-title">@placeholder: Show While Waiting</h3>
      <div class="example-block">
        <div class="example-title">With Placeholder</div>
        <div class="code">@defer {
  <large-component>
} @placeholder {
  <p>Loading chart...</p>
}</large-component></div>
      </div>

      <div class="example-block">
        <div class="example-title">Placeholder with Minimum Duration</div>
        <div class="code">@defer {
  <large-component>
} @placeholder (minimum 500ms) {
  <p>Loading...</p>
}</large-component></div>
      </div>
      <div class="key-points">
        <ul>
          <li>Optional. If omitted, nothing is shown until deferred content loads.</li>
          <li>Placeholder content is <strong>eagerly loaded</strong>.</li>
          <li><code>minimum</code> parameter prevents fast flickering (500ms, 1s, etc).</li>
          <li>Placeholder is replaced once loading completes.</li>
        </ul>
      </div>

      <h3 class="subsection-title">@loading: Show During Fetch</h3>
      <div class="example-block">
        <div class="example-title">Loading State</div>
        <div class="code">@defer {
  <large-component>
} @loading (after 100ms; minimum 1s) {
  <img alt="loading" src="spinner.gif">
} @placeholder {
  <p>Click to load</p>
}</large-component></div>
      </div>
      <div class="key-points">
        <ul>
          <li>Optional. Shown while JavaScript chunk is being fetched.</li>
          <li>Replaces <code>@placeholder</code> once loading starts.</li>
          <li><code>after 100ms</code> — wait 100ms before showing loading (prevent fast flicker).</li>
          <li><code>minimum 1s</code> — show at least 1 second (even if it loads faster).</li>
          <li>Dependencies are eagerly loaded (like @placeholder).</li>
        </ul>
      </div>

      <h3 class="subsection-title">@error: Show When Loading Fails</h3>
      <div class="example-block">
        <div class="example-title">Error Handling</div>
        <div class="code">@defer {
  <large-component>
} @error {
  <p>Failed to load component. Try again later.</p>
}</large-component></div>
      </div>
      <div class="key-points">
        <ul>
          <li>Optional. Displays if the chunk fails to load.</li>
          <li>Dependencies are eagerly loaded.</li>
          <li>Error state persists—no automatic retry.</li>
        </ul>
      </div>
    </div>

    <!-- TRIGGERS TABLE -->
    <div class="section">
      <h2 class="section-title">🎯 Triggers: When to Load Deferred Content</h2>
      <table class="reference-table">
        <thead>
          <tr>
            <th>Trigger</th>
            <th>When It Fires</th>
            <th>Example</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>idle</strong><br>(default)</td>
            <td>When browser reaches an idle state (requestIdleCallback). Optional timeout in ms.</td>
            <td><code>@defer (on idle)</code><br><code>@defer (on idle(500))</code></td>
          </tr>
          <tr>
            <td><strong>viewport</strong></td>
            <td>When content enters the viewport using Intersection Observer. Watches placeholder or explicit element.</td>
            <td><code>@defer (on viewport)</code><br><code>@defer (on viewport(myRef))</code></td>
          </tr>
          <tr>
            <td><strong>interaction</strong></td>
            <td>When user clicks or presses a key on the element. Watches placeholder or specified element.</td>
            <td><code>@defer (on interaction)</code><br><code>@defer (on interaction(myRef))</code></td>
          </tr>
          <tr>
            <td><strong>hover</strong></td>
            <td>When mouse hovers over element (mouseover or focusin). Watches placeholder or specified element.</td>
            <td><code>@defer (on hover)</code><br><code>@defer (on hover(myRef))</code></td>
          </tr>
          <tr>
            <td><strong>immediate</strong></td>
            <td>Loads right away after non-deferred content finishes rendering. Still creates separate chunk.</td>
            <td><code>@defer (on immediate)</code></td>
          </tr>
          <tr>
            <td><strong>timer</strong></td>
            <td>Loads after a specific delay (500ms, 2s, etc).</td>
            <td><code>@defer (on timer(2000ms))</code><br><code>@defer (on timer(2s))</code></td>
          </tr>
          <tr>
            <td><strong>when</strong></td>
            <td>Loads when a custom condition becomes truthy. One-time only—no revert if falsy.</td>
            <td><code>@defer (when isReady())</code><br><code>@defer (when user().isAdmin)</code></td>
          </tr>
        </tbody>
      </table>

      <h3 class="subsection-title">Multiple Triggers (OR Logic)</h3>
      <div class="example-block">
        <div class="example-title">Combine Triggers with Semicolon</div>
        <div class="code">// Load when EITHER idle OR user hovers
@defer (on idle; on hover) {
  <chart-component>
}</chart-component></div>
      </div>
    </div>

    <!-- PREFETCHING -->
    <div class="section">
      <h2 class="section-title">⚡ Prefetching: Load Before You Show</h2>

      <h3 class="subsection-title">What Is Prefetching?</h3>
      <div class="key-idea">
        Prefetching downloads the JavaScript chunk for a deferred block <strong>before the block is shown</strong>. The trigger determines WHEN to show; prefetch determines WHEN to download. This gives you super-fast rendering when the trigger fires.
      </div>

      <h3 class="subsection-title">How Prefetching Works</h3>
      <div class="example-block">
        <div class="example-title">Prefetch on Idle, Show on Click</div>
        <div class="code">@defer (on interaction; prefetch on idle) {
  <chart-component>
} @placeholder {
  <button>Open Chart</button>
}</chart-component></div>
      </div>
      <div class="key-points">
        <ul>
          <li><code>prefetch on idle</code> — download chunk while browser is idle.</li>
          <li><code>on interaction</code> — show content when user clicks (instantly, because already downloaded).</li>
          <li>Prefetch happens BEFORE the main trigger.</li>
        </ul>
      </div>

      <h3 class="subsection-title">Prefetch Use Cases</h3>
      <div class="remember">
        <ul>
          <li><strong>Anticipated interactions:</strong> Prefetch modals, dropdowns, or sidebars while idle. User gets instant response when they click.</li>
          <li><strong>Below-the-fold content:</strong> Prefetch charts/filters that will scroll into view. Ready when needed.</li>
          <li><strong>Critical but delayed UI:</strong> Prefetch login forms, payment modules, or comment sections. Users almost always interact with them.</li>
          <li><strong>Performance smoothing:</strong> Avoid perceived lag by warming up resources during idle time, not on user action.</li>
        </ul>
      </div>

      <h3 class="subsection-title">Prefetch Examples</h3>
      <div class="example-block">
        <div class="example-title">Modal: Prefetch on Idle, Open on Click</div>
        <div class="code">@defer (on interaction; prefetch on idle) {
  <advanced-modal>
} @placeholder {
  <button>Open Settings</button>
}</advanced-modal></div>
      </div>

      <div class="example-block">
        <div class="example-title">Viewport: Prefetch Early, Show When Scrolls</div>
        <div class="code">@defer (
  on viewport;
  prefetch on viewport({rootMargin: '200px'})
) {
  <analytics-chart>
} @placeholder {
  <p>Chart loading...</p>
}</analytics-chart></div>
      </div>

      <div class="example-block">
        <div class="example-title">Custom Logic: Prefetch on Condition, Show on Different Condition</div>
        <div class="code">@defer (
  when showChart();
  prefetch when nearChartSection()
) {
  <complex-chart>
} @placeholder {
  <p>Preparing chart...</p>
}</complex-chart></div>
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
            <td><code>@defer { ... }</code></td>
            <td>Defer block (default: idle trigger)</td>
          </tr>
          <tr>
            <td><code>@defer (on idle) { ... }</code></td>
            <td>Trigger on browser idle</td>
          </tr>
          <tr>
            <td><code>@defer (on idle(500)) { ... }</code></td>
            <td>Trigger on idle with 500ms timeout</td>
          </tr>
          <tr>
            <td><code>@defer (on viewport) { ... }</code></td>
            <td>Trigger when placeholder enters viewport</td>
          </tr>
          <tr>
            <td><code>@defer (on viewport(#myRef)) { ... }</code></td>
            <td>Trigger when specified element enters viewport</td>
          </tr>
          <tr>
            <td><code>@defer (on interaction) { ... }</code></td>
            <td>Trigger on click/keydown on placeholder</td>
          </tr>
          <tr>
            <td><code>@defer (on hover) { ... }</code></td>
            <td>Trigger on mouseover</td>
          </tr>
          <tr>
            <td><code>@defer (on immediate) { ... }</code></td>
            <td>Trigger immediately (separate chunk still)</td>
          </tr>
          <tr>
            <td><code>@defer (on timer(2000ms)) { ... }</code></td>
            <td>Trigger after 2 seconds</td>
          </tr>
          <tr>
            <td><code>@defer (when condition()) { ... }</code></td>
            <td>Trigger when condition is true</td>
          </tr>
          <tr>
            <td><code>@defer (...) @placeholder { ... }</code></td>
            <td>Show placeholder while waiting</td>
          </tr>
          <tr>
            <td><code>@placeholder (minimum 500ms)</code></td>
            <td>Placeholder shows minimum 500ms</td>
          </tr>
          <tr>
            <td><code>@defer (...) @loading { ... }</code></td>
            <td>Show loading state during fetch</td>
          </tr>
          <tr>
            <td><code>@loading (after 100ms; minimum 1s)</code></td>
            <td>Wait 100ms, show minimum 1s</td>
          </tr>
          <tr>
            <td><code>@defer (...) @error { ... }</code></td>
            <td>Show error if loading fails</td>
          </tr>
          <tr>
            <td><code>@defer (...; prefetch on idle)</code></td>
            <td>Prefetch while idle, show on trigger</td>
          </tr>
          <tr>
            <td><code>@defer (on A; on B; on C) { ... }</code></td>
            <td>Multiple triggers (OR logic)</td>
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
            <th>Scenario</th>
            <th>Best Trigger</th>
            <th>Example</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Heavy chart/graph below fold</td>
            <td>viewport</td>
            <td><code>@defer (on viewport; prefetch on idle)</code></td>
          </tr>
          <tr>
            <td>Modal that users might open</td>
            <td>interaction + prefetch idle</td>
            <td><code>@defer (on interaction; prefetch on idle)</code></td>
          </tr>
          <tr>
            <td>Comments section (scrollable page)</td>
            <td>viewport</td>
            <td><code>@defer (on viewport)</code></td>
          </tr>
          <tr>
            <td>Delayed loading for aesthetic effect</td>
            <td>timer</td>
            <td><code>@defer (on timer(1s))</code></td>
          </tr>
          <tr>
            <td>Premium feature (conditional)</td>
            <td>when</td>
            <td><code>@defer (when user().isPremium())</code></td>
          </tr>
          <tr>
            <td>Critical sidebar (always on page)</td>
            <td>idle + prefetch on viewport</td>
            <td><code>@defer (on idle; prefetch on viewport)</code></td>
          </tr>
          <tr>
            <td>Hover-activated tooltip</td>
            <td>hover + prefetch idle</td>
            <td><code>@defer (on hover; prefetch on idle)</code></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- DRILL QUESTIONS -->
    <div class="section">
      <h2 class="section-title">🧠 Architect-Level Drill Questions</h2>

      <div class="drill-question">
        <strong>Q1: Why is @defer different from lazy loading routes?</strong>
      </div>
      <div class="drill-answer">
        <strong>Lazy loading (routes):</strong> Works at the module/routing level. You defer entire feature modules until navigation. Use for large app sections (Admin, Reports).<br>
        <strong>@defer (template):</strong> Works at the component/template level. You defer small UI chunks inside a page (charts, modals, comments). Use for template-level optimizations.<br>
        Together: Lazy routes for sections, @defer for components within pages.
      </div>

      <div class="drill-question">
        <strong>Q2: Can you defer NgModule-based components?</strong>
      </div>
      <div class="drill-answer">
        No. Only <strong>standalone components, directives, and pipes</strong> can be deferred. If a component is declared in an NgModule, it's eagerly loaded even inside a @defer block. Migration to standalone is required to use @defer.
      </div>

      <div class="drill-question">
        <strong>Q3: What happens if a deferred component is referenced outside @defer?</strong>
      </div>
      <div class="drill-answer">
        It's eagerly loaded. The entire dependency is included in the main bundle, defeating the purpose of @defer. Rule: Keep deferred dependencies isolated to their @defer block. If you need the same component elsewhere, reconsider the deferral strategy.
      </div>

      <div class="drill-question">
        <strong>Q4: How does viewport trigger work? Does it use Intersection Observer?</strong>
      </div>
      <div class="drill-answer">
        Yes. Viewport trigger uses the Intersection Observer API. When the placeholder (or a specified element via #ref) enters the viewport, Angular loads and renders the deferred content. Example: As user scrolls down and placeholder scrolls into view, the chunk loads and swaps placeholder with actual content.
      </div>

      <div class="drill-question">
        <strong>Q5: What's the purpose of prefetch?</strong>
      </div>
      <div class="drill-answer">
        Prefetch downloads the JavaScript chunk <strong>before</strong> the main trigger fires. This ensures instant rendering when the user interacts or scrolls. Example: Prefetch on idle (free time), show on interaction (instant response). Improves perceived performance without user waiting for network.
      </div>

      <div class="drill-question">
        <strong>Q6: Can prefetch happen on a different trigger than the main block?</strong>
      </div>
      <div class="drill-answer">
        Yes. Example: <code>@defer (on interaction; prefetch on viewport)</code> — prefetch starts when user scrolls into view, but content only loads when they click. Smart separation: warm up resources early, show on user action.
      </div>

      <div class="drill-question">
        <strong>Q7: What happens to placeholder if minimum duration expires before content loads?</strong>
      </div>
      <div class="drill-answer">
        Placeholder stays visible until content is ready. The <code>minimum 500ms</code> parameter ensures placeholder shows AT LEAST 500ms, preventing flicker. If content loads in 100ms, placeholder continues for 400ms. If content loads in 2s, it's shown immediately after load.
      </div>

      <div class="drill-question">
        <strong>Q8: Does @defer work with server-side rendering (SSR)?</strong>
      </div>
      <div class="drill-answer">
        By default, @defer renders placeholder on the server, and triggers are deactivated during SSR. On client hydration, triggers activate normally. To render deferred content on server, use Incremental Hydration with hydrate triggers (advanced feature).
      </div>

      <div class="drill-question">
        <strong>Q9: What's the risk of nested @defer blocks?</strong>
      </div>
      <div class="drill-answer">
        If nested blocks have the same trigger, they load simultaneously, causing cascading requests and poor performance. Rule: Use different triggers for nested blocks. Example: outer viewport, inner interaction. This staggeres loads and improves UX.
      </div>

      <div class="drill-question">
        <strong>Q10: When should you avoid using @defer?</strong>
      </div>
      <div class="drill-answer">
        <strong>Avoid @defer for:</strong> Content in the initial viewport (causes layout shift/CLS). Components already above the fold that users see immediately. Use it for below-the-fold, modals, or on-demand content only.
      </div>
    </div>

    <!-- COMPARISON: LAZY LOADING VS DEFER -->
    <div class="section">
      <h2 class="section-title">📊 Lazy Loading vs @defer</h2>
      <table class="reference-table">
        <thead>
          <tr>
            <th>Aspect</th>
            <th>Lazy Loading (Routes)</th>
            <th>@defer (Template)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Scope</strong></td>
            <td>Module/route level</td>
            <td>Component/template level</td>
          </tr>
          <tr>
            <td><strong>When to use</strong></td>
            <td>Large feature sections (Admin, Dashboard)</td>
            <td>UI chunks in a page (charts, modals, comments)</td>
          </tr>
          <tr>
            <td><strong>Granularity</strong></td>
            <td>Coarse (whole modules)</td>
            <td>Fine (individual components)</td>
          </tr>
          <tr>
            <td><strong>Trigger</strong></td>
            <td>Navigation/route change</td>
            <td>Idle, viewport, interaction, timer, custom</td>
          </tr>
          <tr>
            <td><strong>Bundle impact</strong></td>
            <td>Large chunks per route</td>
            <td>Smaller chunks per component</td>
          </tr>
          <tr>
            <td><strong>Complexity</strong></td>
            <td>Architecture-level</td>
            <td>Template-level, easy to add</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- COOKBOOK -->
    <div class="section">
      <h2 class="section-title">📚 Cookbook: Why @defer Solves Real Problems</h2>

      <h3 class="subsection-title">Problem 1: Heavy Dependencies Bloat Initial Bundle</h3>
      <div class="example-block">
        <div class="example-title">Without @defer (Everything Eager)</div>
        <div class="code">// chart.library is 500kb
import { ChartComponent } from './chart.component';

@Component({
  imports: [ChartComponent], // Bundled immediately
  template: \`<chart-component>\`
})
export class DashboardComponent {}</chart-component></div>
      </div>

      <div class="example-block">
        <div class="example-title">With @defer (Separate Chunk)</div>
        <div class="code">import { ChartComponent } from './chart.component';

@Component({
  imports: [ChartComponent],
  template: \`
    @defer (on viewport) {
      <chart-component>
    } @placeholder {
      <p>Chart loading...</p>
    }
  \`
})
export class DashboardComponent {}</chart-component></div>
      </div>

      <strong>Result:</strong> 500kb chunk loaded only when user scrolls to chart section. Initial bundle 500kb smaller. TTFB improves.

      <h3 class="subsection-title">Problem 2: Modals Rarely Used, But Loaded Always</h3>
      <div class="example-block">
        <div class="example-title">Without @defer</div>
        <div class="code">@Component({
  imports: [AdvancedModalComponent],
  template: \`
    <button (click)="openModal()">Settings</button>
    <advanced-modal [(isopen)]="showModal">
  \`
})
export class AppComponent {}</advanced-modal></div>
      </div>

      <div class="example-block">
        <div class="example-title">With @defer + Prefetch</div>
        <div class="code">@Component({
  imports: [AdvancedModalComponent],
  template: \`
    <button #settingsbtn="">Settings</button>
    @defer (on interaction(settingsBtn); prefetch on idle) {
      <advanced-modal [(isopen)]="showModal">
    }
  \`
})
export class AppComponent {}</advanced-modal></div>
      </div>

      <strong>Result:</strong> Modal code doesn't block initial load. Prefetched during idle time. When user clicks, instant response (already downloaded).

      <h3 class="subsection-title">Problem 3: Below-Fold Content Delays Page Rendering</h3>
      <div class="example-block">
        <div class="example-title">Without @defer</div>
        <div class="code">@Component({
  imports: [
    HeroSection,
    RecommendationsWidget, // 200kb
    CommentsSection,       // 150kb
    RelatedProducts        // 300kb
  ],
  template: \`
    <hero-section>
    <recommendations-widget>
    <comments-section>
    <related-products>
  \`
})
export class ProductPage {}</related-products></comments-section></recommendations-widget></hero-section></div>
      </div>

      <div class="example-block">
        <div class="example-title">With @defer</div>
        <div class="code">@Component({
  imports: [
    HeroSection, // Loaded immediately
    RecommendationsWidget,
    CommentsSection,
    RelatedProducts
  ],
  template: \`
    <hero-section>
    @defer (on viewport) {
      <recommendations-widget>
    } @placeholder { <p>Loading...</p> }

    @defer (on viewport) {
      <comments-section>
    } @placeholder { <p>Loading...</p> }

    @defer (on viewport) {
      <related-products>
    } @placeholder { <p>Loading...</p> }
  \`
})
export class ProductPage {}</related-products></comments-section></recommendations-widget></hero-section></div>
      </div>

      <strong>Result:</strong> Hero section loads immediately (above fold). Recommendations, comments, products load only when user scrolls. LCP improves significantly.

      <h3 class="subsection-title">Problem 4: Idle Time Wasted, User Interaction Laggy</h3>
      <div class="example-block">
        <div class="example-title">Without Prefetch</div>
        <div class="code">@defer (on interaction) {
  <complex-filter>
} @placeholder {
  <button>Open Filters</button>
}</complex-filter></div>
      </div>

      <div class="example-block">
        <div class="example-title">With Prefetch</div>
        <div class="code">@defer (on interaction; prefetch on idle) {
  <complex-filter>
} @placeholder {
  <button>Open Filters</button>
}</complex-filter></div>
      </div>

      <strong>Result:</strong> While user is reading the page (idle), filter code is quietly downloaded. User clicks button, filter renders instantly. No wait.

    </div>

  </div>
</div>`;
