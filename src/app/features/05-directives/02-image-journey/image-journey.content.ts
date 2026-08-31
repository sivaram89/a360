//- Markup lifted verbatim from image-loading-journey.html.
export const HTML = `<div class="container">
        <header>
            <h1>Image Loading Journey: From Tag to Screen</h1>
            <p class="subtitle">A comprehensive walkthrough of what happens behind the scenes when a browser encounters an image tag — from parsing to rendering. Understand Core Web Vitals, optimization strategies, and how NgOptimizedImage fits into the entire flow.</p>
        </header>

        <!-- OVERVIEW -->
        <section id="overview">
            <h2>The Complete Journey</h2>
            <p>When you write an image tag in your Angular template, a complex series of events occurs. This guide traces that journey from the moment the HTML parser sees the tag until the image appears on your user's screen.</p>

            <div class="diagram-box">
                <div class="flow-diagram">
                    <div class="flow-box">1. Parse</div>
                    <div class="flow-arrow">→</div>
                    <div class="flow-box">2. Request</div>
                    <div class="flow-arrow">→</div>
                    <div class="flow-box">3. Download</div>
                    <div class="flow-arrow">→</div>
                    <div class="flow-box">4. Decode</div>
                    <div class="flow-arrow">→</div>
                    <div class="flow-box">5. Paint</div>
                </div>
            </div>

            <p>Each stage affects performance metrics (LCP, CLS, FCP), user experience, and bandwidth usage. NgOptimizedImage directives and HTML attributes control what happens at each stage.</p>
        </section>

        <!-- TIMELINE -->
        <section id="timeline">
            <h2>The 5 Stages: Detailed Journey</h2>

            <div class="timeline">
                <div class="stage">
                    <div class="stage-dot">1</div>
                    <div class="stage-content">
                        <div class="stage-title">Stage 1: HTML Parsing (0-10ms)</div>
                        <div class="stage-time">⏱️ ~0-10ms from page start</div>

                        <p><strong>What Happens:</strong></p>
                        <p>The HTML parser encounters your image tag and creates a DOM element. Angular (if using NgOptimizedImage) intercepts and processes the directive.</p>

                        <div class="code-block">
                            <code>// HTML you write:
&lt;img ngSrc="hero.jpg" priority width="1200" height="600" /&gt;

// Browser/Angular sees:
1. Parse HTML tag
2. Detect ngSrc (not src)
3. Create HTMLImageElement
4. NgOptimizedImage directive attaches
5. Defer image request</code>
                        </div>

                        <div class="concept-box">
                            <strong>Key Concept:</strong> When you use <code>ngSrc</code> instead of <code>src</code>, Angular prevents the browser from immediately requesting the image. This gives Angular time to optimize the request.
                        </div>

                        <p><strong>Optimizations Active:</strong></p>
                        <div>
                            <span class="optimization-tag priority">Priority</span>
                            <span class="optimization-tag dimensions">Dimensions</span>
                            <span class="optimization-tag srcset">srcset</span>
                        </div>

                        <p><strong>What Each Attribute Does:</strong></p>
                        <ul>
                            <li><code>ngSrc</code> — Tells Angular "manage this image request" (defer + optimize)</li>
                            <li><code>priority</code> — Flag: "This is important, load early"</li>
                            <li><code>width/height</code> — Reserve space, prevent layout shift (CLS)</li>
                            <li><code>srcset</code> — Tell browser which image to fetch based on device</li>
                        </ul>

                        <div class="impact-box">
                            <strong>⚠️ Impact:</strong> Without <code>ngSrc</code>, the browser requests the image immediately (before Angular can optimize). With it, you save ~50-100ms of network latency.
                        </div>
                    </div>
                </div>

                <div class="stage">
                    <div class="stage-dot">2</div>
                    <div class="stage-content">
                        <div class="stage-title">Stage 2: Preload Decision (10-50ms)</div>
                        <div class="stage-time">⏱️ ~10-50ms from page start</div>

                        <p><strong>What Happens:</strong></p>
                        <p>NgOptimizedImage decides whether to preload, defer, or lazy-load the image based on your directives.</p>

                        <div class="diagram-box">
<strong>Decision Tree:</strong>

if (priority) {
  → Preload link (high priority)
  → Start network request ASAP
  → Hint to browser: "This is LCP"
} else if (loading === 'lazy') {
  → Defer request until near viewport
  → Don't preload
} else {
  → Normal loading (after CSS/JS)
}</div>

                        <p><strong>Code Examples:</strong></p>

                        <p><strong>LCP Candidate (Hero Image):</strong></p>
                        <div class="code-block">
                            <code>&lt;img
  ngSrc="hero.jpg"
  priority
  fetchpriority="high"
  width="1200"
  height="600"
/&gt;

// Result:
// 1. Preload link added to &lt;head&gt;
// 2. Network request starts at ~10ms
// 3. Browser prioritizes this over other images
// 4. Expected to be on screen by 1500-2500ms (LCP)</code>
                        </div>

                        <p><strong>Below-Fold Image (Lazy):</strong></p>
                        <div class="code-block">
                            <code>&lt;img
  ngSrc="product.jpg"
  loading="lazy"
  width="400"
  height="300"
/&gt;

// Result:
// 1. NO preload link
// 2. Request deferred until ~150px before viewport
// 3. Loads only when needed
// 4. Saves bandwidth if user never scrolls</code>
                        </div>

                        <div class="concept-box">
                            <strong>Key Concept:</strong> <code>priority</code> is a signal to the browser: "Start loading this immediately." <code>loading="lazy"</code> is the opposite: "Wait until I need it."
                        </div>

                        <div class="key-insight">
                            <strong>💡 Insight:</strong> The preload decision happens in milliseconds, but it determines whether an image is 1500ms or 4500ms to render. This is where <strong>priority</strong> wins you 2+ seconds of LCP improvement.
                        </div>
                    </div>
                </div>

                <div class="stage">
                    <div class="stage-dot">3</div>
                    <div class="stage-content">
                        <div class="stage-title">Stage 3: Network Request &amp; Download (50-2000ms)</div>
                        <div class="stage-time">⏱️ ~50-2000ms (varies by network speed)</div>

                        <p><strong>What Happens:</strong></p>
                        <p>The browser checks <code>srcset</code> and <code>sizes</code> to decide which image file to download. Then it fetches the file over the network.</p>

                        <p><strong>The srcset + sizes Algorithm:</strong></p>
                        <div class="code-block">
                            <code>// Your code:
&lt;img
  ngSrc="hero-1200.jpg"
  srcset="hero-640.jpg 640w, hero-1200.jpg 1200w"
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
  width="1200"
  height="600"
/&gt;

// Browser does this:
1. Check device width: 640px
2. Check media queries in sizes: "(max-width: 640px) 100vw"
3. Calculate image width: 100vw = 640px
4. Look at srcset: "640w" matches 640px
5. Download: hero-640.jpg (NOT hero-1200.jpg)

// Result:
// Desktop: Downloads 1200w version (full quality)
// Mobile: Downloads 640w version (70% smaller file)</code>
                        </div>

                        <p><strong>Real Performance Impact:</strong></p>
                        <table>
                            <tbody><tr>
                                <th>Device</th>
                                <th>Without srcset</th>
                                <th>With srcset</th>
                                <th>Time Saved</th>
                            </tr>
                            <tr>
                                <td>Desktop (1200x600)</td>
                                <td>500KB @ 1200w</td>
                                <td>500KB @ 1200w</td>
                                <td>0ms (same)</td>
                            </tr>
                            <tr>
                                <td>Mobile (640x300)</td>
                                <td>500KB @ 1200w</td>
                                <td>150KB @ 640w</td>
                                <td>800-1200ms ✅</td>
                            </tr>
                            <tr>
                                <td>Tablet (1024x512)</td>
                                <td>500KB @ 1200w</td>
                                <td>300KB @ 1024w</td>
                                <td>400-600ms ✅</td>
                            </tr>
                        </tbody></table>

                        <p><strong>What NgOptimizedImage Does Here:</strong></p>
                        <ul>
                            <li>Validates <code>srcset</code> format</li>
                            <li>Ensures <code>sizes</code> attribute is present (helps browser choose correctly)</li>
                            <li>May add <code>srcset</code> automatically if you use image optimization service</li>
                        </ul>

                        <div class="impact-box">
                            <strong>⚠️ Network Phase Impact:</strong> For a hero image on 3G, srcset saves 500-1200ms. This is the SINGLE biggest performance win for mobile users.
                        </div>

                        <div class="gotcha">
                            <strong>⚠️ Gotcha:</strong> Without <code>sizes</code>, the browser defaults to 100vw (full viewport width). It then downloads the smallest srcset version that's ≥ 100vw, which may be too large. Always include sizes.
                        </div>
                    </div>
                </div>

                <div class="stage">
                    <div class="stage-dot">4</div>
                    <div class="stage-content">
                        <div class="stage-title">Stage 4: Decode &amp; Rendering (2000-2500ms)</div>
                        <div class="stage-time">⏱️ ~2000-2500ms for LCP image</div>

                        <p><strong>What Happens:</strong></p>
                        <p>The image bytes arrive. The browser decodes the image (JPG/PNG → pixels) and prepares to render it. If <code>placeholder</code> is set, it may already be showing a blurred version.</p>

                        <div class="diagram-box">
<strong>Timeline:</strong>

T=0ms:     HTML parse starts
T=50ms:    Network request starts (priority)
T=500ms:   Image bytes arrive (from CDN)
T=600ms:   Decode starts (JPG → pixels)
T=650ms:   Decode complete
T=670ms:   Layout calculation
T=700ms:   Paint to screen ← <strong>LCP HERE</strong>
T=710ms:   User sees full image</div>

                        <p><strong>With Placeholder:</strong></p>
                        <div class="code-block">
                            <code>&lt;img
  ngSrc="hero.jpg"
  priority
  placeholder
  width="1200"
  height="600"
/&gt;

// What user sees:
T=0-670ms:   Blurred placeholder (low-quality image)
T=670-700ms: Full resolution fading in
T=700ms:     LCP fires (placeholder + full image counts)</code>
                        </div>

                        <div class="concept-box">
                            <strong>Key Concept:</strong> Placeholder improves <strong>perceived performance</strong> (feels faster) and prevents <strong>CLS</strong> (Cumulative Layout Shift). The browser has reserved space (width/height), so no layout jumps occur.
                        </div>

                        <p><strong>Why width/height Matters:</strong></p>
                        <div class="comparison">
                            <div class="comparison-item">
                                <strong>❌ WITHOUT width/height:</strong>
                                <p>Browser doesn't know image size. Space allocated = 0x0. When image loads, browser recalculates layout. Page jumps down. CLS penalty.</p>
                            </div>
                            <div class="comparison-item">
                                <strong>✅ WITH width/height:</strong>
                                <p>Browser knows size (1200x600). Reserves space immediately. When image loads, no layout change. CLS = 0.</p>
                            </div>
                        </div>

                        <div class="key-insight">
                            <strong>💡 Insight:</strong> The decode phase is FAST (50-100ms). The network phase is SLOW (500-2000ms). That's why <code>priority</code> and <code>srcset</code> matter more than decode optimization.
                        </div>
                    </div>
                </div>

                <div class="stage">
                    <div class="stage-dot">5</div>
                    <div class="stage-content">
                        <div class="stage-title">Stage 5: Paint to Screen (2700-3000ms)</div>
                        <div class="stage-time">⏱️ ~2700-3000ms for optimized LCP</div>

                        <p><strong>What Happens:</strong></p>
                        <p>The browser composites the image with the rest of the page and paints it to the screen. The user sees the image. LCP is measured at this moment.</p>

                        <div class="code-block">
                            <code>// Timeline for optimized hero image:
0ms:     Page starts loading
50ms:    Hero image request begins (priority + preload)
500ms:   Image bytes arrive
650ms:   Decode complete
700ms:   Layout calculated (width/height reserved)
700ms:   Paint to screen ← **LCP FIRES**
800ms:   User sees full image

// Total LCP: 700ms ✅ (Good: &lt; 2.5s target)</code>
                        </div>

                        <p><strong>Without Optimization:</strong></p>
                        <div class="code-block">
                            <code>// Timeline for unoptimized hero image:
0ms:     Page starts loading
200ms:   Hero image request begins (normal priority)
1200ms:  Image bytes arrive (delayed network)
1300ms:  Decode complete
1400ms:  Layout calculated
1400ms:  Paint to screen ← LCP FIRES
1500ms:  User sees image

// Total LCP: 1400ms ⚠️ (Poor: &gt; 2.5s target)</code>
                        </div>

                        <div class="concept-box">
                            <strong>Key Concept:</strong> LCP is measured when the image is painted AND visible to the user. Invisible images (off-screen placeholders) don't count as LCP.
                        </div>

                        <p><strong>What Happens After Paint:</strong></p>
                        <ul>
                            <li>Browser continues loading other images (lazy ones)</li>
                            <li>JavaScript executes (if deferred)</li>
                            <li>Page becomes interactive</li>
                            <li>User can scroll, click, interact</li>
                        </ul>

                        <div class="key-insight">
                            <strong>💡 Insight:</strong> The 700ms LCP in the optimized example comes from:
                            <ul style="margin-left: 0; margin-top: 10px;">
                                <li>50ms: Network request start (priority saves ~100-150ms here)</li>
                                <li>450ms: Network transfer (srcset saves 200-400ms here on mobile)</li>
                                <li>50ms: Decode</li>
                                <li>150ms: Browser rendering/layout</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- COMPARATIVE SCENARIOS -->
        <section id="scenarios">
            <h2>Real-World Scenarios: How Directives Affect the Journey</h2>

            <h3>Scenario 1: LCP Hero Image (Optimized)</h3>
            <div class="code-block">
                <code>&lt;img
  ngSrc="hero-1200.jpg"
  alt="Hero"
  priority
  [width]="1200"
  [height]="600"
  sizes="(max-width: 640px) 100vw, 1200px"
  [srcset]="'hero-640.jpg 640w, hero-1200.jpg 1200w'"
  placeholder
/&gt;</code>
            </div>

            <p><strong>Journey:</strong></p>
            <ul>
                <li>✅ Parse (10ms) — ngSrc intercepted</li>
                <li>✅ Preload (50ms) — priority flag starts network early</li>
                <li>✅ Download (500-700ms) — srcset selects right size, sizes helps</li>
                <li>✅ Decode (50ms) — fast</li>
                <li>✅ Paint (700-800ms) — LCP fires</li>
            </ul>

            <p><strong>Result:</strong> <span class="metric">LCP: 700ms ✅</span></p>

            <h3>Scenario 2: LCP Hero Image (Unoptimized)</h3>
            <div class="code-block">
                <code>&lt;img src="hero.jpg" /&gt;</code>
            </div>

            <p><strong>Journey:</strong></p>
            <ul>
                <li>❌ Parse (10ms) — src="" means browser requests immediately</li>
                <li>❌ Preload (200ms) — normal priority, starts later</li>
                <li>❌ Download (1000-1500ms) — full 1200w on mobile (no srcset)</li>
                <li>❌ Decode (100ms) — slower due to larger file</li>
                <li>❌ Paint (1400-1700ms) — LCP delayed, exceeds 2.5s target</li>
                <li>❌ CLS (50px shift) — no width/height</li>
            </ul>

            <p><strong>Result:</strong> <span class="metric">LCP: 1500ms ❌ (110% SLOWER)</span></p>

            <h3>Scenario 3: Below-Fold Thumbnail Gallery</h3>
            <div class="code-block">
                <code>&lt;img
  *ngFor="let thumb of thumbs"
  ngSrc="thumbnail.jpg"
  loading="lazy"
  [width]="100"
  [height]="100"
  placeholder
/&gt;</code>
            </div>

            <p><strong>Journey:</strong></p>
            <ul>
                <li>✅ Parse (10ms) — 100 img tags created (light)</li>
                <li>✅ Preload — SKIPPED (loading="lazy")</li>
                <li>✅ Download (deferred) — Only when user scrolls near thumbnail</li>
                <li>✅ Bandwidth saved — 85% of thumbnails never load (user doesn't scroll that far)</li>
            </ul>

            <p><strong>Result:</strong> <span class="metric">Bandwidth saved: 5-10MB ✅</span></p>

            <h3>Scenario 4: Responsive Hero with All Optimizations</h3>
            <div class="code-block">
                <code>&lt;img
  ngSrc="hero-desktop.jpg"
  alt="Hero"
  priority
  fetchpriority="high"
  [width]="1200"
  [height]="600"
  [srcset]="
    'hero-mobile-640.jpg 640w,
     hero-tablet-1024.jpg 1024w,
     hero-desktop-1200.jpg 1200w'
  "
  sizes="
    (max-width: 640px) 100vw,
    (max-width: 1024px) 90vw,
    1200px
  "
  placeholder
/&gt;</code>
            </div>

            <p><strong>By Device:</strong></p>
            <table>
                <tbody><tr>
                    <th>Device</th>
                    <th>Selected Image</th>
                    <th>File Size</th>
                    <th>Download Time</th>
                    <th>LCP</th>
                </tr>
                <tr>
                    <td>Mobile (640px)</td>
                    <td>hero-mobile-640.jpg</td>
                    <td>120KB</td>
                    <td>400ms</td>
                    <td>700ms ✅</td>
                </tr>
                <tr>
                    <td>Tablet (1024px)</td>
                    <td>hero-tablet-1024.jpg</td>
                    <td>280KB</td>
                    <td>600ms</td>
                    <td>750ms ✅</td>
                </tr>
                <tr>
                    <td>Desktop (1200px)</td>
                    <td>hero-desktop-1200.jpg</td>
                    <td>500KB</td>
                    <td>800ms</td>
                    <td>850ms ✅</td>
                </tr>
            </tbody></table>

            <div class="key-insight">
                <strong>💡 Insight:</strong> The same image element delivers the right size to every device. Mobile saves 70% bandwidth. All devices hit LCP &lt; 2.5s target.
            </div>
        </section>

        <!-- CORE WEB VITALS -->
        <section id="cwv">
            <h2>How the Journey Affects Core Web Vitals</h2>

            <h3>LCP (Largest Contentful Paint)</h3>
            <p><strong>Measured at:</strong> When the largest visible image is painted to screen</p>
            <p><strong>Target:</strong> &lt; 2.5 seconds</p>

            <div class="summary-section">
                <p><strong>How to improve:</strong></p>
                <ul>
                    <li><code>priority</code> — Starts network request earlier (saves 50-150ms)</li>
                    <li><code>srcset + sizes</code> — Downloads smaller files on mobile (saves 400-800ms)</li>
                    <li>CDN — Faster delivery from geographically close servers</li>
                    <li>Image format — WebP is 30-40% smaller than JPEG</li>
                </ul>
            </div>

            <h3>CLS (Cumulative Layout Shift)</h3>
            <p><strong>Measured at:</strong> How much the layout shifts as content loads</p>
            <p><strong>Target:</strong> &lt; 0.1</p>

            <div class="summary-section">
                <p><strong>How to improve:</strong></p>
                <ul>
                    <li><code>width + height</code> — Reserve space immediately (prevents shift)</li>
                    <li><code>placeholder</code> — Show something while loading (feels stable)</li>
                    <li>Aspect ratio — Use CSS <code>aspect-ratio</code> as backup</li>
                </ul>

                <p><strong>Example of Good CLS:</strong></p>
                <div class="code-block">
                    <code>&lt;img
  ngSrc="image.jpg"
  width="400"
  height="300"
  placeholder
/&gt;

// Timeline:
T=0ms:   Space reserved (400x300)
T=500ms: Placeholder loads (no shift)
T=600ms: Full image loads (no shift)
T=600ms: CLS = 0 ✅</code>
                </div>
            </div>

            <h3>FCP (First Contentful Paint)</h3>
            <p><strong>Measured at:</strong> When any content (text, image, placeholder) is painted</p>
            <p><strong>Target:</strong> &lt; 1.8 seconds</p>

            <div class="summary-section">
                <p><strong>How to improve:</strong></p>
                <ul>
                    <li><code>placeholder</code> — Shows something early (improves perceived performance)</li>
                    <li>Defer JavaScript — Don't block image loading with JS</li>
                    <li>Optimize CSS — Large CSS blocks network requests</li>
                </ul>
            </div>
        </section>

        <!-- SUMMARY & DECISION TABLE -->
        <section id="summary">
            <h2>Quick Reference: Attribute Impact on Journey</h2>

            <table>
                <tbody><tr>
                    <th>Attribute</th>
                    <th>Stage Affected</th>
                    <th>What It Does</th>
                    <th>Impact</th>
                </tr>
                <tr>
                    <td><code>ngSrc</code></td>
                    <td>Parse</td>
                    <td>Defers request until optimized</td>
                    <td>Saves 50-150ms network latency</td>
                </tr>
                <tr>
                    <td><code>priority</code></td>
                    <td>Preload</td>
                    <td>Starts network request early</td>
                    <td>Saves 150-300ms (LCP improvement)</td>
                </tr>
                <tr>
                    <td><code>srcset + sizes</code></td>
                    <td>Download</td>
                    <td>Selects right image size</td>
                    <td>Saves 300-800ms on mobile (biggest win!)</td>
                </tr>
                <tr>
                    <td><code>loading="lazy"</code></td>
                    <td>Preload</td>
                    <td>Defers request until near viewport</td>
                    <td>Saves bandwidth (85% for below-fold)</td>
                </tr>
                <tr>
                    <td><code>width + height</code></td>
                    <td>Render</td>
                    <td>Reserves layout space</td>
                    <td>Prevents CLS (layout shifts)</td>
                </tr>
                <tr>
                    <td><code>placeholder</code></td>
                    <td>Render</td>
                    <td>Shows blurred version</td>
                    <td>Improves perceived performance + CLS</td>
                </tr>
                <tr>
                    <td><code>fetchpriority</code></td>
                    <td>Download</td>
                    <td>Hints browser priority</td>
                    <td>Works with native browser prioritization</td>
                </tr>
            </tbody></table>
        </section>

        <!-- MENTAL MODEL -->
        <section id="mental-model">
            <h2>Mental Model: The 3 Speeds</h2>

            <p>To understand the image journey, think of 3 independent speeds:</p>

            <div class="comparison">
                <div class="comparison-item">
                    <strong>1️⃣ Decision Speed (10-50ms)</strong>
                    <p>How fast does the browser decide to start loading?</p>
                    <p><strong>Controlled by:</strong> <code>priority</code>, <code>loading</code></p>
                    <p><strong>Improvement:</strong> 50-150ms savings</p>
                </div>
                <div class="comparison-item">
                    <strong>2️⃣ Network Speed (400-1500ms)</strong>
                    <p>How fast do the bytes arrive from the server?</p>
                    <p><strong>Controlled by:</strong> <code>srcset</code>, CDN, file format</p>
                    <p><strong>Improvement:</strong> 300-800ms savings (mobile)</p>
                </div>
                <div class="comparison-item">
                    <strong>3️⃣ Decode Speed (50-100ms)</strong>
                    <p>How fast can the browser decode the image?</p>
                    <p><strong>Controlled by:</strong> File format (WebP), image size</p>
                    <p><strong>Improvement:</strong> 10-30ms savings (smallest impact)</p>
                </div>
            </div>

            <div class="key-insight">
                <strong>💡 Key Insight:</strong> Most performance gains come from Decision Speed + Network Speed. Decode Speed matters least. Optimize in this order:
                <ol style="margin-left: 0; margin-top: 10px;">
                    <li><strong>priority</strong> + <strong>srcset/sizes</strong> (biggest wins: 300-800ms)</li>
                    <li>CDN + image format (medium wins: 100-300ms)</li>
                    <li>Decode optimization (small wins: 10-30ms)</li>
                </ol>
            </div>
        </section>

        <!-- BRIDGE TO DIRECTIVES -->
        <section id="bridge">
            <h2>How Directives Control This Journey</h2>

            <p>Now you understand the 5-stage journey. Here's how Angular directives fit in:</p>

            <div class="concept-box">
                <strong>NgOptimizedImage Directive Role:</strong>
                <p>The NgOptimizedImage directive is an <strong>interceptor and orchestrator</strong>. It:</p>
                <ol style="margin-left: 0;">
                    <li>Intercepts the <code>ngSrc</code> input (Stage 1: Parse)</li>
                    <li>Calculates optimal preload strategy (Stage 2: Preload Decision)</li>
                    <li>Generates correct <code>srcset</code> if using image optimization service</li>
                    <li>Adds <code>preload</code> link if <code>priority=true</code></li>
                    <li>Adds <code>loading</code> attribute automatically if <code>loading="lazy"</code></li>
                    <li>Validates width/height to prevent CLS</li>
                    <li>Monitors performance and logs warnings if misconfigured</li>
                </ol>
            </div>

            <div class="code-block">
                <code>// When you write:
&lt;img ngSrc="hero.jpg" priority [width]="1200" [height]="600" /&gt;

// NgOptimizedImage directive does:
1. Reads ngSrc = "hero.jpg"
2. Detects priority = true
3. Adds &lt;link rel="preload" href="hero.jpg" as="image"&gt; to &lt;head&gt;
4. Validates width/height are set
5. Sets img[loading] = "eager" (no lazy-load)
6. Sets img[fetchpriority] = "high"
7. Renders the final optimized tag in DOM</code>
            </div>

            <h3>Custom Directive Example: Image Optimization Plugin</h3>

            <p>You could create a custom directive that enhances this journey:</p>

            <div class="code-block">
                <code">@Directive({
  selector: 'img[appImageOptimize]',
  standalone: true
})
export class ImageOptimizeDirective {
  @Input() appImageOptimize: 'hero' | 'thumbnail' | 'gallery' = 'thumbnail';

  constructor(el: ElementRef, renderer: Renderer2) {
    if (this.appImageOptimize === 'hero') {
      // Auto-apply hero optimizations
      renderer.setAttribute(el.nativeElement, 'priority', '');
      renderer.setAttribute(el.nativeElement, 'fetchpriority', 'high');
    } else if (this.appImageOptimize === 'thumbnail') {
      // Auto-apply thumbnail optimizations
      renderer.setAttribute(el.nativeElement, 'loading', 'lazy');
      renderer.setAttribute(el.nativeElement, 'placeholder', '');
    }
  }
}

// Usage:
&lt;img ngSrc="hero.jpg" appImageOptimize="hero" [width]="1200" [height]="600" /&gt;
&lt;img ngSrc="thumb.jpg" appImageOptimize="thumbnail" [width]="100" [height]="100" /&gt;
            </code"></div>

            <div class="key-insight">
                <strong>💡 Pattern:</strong> Custom directives can enforce organizational standards (all heroes auto-get priority, all thumbnails auto-get lazy loading). This prevents manual mistakes and ensures consistency.
            </div>
        </section>

        <!-- FINAL SUMMARY -->
        <section id="final">
            <h2>The Big Picture</h2>

            <p>When an image tag renders on screen, 5 stages happen in sequence. Each stage is controlled by specific attributes and directives:</p>

            <div class="summary-section">
                <p><strong>Stage 1 (Parse):</strong> <code>ngSrc</code> lets Angular optimize before browser acts</p>
                <p><strong>Stage 2 (Preload):</strong> <code>priority</code> flag tells browser to start early</p>
                <p><strong>Stage 3 (Network):</strong> <code>srcset + sizes</code> select the right file size (BIGGEST IMPACT)</p>
                <p><strong>Stage 4 (Decode):</strong> Browser decodes fast (smallest impact)</p>
                <p><strong>Stage 5 (Paint):</strong> <code>width/height</code> prevent layout shift, <code>placeholder</code> smooths UX</p>
            </div>

            <p>Each attribute optimizes a different stage. Missing any one of them costs you 100-400ms. Missing all of them costs 800-1500ms LCP penalty.</p>

            <div class="key-insight">
                <strong>Final Insight:</strong> The image journey is INVISIBLE to users, but the speed is VISIBLE. Optimizing the journey means your users:
                <ul style="margin-left: 0; margin-top: 10px;">
                    <li>✅ See content 300-800ms faster (responsive)</li>
                    <li>✅ Experience stable layouts (no jumps)</li>
                    <li>✅ Use 70% less bandwidth on mobile</li>
                    <li>✅ Have better Core Web Vitals scores</li>
                    <li>✅ Your site ranks higher in Google search</li>
                </ul>
            </div>
        </section>
    </div>`;
