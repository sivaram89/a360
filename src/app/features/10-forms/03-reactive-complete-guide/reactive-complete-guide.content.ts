//- Markup lifted verbatim from 2 reactive-forms-complete-guide_3.html.
export const HTML = `<div class="container">
    <header>
      <h1>Reactive Forms: Complete Architect Guide</h1>
      <p>30+ Questions for Foundational to 10+ Year Architect Understanding</p>
    </header>

    <!-- YOUR 10 ORIGINAL DOUBTS MAPPED -->
    <div class="section">
      <div class="section-title">Your 10 Original Doubts → Answered In</div>
      <div class="concept-grid">
        <div class="concept-item">
          <span class="concept-term">Doubt 1:</span>
          <span class="concept-def">How is it "reactive"? Are observables async? → <strong>Q1, Q2</strong></span>
        </div>
        <div class="concept-item">
          <span class="concept-term">Doubt 2:</span>
          <span class="concept-def">FormBuilder vs FormGroup distinction? → <strong>Q7</strong></span>
        </div>
        <div class="concept-item">
          <span class="concept-term">Doubt 3:</span>
          <span class="concept-def">markAsTouched() vs markAsDirty()? → <strong>Q4</strong></span>
        </div>
        <div class="concept-item">
          <span class="concept-term">Doubt 4:</span>
          <span class="concept-def">When to use FormGroup vs FormArray vs FormRecord? → <strong>Q6, Q8, Q9</strong></span>
        </div>
        <div class="concept-item">
          <span class="concept-term">Doubt 5:</span>
          <span class="concept-def">What does emitEvent: false do? → <strong>Q3, Q5</strong></span>
        </div>
        <div class="concept-item">
          <span class="concept-term">Doubt 6:</span>
          <span class="concept-def">onlySelf: false vs true difference? → <strong>Q18</strong></span>
        </div>
        <div class="concept-item">
          <span class="concept-term">Doubt 7:</span>
          <span class="concept-def">When to use touched, pristine, dirty, valid? → <strong>Q4, Q17</strong></span>
        </div>
        <div class="concept-item">
          <span class="concept-term">Doubt 8:</span>
          <span class="concept-def">What is AbstractControl? When needed? → <strong>Q28, Q20, Q21</strong></span>
        </div>
        <div class="concept-item">
          <span class="concept-term">Doubt 9:</span>
          <span class="concept-def">Form directives comparison → <strong>Q11-Q16</strong></span>
        </div>
        <div class="concept-item">
          <span class="concept-term">Doubt 10:</span>
          <span class="concept-def">Typed vs Untyped Forms? Why Untyped exists? → <strong>Q32</strong></span>
        </div>
      </div>
    </div>

    <!-- SECTION 1: KEY SYNTAX -->
    <div class="section">
      <div class="section-title">Section 1: Key Syntax Reference</div>
      <div class="syntax-grid">
        <div class="syntax-item">
          <div class="syntax-label">Standalone FormControl</div>
          <div class="code-block">export class SearchComponent {
  search = new FormControl('');

  constructor(private fb: FormBuilder) {
    this.search.valueChanges.subscribe(val =&gt;
      console.log('Searching:', val)
    );
  }
}

// Template: &lt;input [formControl]="search" /&gt;</div>
        </div>

        <div class="syntax-item">
          <div class="syntax-label">FormGroup with FormBuilder</div>
          <div class="code-block">form = this.fb.group({
  firstName: ['', Validators.required],
  lastName: [''],
  email: ['',
    [Validators.required, Validators.email]
  ]
});

// Template:
&lt;form [formGroup]="form"&gt;
  &lt;input formControlName="firstName" /&gt;
&lt;/form&gt;</div>
        </div>

        <div class="syntax-item">
          <div class="syntax-label">Nested FormGroup</div>
          <div class="code-block">form = this.fb.group({
  personal: this.fb.group({
    firstName: [''],
    lastName: ['']
  }),
  address: this.fb.group({
    street: [''],
    city: ['']
  })
});

// Template - wrap nested group:
&lt;div formGroupName="address"&gt;
  &lt;input
    formControlName="street"
  /&gt;
&lt;/div&gt;</div>
        </div>

        <div class="syntax-item">
          <div class="syntax-label">FormArray (Dynamic List)</div>
          <div class="code-block">form = this.fb.group({
  emails: this.fb.array([
    this.fb.control('')
  ])
});

get emails() {
  return this.form
    .get('emails') as FormArray;
}

addEmail() {
  this.emails.push(
    this.fb.control('')
  );
}

// Template:
&lt;div formArrayName="emails"&gt;
  &lt;input *ngFor="let e of
    emails.controls"
  /&gt;
&lt;/div&gt;</div>
        </div>

        <div class="syntax-item">
          <div class="syntax-label">Form State &amp; Validation</div>
          <div class="code-block">// Check form state
form.valid              // true/false
form.invalid            // true/false
form.pristine           // user didn't change
form.dirty              // user changed values
form.touched            // user focused a field
form.status             // 'VALID', 'INVALID', 'PENDING'

// Update values
form.setValue({firstName: 'John', lastName: 'Doe'})
form.patchValue({firstName: 'Jane'})

// Mark state
form.markAsTouched()
form.markAsDirty()</div>
        </div>

        <div class="syntax-item">
          <div class="syntax-label">Common Validators</div>
          <div class="code-block">// Single validators
required, email, min, max, pattern

// Usage in FormBuilder
email: ['', [
  Validators.required,
  Validators.email,
  Validators.minLength(5)
]]

// Custom validator
function myValidator(control: AbstractControl) {
  if (control.value &lt; 0) {
    return { negative: true };
  }
  return null;
}</div>
        </div>
      </div>
    </div>

    <!-- COMPREHENSIVE COVERAGE MAP -->
    <div class="section">
      <div class="section-title">Comprehensive Angular Coverage (All Official Concepts)</div>
      <div class="concept-grid">
        <div class="concept-item">
          <span class="concept-term">✅ Form Structure:</span>
          <span class="concept-def">FormControl, FormGroup, FormArray, FormRecord, AbstractControl base class</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">✅ State Management:</span>
          <span class="concept-def">touched, untouched, pristine, dirty, valid, invalid, status, value, disabled</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">✅ Observables:</span>
          <span class="concept-def">valueChanges, statusChanges (synchronous emissions, debounce, distinctUntilChanged)</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">✅ Validation:</span>
          <span class="concept-def">Sync validators (required, email, min, max), async validators, custom validators, cross-field validation, dynamic validators</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">✅ Value Updates:</span>
          <span class="concept-def">setValue, patchValue, emitEvent flag, onlySelf flag, updateValueAndValidity</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">✅ Directives:</span>
          <span class="concept-def">[formControl], formControlName, [formGroup], formGroupName, formArrayName, ngSubmit</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">✅ Type System:</span>
          <span class="concept-def">Typed forms (Angular 14+) vs Untyped forms, type safety on .value</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">✅ Architecture Patterns:</span>
          <span class="concept-def">Auto-save, multi-step flows, nested forms, reusable components, state coordination, performance optimization</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">✅ Advanced Scenarios:</span>
          <span class="concept-def">Async validation, dynamic form generation, cross-form validation, lazy loading, form composition</span>
        </div>
      </div>
    </div>

    <!-- SECTION 2: CONCEPTS AT A GLANCE -->
    <div class="section">
      <div class="section-title">Section 2: Concepts Overview (One-Liners)</div>
      <div class="concept-grid">
        <div class="concept-item">
          <span class="concept-term">FormControl:</span>
          <span class="concept-def">Single form input field with state (valid, dirty, touched)</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">FormGroup:</span>
          <span class="concept-def">Collection of named FormControls with combined validation and state</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">FormArray:</span>
          <span class="concept-def">Ordered array of FormControls/Groups for dynamic lists (add/remove at runtime)</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">FormRecord:</span>
          <span class="concept-def">Dynamic key-value object where keys aren't known at compile time</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">FormBuilder:</span>
          <span class="concept-def">Factory to create FormGroups/Arrays/Controls with less boilerplate syntax</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">AbstractControl:</span>
          <span class="concept-def">Base class for FormControl, FormGroup, FormArray; use when type is unknown</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">Validators:</span>
          <span class="concept-def">Functions that check form/field validity (required, email, custom)</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">valueChanges:</span>
          <span class="concept-def">Observable that emits whenever form value changes (synchronously)</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">statusChanges:</span>
          <span class="concept-def">Observable that emits whenever form validation status changes</span>
        </div>
        <div class="concept-item">
          <span class="concept-term">Directives:</span>
          <span class="concept-def">Template connectors - [formControl], formControlName, formGroupName, formArrayName</span>
        </div>
      </div>
    </div>

    <!-- SECTION 3: 30+ QUESTIONS -->
    <div class="section">
      <div class="section-title">Section 3: Questions (Foundational to Architect Level)</div>

      <div class="topic-header">📌 Topic 1: Foundational Understanding (5 Questions)</div>

      <div class="question-card">
        <div><span class="q-number">Q1</span><span class="q-type">ANSWER</span></div>
        <div class="q-title">What makes Reactive Forms "reactive"?</div>
        <div class="q-body">Explain the core difference between Reactive Forms and Template-Driven Forms. Why is the model-driven approach better for complex applications?</div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          Reactive Forms = form structure defined in TypeScript (model), not template. You create FormControl/FormGroup objects, bind them to inputs, and access form state synchronously. Better because: (1) all logic in TypeScript (testable), (2) instant .value access (no async), (3) powerful for complex validation, (4) easier to manage dynamic controls.
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q2</span><span class="q-type">MCQ</span></div>
        <div class="q-title">Are Observable valueChanges emissions async or sync?</div>
        <div class="q-body">When user types in a form field, valueChanges emits:</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> Asynchronously (next JavaScript tick)</div>
          <div class="q-option"><strong>B)</strong> Synchronously (same tick)</div>
          <div class="q-option"><strong>C)</strong> Depends on the browser</div>
          <div class="q-option"><strong>D)</strong> Depends on the validator</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>B - Synchronously.</strong> valueChanges emits in the same JavaScript execution tick. The word "Observable" doesn't mean async. You can subscribe to it and react immediately without waiting for promises.
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q3</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">You need to load user data from API and populate a form. What's the problem with normal patchValue()?</div>
        <div class="q-body">Your form has valueChanges wired to auto-save on every change. When you load user data with patchValue(), it triggers valueChanges, which auto-saves (wrong!). How do you prevent this?</div>
        <div class="scenario-box">
          <strong>❌ Problem (triggers auto-save):</strong>
          <div class="code-block">this.api.getUser(123)
  .subscribe(user =&gt; {
    this.form.patchValue(user);
    // valueChanges fires!
    // Auto-save happens (wrong)
  });
</div>

          <strong>✅ Solution (prevents auto-save):</strong>
          <div class="code-block">this.api.getUser(123)
  .subscribe(user =&gt; {
    this.form.patchValue(user, {
      emitEvent: false
    });
    // valueChanges does NOT fire
    // No unwanted auto-save
  });
</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          Use <strong>emitEvent: false</strong>. Updates form values silently (no valueChanges/statusChanges emission).
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q4</span><span class="q-type">ANSWER</span></div>
        <div class="q-title">What's the difference between touched, dirty, pristine, and valid?</div>
        <div class="q-body">Describe when each property becomes true and what UX problem each solves.</div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          - <strong>touched:</strong> User blurred a field → shows errors only after user leaves field (better UX)
          - <strong>dirty:</strong> User changed the value → shows "unsaved changes" warning
          - <strong>pristine:</strong> Opposite of dirty → disables save button if form unchanged
          - <strong>valid:</strong> All validators pass → enables submit button
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q5</span><span class="q-type">MCQ</span></div>
        <div class="q-title">When should you show validation errors to user?</div>
        <div class="q-body">Choose the best approach:</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> field.invalid (show immediately)</div>
          <div class="q-option"><strong>B)</strong> field.invalid &amp;&amp; field.touched (show after user leaves)</div>
          <div class="q-option"><strong>C)</strong> field.invalid &amp;&amp; field.dirty (show after user types)</div>
          <div class="q-option"><strong>D)</strong> Always show errors on form load</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>B - field.invalid &amp;&amp; field.touched.</strong> Shows errors only after user interacts (better UX). Option C is also valid but less common.
        </div>
      </div>

      <div class="topic-header">📌 Topic 2: FormControl vs FormGroup vs FormArray Decision Tree (6 Questions)</div>

      <div class="question-card">
        <div><span class="q-number">Q6</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">You have a search input field. No related fields. What do you use?</div>
        <div class="q-body">Choose the best structure:</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> FormControl (standalone)</div>
          <div class="q-option"><strong>B)</strong> FormGroup with one field</div>
          <div class="q-option"><strong>C)</strong> FormArray</div>
          <div class="q-option"><strong>D)</strong> FormRecord</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>A - FormControl (standalone).</strong> Single field doesn't need a group. Use [formControl] directive.
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q7</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">User registration form: firstName, lastName, email, password. What structure?</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> Four separate FormControls</div>
          <div class="q-option"><strong>B)</strong> One FormGroup with four FormControls</div>
          <div class="q-option"><strong>C)</strong> FormArray of fields</div>
          <div class="q-option"><strong>D)</strong> FormRecord</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>B - FormGroup with four FormControls.</strong> Related fields → use FormGroup. Get combined validation status. Can call form.value to get all fields at once.
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q8</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">User can add 1-5 phone numbers dynamically (add/remove buttons). What structure?</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> FormGroup</div>
          <div class="q-option"><strong>B)</strong> FormArray</div>
          <div class="q-option"><strong>C)</strong> FormRecord</div>
          <div class="q-option"><strong>D)</strong> Five separate FormControls</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>B - FormArray.</strong> Unknown count at design time → use FormArray. Can push/removeAt at runtime.
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q9</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">API returns feature flags with dynamic keys: {featureA: true, featureB: false, featureC: true}. Structure?</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> FormGroup</div>
          <div class="q-option"><strong>B)</strong> FormArray</div>
          <div class="q-option"><strong>C)</strong> FormRecord</div>
          <div class="q-option"><strong>D)</strong> Just store as object, don't use form</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>C - FormRecord.</strong> Keys aren't known at compile time → FormRecord. All values same type (boolean here).
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q10</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">You have a user profile form with nested address (street, city, zip) inside personal info. How to structure?</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> One flat FormGroup with all fields</div>
          <div class="q-option"><strong>B)</strong> FormGroup with nested FormGroup for address</div>
          <div class="q-option"><strong>C)</strong> FormArray for address fields</div>
          <div class="q-option"><strong>D)</strong> Separate form components</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>B - FormGroup with nested FormGroup for address.</strong> Use formGroupName="address" directive. Allows reusable address sub-form. Access address validity: form.get('address').valid
        </div>
      </div>

      <div class="topic-header">📌 Topic 3: Form Control Binding Directives (6 Questions)</div>

      <div class="question-card">
        <div><span class="q-number">Q11</span><span class="q-type">MCQ</span></div>
        <div class="q-title">For standalone FormControl, which directive?</div>
        <div class="q-body">Example: search = new FormControl('');</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> formControlName="search"</div>
          <div class="q-option"><strong>B)</strong> [formControl]="search"</div>
          <div class="q-option"><strong>C)</strong> [formGroup]="search"</div>
          <div class="q-option"><strong>D)</strong> formArrayName="search"</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>B - [formControl]="search"</strong> Binds directly to the control object.
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q12</span><span class="q-type">MCQ</span></div>
        <div class="q-title">For FormControl inside a FormGroup, which directive?</div>
        <div class="q-body">Example: form.get('email') is inside form = this.fb.group({email: ['']})</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> [formControl]="form.get('email')"</div>
          <div class="q-option"><strong>B)</strong> formControlName="email" (inside [formGroup]="form")</div>
          <div class="q-option"><strong>C)</strong> [formGroup]="form.get('email')"</div>
          <div class="q-option"><strong>D)</strong> @apply formControl</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>B - formControlName="email"</strong> Inside a &lt;form [formGroup]="form"&gt;. Cleaner than A.
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q13</span><span class="q-type">MCQ</span></div>
        <div class="q-title">For nested FormGroup (address inside profile), which directive for address inputs?</div>
        <div class="q-body">Structure: form.get('address') contains street, city fields</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> [formGroup]="form.get('address')"</div>
          <div class="q-option"><strong>B)</strong> formGroupName="address" on wrapper div</div>
          <div class="q-option"><strong>C)</strong> [formControl]="form.get('address.street')"</div>
          <div class="q-option"><strong>D)</strong> formArrayName="address"</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>B - formGroupName="address" on wrapper div.</strong> Then use formControlName="street" inside.
          <div class="code-block">&lt;div formGroupName="address"&gt;
  &lt;input formControlName="street" /&gt;
&lt;/div&gt;</div>
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q14</span><span class="q-type">MCQ</span></div>
        <div class="q-title">For FormArray of phone numbers, which directive?</div>
        <div class="q-body">Structure: phones = this.fb.array([control1, control2])</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> [formArray]="phones"</div>
          <div class="q-option"><strong>B)</strong> formArrayName="phones" + *ngFor on inputs</div>
          <div class="q-option"><strong>C)</strong> formGroupName="phones"</div>
          <div class="q-option"><strong>D)</strong> [formControl]="phones"</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>B - formArrayName="phones" + *ngFor.</strong>
          <div class="code-block">&lt;div formArrayName="phones"&gt;
  &lt;input *ngFor="let p of phones.controls" /&gt;
&lt;/div&gt;</div>
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q15</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">You accidentally use formControlName="email" without [formGroup]="form" wrapper. What happens?</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> Works fine</div>
          <div class="q-option"><strong>B)</strong> Throws error immediately</div>
          <div class="q-option"><strong>C)</strong> Form doesn't bind, no error visible</div>
          <div class="q-option"><strong>D)</strong> Only works in strict mode</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>C - Form doesn't bind, no error visible.</strong> formControlName needs a parent FormGroupDirective context. Missing it = silent failure. Always wrap formControlName inputs in &lt;form [formGroup]&gt;.
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q16</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">You need to access a deeply nested field: form.get('address.street'). Does this work?</div>
        <div class="q-body">Trying: form.get('address.street').value</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> Works with dot notation</div>
          <div class="q-option"><strong>B)</strong> Need form.get('address').get('street')</div>
          <div class="q-option"><strong>C)</strong> Both work</div>
          <div class="q-option"><strong>D)</strong> Must use form.get('address/street')</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>A &amp; C - Both work.</strong> form.get('address.street') works with dot notation. OR form.get('address').get('street'). Dot notation is cleaner.
        </div>
      </div>

      <div class="topic-header">📌 Topic 4: Validation &amp; State Management (7 Questions)</div>

      <div class="question-card">
        <div><span class="q-number">Q17</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">You want to disable the submit button if form is invalid or hasn't changed. Template code?</div>
        <div class="q-body">What conditions disable the button?</div>
        <div class="scenario-box">
          &lt;button [disabled]="???"&gt;Submit&lt;/button&gt;
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>[disabled]="form.invalid || form.pristine"</strong>
          <br>- form.invalid: validation failed
          <br>- form.pristine: user didn't change anything
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q18</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">You mark all fields dirty when user tries to submit invalid form. Code?</div>
        <div class="q-body">This highlights all fields with errors. How do you do it efficiently?</div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <div class="code-block">onSubmit() {
  if (this.form.invalid) {
    this.markAllFieldsDirty();
  }
}

markAllFieldsDirty() {
  // Mark each field with onlySelf: true
  const keys = Object.keys(
    this.form.controls
  );

  keys.forEach(key =&gt; {
    const ctrl = this.form.get(key);
    ctrl.markAsDirty({ onlySelf: true });
  });

  // Parent validates once at end
  this.form.markAsDirty();
}</div>

          <strong>Why onlySelf: true?</strong>
          <ul>
            <li>Without it: parent revalidates 5 times (once per field)</li>
            <li>With it: parent revalidates once at the end</li>
            <li>Saves performance on large forms</li>
          </ul>
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q19</span><span class="q-type">MCQ</span></div>
        <div class="q-title">You need to check if a form control is currently disabled. Which property?</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> field.disabled</div>
          <div class="q-option"><strong>B)</strong> field.inactive</div>
          <div class="q-option"><strong>C)</strong> field.enabled (check if false)</div>
          <div class="q-option"><strong>D)</strong> field.status === 'DISABLED'</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>A - field.disabled</strong> Or check !field.enabled. Disabled fields don't submit values.
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q20</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">Create a custom validator that checks if a number is positive. Code?</div>
        <div class="q-body">Then use it on a FormControl.</div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>

          <strong>Step 1: Create custom validator</strong>
          <div class="code-block">function positiveValidator(
  control: AbstractControl
): ValidationErrors | null {
  const value = control.value;

  if (value &amp;&amp; value &lt;= 0) {
    return { notPositive: true };
  }

  return null;
}</div>

          <strong>Step 2: Use in form</strong>
          <div class="code-block">form = this.fb.group({
  amount: ['', positiveValidator]
});</div>

          <strong>Step 3: Show error in template</strong>
          <div class="code-block">&lt;div *ngIf="
  form.get('amount')
    .hasError('notPositive')
"&gt;
  Must be positive
&lt;/div&gt;</div>
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q21</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">Cross-field validation: confirmPassword must match password. How?</div>
        <div class="q-body">Validator runs on the parent FormGroup, not individual controls.</div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>

          <strong>Step 1: Create group validator</strong>
          <div class="code-block">function passwordMatchValidator(
  group: AbstractControl
): ValidationErrors | null {
  const password = group
    .get('password');

  const confirm = group
    .get('confirmPassword');

  const match = password &amp;&amp; confirm &amp;&amp;
    (password.value ===
     confirm.value);

  if (!match) {
    return { passwordMismatch: true };
  }

  return null;
}</div>

          <strong>Step 2: Add to FormGroup</strong>
          <div class="code-block">form = this.fb.group(
  {
    password: [''],
    confirmPassword: ['']
  },
  {
    validators: passwordMatchValidator
  }
);</div>
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q22</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">You want to enable/disable a field based on another field's value. How?</div>
        <div class="q-body">Example: show "other" field only if user selects "Other" in category dropdown.</div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <div class="code-block">form = this.fb.group({
  category: [''],
  otherCategory: ['']  // disabled by default
});

constructor() {
  // Enable/disable based on category value
  this.form.get('category').valueChanges
    .subscribe(value =&gt; {
      const ctrl = this.form.get('otherCategory');
      if (value === 'other') {
        ctrl.enable();
      } else {
        ctrl.disable();
      }
    });
}</div>
        </div>
      </div>

      <div class="topic-header">📌 Topic 5: Advanced Patterns &amp; Architecture (7 Questions)</div>

      <div class="question-card">
        <div><span class="q-number">Q23</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">You have a reusable address form component that's used in 3 places. How to structure it?</div>
        <div class="q-body">Should it be a separate FormGroup? How to compose?</div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <div class="code-block">// AddressComponent builds its own form
export class AddressComponent {
  @Input() parentForm: FormGroup;
  @Input() fieldName = 'address';

  constructor() {
    // Create sub-form
    this.addressForm = this.fb.group({
      street: [''],
      city: [''],
      zip: ['']
    });
  }

  ngOnInit() {
    // Add to parent
    this.parentForm.addControl(
      this.fieldName,
      this.addressForm
    );
  }
}

// Usage: &lt;app-address [parentForm]="form"&gt;&lt;/app-address&gt;</div>
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q24</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">You need to auto-save form changes to API every 2 seconds. How to implement?</div>
        <div class="q-body">Without sending unnecessary requests for rapid typing.</div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <div class="code-block">constructor(private api: ApiService) {
  this.setupAutoSave();
}

setupAutoSave() {
  this.form.valueChanges
    .pipe(
      // Wait 2 seconds after last change
      debounceTime(2000),

      // Skip if value didn't change
      distinctUntilChanged(),

      // Send to API
      switchMap(value =&gt;
        this.api.saveForm(value)
      )
    )
    .subscribe();
}</div>

          <strong>Why this works:</strong>
          <ul>
            <li>User types rapidly (10 changes/sec)</li>
            <li>debounceTime waits 2 sec after last change</li>
            <li>Only 1 API call instead of 10</li>
            <li>distinctUntilChanged ignores no-op changes</li>
          </ul>
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q25</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">You have a large form with 20 fields. How to organize validation?</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> All validators on each field</div>
          <div class="q-option"><strong>B)</strong> Validators on FormGroup level</div>
          <div class="q-option"><strong>C)</strong> Mix: field validators for field rules, group validators for cross-field</div>
          <div class="q-option"><strong>D)</strong> Validate in component onSubmit only</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>C - Mix both.</strong> Field validators: required, email, min/max (single-field rules). Group validators: cross-field checks (passwords match, date range). Separate concerns.
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q26</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">Form has async validators (checking if email exists). How to handle pending state?</div>
        <div class="q-body">Status can be 'PENDING' while async validator runs.</div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>

          <strong>Setup form with async validator:</strong>
          <div class="code-block">form = this.fb.group({
  email: [
    '',
    // Sync validators
    [Validators.required],

    // Async validators (3rd arg)
    [asyncEmailValidator]
  ]
});</div>

          <strong>In template, show spinner while checking:</strong>
          <div class="code-block">&lt;input formControlName="email" /&gt;

&lt;span *ngIf="email.status === 'PENDING'"&gt;
  ⏳ Checking...
&lt;/span&gt;</div>

          <strong>Disable submit while pending:</strong>
          <div class="code-block">&lt;button [disabled]="
  form.status === 'PENDING' ||
  form.invalid
"&gt;
  Submit
&lt;/button&gt;</div>
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q27</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">You need to dynamically add validators to a field after form creation. How?</div>
        <div class="q-body">Example: "Make email required if user selects 'notify me'"</div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>

          <div class="code-block">setupDynamicValidation() {
  const notifyCtrl = this.form
    .get('notifyMe');

  const emailCtrl = this.form
    .get('email');

  notifyCtrl.valueChanges
    .subscribe(value =&gt; {
      this.updateEmailValidation(
        emailCtrl,
        value
      );
    });
}</div>

          <strong>Add/remove validators based on condition:</strong>
          <div class="code-block">updateEmailValidation(
  ctrl: FormControl,
  notifySelected: boolean
) {
  if (notifySelected) {
    // Add required + email
    ctrl.setValidators([
      Validators.required,
      Validators.email
    ]);
  } else {
    // Remove all validators
    ctrl.clearValidators();
  }

  // Important: recompute validity
  ctrl.updateValueAndValidity();
}</div>
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q28</span><span class="q-type">MCQ</span></div>
        <div class="q-title">When you need a function that works with any control type, what should the parameter type be?</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> FormControl</div>
          <div class="q-option"><strong>B)</strong> FormGroup</div>
          <div class="q-option"><strong>C)</strong> AbstractControl</div>
          <div class="q-option"><strong>D)</strong> any</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>C - AbstractControl.</strong> Base class for FormControl, FormGroup, FormArray. Use when type is unknown.
        </div>
      </div>

      <div class="topic-header">📌 Topic 6: Architecture &amp; Design Scenarios (6 Questions)</div>

      <div class="question-card">
        <div><span class="q-number">Q29</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">You're designing a multi-step registration flow (3 forms across 3 pages). Architecture?</div>
        <div class="q-body">Step 1: Basic info, Step 2: Address, Step 3: Payment. How to manage form state?</div>
        <div class="answer-box">
          <span class="answer-label">Answer (Architect Pattern):</span>

          <strong>Step 1: Service stores all steps</strong>
          <div class="code-block">@Injectable()
export class RegistrationService {
  private formData = new BehaviorSubject({});

  saveStep(step: number, data: any) {
    const current = this.formData.value;
    const updated = {...current, [step]: data};
    this.formData.next(updated);
  }

  getFormData() {
    return this.formData.asObservable();
  }
}</div>

          <strong>Step 2: Each step saves independently</strong>
          <div class="code-block">// In BasicInfoComponent (Step 1)
form = this.fb.group({
  name: [''],
  email: ['']
});

next() {
  this.service.saveStep(1, this.form.value);
  // Navigate to step 2
}</div>

          <strong>Step 3: Final submit combines all</strong>
          <div class="code-block">// On final step
submit() {
  const allData = this.service.formData.value;
  // allData = {1: {...}, 2: {...}, 3: {...}}
  this.api.register(allData).subscribe();
}</div>
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q30</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">Form must be prefilled with data AND have reactive validation. Design approach?</div>
        <div class="q-body">User loads form with existing data, then can edit. How to handle dirty state correctly?</div>
        <div class="answer-box">
          <span class="answer-label">Answer (Architect Pattern):</span>

          <div class="code-block">ngOnInit() {
  // Step 1: Load data from API
  this.api.getUserData(id).subscribe(data =&gt; {
    this.setupForm(data);
  });
}

setupForm(data: any) {
  // Step 2: Fill form without emitting
  this.form.patchValue(data, {
    emitEvent: false
  });

  // Step 3: Mark as pristine (no changes yet)
  this.form.markAsPristine();

  // Step 4: Now subscribe to REAL changes
  this.setupAutoSave();
}

setupAutoSave() {
  this.form.valueChanges
    .pipe(debounceTime(1000))
    .subscribe(value =&gt; {
      this.api.saveForm(value).subscribe();
    });
}</div>

          <strong>Why this order?</strong>
          <ul>
            <li>emitEvent: false = load without triggering save</li>
            <li>markAsPristine() = reset dirty flag</li>
            <li>Subscribe AFTER = only real edits trigger save</li>
          </ul>
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q31</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">You need form that handles 2 use cases: Create (empty) and Edit (prefilled). Same form component?</div>
        <div class="q-options">
          <div class="q-option"><strong>A)</strong> One component with mode flag</div>
          <div class="q-option"><strong>B)</strong> Two separate components</div>
          <div class="q-option"><strong>C)</strong> Dynamic form generation</div>
          <div class="q-option"><strong>D)</strong> Template-driven forms for this case</div>
        </div>
        <div class="answer-box">
          <span class="answer-label">Answer:</span>
          <strong>A - One component with mode flag.</strong> Use @Input mode: 'create' | 'edit'. Conditionally disable fields, prefill data, handle submission differently.
          <div class="code-block">@Input() mode: 'create' | 'edit';
@Input() initialData?: any;

ngOnInit() {
  if (this.mode === 'edit' &amp;&amp; this.initialData) {
    this.form.patchValue(this.initialData,
      {emitEvent: false});
    // Disable some fields in edit mode
    this.form.get('email').disable();
  }
}</div>
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q32</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">Team debate: Use Typed or Untyped Forms? You're the architect. Recommendation?</div>
        <div class="q-body">Team has 4+ years experience, modern Angular version (14+). What's your decision and why?</div>
        <div class="answer-box">
          <span class="answer-label">Answer (Architect Decision):</span>
          <strong>ALWAYS use Typed Forms in new projects.</strong>
          <br>Reasons:
          <ul style="margin-left: 20px; margin-top: 8px;">
            <li>Type safety catches bugs at compile-time, not runtime</li>
            <li>IDE autocomplete on .value works correctly</li>
            <li>No performance penalty</li>
            <li>Migration path exists: can migrate gradually if needed</li>
          </ul>
          Only use Untyped if: (1) migrating massive legacy codebase (cost too high), (2) truly dynamic forms where types impossible to define.
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q33</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">Performance concern: Large form with 50 fields. valueChanges fires 50 times on page load due to data binding. How to optimize?</div>
        <div class="q-body">Users see lag on page load. Solution?</div>
        <div class="answer-box">
          <span class="answer-label">Answer (Architect Pattern):</span>

          <strong>❌ SLOW (fires valueChanges 50 times):</strong>
          <div class="code-block">this.form.patchValue(largeData);
// Lag on page load!
</div>

          <strong>✅ FAST (no emissions on load):</strong>
          <div class="code-block">this.form.patchValue(largeData, {
  emitEvent: false
});
// Instant load, no lag
</div>

          <strong>Then subscribe AFTER:</strong>
          <div class="code-block">this.form.valueChanges
  .pipe(
    debounceTime(1000),
    switchMap(val =&gt; this.api.save(val))
  )
  .subscribe();
// Only real edits trigger save
</div>

          <strong>Key:</strong> Always use <code>emitEvent: false</code> for initial data loads on large forms.
        </div>
      </div>

      <div class="question-card">
        <div><span class="q-number">Q34</span><span class="q-type">SCENARIO</span></div>
        <div class="q-title">Form A (personal info) needs to validate form B (address) before submission. How?</div>
        <div class="q-body">Forms are separate components. Can't merge them.</div>
        <div class="answer-box">
          <span class="answer-label">Answer (Architect Pattern):</span>

          <strong>Step 1: Create coordinator service</strong>
          <div class="code-block">@Injectable()
export class FormCoordinator {
  personalForm = new BehaviorSubject(null);
  addressForm = new BehaviorSubject(null);

  registerForms(
    personal: FormGroup,
    address: FormGroup
  ) {
    this.personalForm.next(personal);
    this.addressForm.next(address);
  }

  canSubmit(): boolean {
    const p = this.personalForm.value;
    const a = this.addressForm.value;
    return p?.valid &amp;&amp; a?.valid;
  }
}</div>

          <strong>Step 2: In PersonalComponent, check both forms</strong>
          <div class="code-block">onSubmit() {
  const valid = this.coordinator.canSubmit();

  if (valid) {
    const allData = {
      personal: this.form.value,
      address: this.coordinator
        .addressForm.value
    };
    this.api.submit(allData).subscribe();
  } else {
    alert('Complete all forms first');
  }
}</div>
        </div>
      </div>

    </div>

    <footer>
      <p>Reactive Forms: Complete Reference for 4+ to 10+ Year Architects</p>
      <p>30+ scenario-based questions covering foundational to advanced patterns</p>
    </footer>
  </div>`;
