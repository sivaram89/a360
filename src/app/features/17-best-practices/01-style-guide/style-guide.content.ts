//- Markup lifted verbatim from 1. angular-style-guide-summary.html.
export const HTML = `<div class="container">

<header>
    <h1>Angular Style Guide: Quick Summary</h1>
    <p class="subtitle">Small, minimal reference. Only the rules that matter for daily work.</p>
</header>

<!-- OVERARCHING PRINCIPLE -->
<div class="principle">
    <strong>🎯 Overarching Principle</strong>
    When these rules conflict with a file's existing style, <strong>prioritize consistency within that file</strong> over strict adherence to the guide. Mixing styles causes more confusion than diverging from the guide.
</div>

<!-- RULE 1: Consistency -->
<div class="rule">
    <div class="rule-title">1. When in Doubt, Prefer Consistency</div>
    <p>If the file uses <code>constructor()</code> DI, keep using it there — don't mix with <code>inject()</code>. Same for any style choice.</p>
    <div class="why">
        <strong>Why:</strong> Consistency inside one file beats matching a global rule.
    </div>
</div>

<!-- RULE 2: inject() over constructor DI -->
<div class="rule">
    <div class="rule-title">2. Prefer <code>inject()</code> over Constructor Injection</div>

    <div class="why">
        <strong>Why:</strong> More readable · Easier to comment · Better type inference · No field/init separation.
    </div>
</div>

<!-- RULE 3: Project Structure -->
<div class="rule">
    <div class="rule-title">3. Project Structure Rules</div>
    <ul>
        <li>All UI code (TS, HTML, CSS) → inside <code>src/</code></li>
        <li>Configs/scripts → outside <code>src/</code></li>
        <li>Bootstrap in <code>src/main.ts</code></li>
        <li>Organize by <strong>feature area</strong> — NOT by code type</li>
    </ul>

    <div class="grid-2">
        <div class="prefer">
            <div class="code-block"><code>src/
├─ movie-reel/
│  ├─ show-times/
│  ├─ reserve-tickets/</code></div>
        </div>
        <div class="avoid">
            <div class="code-block"><code>src/
├─ components/
├─ directives/
├─ services/</code></div>
        </div>
    </div>

    <div class="why">
        <strong>Why:</strong> Feature-based grouping = related code stays together, easier to find, easier to refactor.
    </div>
</div>

<!-- RULE 4: class over ngClass -->
<div class="rule">
    <div class="rule-title">4. Use <code>class</code> / <code>style</code> over <code>ngClass</code> / <code>ngStyle</code></div>

    <div class="grid-2">
        <div class="prefer">
            <div class="code-block"><code>&lt;div [class.admin]="isAdmin"
     [class.dense]="density === 'high'"&gt;
&lt;div [style.color]="textColor"&gt;</code></div>
        </div>
        <div class="avoid">
            <div class="code-block"><code>&lt;div [ngClass]="{admin: isAdmin,
                 dense: density === 'high'}"&gt;
&lt;div [ngStyle]="{'color': textColor}"&gt;</code></div>
        </div>
    </div>

    <div class="why">
        <strong>Why:</strong> Faster (no directive overhead) · Cleaner syntax · Closer to plain HTML.
    </div>
</div>

<!-- RULE 5: protected -->
<div class="rule">
    <div class="rule-title">5. Use <code>protected</code> for Template-Only Members</div>

    <div class="why">
        <strong>Why:</strong> Public members = accidentally exposed API. <code>protected</code> = "template can use it, external code can't."
    </div>
</div>

<!-- RULE 6: readonly -->
<div class="rule">
    <div class="rule-title">6. Use <code>readonly</code> for Angular-Initialized Properties</div>

    <div class="why">
        <strong>Why:</strong> Prevents accidental reassignment · Makes intent clear (Angular owns this value).
    </div>
</div>

<!-- RULE 7: Event Handler Naming -->
<div class="rule">
    <div class="rule-title">7. Name Event Handlers by <em>What They Do</em>, Not the Event</div>

    <div class="grid-2">
        <div class="prefer">
            <div class="code-block"><code>&lt;button (click)="saveUserData()"&gt;
  Save
&lt;/button&gt;</code></div>
        </div>
        <div class="avoid">
            <div class="code-block"><code>&lt;button (click)="handleClick()"&gt;
  Save
&lt;/button&gt;</code></div>
        </div>
    </div>

    <div class="why">
        <strong>Why:</strong> Reading the template tells you what the button does, not just "something on click."
    </div>
</div>

<!-- RULE 8: Presentation Focus -->
<div class="rule">
    <div class="rule-title">8. Keep Components Focused on Presentation</div>
    <p>Move non-UI logic (validation rules, data transforms, business logic) to separate files/functions.</p>

    <div class="code-block"><code>// ❌ Bloated component
export class UserForm {
  validateEmail(email) { /* 50 lines */ }
  formatPhone(phone) { /* 30 lines */ }
  calculateTax(amount) { /* 20 lines */ }
}

// ✅ Focused component
import { validateEmail, formatPhone } from './utils';
export class UserForm {
  // Only UI-related code
}</code></div>

    <div class="why">
        <strong>Why:</strong> Testable · Reusable · Component stays small and readable.
    </div>
</div>

<!-- DOUBTS SECTION -->
<h2>Your Doubts Clarified</h2>

<div class="doubt">
    <div class="doubt-q">Q1: What happens when Angular sees <code>bootstrapApplication</code> in <code>main.ts</code>?</div>
    <p><strong><code>bootstrapApplication()</code></strong> is Angular's startup method. It:</p>
    <ol>
        <li>Creates the <strong>root injector</strong> (EnvironmentInjector)</li>
        <li>Registers all <strong>global providers</strong> from <code>ApplicationConfig</code></li>
        <li>Creates the <strong>root component</strong> instance</li>
        <li>Renders the app into the DOM</li>
        <li>Starts the <strong>change detection lifecycle</strong></li>
    </ol>
    <div class="code-block"><code>// main.ts
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient()
  ]
});
// ← Everything begins here.</code></div>
</div>

<div class="doubt">
    <div class="doubt-q">Q2: Why add <code>readonly</code>? What's the benefit?</div>
    <p><strong>Just makes the intent clear.</strong></p>
    <ul>
        <li>Signals "Angular owns this — don't reassign"</li>
        <li>TypeScript catches accidental writes at compile time</li>
        <li>Zero runtime cost</li>
    </ul>
    <div class="code-block"><code>readonly userId = input();

// Later in code
this.userId = signal(42); // ❌ TypeScript error — caught early</code></div>
</div>

<!-- FINAL CHEAT SHEET -->
<h2>Cheat Sheet</h2>

<div class="rule">
    <div class="grid-2">
        <div>
            <strong>✅ DO</strong>
            <ul>
                <li>Use <code>inject()</code></li>
                <li>UI code in <code>src/</code></li>
                <li>Feature-based folders</li>
                <li>Use <code>class</code>/<code>style</code></li>
                <li>Mark template props <code>protected</code></li>
                <li>Mark Angular props <code>readonly</code></li>
                <li>Name handlers by action</li>
                <li>Keep components presentational</li>
                <li>Consistency &gt; guide rules</li>
            </ul>
        </div>
        <div>
            <strong>❌ DON'T</strong>
            <ul>
                <li>Constructor DI (in new code)</li>
                <li>Configs inside <code>src/</code></li>
                <li>Type-based folders</li>
                <li>Use <code>ngClass</code>/<code>ngStyle</code></li>
                <li>Public template-only members</li>
                <li>Unbounded property mutation</li>
                <li>Name handlers <code>handleClick()</code></li>
                <li>Business logic in components</li>
                <li>Mix styles in one file</li>
            </ul>
        </div>
    </div>
</div>

</div>`;
