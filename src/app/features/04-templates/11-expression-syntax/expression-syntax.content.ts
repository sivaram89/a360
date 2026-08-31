//- Markup lifted verbatim from expression-syntax.html.
export const HTML = `<div class="container">
  <div class="header">
    <h1>Expression Syntax</h1>
    <p>Angular expressions in templates 📝</p>
  </div>
  <div class="content">

    <div class="intro">
      Angular expressions are based on JavaScript syntax but differ in key ways: stricter evaluation, no global access, and Angular-specific operators.
    </div>

    <div class="section">
      <h2 class="section-title">Supported Value Literals</h2>
      <div class="list-item">
        <strong>Strings:</strong> <span class="code-inline">'Hello'</span>, <span class="code-inline">"World"</span>, <span class="code-inline">\`Template \${name}\`</span>
      </div>
      <div class="list-item">
        <strong>Booleans:</strong> <span class="code-inline">true</span>, <span class="code-inline">false</span>
      </div>
      <div class="list-item">
        <strong>Numbers:</strong> <span class="code-inline">123</span>, <span class="code-inline">3.14</span>
      </div>
      <div class="list-item">
        <strong>Objects:</strong> <span class="code-inline">{name: 'Alice'}</span>
      </div>
      <div class="list-item">
        <strong>Arrays:</strong> <span class="code-inline">['Onion', 'Cheese']</span>
      </div>
      <div class="list-item">
        <strong>null, RegExp:</strong> <span class="code-inline">null</span>, <span class="code-inline">/\\d+/</span>
      </div>
      <div class="note">
        <strong>Not supported:</strong> BigInt (1n), Standard JS globals (Number, Boolean, NaN, Infinity, parseInt, etc.)
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">Available Globals</h2>
      <div class="list-item">
        <strong>Available:</strong> <span class="code-inline">undefined</span>, <span class="code-inline">$any</span>
      </div>
      <div class="list-item">
        <strong>Local variables:</strong> Context-specific locals prefixed with <span class="code-inline">$</span> (e.g., <span class="code-inline">$index</span>, <span class="code-inline">$count</span> in @for)
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">Operators</h2>
      <div class="list-item">
        <strong>Arithmetic:</strong> <span class="code-inline">+</span>, <span class="code-inline">-</span>, <span class="code-inline">*</span>, <span class="code-inline">/</span>, <span class="code-inline">%</span>, <span class="code-inline">**</span>
      </div>
      <div class="list-item">
        <strong>Logical:</strong> <span class="code-inline">&amp;&amp;</span>, <span class="code-inline">||</span>, <span class="code-inline">!</span>
      </div>
      <div class="list-item">
        <strong>Comparison:</strong> <span class="code-inline">&lt;</span>, <span class="code-inline">&lt;=</span>, <span class="code-inline">&gt;</span>, <span class="code-inline">&gt;=</span>, <span class="code-inline">==</span>, <span class="code-inline">===</span>, <span class="code-inline">!=</span>, <span class="code-inline">!==</span>
      </div>
      <div class="list-item">
        <strong>Nullish coalescing:</strong> <span class="code-inline">??</span>
      </div>
      <div class="list-item">
        <strong>Assignment:</strong> <span class="code-inline">=</span>, <span class="code-inline">+=</span>, <span class="code-inline">-=</span>, <span class="code-inline">*=</span>, <span class="code-inline">/=</span>, <span class="code-inline">%=</span>, <span class="code-inline">??=</span>, <span class="code-inline">&amp;&amp;=</span>, <span class="code-inline">||=</span>
      </div>
      <div class="list-item">
        <strong>Other:</strong> <span class="code-inline">typeof</span>, <span class="code-inline">void</span>, <span class="code-inline">in</span>, <span class="code-inline">instanceof</span>, <span class="code-inline">?:</span> (ternary), <span class="code-inline">(...)</span> (spread/rest)
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">Angular-Specific Operators</h2>
      <div class="highlight">
        <strong>Pipe:</strong> <span class="code-inline">{{ total | currency }}</span> — Transform values with pipes.
      </div>
      <div class="highlight">
        <strong>Optional chaining:</strong> <span class="code-inline">obj?.prop</span> — Access nested properties safely.
      </div>
      <div class="highlight">
        <strong>Non-null assertion:</strong> <span class="code-inline">obj!.prop</span> — Tell Angular property exists.
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">Safe Navigation Migration (v22+)</h2>
      <div class="note">
        Before v22: <span class="code-inline">?.</span> returned <span class="code-inline">null</span>. After v22: returns <span class="code-inline">undefined</span> (JS-aligned). Use <span class="code-inline">$safeNavigationMigration(foo?.bar)</span> temporarily to preserve old behavior, then remove after migration.
      </div>
    </div>

    <div class="section">
      <h2 class="section-title">Unsupported</h2>
      <div class="list-item">
        Bitwise operators (<span class="code-inline">&amp;</span>, <span class="code-inline">|</span>, <span class="code-inline">~</span>, etc.)
      </div>
      <div class="list-item">
        Destructuring, comma operator, <span class="code-inline">new</span> keyword
      </div>
      <div class="list-item">
        Declarations (<span class="code-inline">let</span>, <span class="code-inline">const</span>, <span class="code-inline">function</span>, <span class="code-inline">class</span>, arrow functions)
      </div>
      <div class="list-item">
        Pipes in event handlers (assignment allowed, but not <span class="code-inline">{{ ... | pipe }}</span>)
      </div>
    </div>

  </div>
</div>`;
