//- Markup lifted verbatim from 1a angular-loading-performance.html.
export const HTML = `<div class="container">

<header>
    <h1>Angular Loading Performance</h1>
    <p class="subtitle">Part 1: How quickly your app becomes visible &amp; interactive. LCP, TTFB, bundle size optimization.</p>
</header>

<!-- COMMON INTRO -->
<div class="summary">
    <h3>📌 Overall Concept (Both Loading + Runtime)</h3>
    <p><strong>Why:</strong> Angular ships with many optimizations out of the box, but as apps grow, you need to fine-tune both:</p>
    <ul>
        <li><strong>Loading performance</strong> = how quickly the app becomes visible/interactive (this page)</li>
        <li><strong>Runtime performance</strong> = how responsive it feels AFTER loading (separate page)</li>
    </ul>
    <p><strong>Loading affects Core Web Vitals:</strong> LCP (Largest Contentful Paint) + TTFB (Time to First Byte)</p>
</div>

<!-- 5 TECHNIQUES TABLE -->
<h2>5 Loading Performance Techniques</h2>

<table>
    <tbody><tr>
        <th>Technique</th>
        <th>What It Does</th>
        <th>When To Use</th>
    </tr>
    <tr>
        <td><strong>Lazy-loaded routes</strong></td>
        <td>Defers route components until navigation</td>
        <td>Multi-route apps where not all needed initially</td>
    </tr>
    <tr>
        <td><strong>@defer blocks</strong></td>
        <td>Splits components into on-demand bundles</td>
        <td>Below-fold content, heavy 3rd-party libs</td>
    </tr>
    <tr>
        <td><strong>injectAsync</strong></td>
        <td>Lazy loads services on demand</td>
        <td>Services with large libraries or rare use</td>
    </tr>
    <tr>
        <td><strong>Image optimization</strong></td>
        <td>Prioritizes LCP, lazy loads rest, srcset</td>
        <td>Any app with images</td>
    </tr>
    <tr>
        <td><strong>Server-side rendering</strong></td>
        <td>Renders on server for fast first paint + SEO</td>
        <td>Content-heavy apps needing SEO</td>
    </tr>
</tbody></table>

<!-- ACTION ITEMS -->
<div class="action-items">
    <h3>📋 Quick Action Items</h3>
    <ul>
        <li>✅ Profile first with Chrome DevTools Angular track — don't optimize blindly</li>
        <li>✅ Split routes with <code>loadComponent</code> / <code>loadChildren</code></li>
        <li>✅ Use <code>@defer</code> for heavy below-fold components</li>
        <li>✅ Always use <code>NgOptimizedImage</code> with <code>priority</code> on LCP image</li>
        <li>✅ Enable SSR/SSG for content-heavy or SEO-sensitive apps</li>
        <li>✅ Use <code>injectAsync</code> for large libraries used by few users</li>
        <li>✅ Watch out for barrel files — they can break lazy chunking</li>
    </ul>
</div>

<!-- ==================== SECTION 1: LAZY ROUTES ==================== -->
<h2>1. Lazy-Loaded Routes</h2>

<div class="concept">
    <div class="problem-tag">Problem:</div>
    <p>Loading ALL route components upfront makes the initial bundle huge — users wait for pages they'll never visit.</p>

    <div class="solution-tag">Solution:</div>
    <p>Load route JS only when user navigates to that route.</p>

    <div class="code-block"><code>// Eager (loaded immediately)
{ path: 'home', component: HomeComponent }

// Lazy (loaded on navigation)
{
  path: 'admin',
  loadComponent: () =&gt; import('./admin/admin.component')
    .then(m =&gt; m.AdminComponent)
}

// Lazy child routes
{
  path: 'shop',
  loadChildren: () =&gt; import('./shop/shop.routes')
    .then(m =&gt; m.SHOP_ROUTES)
}</code></div>

    <p><strong>Bonus:</strong> If lazy file uses <code>export default</code>, skip the <code>.then()</code>:</p>
    <div class="code-block"><code>loadComponent: () =&gt; import('./admin/admin.component')</code></div>
</div>

<div class="qa">
    <div class="qa-q">Should I use eager or lazy? (Your Doubt)</div>
    <ul>
        <li><strong>Eager:</strong> Primary landing pages (home, login)</li>
        <li><strong>Lazy:</strong> Other pages, especially admin/settings/reports</li>
        <li>⚠️ <strong>Warning:</strong> Deep nested lazy loading (3-4 levels) causes cascading requests → hurts perf. Keep hierarchy shallow.</li>
    </ul>
</div>

<div class="mindmap">
    <strong>🧠 Rule:</strong>
    Eager = "must have on first visit". Lazy = "load when needed". Routes also support route-level DI providers.
</div>

<!-- ==================== SECTION 2: @DEFER ==================== -->
<h2>2. Deferred Loading with @defer</h2>

<div class="concept">
    <div class="problem-tag">Problem:</div>
    <p>Some parts of a page (charts, modals, "load more" sections) aren't needed on initial render but still add to the initial bundle.</p>

    <div class="solution-tag">Solution:</div>
    <p><code>@defer</code> splits marked content into a separate JS chunk, loaded on demand.</p>

    <div class="code-block"><code>@defer {
  &lt;large-component /&gt;
}</code></div>
</div>

<h3>What Gets Deferred</h3>
<ul>
    <li>Components, directives, pipes, and CSS styles inside <code>@defer</code></li>
    <li><strong>Must be:</strong> Standalone + NOT referenced outside the @defer block in same file</li>
    <li>Non-standalone dependencies are still eagerly loaded</li>
</ul>

<h3>Sub-Blocks: Manage Different Stages</h3>

<table>
    <tbody><tr>
        <th>Block</th>
        <th>Purpose</th>
    </tr>
    <tr>
        <td><code>@defer</code></td>
        <td>Main content — loads when trigger fires</td>
    </tr>
    <tr>
        <td><code>@placeholder</code></td>
        <td>Shown BEFORE trigger (optional min duration)</td>
    </tr>
    <tr>
        <td><code>@loading</code></td>
        <td>Shown WHILE downloading (optional min/after)</td>
    </tr>
    <tr>
        <td><code>@error</code></td>
        <td>Shown if loading fails</td>
    </tr>
</tbody></table>

<div class="code-block"><code>@defer {
  &lt;large-component /&gt;
} @loading (after 100ms; minimum 1s) {
  &lt;img src="loading.gif" /&gt;
} @placeholder (minimum 500ms) {
  &lt;p&gt;Placeholder&lt;/p&gt;
} @error {
  &lt;p&gt;Failed to load.&lt;/p&gt;
}</code></div>

<h3>Triggers: When to Load</h3>

<table>
    <tbody><tr>
        <th>Trigger</th>
        <th>When It Fires</th>
    </tr>
    <tr>
        <td><code>on idle</code></td>
        <td>Browser is idle (DEFAULT)</td>
    </tr>
    <tr>
        <td><code>on viewport</code></td>
        <td>Element enters viewport (Intersection Observer)</td>
    </tr>
    <tr>
        <td><code>on interaction</code></td>
        <td>User clicks/keydown on element</td>
    </tr>
    <tr>
        <td><code>on hover</code></td>
        <td>Mouse hover / focusin</td>
    </tr>
    <tr>
        <td><code>on immediate</code></td>
        <td>Right after non-deferred rendered</td>
    </tr>
    <tr>
        <td><code>on timer(500ms)</code></td>
        <td>After specified duration</td>
    </tr>
    <tr>
        <td><code>when condition</code></td>
        <td>Custom expression becomes truthy</td>
    </tr>
</tbody></table>

<h3>Prefetching — Download Early, Render Later</h3>

<div class="concept">
    <div class="problem-tag">Problem prefetch solves:</div>
    <p>Normal <code>@defer</code> only downloads when trigger fires — first interaction feels slow.</p>

    <div class="solution-tag">Solution:</div>
    <p>Download in background during idle, render only on trigger.</p>

    <div class="code-block"><code>// Download while idle, render on interaction
@defer (on interaction; prefetch on idle) {
  &lt;large-cmp /&gt;
}</code></div>
</div>

<h3>Best Practices</h3>
<ul>
    <li>❌ Don't nest @defer with same trigger → cascading loads hurt performance</li>
    <li>❌ Don't defer above-fold visible content → causes layout shift (bad CLS)</li>
    <li>✅ Wrap in <code>aria-live</code> region for accessibility (screen readers)</li>
    <li>⚠️ <strong>Barrel files (index.ts) can break lazy chunks</strong> — import directly from component file</li>
</ul>

<div class="bad">
    <div class="code-block"><code>// ❌ Barrel imports keep bundle together
import { HeavyComponent } from './index';</code></div>
</div>
<div class="good">
    <div class="code-block"><code>// ✅ Direct import splits chunk properly
import { HeavyComponent } from './heavy.component';</code></div>
</div>

<!-- ==================== SECTION 3: INJECTASYNC ==================== -->
<h2>3. Lazy Loading Services with injectAsync</h2>

<div class="concept">
    <div class="problem-tag">Problem:</div>
    <p>A service depends on a heavy library (Excel, PDF, charting). Only 5% of users use it, but 100% pay the download cost.</p>

    <div class="solution-tag">Solution:</div>
    <p>Split the service code into separate chunk, download only when first used.</p>

    <div class="code-block"><code>@Component({...})
export class Report {
  private exporter = injectAsync(() =&gt;
    import('./report-exporter').then(m =&gt; m.ReportExporter)
  );

  async export() {
    const exporter = await this.exporter(); // Downloaded here
    exporter.export();
  }
}</code></div>

    <p><strong>Prefetching (like @defer):</strong></p>
    <div class="code-block"><code>injectAsync(loader, { prefetch: onIdle });</code></div>
</div>

<div class="qa">
    <div class="qa-q">injectAsync vs @defer — When to Use What? (Your Doubt)</div>
    <table>
        <tbody><tr>
            <th></th>
            <th>@defer</th>
            <th>injectAsync</th>
        </tr>
        <tr>
            <td><strong>Loads</strong></td>
            <td>UI / Components</td>
            <td>Services / Business logic</td>
        </tr>
        <tr>
            <td><strong>Solves</strong></td>
            <td>"Don't load this SCREEN yet"</td>
            <td>"Don't load this SERVICE yet"</td>
        </tr>
        <tr>
            <td><strong>Example</strong></td>
            <td>Modal, chart, gallery</td>
            <td>Excel export, PDF generator, i18n</td>
        </tr>
    </tbody></table>
    <p><strong>Often used together:</strong> @defer for the UI, injectAsync for its heavy dependencies.</p>
</div>

<!-- ==================== SECTION 4: NgOptimizedImage ==================== -->
<h2>4. Image Optimization (NgOptimizedImage)</h2>

<div class="concept">
    <div class="problem-tag">Problem (before NgOptimizedImage):</div>
    <p><code>&lt;img src="hero.jpg"&gt;</code> has issues:</p>
    <ul>
        <li>LCP image loads late (bad Core Web Vitals)</li>
        <li>Layout shift (CLS) when image loads</li>
        <li>Wrong image size downloaded (bandwidth waste)</li>
        <li>No lazy loading by default</li>
        <li>No preconnect optimization</li>
    </ul>

    <div class="solution-tag">Solution:</div>
    <div class="code-block"><code>&lt;img ngSrc="hero.jpg" width="1200" height="600" priority&gt;</code></div>
    <p>Angular auto-applies: <code>fetchpriority="high"</code>, <code>loading="eager"</code>, <code>decoding="sync"</code>, preload hint (SSR).</p>
</div>

<h3>🎯 Must Remember (4 Golden Rules)</h3>
<ol>
    <li>Use <code>ngSrc</code> instead of <code>src</code></li>
    <li>Mark LCP image as <code>priority</code></li>
    <li>Always provide <code>width</code> and <code>height</code> → prevents CLS</li>
    <li>Non-priority images become <strong>lazy automatically</strong></li>
</ol>

<h3>📊 Complete Attribute Table</h3>
<table>
    <tbody><tr>
        <th>Attribute</th>
        <th>Purpose</th>
    </tr>
    <tr>
        <td><code>ngSrc</code></td>
        <td>Enables the directive (replaces src)</td>
    </tr>
    <tr>
        <td><code>width</code> / <code>height</code></td>
        <td>REQUIRED — prevents layout shift (CLS)</td>
    </tr>
    <tr>
        <td><code>priority</code></td>
        <td>Mark LCP image → sets fetchpriority=high, loading=eager, decoding=sync, preload hint (SSR)</td>
    </tr>
    <tr>
        <td><code>fill</code></td>
        <td>Fill parent container (no width/height needed); parent needs <code>position: relative/absolute/fixed</code></td>
    </tr>
    <tr>
        <td><code>placeholder</code></td>
        <td>Blurred low-res preview while loading (needs a loader OR base64 data URL)</td>
    </tr>
    <tr>
        <td><code>sizes</code></td>
        <td>Needed for responsive images to generate correct srcset</td>
    </tr>
    <tr>
        <td><code>ngSrcset</code></td>
        <td>Manually define custom srcset widths (e.g., "100w, 200w, 300w")</td>
    </tr>
    <tr>
        <td><code>disableOptimizedSrcset</code></td>
        <td>Turn off auto-srcset for one image</td>
    </tr>
    <tr>
        <td><code>loading="eager/auto/lazy"</code></td>
        <td>Override default lazy loading for non-priority images</td>
    </tr>
    <tr>
        <td><code>decoding="auto/async/sync"</code></td>
        <td>Control when image is decoded</td>
    </tr>
    <tr>
        <td><code>loaderParams</code></td>
        <td>Pass custom data to a custom loader (e.g., CDN transforms)</td>
    </tr>
</tbody></table>

<h3>Your Doubts Answered</h3>

<div class="qa">
    <div class="qa-q">priority vs fetchpriority vs loading — how do they relate?</div>
    <ul>
        <li><code>priority</code> = Angular flag: "this is LCP" → auto-sets the below three</li>
        <li><code>fetchpriority="high"</code> = Browser: "download this sooner"</li>
        <li><code>loading="eager"</code> = "start download now" (default is lazy for non-priority)</li>
        <li><code>loading="lazy"</code> = "wait until near viewport"</li>
    </ul>
</div>

<div class="qa">
    <div class="qa-q">Why give width/height for responsive images? Doesn't sizes handle it?</div>
    <p><strong>Because width/height are NOT rendered size — they define aspect ratio.</strong></p>
    <p>Browser needs: "Original image is 1200 × 600 aspect ratio" → so it can reserve exact space and prevent CLS.</p>
    <p><code>sizes</code> tells browser what viewport width the image will occupy. width/height tell it the aspect ratio.</p>
    <div class="code-block"><code>&lt;img
  ngSrc="hero.jpg"
  width="1200"     &lt;!-- aspect ratio 2:1 --&gt;
  height="600"
  sizes="100vw"    &lt;!-- takes full viewport width --&gt;
/&gt;</code></div>
</div>

<div class="qa">
    <div class="qa-q">preconnect — what and when to use?</div>
    <p><strong>Purpose:</strong> Tells browser to establish connection to CDN early (DNS + TCP + TLS handshake).</p>
    <div class="code-block"><code>&lt;link rel="preconnect" href="https://cdn.company.com"&gt;</code></div>
    <p><strong>Auto-generated</strong> when using image loaders (Cloudinary, Imgix, etc.). Manual add only if you use custom CDN not in the loader.</p>
    <p><strong>Result:</strong> When image request happens later, connection is already ready — download starts immediately.</p>
</div>

<div class="qa">
    <div class="qa-q">decoding="auto/async/sync" — what's the difference?</div>
    <p><strong>Decoding</strong> = converting compressed JPG/PNG bytes into actual pixels.</p>
    <table>
        <tbody><tr>
            <th>Value</th>
            <th>Behavior</th>
            <th>Use For</th>
        </tr>
        <tr>
            <td><code>auto</code> (default)</td>
            <td>Browser decides — small = sync, large = async</td>
            <td>Most images</td>
        </tr>
        <tr>
            <td><code>async</code></td>
            <td>Don't block rendering — decode later</td>
            <td>Gallery, below-fold, non-critical</td>
        </tr>
        <tr>
            <td><code>sync</code></td>
            <td>Decode immediately (may block briefly)</td>
            <td>Hero, LCP, critical images</td>
        </tr>
    </tbody></table>
    <p><strong>Note:</strong> Angular sets <code>decoding="sync"</code> automatically for <code>priority</code> images.</p>
</div>

<h3>🏗️ Architect-Level Questions (Image Optimization)</h3>

<div class="arch-question">
    <div class="qa-q">Q1: How do you architect image loading for a content-heavy homepage with hero + gallery + user avatars?</div>
    <ul>
        <li><strong>Hero (LCP):</strong> <code>priority</code> + <code>width</code>/<code>height</code> + <code>sizes="100vw"</code></li>
        <li><strong>Gallery:</strong> Lazy (default) + <code>placeholder</code> + <code>sizes</code> per breakpoint</li>
        <li><strong>Avatars:</strong> Fixed size + <code>disableOptimizedSrcset</code> (avoid unnecessary srcset for tiny images)</li>
        <li><strong>Setup:</strong> Provide CDN loader once (Cloudinary/Imgix) → auto srcset + preconnect for all</li>
    </ul>
</div>

<div class="arch-question">
    <div class="qa-q">Q2: What if you have multiple image CDNs on the same page?</div>
    <p>Write a <strong>custom loader</strong> that reads a <code>loaderParams</code> flag and routes to the correct CDN internally.</p>
    <div class="code-block"><code>providers: [{
  provide: IMAGE_LOADER,
  useValue: (config) =&gt; {
    if (config.loaderParams?.cdn === 'cloudinary') return cloudinaryUrl(config);
    if (config.loaderParams?.cdn === 'imgix')      return imgixUrl(config);
    return config.src;
  }
}]</code></div>
</div>

<div class="arch-question">
    <div class="qa-q">Q3: How to handle background images with NgOptimizedImage?</div>
    <p>NgOptimizedImage doesn't support <code>background-image</code> CSS. Migration steps:</p>
    <ol>
        <li>Remove <code>background-image</code> style from container</li>
        <li>Ensure container has <code>position: relative/absolute/fixed</code></li>
        <li>Add <code>&lt;img ngSrc="..." fill&gt;</code> as child</li>
        <li>Use <code>object-fit</code> CSS to control fill behavior</li>
        <li>Add <code>priority</code> if it's LCP</li>
    </ol>
</div>

<div class="arch-question">
    <div class="qa-q">Q4: How to identify your LCP image in production?</div>
    <ol>
        <li>Chrome DevTools → Performance tab</li>
        <li>Click "Start profiling and reload page"</li>
        <li>Find "LCP" in Timings section</li>
        <li>See "related node" — click to inspect the element</li>
        <li>Add <code>priority</code> attribute to it</li>
        <li>Test on mobile emulation too — LCP may differ</li>
    </ol>
</div>

<h3>10-Line Memory Sheet</h3>
<div class="summary">
    <ol>
        <li>NgOptimizedImage = Angular's image performance directive</li>
        <li>Use <code>ngSrc</code> instead of <code>src</code></li>
        <li>Mark LCP image with <code>priority</code></li>
        <li>Priority auto-sets: fetchpriority=high + eager + decoding=sync + preload hint</li>
        <li>Always give width &amp; height → avoid CLS</li>
        <li>Non-priority images become lazy automatically</li>
        <li>Use <code>fill</code> for background-image style scenarios</li>
        <li>Use <code>sizes</code> for responsive images</li>
        <li>Angular auto-generates srcset</li>
        <li>CDN loader = auto srcset + resizing + placeholders + preconnect</li>
    </ol>
</div>

<!-- ==================== SECTION 5: SSR ==================== -->
<h2>5. Server-Side Rendering &amp; Hybrid</h2>

<div class="concept">
    <div class="problem-tag">Problem:</div>
    <p>Angular defaults to CSR (Client-Side Rendering). Browser downloads JS → runs Angular → fetches data → paints page. Slow first paint, weak SEO.</p>

    <div class="solution-tag">Solution:</div>
    <p>Render on server → send ready HTML → browser hydrates for interactivity.</p>

    <div class="code-block"><code>// Setup
ng new --ssr

// Or add to existing app
ng add @angular/ssr</code></div>
</div>

<h3>3 Rendering Modes</h3>
<table>
    <tbody><tr>
        <th>Mode</th>
        <th>When Rendered</th>
        <th>Pros</th>
        <th>Cons</th>
    </tr>
    <tr>
        <td><strong>CSR (Client)</strong></td>
        <td>Browser (default)</td>
        <td>Easy dev, browser APIs OK</td>
        <td>Slow first load, weak SEO</td>
    </tr>
    <tr>
        <td><strong>SSR (Server)</strong></td>
        <td>Per request on server</td>
        <td>Fast first paint, great SEO</td>
        <td>Server cost, no browser APIs</td>
    </tr>
    <tr>
        <td><strong>SSG (Prerender)</strong></td>
        <td>Build time → static HTML</td>
        <td>Fastest, CDN-friendly, no server</td>
        <td>No per-user content</td>
    </tr>
</tbody></table>

<h3>Hybrid Rendering — Mix All 3</h3>
<div class="code-block"><code>// app.routes.server.ts
export const serverRoutes: ServerRoute[] = [
  { path: '',        renderMode: RenderMode.Client   },  // CSR
  { path: 'about',   renderMode: RenderMode.Prerender},  // SSG
  { path: 'profile', renderMode: RenderMode.Server   },  // SSR
  { path: '**',      renderMode: RenderMode.Server   }
];</code></div>

<h3>Biggest SSR Gotcha: Browser APIs</h3>
<p>Server doesn't have <code>window</code>, <code>document</code>, <code>localStorage</code>, <code>navigator</code>. Using them crashes SSR.</p>

<div class="grid-2">
    <div class="bad">
        <div class="code-block"><code>ngOnInit() {
  console.log(window.location);
  // Crashes on server!
}</code></div>
    </div>
    <div class="good">
        <div class="code-block"><code>afterNextRender(() =&gt; {
  console.log(window.location);
  // Only runs in browser
});</code></div>
    </div>
</div>

<h3>Platform-Specific Services (Abstract Class Pattern)</h3>

<div class="concept">
    <p><strong>Problem:</strong> Some code differs by platform (analytics on browser vs server logging on server).</p>

    <p><strong>Bad approach — condition everywhere:</strong></p>
    <div class="code-block"><code>saveTheme() {
  if (isPlatformBrowser()) { localStorage.setItem(...); }
  if (isPlatformServer())  { /* nothing */ }
}
// Every component becomes messy</code></div>

    <p><strong>Good approach — abstract class pattern:</strong></p>

    <h4>Step 1: Define abstract contract</h4>
    <div class="code-block"><code>export abstract class StorageService {
  abstract get(key: string): string | null;
  abstract set(key: string, value: string): void;
}</code></div>

    <h4>Step 2: Browser implementation</h4>
    <div class="code-block"><code>@Injectable()
export class BrowserStorageService implements StorageService {
  get(key: string) { return localStorage.getItem(key); }
  set(key: string, value: string) { localStorage.setItem(key, value); }
}</code></div>

    <h4>Step 3: Server implementation</h4>
    <div class="code-block"><code>@Injectable()
export class ServerStorageService implements StorageService {
  get() { return null; }
  set() { /* no-op */ }
}</code></div>

    <h4>Step 4: Register per platform</h4>
    <div class="code-block"><code>// app.config.ts (browser)
providers: [{ provide: StorageService, useClass: BrowserStorageService }]

// app.config.server.ts (server)
providers: [{ provide: StorageService, useClass: ServerStorageService }]</code></div>

    <h4>Step 5: Component uses abstract</h4>
    <div class="code-block"><code>export class ThemeComponent {
  private storage = inject(StorageService);

  saveTheme() {
    this.storage.set('theme', 'dark');
    // Doesn't know or care: browser? server?
  }
}</code></div>

    <div class="mindmap">
        <strong>🧠 Real Use Case: Analytics</strong>
        <ul>
            <li>Browser → Google Analytics / Adobe Analytics</li>
            <li>Server → Log event / metric</li>
            <li>Component just calls: <code>analytics.trackEvent('Login')</code> — no platform check</li>
        </ul>
    </div>
</div>

<h3>Key SSR Concepts (Quick Reference)</h3>
<table>
    <tbody><tr>
        <th>Concept</th>
        <th>What It Is</th>
    </tr>
    <tr>
        <td><strong>App Shell</strong></td>
        <td>Header/sidebar/skeleton shown immediately. Registered via <code>withAppShell(AppShellComponent)</code></td>
    </tr>
    <tr>
        <td><strong>REQUEST</strong></td>
        <td>Incoming HTTP request during SSR (inject with <code>inject(REQUEST)</code>)</td>
    </tr>
    <tr>
        <td><strong>RESPONSE_INIT</strong></td>
        <td>Modify outgoing SSR response (headers, status)</td>
    </tr>
    <tr>
        <td><strong>Platform Service</strong></td>
        <td>Different implementations for browser vs server (see abstract class pattern above)</td>
    </tr>
    <tr>
        <td><strong>Transfer Cache</strong></td>
        <td>SSR API responses reused during hydration → server call once, browser reuses</td>
    </tr>
    <tr>
        <td><strong>afterNextRender</strong></td>
        <td>Runs only in browser, skipped on server (use for browser API access)</td>
    </tr>
    <tr>
        <td><strong>DOCUMENT token</strong></td>
        <td>Platform-safe way to access document (inject via DI, not direct reference)</td>
    </tr>
</tbody></table>

<h3>Transfer Cache — Very Important</h3>
<div class="concept">
    <p><strong>Without Transfer Cache:</strong></p>
    <div class="flow-diagram">Server: HttpClient.get('/api/users') → fetch → render HTML
Browser: HttpClient.get('/api/users') → fetch AGAIN → hydrate

Same API called TWICE ❌</div>

    <p><strong>With Transfer Cache (default in SSR):</strong></p>
    <div class="flow-diagram">Server: HttpClient.get('/api/users') → fetch → serialize into HTML
Browser: HttpClient.get('/api/users') → reads cached data ✅

Server call ONCE, browser reuses result</div>
</div>

<!-- ==================== YOUR DOUBTS ==================== -->
<h2>Your Doubts</h2>

<div class="qa">
    <div class="qa-q">Q1: Should I use eager or lazy routes?</div>
    <ul>
        <li><strong>Eager:</strong> Primary landing pages (home, main dashboard)</li>
        <li><strong>Lazy:</strong> Secondary pages (admin, settings, reports)</li>
        <li>⚠️ Nested lazy loading at multiple levels degrades perf → keep shallow</li>
    </ul>
</div>

<div class="qa">
    <div class="qa-q">Q2: injectAsync vs @defer</div>
    <ul>
        <li><code>@defer</code> = UI/components lazy loaded</li>
        <li><code>injectAsync</code> = services/business logic lazy loaded</li>
        <li>Often combined: <code>@defer</code> for the modal UI + <code>injectAsync</code> inside for the heavy PDF library</li>
    </ul>
</div>

<div class="qa">
    <div class="qa-q">Q3: What is App Shell?</div>
    <p><strong>App Shell</strong> = the static "skeleton" of your app (header, sidebar, footer) shown IMMEDIATELY on load, before the actual page renders.</p>
    <p>User sees layout instantly → feels fast even if content is still loading.</p>
    <div class="code-block"><code>// Register app shell component
provideServerRendering(
  withRoutes(serverRoutes),
  withAppShell(AppShellComponent) // ← this
);</code></div>
    <p><strong>Common contents:</strong> Logo, nav bar, sidebar, footer, loading spinner in main area.</p>
</div>

<!-- ==================== WHAT TO OPTIMIZE FIRST ==================== -->
<h2>What to Optimize First?</h2>

<div class="summary">
    <p><strong>Golden rule:</strong> Profile FIRST with Chrome DevTools Angular track. Don't guess.</p>

    <p><strong>Slow initial load?</strong></p>
    <ul>
        <li>Use <code>@defer</code> for large components</li>
        <li>Use <code>NgOptimizedImage</code> with priority</li>
        <li>Enable SSR for content-heavy pages</li>
    </ul>

    <p><strong>Slow interactions after load?</strong> → See Runtime Performance guide (separate)</p>
</div>

<!-- CHEAT SHEET -->
<h2>Cheat Sheet</h2>
<div class="concept">
    <div class="grid-2">
        <div>
            <strong>✅ DO</strong>
            <ul>
                <li>Profile before optimizing</li>
                <li>Lazy load secondary routes</li>
                <li><code>@defer</code> below-fold content</li>
                <li>Prefetch during idle</li>
                <li><code>injectAsync</code> for heavy services</li>
                <li>Use <code>NgOptimizedImage</code> + priority</li>
                <li>Always set width/height on images</li>
                <li>SSR/SSG for SEO-heavy sites</li>
                <li>Abstract platform-specific services</li>
                <li>Use <code>afterNextRender</code> for browser APIs</li>
            </ul>
        </div>
        <div>
            <strong>❌ DON'T</strong>
            <ul>
                <li>Optimize without profiling</li>
                <li>Nest lazy loading 3+ deep</li>
                <li>@defer above-fold content (CLS)</li>
                <li>Import via barrel files (breaks chunks)</li>
                <li>Use raw <code>&lt;img src&gt;</code> — use ngSrc</li>
                <li>Skip width/height on images</li>
                <li>Mark every image as priority</li>
                <li>Access <code>window</code>/<code>document</code> directly in SSR</li>
                <li>Skip abstract pattern for platform services</li>
                <li>Forget aria-live for @defer accessibility</li>
            </ul>
        </div>
    </div>
</div>

<div class="summary">
    <h3>🎯 One-Line Interview Answer</h3>
    <p>Angular loading performance is about minimizing the initial bundle and prioritizing above-the-fold content. Key techniques: lazy-loaded routes (loadComponent), @defer for below-fold components, injectAsync for heavy services, NgOptimizedImage for LCP prioritization and lazy image loading, and SSR/SSG for fast first paint and SEO.</p>
</div>

</div>`;
