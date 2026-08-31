//- Markup lifted verbatim from di-cookbook-guide.html.
export const HTML = `<div class="container">

<header>
    <h1>Angular DI: Problem-Based Cookbook</h1>
    <p class="subtitle">Practical guide to Dependency Injection. Every concept as problem → solution. Mind-mapping shortcuts. Bad vs Good. Real use cases. All your doubts clarified.</p>
</header>

<!-- QUICK SUMMARY - FOR REVISION -->
<section id="quick-summary">
    <h2>📌 Quick Summary (Read This Before Interview)</h2>

    <div class="summary-card">
        <h3>DI in One Sentence</h3>
        <p><strong>Angular DI</strong> is a design pattern where classes receive their dependencies from an <em>injector</em> instead of creating them, resulting in loosely coupled, testable, and reusable code.</p>
    </div>

    <div class="summary-card">
        <h3>🧠 Mind Map: 5 Core Concepts</h3>
        <ol>
            <li><strong>Provide</strong> → "Put on the shelf" (via <code>providedIn: 'root'</code> or <code>providers: []</code>)</li>
            <li><strong>Inject</strong> → "Take off the shelf" (via <code>inject(Service)</code>)</li>
            <li><strong>Token</strong> → The "key" to find it (class, or <code>InjectionToken</code>)</li>
            <li><strong>Scope</strong> → Where instance lives (root, component, route)</li>
            <li><strong>Hierarchy</strong> → Angular searches child → parent → root</li>
        </ol>
    </div>

    <div class="summary-card">
        <h3>🎯 Provider Types Cheat Sheet</h3>
        <table>
            <tbody><tr>
                <th>Provider</th>
                <th>Use When</th>
                <th>Example</th>
            </tr>
            <tr>
                <td><code>useClass</code></td>
                <td>Swap class implementation</td>
                <td>Mock service for testing</td>
            </tr>
            <tr>
                <td><code>useValue</code></td>
                <td>Static values, configs</td>
                <td>API URL, feature flags</td>
            </tr>
            <tr>
                <td><code>useFactory</code></td>
                <td>Logic needed to build service</td>
                <td>Conditional service creation</td>
            </tr>
            <tr>
                <td><code>useExisting</code></td>
                <td>Create an alias</td>
                <td>OldLogger → NewLogger</td>
            </tr>
        </tbody></table>
    </div>

    <div class="summary-card">
        <h3>📊 Provider Scope Levels</h3>
        <table>
            <tbody><tr>
                <th>Scope</th>
                <th>How</th>
                <th>Lifetime</th>
            </tr>
            <tr>
                <td>App-wide singleton</td>
                <td><code>providedIn: 'root'</code></td>
                <td>Whole app</td>
            </tr>
            <tr>
                <td>Feature-scoped</td>
                <td>Lazy-loaded route</td>
                <td>Route lifetime</td>
            </tr>
            <tr>
                <td>Component-scoped</td>
                <td><code>providers: []</code> in @Component</td>
                <td>Component lifetime</td>
            </tr>
        </tbody></table>
    </div>

    <div class="summary-card">
        <h3>🔍 4 Resolution Modifiers (Cheat Sheet)</h3>
        <table>
            <tbody><tr>
                <th>Modifier</th>
                <th>What It Does</th>
                <th>Analogy</th>
            </tr>
            <tr>
                <td><code>optional: true</code></td>
                <td>Return <code>null</code> instead of error</td>
                <td>"It's OK if not found"</td>
            </tr>
            <tr>
                <td><code>self: true</code></td>
                <td>Only look in current component</td>
                <td>"Look here only, don't ask parents"</td>
            </tr>
            <tr>
                <td><code>skipSelf: true</code></td>
                <td>Skip me, start from parent</td>
                <td>"Ask my parent, not me"</td>
            </tr>
            <tr>
                <td><code>host: true</code></td>
                <td>Stop at component's view boundary</td>
                <td>"Stop at this component's border"</td>
            </tr>
        </tbody></table>
    </div>
</section>

<!-- SECTION 1: DI BASICS -->
<h2>1. DI Basics — What &amp; Why</h2>

<div class="question">
    <div class="qtitle"><span class="qnum">Q1</span><span class="tag basic">Basic</span> Why should I even bother with DI? Can't I just <code>new MyService()</code>?</div>

    <div class="problem">
        <strong>The Problem Without DI:</strong>
        You have a <code>UserComponent</code> that logs actions. You write <code>new LogService()</code> inside it. Now:
        <ul>
            <li>Every component creates its own <code>LogService</code> → duplicated logs, wasted memory</li>
            <li>Testing is a nightmare — you can't swap logs for a fake logger</li>
            <li>If <code>LogService</code> constructor changes, you fix it in 50 files</li>
        </ul>
    </div>

    <div class="bad">
        <div class="code-block"><code>// UserComponent hard-codes its dependency
export class UserComponent {
  private logger = new LogService(); // ❌ Tight coupling
  private http = new HttpClient();   // ❌ Can't swap for mock
}</code></div>
    </div>

    <div class="good">
        <div class="code-block"><code>// Angular injects the dependency
export class UserComponent {
  private logger = inject(LogService); // ✅ Angular provides it
  private http = inject(HttpClient);   // ✅ Easy to swap for testing
}</code></div>
    </div>

    <div class="mindmap">
        <strong>🧠 Remember This:</strong>
        DI = "Don't create, ask for it." Angular's injector is like a shared kitchen: everyone asks the kitchen for utensils; nobody builds their own knives.
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q2</span><span class="tag basic">Basic</span> How does DI actually work under the hood?</div>

    <div class="flow-diagram">Component says: "I need LogService"
        ↓
Angular Injector: "Let me check my registry..."
        ↓
Found provider for LogService?
        ├── Yes → Create instance (or reuse if singleton) → Give to component
        └── No  → Walk up the injector tree → Ask parent injector
                    ↓
                No provider anywhere?
                    ↓
                Throw NullInjectorError</div>

    <div class="key-point">
        <strong>💡 Key Steps:</strong>
        <ol>
            <li>Component asks for dependency using <code>inject()</code></li>
            <li>Angular's injector looks for a provider</li>
            <li>If found → creates (or reuses) an instance</li>
            <li>Supplies the instance to the component</li>
        </ol>
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q3</span><span class="tag interview">Interview</span> One-liner: what is Angular DI?</div>

    <div class="solution">
        <strong>Perfect Interview Answer:</strong>
        "Angular Dependency Injection is a built-in mechanism that allows classes to receive their required dependencies (services, values, or factories) from Angular's injector instead of creating them directly, resulting in loosely coupled, reusable, and testable code."
    </div>
</div>

<!-- SECTION 2: SERVICES & providedIn -->
<h2>2. Services &amp; <code>providedIn: 'root'</code></h2>

<div class="question">
    <div class="qtitle"><span class="qnum">Q4</span><span class="tag basic">Basic</span> What does <code>providedIn: 'root'</code> really do? What is "tree-shakable"?</div>

    <div class="solution">
        <strong>3 Benefits of providedIn: 'root':</strong>
        <ul>
            <li><strong>Singleton</strong> — One shared instance for the whole app</li>
            <li><strong>Global</strong> — Available everywhere without manual registration</li>
            <li><strong>Tree-shakable</strong> — If you never <code>inject()</code> it, it's removed from production bundle</li>
        </ul>
    </div>

    <div class="mindmap">
        <strong>🧠 Tree-Shaking Explained (Simple):</strong>
        Imagine your app has 100 services. In production, if you don't use 30 of them, the build tool removes their code from the final JS file. Smaller bundle → faster load. But this only works if Angular knows the service can be safely removed — <code>providedIn: 'root'</code> tells Angular "this service is safe to remove if unused."
    </div>

    <div class="code-block"><code>// Old way — always in bundle even if unused
@NgModule({ providers: [MyService] })

// Modern way — removed if unused
@Injectable({ providedIn: 'root' })
export class MyService {}

// Even simpler (Angular latest)
@Service()
export class MyService {}</code></div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q5</span><span class="tag basic">Basic</span> <code>@Service</code> vs <code>@Injectable</code> — which one when?</div>

    <table>
        <tbody><tr>
            <th>Feature</th>
            <th>@Service</th>
            <th>@Injectable</th>
        </tr>
        <tr>
            <td><code>inject()</code> support</td>
            <td>✅ Yes</td>
            <td>✅ Yes</td>
        </tr>
        <tr>
            <td>Constructor DI</td>
            <td>❌ No</td>
            <td>✅ Yes</td>
        </tr>
        <tr>
            <td>Auto root singleton</td>
            <td>✅ Yes (default)</td>
            <td>❌ Needs <code>providedIn: 'root'</code></td>
        </tr>
        <tr>
            <td>useClass, useValue, etc.</td>
            <td>❌ No</td>
            <td>✅ Yes</td>
        </tr>
    </tbody></table>

    <div class="mindmap">
        <strong>🧠 Simple Rule:</strong>
        <ul>
            <li>New project, using <code>inject()</code>? → <strong>@Service</strong> (simpler)</li>
            <li>Old code, constructor DI, or complex providers? → <strong>@Injectable</strong></li>
        </ul>
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q6</span><span class="tag basic">Basic</span> What does <code>autoProvided: false</code> mean? What changes in code?</div>

    <div class="problem">
        <strong>Default Behavior:</strong>
        <code>@Service()</code> automatically registers your service in the root injector. You just <code>inject()</code> it anywhere. Zero setup.
    </div>

    <div class="solution">
        <strong>autoProvided: false Behavior:</strong>
        Angular does NOT auto-register. You must manually add it to a <code>providers: []</code> array.
    </div>

    <div class="grid-2">
        <div class="without">
            <div class="code-block"><code>@Service() // auto-provided
export class LogService {}

// Component
export class MyCmp {
  logger = inject(LogService); // ✅ Just works
}</code></div>
        </div>

        <div class="with">
            <div class="code-block"><code>@Service({ autoProvided: false })
export class LogService {}

// Component MUST provide it
@Component({
  providers: [LogService] // ⚠️ Required
})
export class MyCmp {
  logger = inject(LogService);
}</code></div>
        </div>
    </div>

    <div class="key-point">
        <strong>💡 When to Use autoProvided: false:</strong>
        When you want <strong>component-scoped instances</strong> (each component gets its own copy) instead of a global singleton. Great for forms, wizards, modal state.
    </div>
</div>

<!-- SECTION 3: CONFIG - Your Doubt #2 -->
<h2>3. Config Values: Static vs DI</h2>

<div class="question">
    <div class="qtitle"><span class="qnum">Q7</span><span class="tag basic">Basic</span> Config is just a URL. Why not just <code>export const API_URL = "..."</code>? Why go through DI?</div>

    <div class="problem">
        <strong>Static Const — Two Real Problems:</strong>
        <ol>
            <li><strong>Testing is painful</strong> — Can't easily override in unit tests</li>
            <li><strong>Can't swap at runtime</strong> — Feature flags, dev/prod URLs impossible</li>
        </ol>
    </div>

    <div class="bad">
        <div class="code-block"><code>// config.ts
export const API_URL = 'https://api.prod.com';

// user.service.ts
import { API_URL } from './config';
export class UserService {
  fetchUsers() {
    return fetch(\`\${API_URL}/users\`); // ❌ hardcoded
  }
}

// Test: Can you swap API_URL? NO. It's a static import.
// Dev vs Prod URL? Rebuild required.</code></div>
    </div>

    <div class="good">
        <div class="code-block"><code>// tokens.ts
export const API_URL = new InjectionToken&lt;string&gt;('api.url');

// main.ts (dev)
providers: [{ provide: API_URL, useValue: 'https://api.dev.com' }]
// main.ts (prod)
providers: [{ provide: API_URL, useValue: 'https://api.prod.com' }]

// user.service.ts
export class UserService {
  private apiUrl = inject(API_URL);
  fetchUsers() {
    return fetch(\`\${this.apiUrl}/users\`); // ✅ swappable
  }
}

// Test: Just provide a mock URL. Easy.</code></div>
    </div>

    <div class="mindmap">
        <strong>🧠 Static vs DI Config Decision Tree:</strong>
        <ul>
            <li>Value <strong>never changes</strong>? (e.g., PI = 3.14) → <strong>Static</strong></li>
            <li>Value differs by <strong>environment</strong>? → <strong>DI</strong></li>
            <li>Need to <strong>mock in tests</strong>? → <strong>DI</strong></li>
            <li>Feature flags, A/B testing? → <strong>DI</strong></li>
        </ul>
    </div>
</div>

<!-- SECTION 4: useClass vs useValue vs useFactory - Your Doubt #3 -->
<h2>4. useClass vs useValue vs useFactory (Your Doubt #3)</h2>

<div class="question">
    <div class="qtitle"><span class="qnum">Q8</span><span class="tag arch">Architect</span> Compare useClass, useValue, useFactory — when to use what?</div>

    <table>
        <tbody><tr>
            <th>Provider</th>
            <th>Question</th>
            <th>Example</th>
        </tr>
        <tr>
            <td><code>useValue</code></td>
            <td>Do you have a <strong>fixed value</strong>?</td>
            <td><code>{ provide: API_URL, useValue: '...' }</code></td>
        </tr>
        <tr>
            <td><code>useClass</code></td>
            <td>Do you have a <strong>class to swap</strong>?</td>
            <td><code>{ provide: Logger, useClass: MockLogger }</code></td>
        </tr>
        <tr>
            <td><code>useFactory</code></td>
            <td>Do you need to <strong>run code</strong> to build it?</td>
            <td><code>{ provide: Service, useFactory: () =&gt; new Service(x) }</code></td>
        </tr>
    </tbody></table>

    <div class="key-point">
        <strong>💡 Simple Rule:</strong>
        useFactory is only needed when you need to <strong>run logic before creating the service</strong>. If no logic needed — just use useClass.
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q9</span><span class="tag arch">Architect</span> Real Example: Swap real API with mock API for testing (useClass)</div>

    <div class="problem">
        <strong>Scenario:</strong> Your UserService calls real HTTP APIs. In tests you don't want to hit real servers. In dev, you want fake data.
    </div>

    <div class="code-block"><code>// user.service.ts (real)
@Injectable()
export class UserService {
  private http = inject(HttpClient);
  getUsers() {
    return this.http.get('/api/users');
  }
}

// mock-user.service.ts (fake)
@Injectable()
export class MockUserService {
  getUsers() {
    return of([{ id: 1, name: 'Test User' }]);
  }
}

// PROD config
providers: [UserService]

// TEST config — SWAP without changing components!
providers: [
  { provide: UserService, useClass: MockUserService }
]</code></div>

    <div class="mindmap">
        <strong>🧠 useClass = "Swap the recipe."</strong>
        Component asks for <code>UserService</code>, but Angular gives it <code>MockUserService</code>. Component doesn't know or care.
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q10</span><span class="tag arch">Architect</span> Why useFactory? Compare with &amp; without (Your Doubt #3)</div>

    <div class="problem">
        <strong>Scenario:</strong> LogService needs the current user's name. But User comes from AuthService. If LogService imports AuthService, LogService is now permanently coupled to AuthService.
    </div>

    <div class="bad">
        <p><strong>Without useFactory — Tight Coupling:</strong></p>
        <div class="code-block"><code>@Injectable({ providedIn: 'root' })
export class LogService {
  private username: string;
  constructor(private auth: AuthService) { // ❌ Tied forever
    this.username = auth.getUser().name;
  }
  log(msg: string) {
    console.log(\`[\${this.username}] \${msg}\`);
  }
}
// Problem: Can't use LogService without AuthService. Hard to test.</code></div>
    </div>

    <div class="good">
        <p><strong>With useFactory — Clean &amp; Decoupled:</strong></p>
        <div class="code-block"><code>// log.service.ts — knows NOTHING about AuthService
export class LogService {
  constructor(private username: string) {} // Just needs a name
  log(msg: string) {
    console.log(\`[\${this.username}] \${msg}\`);
  }
}

// app.config.ts — Factory handles the wiring
providers: [
  {
    provide: LogService,
    useFactory: (auth: AuthService) =&gt; {
      const username = auth.getUser().name;
      return new LogService(username);
    },
    deps: [AuthService]
  }
]</code></div>
    </div>

    <div class="mindmap">
        <strong>🧠 useFactory = "Custom Assembly Line"</strong>
        Use when the service needs <strong>ingredients from other services</strong> but you don't want the service itself to know about them.
    </div>

    <div class="key-point">
        <strong>💡 Real Use Cases for useFactory:</strong>
        <ul>
            <li>Environment-based service (dev logger vs prod analytics)</li>
            <li>Configuration-based service (rate-limited API client)</li>
            <li>Runtime-decided implementation (WebSocket vs HTTP fallback)</li>
        </ul>
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q11</span><span class="tag arch">Architect</span> More Real Use Cases: Config-based Service Creation</div>

    <div class="problem">
        <strong>Scenario:</strong> Premium users get 1000 API calls/min. Free users get 100. Rate limit must be baked into the ApiClient at construction.
    </div>

    <div class="code-block"><code>class ApiClient {
  constructor(
    private http: HttpClient,
    private baseUrl: string,
    private rateLimitMs: number
  ) {}

  async fetchData(endpoint: string) {
    await this.applyRateLimit();
    return this.http.get(\`\${this.baseUrl}/\${endpoint}\`);
  }
}

// Factory decides configuration at runtime
const apiClientFactory = () =&gt; {
  const http = inject(HttpClient);
  const user = inject(UserService);
  const baseUrl = user.getApiBaseUrl();
  const rateLimitMs = user.isPremium() ? 60 : 600; // Runtime logic

  return new ApiClient(http, baseUrl, rateLimitMs);
};

// Provide
providers: [{ provide: ApiClient, useFactory: apiClientFactory }]</code></div>
</div>

<!-- SECTION 5: InjectionToken - Your Doubts #8, #9 -->
<h2>5. InjectionToken (Your Doubts #8, #9)</h2>

<div class="question">
    <div class="qtitle"><span class="qnum">Q12</span><span class="tag basic">Basic</span> Why InjectionToken instead of just importing a static value?</div>

    <div class="problem">
        <strong>Scenario:</strong> You need to inject a string (API URL). You can't do <code>inject('https://api.com')</code> — Angular needs a <strong>key</strong> to identify what you're asking for.
    </div>

    <div class="solution">
        <strong>Why InjectionToken:</strong>
        <ul>
            <li>Angular DI needs a <strong>unique runtime key</strong> for each dependency</li>
            <li>Classes work as keys (they exist at runtime)</li>
            <li>But strings, numbers, interfaces, functions — need a wrapper: <code>InjectionToken</code></li>
        </ul>
    </div>

    <div class="code-block"><code>// The 3 tokens Angular uses to identify dependencies:

// 1. Class-based (class IS the token)
@Injectable() export class UserService {}
constructor() { this.user = inject(UserService); } // Class as key

// 2. InjectionToken (for anything non-class)
export const API_URL = new InjectionToken&lt;string&gt;('api.url');
providers: [{ provide: API_URL, useValue: 'https://api.com' }]
constructor() { this.url = inject(API_URL); } // Token as key</code></div>

    <div class="mindmap">
        <strong>🧠 Mind Map:</strong>
        <ul>
            <li><strong>Class</strong> → Use directly (class IS the token)</li>
            <li><strong>String/Number/Object/Function/Interface</strong> → Wrap in <code>InjectionToken</code></li>
        </ul>
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q13</span><span class="tag arch">Architect</span> Why doesn't TypeScript interface work as a token? (Your Doubt #9)</div>

    <div class="problem">
        <strong>The Deep Reason:</strong>
        TypeScript interfaces are compile-time only. When TS compiles to JavaScript, all interface definitions are <strong>erased</strong>. At runtime, there's no <code>Logger</code> interface — it doesn't exist.
    </div>

    <div class="bad">
        <div class="code-block"><code>// ❌ Won't work!
interface Logger { log(msg: string): void; }

@Component({
  providers: [{ provide: Logger, useClass: ConsoleLogger }] // Error!
})
export class MyCmp {
  logger = inject(Logger); // Error! Logger doesn't exist at runtime
}</code></div>
    </div>

    <div class="good">
        <div class="code-block"><code>// ✅ Use InjectionToken
export interface Logger { log(msg: string): void; }
export const LOGGER = new InjectionToken&lt;Logger&gt;('logger');
//                    ↑ Real object at runtime

@Component({
  providers: [{ provide: LOGGER, useClass: ConsoleLogger }]
})
export class MyCmp {
  logger = inject(LOGGER); // Works! LOGGER exists at runtime
}</code></div>
    </div>

    <div class="mindmap">
        <strong>🧠 Golden Rule:</strong>
        <ul>
            <li>Interfaces disappear at runtime → Can't use as token</li>
            <li>Classes stay at runtime → Can use as token</li>
            <li>InjectionToken is a <em>real object</em> → Substitute for interface</li>
        </ul>
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q14</span><span class="tag basic">Basic</span> InjectionToken with providedIn: 'root' — real use cases</div>

    <div class="code-block"><code>// Use case 1: App Config (available everywhere without setup)
export const APP_CONFIG = new InjectionToken&lt;AppConfig&gt;('app.config', {
  providedIn: 'root',
  factory: () =&gt; ({
    apiUrl: 'https://api.example.com',
    version: '1.0.0',
    features: { darkMode: true, analytics: false }
  })
});

// Use case 2: Wrap browser API (localStorage, window)
export const LOCAL_STORAGE = new InjectionToken&lt;Storage&gt;('localStorage', {
  providedIn: 'root',
  factory: () =&gt; window.localStorage
});

// Use case 3: Feature flags from URL
export const FEATURE_FLAGS = new InjectionToken&lt;Map&lt;string, boolean&gt;&gt;('feature.flags', {
  providedIn: 'root',
  factory: () =&gt; {
    const flags = new Map();
    const urlParams = new URLSearchParams(window.location.search);
    flags.set('betaFeatures', urlParams.get('beta') === 'true');
    return flags;
  }
});

// Usage anywhere
const config = inject(APP_CONFIG);
const storage = inject(LOCAL_STORAGE);
const flags = inject(FEATURE_FLAGS);</code></div>

    <div class="key-point">
        <strong>💡 Why This Pattern?</strong>
        <ul>
            <li>Type-safe (TypeScript checks the value)</li>
            <li>Testable (mock localStorage in tests)</li>
            <li>Tree-shakable (removed if not used)</li>
            <li>No manual providers array config needed</li>
        </ul>
    </div>
</div>

<!-- SECTION 6: multi:true - Your Doubt #11.6 -->
<h2>6. multi: true — Multiple Values Under One Token</h2>

<div class="question">
    <div class="qtitle"><span class="qnum">Q15</span><span class="tag arch">Architect</span> What is multi:true and when do I need it?</div>

    <div class="problem">
        <strong>Scenario:</strong> Your app has HTTP interceptors: Auth, Logging, Retry. Each is a separate class. You want to register all three so that when you inject <code>HTTP_INTERCEPTORS</code>, you get an <strong>array of all interceptors</strong>.
    </div>

    <div class="grid-2">
        <div class="without">
            <p><strong>Without multi:true:</strong></p>
            <div class="code-block"><code>providers: [
  { provide: LOG_HANDLER, useClass: AuthLog },
  { provide: LOG_HANDLER, useClass: DBLog }
]

// Injection returns only the LAST one
// Only DBLog wins ❌</code></div>
        </div>

        <div class="with">
            <p><strong>With multi:true:</strong></p>
            <div class="code-block"><code>providers: [
  { provide: LOG_HANDLER, useClass: AuthLog, multi: true },
  { provide: LOG_HANDLER, useClass: DBLog, multi: true }
]

// Injection returns [AuthLog, DBLog] ✅</code></div>
        </div>
    </div>

    <div class="code-block"><code>// Full example: Multiple interceptors
export const INTERCEPTOR = new InjectionToken&lt;Interceptor[]&gt;('interceptors');

providers: [
  { provide: INTERCEPTOR, useClass: AuthInterceptor, multi: true },
  { provide: INTERCEPTOR, useClass: LogInterceptor, multi: true },
  { provide: INTERCEPTOR, useClass: RetryInterceptor, multi: true }
]

// Now inject
export class HttpService {
  private interceptors = inject(INTERCEPTOR); // Array of 3 items!
  request(url: string) {
    this.interceptors.forEach(i =&gt; i.intercept(url));
    // Runs all 3 in order
  }
}</code></div>

    <div class="mindmap">
        <strong>🧠 multi:true Use Cases:</strong>
        <ul>
            <li><strong>HTTP Interceptors</strong> — auth, logging, retry</li>
            <li><strong>Route Guards</strong> — auth check + permission check</li>
            <li><strong>Validators</strong> — multiple form validators</li>
            <li><strong>Plugin systems</strong> — chart plugins, editor extensions</li>
            <li><strong>Menu items</strong> — dynamic menu contributions</li>
        </ul>
    </div>

    <div class="key-point">
        <strong>💡 Mind Map:</strong>
        <ul>
            <li>Without <code>multi:true</code>: 1 Token → 1 Value (overwrites)</li>
            <li>With <code>multi:true</code>: 1 Token → Array of Values</li>
        </ul>
    </div>
</div>

<!-- SECTION 7: Component Providers - Your Doubt #11.7 -->
<h2>7. Component-Scoped Providers</h2>

<div class="question">
    <div class="qtitle"><span class="qnum">Q16</span><span class="tag arch">Architect</span> When to provide a service at component level (not root)?</div>

    <div class="key-point">
        <strong>💡 4 Reasons to Use Component Providers:</strong>
        <ol>
            <li><strong>Component-specific state</strong> — Form validators, UI state managers</li>
            <li><strong>Isolated instances</strong> — Each component needs its own copy</li>
            <li><strong>Single-use service</strong> — Only used in one component tree</li>
            <li><strong>Reusable components</strong> — Widget with own internal service</li>
        </ol>
    </div>

    <div class="code-block"><code>// Example 1: Each form has isolated validation state
@Component({
  selector: 'app-user-form',
  providers: [FormValidationService], // ← New instance per form
  template: \`...\`
})
export class UserForm {
  private validator = inject(FormValidationService);
  // This instance is separate from other UserForm instances!
}

// If you open 3 UserForm dialogs simultaneously,
// each has its own FormValidationService.</code></div>

    <div class="code-block"><code>// Example 2: Modal with isolated state
@Component({
  selector: 'app-modal',
  providers: [ModalStateService], // Each modal manages own state
})
export class Modal {
  private state = inject(ModalStateService);
}

// Multiple modals? Each has isolated state. Clean!</code></div>

    <div class="code-block"><code>// Example 3: Tax Return Editor
// User opens 5 tax returns simultaneously.
// Each editor needs its OWN state, or they'd overwrite each other.

@Component({
  selector: 'app-tax-return',
  providers: [TaxReturnStateService], // ← One per component
})
export class TaxReturnEditor {
  private state = inject(TaxReturnStateService);
  // Independent editing sessions ✅
}</code></div>

    <div class="mindmap">
        <strong>🧠 Rule of Thumb:</strong>
        <ul>
            <li>Shared across app → <code>providedIn: 'root'</code></li>
            <li>Independent copy per component → <code>providers: []</code> in @Component</li>
        </ul>
    </div>
</div>

<!-- SECTION 8: Lazy Loading Services - Your Doubt #10 -->
<h2>8. Lazy Loading Services (Your Doubt #10)</h2>

<div class="question">
    <div class="qtitle"><span class="qnum">Q17</span><span class="tag arch">Architect</span> How does injectAsync work? Connect all the dots.</div>

    <div class="problem">
        <strong>Scenario:</strong> ReportExporter uses a heavy 500KB Excel library. But only 5% of users click "Export". Loading it for 100% is a waste.
    </div>

    <div class="solution">
        <strong>Solution:</strong>
        Use <code>injectAsync</code> — the code splits into a separate JS chunk, downloaded only when Export is clicked.
    </div>

    <div class="code-block"><code>@Component({
  selector: 'app-report',
  template: \`&lt;button (click)="export()"&gt;Export&lt;/button&gt;\`
})
export class Report {
  // Not loaded at page start!
  private exporter = injectAsync(() =&gt;
    import('./report-exporter').then(m =&gt; m.ReportExporter)
  );

  async export() {
    const exporter = await this.exporter(); // Loads NOW
    exporter.export();
  }
}</code></div>

    <div class="flow-diagram">STEP-BY-STEP FLOW:

1. Page loads → No exporter chunk downloaded
2. User clicks Export button
3. Angular calls injectAsync's loader function
4. Browser starts downloading report-exporter.js
5. Download completes → Promise resolves
6. Angular DI creates ReportExporter instance
7. Component receives instance → runs export()

Subsequent clicks? No re-download. Cached.</div>

    <div class="mindmap">
        <strong>🧠 Lazy Loading Simple Explanation:</strong>
        <ul>
            <li><code>import('./x')</code> = dynamic import (returns Promise)</li>
            <li>Bundler splits it into a separate chunk</li>
            <li>Chunk downloads on first call, cached after</li>
        </ul>
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q18</span><span class="tag arch">Architect</span> What is prefetch? How is it different from lazy?</div>

    <div class="problem">
        <strong>Scenario:</strong> Lazy load is great — but the first click still waits for download. Users see a spinner. Can we predict when they'll click and pre-download?
    </div>

    <div class="solution">
        <strong>Solution: Prefetch</strong>
        Download during browser idle time (background). By the time the user clicks, code is already ready.
    </div>

    <div class="code-block"><code>@Component({...})
export class Report {
  private exporter = injectAsync(
    () =&gt; import('./report-exporter').then(m =&gt; m.ReportExporter),
    { prefetch: onIdle } // ← Prefetches when browser is idle
  );

  async export() {
    const exporter = await this.exporter(); // Instant! Already loaded
    exporter.export();
  }
}

// Custom prefetch — on hover
export function onHover(target: HTMLElement): PrefetchTrigger {
  return () =&gt; new Promise&lt;void&gt;(resolve =&gt; {
    target.addEventListener('pointerenter', () =&gt; resolve(), { once: true });
  });
}</code></div>

    <div class="mindmap">
        <strong>🧠 Lazy vs Prefetch:</strong>
        <ul>
            <li><strong>Lazy only</strong> → "Download when clicked" (delay on first click)</li>
            <li><strong>Lazy + Prefetch</strong> → "Download in background, ready when clicked" (instant)</li>
        </ul>
    </div>
</div>

<!-- SECTION 9: Injection Context -->
<h2>9. Injection Context</h2>

<div class="question">
    <div class="qtitle"><span class="qnum">Q19</span><span class="tag basic">Basic</span> Why do I get NG0203 error? When can I use inject()?</div>

    <div class="problem">
        <strong>The Problem:</strong>
        <code>inject()</code> only works in specific "windows" of Angular execution — called <strong>injection context</strong>.
    </div>

    <div class="flow-diagram">✅ WHERE inject() WORKS (Injection Context ON):

- Class constructor
- Field initializers (private x = inject(X))
- @Injectable factory
- InjectionToken factory
- Route guards
- runInInjectionContext callback

❌ WHERE IT FAILS (Injection Context OFF):

- Inside ngOnInit, ngOnDestroy, etc.
- setTimeout callbacks
- Event handlers (like onClick)
- After await in async functions
- Random regular methods</div>

    <div class="bad">
        <div class="code-block"><code>@Component({...})
export class UserProfile {
  userName = '';

  ngOnInit() {
    const userService = inject(UserService); // ❌ NG0203
    this.userName = userService.getUser().name;
  }
}</code></div>
    </div>

    <div class="good">
        <div class="code-block"><code>@Component({...})
export class UserProfile {
  private userService = inject(UserService); // ✅ Field initializer
  userName = this.userService.getUser().name; // ✅ Derived
}</code></div>
    </div>

    <div class="mindmap">
        <strong>🧠 Golden Rule:</strong>
        Always call <code>inject()</code> at the <strong>top of your class</strong> (field initializer). Never inside methods.
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q20</span><span class="tag arch">Architect</span> injector.get() vs runInInjectionContext() (Your Doubt #14.3)</div>

    <div class="problem">
        <strong>Scenario:</strong> You need a service in a callback that runs LATER (not in constructor). <code>inject()</code> won't work there. What do you use?
    </div>

    <div class="key-point">
        <strong>💡 Two Solutions:</strong>
        <ul>
            <li><code>injector.get(Service)</code> — Get service directly from injector</li>
            <li><code>runInInjectionContext(injector, () =&gt; { inject(X) })</code> — Open an injection window</li>
        </ul>
    </div>

    <div class="code-block"><code>// Approach 1: injector.get() — For simple deferred retrieval
@Component({...})
export class UserProfile {
  private injector = inject(Injector); // Save injector once

  delayedLoad() {
    setTimeout(() =&gt; {
      const userService = this.injector.get(UserService); // ✅
      console.log(userService.getUser());
    }, 1000);
  }
}</code></div>

    <div class="code-block"><code>// Approach 2: runInInjectionContext() — When external callback uses inject()
@Component({...})
export class DataLoader {
  private injector = inject(Injector);
  onLoad = input&lt;() =&gt; void&gt;();

  load() {
    const callback = this.onLoad();
    if (callback) {
      // callback might call inject() internally
      this.injector.runInInjectionContext(callback); // ✅ Opens window
    }
  }
}</code></div>

    <div class="mindmap">
        <strong>🧠 Simple Rule:</strong>
        <ul>
            <li><strong>You know the service you want</strong>? → <code>injector.get()</code></li>
            <li><strong>External code needs to call inject()</strong>? → <code>runInInjectionContext()</code></li>
        </ul>
    </div>
</div>

<!-- SECTION 10: Hierarchical Injectors - Your Doubts #13.x -->
<h2>10. Hierarchical Injectors (Your Doubts #13.x)</h2>

<div class="question">
    <div class="qtitle"><span class="qnum">Q21</span><span class="tag basic">Basic</span> Simple: how does Angular find services in a hierarchy? (Your Doubt #11.9)</div>

    <div class="flow-diagram">Angular has 2 injector trees:

1. ElementInjector Tree (per DOM element)
2. EnvironmentInjector Tree (app + routes)

RESOLUTION ORDER when injecting:

Current Component
       ↓ (not found)
Parent Component
       ↓ (not found)
Grandparent Component
       ↓ (not found)
Root Injector
       ↓ (not found)
NullInjector → THROW ERROR</div>

    <div class="key-point">
        <strong>💡 Nearest Provider Wins</strong>
        If a provider is found at any level, search stops. Providers closer to the component override providers higher up.
    </div>

    <div class="code-block"><code>// Simple hierarchy example
@Injectable({ providedIn: 'root' })
export class DataService {
  data = 'Root value';
}

@Component({
  selector: 'app-parent',
  providers: [{ provide: DataService, useValue: { data: 'Parent value' } }],
  template: \`&lt;app-child&gt;&lt;/app-child&gt;\`
})
export class Parent {
  data = inject(DataService).data; // "Parent value"
}

@Component({ selector: 'app-child', template: \`...\` })
export class Child {
  data = inject(DataService).data; // "Parent value" (found in Parent)
}</code></div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q22</span><span class="tag arch">Architect</span> providers vs viewProviders — why do we need both? (Your Doubt #13.1)</div>

    <div class="problem">
        <strong>Scenario:</strong> Parent component has content projection (<code>&lt;ng-content&gt;</code>). Should projected children see the parent's providers or not?
    </div>

    <table>
        <tbody><tr>
            <th>Property</th>
            <th>Visible To</th>
        </tr>
        <tr>
            <td><code>providers</code></td>
            <td>Own template + all children + <strong>projected content</strong></td>
        </tr>
        <tr>
            <td><code>viewProviders</code></td>
            <td>Own template + children (NOT projected content)</td>
        </tr>
    </tbody></table>

    <div class="code-block"><code>@Component({
  selector: 'app-parent',
  providers: [FlowerService],     // Projected content CAN inject FlowerService
  viewProviders: [AnimalService], // Projected content CANNOT inject AnimalService
  template: \`&lt;ng-content&gt;&lt;/ng-content&gt;\`
})
export class Parent {}

// Usage
&lt;app-parent&gt;
  &lt;app-child&gt;&lt;/app-child&gt; &lt;!-- projected --&gt;
&lt;/app-parent&gt;

// In Child:
inject(FlowerService); // ✅ Works (from providers)
inject(AnimalService); // ❌ Fails (viewProviders hides it)</code></div>

    <div class="mindmap">
        <strong>🧠 Simple Rule:</strong>
        <ul>
            <li><code>providers</code> = "public shelf" (anyone can access)</li>
            <li><code>viewProviders</code> = "internal only" (not for projected content)</li>
        </ul>
        Use <code>viewProviders</code> to hide implementation details from library users.
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q23</span><span class="tag arch">Architect</span> Why do injection modifiers exist? Can't I just use different services in child? (Your Doubt #13.4)</div>

    <div class="problem">
        <strong>The Question:</strong> "If parent and child use different services, no modifier needed. Why do modifiers even exist?"
    </div>

    <div class="solution">
        <strong>The Answer:</strong>
        Modifiers exist for cases where <strong>parent and child SHARE the same service token but Angular must control WHERE it finds the instance</strong>. Common scenarios:
        <ul>
            <li>Component library where child can be used with OR without parent</li>
            <li>You want to force lookup at a specific level</li>
            <li>Optional dependencies (may or may not be provided)</li>
            <li>Preventing accidental inheritance from ancestors</li>
        </ul>
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q24</span><span class="tag arch">Architect</span> optional: true — full example with &amp; without</div>

    <div class="problem">
        <strong>Scenario:</strong> Your component uses AnalyticsService, but it's a plugin — some apps have it, some don't. You want your component to work either way.
    </div>

    <div class="bad">
        <p><strong>Without optional:</strong></p>
        <div class="code-block"><code>@Component({
  selector: 'app-report',
  template: \`Report\`
})
export class ReportComponent {
  private analytics = inject(AnalyticsService);
  // If AnalyticsService not provided → CRASH ❌
}</code></div>
    </div>

    <div class="good">
        <p><strong>With optional:</strong></p>
        <div class="code-block"><code>@Component({
  selector: 'app-report',
  template: \`Report\`
})
export class ReportComponent {
  private analytics = inject(AnalyticsService, { optional: true });
  // If AnalyticsService not provided → returns null ✅

  logView() {
    this.analytics?.track('report-view'); // Safe navigation
  }
}</code></div>
    </div>

    <div class="mindmap">
        <strong>🧠 optional Use Cases:</strong>
        <ul>
            <li>Optional plugins (analytics, debug tools)</li>
            <li>Parent controllers that may not exist</li>
            <li>Features that may not be installed</li>
        </ul>
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q25</span><span class="tag arch">Architect</span> self, skipSelf, host — real scenarios</div>

    <div class="code-block"><code>// self: Only look in current component (don't ask parent)
@Component({
  selector: 'app-x',
  providers: [{ provide: LOG, useValue: 'local' }]
})
export class X {
  log = inject(LOG, { self: true }); // "local" — even if parent has LOG
}

// skipSelf: Skip current, start at parent
@Component({
  selector: 'app-x',
  providers: [{ provide: LOG, useValue: 'local' }]
})
export class X {
  log = inject(LOG, { skipSelf: true }); // Whatever parent has (NOT "local")
}

// host: Stop at component view boundary
// Used mostly for directives on components
export class MyDirective {
  service = inject(HostService, { host: true, optional: true });
}</code></div>

    <div class="key-point">
        <strong>💡 Real-World Use Case: self + optional</strong>
        <p>You have an accordion component. Each panel wants to check "am I inside an accordion?" without failing if it's used standalone.</p>
        <div class="code-block"><code>@Component({ selector: 'app-panel' })
export class Panel {
  private accordion = inject(Accordion, {
    optional: true,  // Don't crash if standalone
    skipSelf: true   // Look for parent accordion
  });

  isInAccordion() {
    return this.accordion !== null;
  }
}</code></div>
    </div>

    <div class="mindmap">
        <strong>🧠 Combos Cheat Sheet:</strong>
        <ul>
            <li><code>self + optional</code> — "Give me local one, null if not here"</li>
            <li><code>skipSelf + optional</code> — "Give me parent's, null if no parent has it"</li>
            <li><code>host + optional</code> — "Stop at my host, null if not found"</li>
        </ul>
    </div>
</div>

<!-- SECTION 11: DI in Action -->
<h2>11. DI in Action (Practical Uses)</h2>

<div class="question">
    <div class="qtitle"><span class="qnum">Q26</span><span class="tag basic">Basic</span> ElementRef — why exists? What without it? (Your Doubt #14.1)</div>

    <div class="problem">
        <strong>Scenario:</strong> You want to programmatically focus an input, or measure its size, or add a scroll listener.
        <br>Angular doesn't give you access to DOM directly — it wants to control the DOM.
        <br><strong>ElementRef</strong> is Angular's controlled window to the DOM.
    </div>

    <div class="grid-2">
        <div class="without">
            <p><strong>Without ElementRef:</strong></p>
            <div class="code-block"><code>@Directive({...})
export class FocusDir {
  ngOnInit() {
    // Have to search DOM manually
    const el = document.querySelector('#myInput'); // ❌ Fragile
    el?.focus();
    // Breaks in server-side rendering (no document)
  }
}</code></div>
        </div>

        <div class="with">
            <p><strong>With ElementRef:</strong></p>
            <div class="code-block"><code>@Directive({ selector: '[appAutoFocus]' })
export class AutoFocusDir {
  private el = inject(ElementRef);

  ngOnInit() {
    this.el.nativeElement.focus(); // ✅ Direct reference
  }
}

// Usage
&lt;input appAutoFocus /&gt;</code></div>
        </div>
    </div>

    <div class="mindmap">
        <strong>🧠 Remember:</strong>
        ElementRef = "Give me the DOM element I'm attached to." Angular provides it because directives don't know which element they're on until runtime.
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q27</span><span class="tag arch">Architect</span> forwardRef() — how does it resolve circular dependencies? (Your Doubt #14.4)</div>

    <div class="problem">
        <strong>The Problem:</strong>
        Class A references Class B. Class B references Class A. But TypeScript executes files top-to-bottom. One class isn't defined yet when the other tries to use it.
    </div>

    <div class="solution">
        <strong>Solution:</strong>
        <code>forwardRef()</code> creates an indirect reference. Angular resolves it later, at runtime, when both classes exist.
    </div>

    <div class="code-block"><code>// menu-item.component.ts
import { Component, forwardRef } from '@angular/core';

export const PARENT_MENU_ITEM = new InjectionToken('parent-menu');

@Component({
  selector: 'app-menu-item',
  providers: [
    {
      provide: PARENT_MENU_ITEM,
      // ❌ Direct reference: MenuItem not defined yet
      // useExisting: MenuItem  // ERROR

      // ✅ forwardRef delays evaluation
      useExisting: forwardRef(() =&gt; MenuItem)
    }
  ]
})
export class MenuItem {
  private parent = inject(PARENT_MENU_ITEM, { optional: true, skipSelf: true });
  // Supports nested menu items!
}</code></div>

    <div class="mindmap">
        <strong>🧠 forwardRef = "IOU"</strong>
        Instead of "give me MenuItem now" (before it exists), you say "I'll get MenuItem later when needed." Angular waits and resolves it at runtime.
    </div>

    <div class="key-point">
        <strong>💡 When to Use forwardRef:</strong>
        <ul>
            <li>Class self-references (menu tree, nested lists)</li>
            <li>Circular imports in standalone component configs</li>
            <li><strong>NOT for circular service dependencies</strong> — restructure instead</li>
        </ul>
    </div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q28</span><span class="tag arch">Architect</span> Provider pattern for libraries (your Doubt #11.8)</div>

    <div class="problem">
        <strong>Scenario:</strong> You're building an <code>@my-org/analytics</code> library. Consumers should be able to configure it in one line.
    </div>

    <div class="bad">
        <p><strong>Without provider pattern (verbose for consumer):</strong></p>
        <div class="code-block"><code>// Consumer has to know internals
bootstrapApplication(App, {
  providers: [
    { provide: ANALYTICS_CONFIG, useValue: {...} },
    AnalyticsService,
    { provide: HTTP_INTERCEPTORS, useClass: AnalyticsInterceptor, multi: true }
  ]
});</code></div>
    </div>

    <div class="good">
        <p><strong>With provider pattern (clean API):</strong></p>
        <div class="code-block"><code>// Library exports a helper function
export function provideAnalytics(config: AnalyticsConfig): Provider[] {
  return [
    { provide: ANALYTICS_CONFIG, useValue: config },
    AnalyticsService,
    { provide: HTTP_INTERCEPTORS, useClass: AnalyticsInterceptor, multi: true }
  ];
}

// Consumer uses one line
bootstrapApplication(App, {
  providers: [
    provideAnalytics({ trackingId: 'GA-123', debug: false })
  ]
});</code></div>
    </div>

    <div class="mindmap">
        <strong>🧠 Angular Uses This Pattern:</strong>
        <ul>
            <li><code>provideRouter(routes)</code></li>
            <li><code>provideHttpClient()</code></li>
            <li><code>provideAnimations()</code></li>
        </ul>
        Follow this pattern in your libraries. Consumers love it.
    </div>
</div>

<!-- SECTION 12: SCENARIO PROBLEMS -->
<h2>12. Practical Scenarios: When To Use What</h2>

<div class="question">
    <div class="qtitle"><span class="qnum">Q29</span><span class="tag arch">Architect</span> Scenario: Multi-tenant app — same service, different config per tenant</div>

    <div class="problem">
        <strong>Scenario:</strong> Your SaaS app serves multiple companies. Each tenant has its own API URL, theme, feature flags. Service must adapt.
    </div>

    <div class="code-block"><code>// tenant.config.ts
export const TENANT_CONFIG = new InjectionToken&lt;TenantConfig&gt;('tenant');

// tenant-provider.ts
export function provideTenant(): Provider[] {
  return [
    {
      provide: TENANT_CONFIG,
      useFactory: () =&gt; {
        const tenantId = extractFromSubdomain(); // acme.myapp.com
        return loadTenantConfig(tenantId);
      }
    }
  ];
}

// Usage everywhere
export class ApiService {
  private config = inject(TENANT_CONFIG);
  getUsers() {
    return this.http.get(\`\${this.config.apiUrl}/users\`);
  }
}</code></div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q30</span><span class="tag arch">Architect</span> Scenario: Dev vs Prod — different implementations</div>

    <div class="code-block"><code>// Toggle at build time
export const providers = environment.production
  ? [{ provide: Analytics, useClass: GoogleAnalytics }]
  : [{ provide: Analytics, useClass: NoopAnalytics }];

// Or at runtime
providers: [
  {
    provide: LoggerService,
    useFactory: () =&gt; {
      const config = inject(APP_CONFIG);
      return config.production
        ? new ProdLogger()
        : new VerboseLogger();
    }
  }
]</code></div>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q31</span><span class="tag arch">Architect</span> Scenario: Feature toggle via DI</div>

    <div class="code-block"><code>// Feature flag service
export const FEATURES = new InjectionToken&lt;FeatureFlags&gt;('features', {
  providedIn: 'root',
  factory: () =&gt; ({
    newCheckout: false,
    darkMode: true,
    aiAssistant: false
  })
});

// Component
export class CheckoutComponent {
  private features = inject(FEATURES);

  useNewCheckout = this.features.newCheckout;
}

// Template
&lt;app-old-checkout *ngIf="!useNewCheckout"&gt;&lt;/app-old-checkout&gt;
&lt;app-new-checkout *ngIf="useNewCheckout"&gt;&lt;/app-new-checkout&gt;</code></div>
</div>

<!-- SECTION 13: BAD vs GOOD Practices -->
<h2>13. Bad vs Good Practices (Strong Mind Map)</h2>

<div class="question">
    <div class="qtitle"><span class="qnum">Q32</span><span class="tag interview">Interview</span> Bad vs Good Practices Summary</div>

    <table>
        <tbody><tr>
            <th>Bad ❌</th>
            <th>Good ✅</th>
        </tr>
        <tr>
            <td><code>new MyService()</code> in components</td>
            <td><code>inject(MyService)</code></td>
        </tr>
        <tr>
            <td>Hardcoded config strings</td>
            <td><code>InjectionToken</code> with providedIn</td>
        </tr>
        <tr>
            <td>Interface as token</td>
            <td>InjectionToken with interface type</td>
        </tr>
        <tr>
            <td>Providing services in every component</td>
            <td><code>providedIn: 'root'</code> for singletons</td>
        </tr>
        <tr>
            <td><code>inject()</code> in ngOnInit</td>
            <td><code>inject()</code> in field initializer</td>
        </tr>
        <tr>
            <td>Loading heavy library eagerly</td>
            <td><code>injectAsync</code> with prefetch</td>
        </tr>
        <tr>
            <td>Manually wiring interceptors in each component</td>
            <td><code>provideXyz()</code> helper function</td>
        </tr>
        <tr>
            <td><code>forwardRef</code> for circular services</td>
            <td>Refactor to break the cycle</td>
        </tr>
        <tr>
            <td>Injecting <code>document</code> directly</td>
            <td>Wrap in InjectionToken (SSR-safe)</td>
        </tr>
        <tr>
            <td>ElementRef.nativeElement.style.x = ...</td>
            <td>Renderer2.setStyle() (SSR-safe)</td>
        </tr>
    </tbody></table>
</div>

<!-- SECTION 14: Common Errors Quick Reference -->
<h2>14. Common DI Errors (Quick Fix)</h2>

<div class="question">
    <div class="qtitle"><span class="qnum">Q33</span><span class="tag basic">Basic</span> NG0203 — inject() outside injection context</div>

    <table>
        <tbody><tr>
            <th>Cause</th>
            <th>Fix</th>
        </tr>
        <tr>
            <td><code>inject()</code> in ngOnInit</td>
            <td>Move to field initializer</td>
        </tr>
        <tr>
            <td><code>inject()</code> after await</td>
            <td>Capture at class level first</td>
        </tr>
        <tr>
            <td><code>inject()</code> in setTimeout</td>
            <td>Use captured reference or runInInjectionContext</td>
        </tr>
    </tbody></table>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q34</span><span class="tag basic">Basic</span> NullInjectorError: No provider</div>

    <table>
        <tbody><tr>
            <th>Cause</th>
            <th>Fix</th>
        </tr>
        <tr>
            <td>Missing @Service decorator</td>
            <td>Add @Service() or @Injectable({providedIn:'root'})</td>
        </tr>
        <tr>
            <td>Provided in child, needed in parent</td>
            <td>Move to higher level (root or parent)</td>
        </tr>
        <tr>
            <td>Standalone component not importing</td>
            <td>Add to imports array</td>
        </tr>
    </tbody></table>
</div>

<div class="question">
    <div class="qtitle"><span class="qnum">Q35</span><span class="tag basic">Basic</span> NG0200 — Circular dependency</div>

    <table>
        <tbody><tr>
            <th>Cause</th>
            <th>Fix</th>
        </tr>
        <tr>
            <td>A injects B, B injects A</td>
            <td>Extract shared logic to service C</td>
        </tr>
        <tr>
            <td>Deep circular chain</td>
            <td>Use event bus (Subject)</td>
        </tr>
        <tr>
            <td>Last resort</td>
            <td><code>Injector.get()</code> lazy injection</td>
        </tr>
    </tbody></table>
</div>

<!-- FINAL MIND MAP -->
<h2>15. Final Mind Map: Remember These 10 Points</h2>

<div class="summary-card">
    <h3>🎯 The 10 DI Truths to Remember</h3>
    <ol>
        <li><strong>DI = Ask, don't create.</strong> Never <code>new MyService()</code></li>
        <li><strong><code>@Service()</code></strong> is the modern <code>@Injectable({providedIn:'root'})</code></li>
        <li><strong>Class = token by default.</strong> For strings/objects/interfaces, use <code>InjectionToken</code></li>
        <li><strong>Interfaces disappear at runtime.</strong> That's why we need InjectionToken as their substitute</li>
        <li><strong>useValue = static, useClass = swap, useFactory = build with logic</strong></li>
        <li><strong>multi:true</strong> = collect many implementations under one token</li>
        <li><strong>providedIn:'root'</strong> = singleton + global + tree-shakable</li>
        <li><strong>providers vs viewProviders</strong> = "public" vs "internal only" (projected content)</li>
        <li><strong>Modifiers</strong> = optional (null OK), self (here only), skipSelf (start at parent), host (stop at boundary)</li>
        <li><strong>inject() only in constructors/field initializers.</strong> Save injector for late calls</li>
    </ol>
</div>

<div class="summary-card">
    <h3>🚀 Quick Decision Guide</h3>
    <ul>
        <li>Static value that never changes? → <code>export const X = '...'</code></li>
        <li>Environment-specific value? → <code>InjectionToken + useValue</code></li>
        <li>Need to swap class for tests? → <code>useClass</code></li>
        <li>Need logic to build service? → <code>useFactory</code></li>
        <li>Alias to existing service? → <code>useExisting</code></li>
        <li>Multiple contributions to same token? → <code>multi:true</code></li>
        <li>Heavy service, rare use? → <code>injectAsync</code></li>
        <li>Component-specific state? → Providers in <code>@Component</code></li>
        <li>Global shared state? → <code>providedIn:'root'</code></li>
        <li>Optional plugin/analytics? → <code>optional: true</code></li>
    </ul>
</div>

<div class="summary-card">
    <h3>🎓 Interview Punchlines</h3>
    <ul>
        <li>"DI is the design pattern where classes receive dependencies rather than creating them, enabling loose coupling and testability."</li>
        <li>"Angular has two injector trees: EnvironmentInjector (app/route level) and ElementInjector (per DOM element)."</li>
        <li>"The nearest provider wins. Angular walks child → parent → root when resolving."</li>
        <li>"providedIn:'root' provides three benefits: singleton, global availability, and tree-shakability."</li>
        <li>"InjectionToken exists because non-class values (strings, interfaces) need a runtime identifier for the DI system."</li>
        <li>"multi:true is essential for pluggable systems like HTTP interceptors and route guards."</li>
        <li>"The provider function pattern (like provideRouter) is Angular's recommended API for libraries."</li>
    </ul>
</div>

</div>`;
