//- Markup lifted verbatim from 1-forms-overview.html.
export const HTML = `<div class="container">
  <div class="header">
    <h1>1 Forms - Overview</h1>
    <p>Reactive vs Template-Driven + Custom Controls (CVA) 📋</p>
  </div>
  <div class="content">

    <!-- SECTION 0: TLDR -->
    <div class="section">
      <div class="tldr">
        <strong>Too Long, Didn't Read</strong>
        Reactive creates NEW FormControl instances (immutable, 1 CD cycle). Template-Driven mutates same property (mutable, 2 CD cycles). Use Reactive for complex forms; Template-Driven for simple ones.
      </div>
    </div>

    <!-- SECTION 1: CONTENT -->
    <div class="section">
      <div class="section-title">
        <span class="section-num">1</span>Content
      </div>

      <div class="subsection-title">1.1 Overview</div>
      <div class="intro">
        Angular provides two form approaches with shared building blocks (FormControl, FormGroup, FormArray, CVA) but different change detection models.
      </div>

      <div class="subsection-title">1.2 Key Building Blocks</div>
      <div class="list-item"><strong>FormControl:</strong> Single control wrapper. Reactive: immutable (new instance per change). Template-Driven: mutable (same property).</div>
      <div class="list-item"><strong>FormGroup:</strong> Multiple controls as group. Aggregate value/validation status.</div>
      <div class="list-item"><strong>FormArray:</strong> Array of controls. Use for dynamic fields ("Add More").</div>
      <div class="list-item"><strong>ControlValueAccessor (CVA):</strong> Bridge between FormControl and custom DOM. Implement: <code>writeValue()</code>, <code>registerOnChange()</code>, <code>registerOnTouched()</code>, <code>setDisabledState()</code>.</div>

      <div class="subsection-title">1.3 ControlValueAccessor (CVA) - Bridge Custom Components</div>
      <div class="intro">
        CVA bridges custom form components to FormControl/FormGroup. Implement 4 methods to make your component work like native &lt;input&gt;.
      </div>
      <div class="list-item"><strong>Use Cases:</strong> Custom inputs (date picker, color picker, star rating, slider), wrapping third-party libraries (Material, PrimeNG), rich text editors.</div>
      <div class="list-item"><strong>4 CVA Methods:</strong> writeValue() (form → DOM), registerOnChange() (DOM → form), registerOnTouched() (track touched), setDisabledState() (enable/disable).</div>
      <div class="list-item"><strong>Provider Pattern:</strong> <code>providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: CustomComponent }]</code> (use useExisting, NOT useClass).</div>
      <div class="list-item"><strong>Key Pattern:</strong> Call <code>this.onChange(newValue)</code> when user interacts; call <code>this.onTouched()</code> when user leaves component.</div>

      <div class="subsection-title">1.4 Reactive vs Template-Driven</div>
      <table>
        <tbody><tr>
          <th>Aspect</th>
          <th>Reactive</th>
          <th>Template-Driven</th>
        </tr>
        <tr>
          <td><strong>Setup</strong></td>
          <td>Explicit in component class</td>
          <td>Implicit via directives</td>
        </tr>
        <tr>
          <td><strong>Data Model</strong></td>
          <td>Structured (FormGroup)</td>
          <td>Unstructured</td>
        </tr>
        <tr>
          <td><strong>Data Flow</strong></td>
          <td>Synchronous</td>
          <td>Asynchronous (extra CD cycle)</td>
        </tr>
        <tr>
          <td><strong>Validation</strong></td>
          <td>Functions (Validators.*)</td>
          <td>Directives (required, pattern)</td>
        </tr>
        <tr>
          <td><strong>Change Detection</strong></td>
          <td>1 cycle (new reference)</td>
          <td>2 cycles (mutation + async)</td>
        </tr>
        <tr>
          <td><strong>Best For</strong></td>
          <td>Large, complex, dynamic</td>
          <td>Simple forms</td>
        </tr>
      </tbody></table>

    </div>

    <!-- SECTION 5: CHEATSHEET (short) -->
    <div class="section">
      <div class="section-title">
        <span class="section-num">5</span>CheatSheet
      </div>
      <div class="cheatsheet">
        <div class="cheatsheet-item"><strong>FormControl:</strong> <code>new FormControl(val, validators)</code></div>
        <div class="cheatsheet-item"><strong>FormGroup:</strong> <code>new FormGroup({ name: ctrl })</code></div>
        <div class="cheatsheet-item"><strong>FormArray:</strong> <code>new FormArray([ctrl1, ctrl2])</code></div>
        <div class="cheatsheet-item"><strong>Reactive binding:</strong> <code>[formControl]="ctrl"</code> or <code>[formGroup]="form"</code></div>
        <div class="cheatsheet-item"><strong>Template binding:</strong> <code>[(ngModel)]="prop"</code></div>
        <div class="cheatsheet-item"><strong>Get form value (Reactive):</strong> <code>form.value</code> or <code>form.get('field').value</code></div>
        <div class="cheatsheet-item"><strong>Set form value (Reactive):</strong> <code>form.get('field').setValue(val)</code> or <code>form.patchValue({ field: val })</code></div>
        <div class="cheatsheet-item"><strong>Get/Set value (Template-Driven):</strong> <code>this.property</code> directly (e.g., <code>this.user.name = 'Alice'</code>)</div>
        <div class="cheatsheet-item"><strong>CVA:</strong> Provider: <code>provide: NG_VALUE_ACCESSOR, useExisting: ComponentClass</code>. Methods: <code>writeValue(val)</code>, <code>registerOnChange(fn)</code>, <code>registerOnTouched(fn)</code>, <code>setDisabledState(disabled)</code>. Call <code>this.onChange(newVal)</code> and <code>this.onTouched()</code> on user interaction.</div>
      </div>
    </div>

    <!-- SECTION 2: MY DOUBTS (condensed) -->
    <div class="section">
      <div class="section-title">
        <span class="section-num">2</span>My Doubts (Deep Concepts)
      </div>

      <div class="subsection-title">2.1 Mutability Changes Behavior</div>
      <div class="code-block">// Reactive (Immutable)
let ctrl = new FormControl('Alice');  // 0x1001
ctrl.setValue('Bob');                 // 0x2002 (NEW instance)
// CD compares 0x1001 vs 0x2002 → Different → Change detected in 1 cycle

// Template-Driven (Mutable)
let user = { name: 'Alice' };        // 0x3003
user.name = 'Bob';                   // 0x3003 (SAME address, mutated)
// CD compares 0x3003 vs 0x3003 → Same → Not detected in 1st cycle
// Async task triggers 2nd CD → Now detects it</div>

      <div class="subsection-title">2.2 Why Reactive is More Efficient</div>
      <div class="list-item">New instances = new memory addresses = instant reference change detection</div>
      <div class="list-item">1 change detection cycle per update (vs 2 for Template-Driven)</div>
      <div class="list-item">Scales better with many controls or frequent updates</div>

      <div class="subsection-title">2.3 Why Template-Driven Needs Extra CD Cycle</div>
      <div class="list-item">1st CD cycle: Mutated value, same reference → CD misses it</div>
      <div class="list-item">Async task breaks sync flow (setTimeout boundary)</div>
      <div class="list-item">2nd CD cycle: Now detects the mutation</div>

      <div class="subsection-title">2.4 Memory Reference Changes</div>
      <div class="highlight">
        Reactive: Changes memory address (0x1001 → 0x2002). Template-Driven: Same address mutates internally (0x3003 → still 0x3003). Change detection relies on reference comparison; only Reactive detects change in 1 cycle.
      </div>

      <div class="subsection-title">2.5a valueChanges Observable (Reactive Only)</div>
      <div class="list-item"><strong>Synchronous Observable:</strong> <code>form.valueChanges.subscribe(val =&gt; ...)</code> emits instantly</div>
      <div class="list-item"><strong>Use cases:</strong> Auto-save (with debounceTime), cross-field validation, derived data</div>
      <div class="list-item"><strong>Example:</strong> <code>form.valueChanges.pipe(debounceTime(500)).subscribe(v =&gt; save(v))</code></div>

      <div class="subsection-title">2.5b ngModelChange Event (Template-Driven Only)</div>
      <div class="list-item"><strong>Event-driven:</strong> <code>(ngModelChange)="onChange($event)"</code> not composable</div>
      <div class="list-item"><strong>Asynchronous:</strong> Event handler → async task → CD cycle</div>
      <div class="list-item"><strong>Less elegant:</strong> No RxJS operators, harder to reuse logic</div>

      <div class="subsection-title">2.6 Synchronous vs Asynchronous Data Flow (How They Work)</div>

      <div class="highlight" style="background: #c8e6c9; border-left-color: #2e7d32;">
        <strong style="color: #1b5e20;">Reactive Forms → Synchronous Flow</strong>
      </div>
      <div class="code-block">User types in input
→ input event fires
→ ControlValueAccessor calls this.onChange(newValue)
→ FormControl.setValue() executes immediately
→ valueChanges observable emits in SAME tick
→ Subscribers receive new value right away

Direct wire: View ↔ FormControl (no waiting)
Updates: Predictable, instant, no CD dependency</div>

      <div class="highlight" style="background: #ffe0b2; border-left-color: #e65100;">
        <strong style="color: #bf360c;">Template-Driven Forms → Asynchronous Flow</strong>
      </div>
      <div class="code-block">User types in input
→ input event fires
→ NgModel detects change
→ NgModel emits ngModelChange event
→ Component property updates (example: this.user.name = 'Alice')
→ Angular schedules async task (setTimeout)
→ Change Detection runs → NgModel's internal FormControl updates
→ DOM input syncs with FormControl (deferred update)

Indirect link: View → NgModel → Component property → async task → FormControl
Updates: Deferred, dependent on CD cycle, requires fixture.whenStable() in tests</div>

      <div class="list-item">
        <strong>Why Synchronous is Better:</strong> Reactive updates in same tick, predictable, testable synchronously. Template-driven requires async boundaries, feels laggy, harder to test.
      </div>
      <div class="list-item">
        <strong>Why Template-Driven is Async:</strong> NgModel manages FormControl internally. Component property can mutate, so Angular defers sync to catch mutations via async task (extra CD cycle).
      </div>

      <div class="subsection-title">2.7 ControlValueAccessor (CVA) - How Bidirectional Sync Works</div>
      <div class="code-block">// FormControl → Component (programmatic set)
form.get('rating').setValue(4);
→ Calls component's writeValue(4)
→ Component updates UI: this.rating = 4

// Component → FormControl (user interaction)
User clicks 4th star in component
→ Component calls this.onChange(4)
→ FormControl.value becomes 4
→ Form detects change, validation runs

// CVA = bidirectional bridge without manual wiring</div>
      <div class="highlight">
        <strong>Key insight:</strong> CVA uses callbacks (onChange, onTouched) instead of direct property binding. This lets Angular control timing, validation, and form state updates precisely.
      </div>
      <div class="highlight">
        <strong>Critical pattern:</strong> Always use <code>useExisting</code> in provider (reuses same component instance). <code>useClass</code> creates new instance; callbacks break because they reference the old instance.
      </div>
    </div>

    <!-- SECTION 3: MISSING PIECE / CODE SOLVE (collapsible) -->
    <div class="section">
      <div class="section-title">
        <span class="section-num">3</span>Missing Piece - Code Solve
      </div>

      <div class="collapsible" onclick="toggleCollapsible(event)">
        3.1 Quick Code Examples (Click to expand)
        <span>▼</span>
      </div>
      <div class="collapsible-content">
        <div class="code-block">// Subscribe to form changes
form.valueChanges.subscribe(val =&gt; console.log(val));

// Get form value
console.log(form.value);

// Check validity
if (form.valid) submitForm();

// Mark touched (show validation errors)
form.markAllAsTouched();

// Add/remove controls (FormArray)
items.push(new FormControl(''));
items.removeAt(0);</div>
      </div>

      <div class="subsection-title">3.2 Deep Drill Questions</div>

      <div class="drill-q">
        <strong>Q1: Why does Reactive form CD work in 1 cycle?</strong>
        <div class="drill-ans">New FormControl instance = new memory reference. CD compares references; different address = change detected instantly.</div>
      </div>

      <div class="drill-q">
        <strong>Q2: How many CD cycles does Template-Driven need?</strong>
        <div class="drill-ans">TWO. First cycle misses mutation (same reference). Async task breaks sync. Second cycle catches it.</div>
      </div>

      <div class="drill-q">
        <strong>Q3: What does ControlValueAccessor do?</strong>
        <div class="drill-ans">Bridges custom form component to FormControl. Implements writeValue() (DOM ← value), registerOnChange() (DOM → value), registerOnTouched() (track touched), setDisabledState() (enable/disable).</div>
      </div>

      <div class="drill-q">
        <strong>Q4: Is valueChanges synchronous or asynchronous?</strong>
        <div class="drill-ans">SYNCHRONOUS. Observable emits instantly. Different from ngModelChange (event-driven, async).</div>
      </div>

      <div class="drill-q">
        <strong>Q5: When do you choose Reactive over Template-Driven?</strong>
        <div class="drill-ans">Large/complex forms, dynamic fields, cross-field validation, reusable form logic, or performance-critical apps. Use Template-Driven for simple forms only.</div>
      </div>
    </div>

    <!-- SECTION 4: KEY PROBLEMS & SOLUTIONS -->
    <div class="section">
      <div class="section-title">
        <span class="section-num">4</span>Key Problems &amp; Solutions (Cookbook)
      </div>

      <div class="problem-item">
        <strong>P1: Validation errors show immediately on blur, but I want them only after submit.</strong>
        <div class="solution">
          <strong>Reactive Solution:</strong>
          <div class="code-block">submitForm() {
  // Mark all controls as touched to trigger validation display
  Object.keys(this.form.controls).forEach(key =&gt; {
    this.form.get(key)?.markAsTouched();
  });
  if (this.form.valid) {
    this.submitToServer();
  }
}</div>
          In template, show error only if touched:
          <div class="code-block"><input formcontrolname="email">
<div *ngif="email.touched &amp;&amp; email.errors">
  {{ email.errors?.['required'] ? 'Email required' : '' }}
  {{ email.errors?.['email'] ? 'Invalid email' : '' }}
</div></div>
          <strong>Template-Driven Solution:</strong> Use <code>field.touched &amp;&amp; field.errors</code> in template. Errors don't show until user interacts with field.
        </div>
      </div>

      <div class="problem-item">
        <strong>P2: Need to add/remove form fields dynamically (e.g., "Add More Reviewers").</strong>
        <div class="solution">
          <strong>Reactive Solution (FormArray):</strong>
          <div class="code-block">reviewers = this.fb.array([
  this.fb.group({ name: ['', Validators.required] })
]);

addReviewer() {
  this.reviewers.push(
    this.fb.group({ name: ['', Validators.required] })
  );
}

removeReviewer(index: number) {
  this.reviewers.removeAt(index);
}</div>
          In template:
          <div class="code-block"><div formarrayname="reviewers">
  <div *ngfor="let reviewer of reviewers.controls; let i = index" [formgroupname]="i">
    <input formcontrolname="name">
    <button (click)="removeReviewer(i)">Remove</button>
  </div>
</div>
<button (click)="addReviewer()">Add Reviewer</button></div>
          <strong>Template-Driven:</strong> Can't do this cleanly. Would need *ngIf with ngModelGroup for each instance. Reactive is the clear winner.
        </div>
      </div>

      <div class="problem-item">
        <strong>P3: Large form (50+ controls) is slow. Template-Driven + OnPush change detection is not helping.</strong>
        <div class="solution">
          <strong>Root Cause:</strong> Template-Driven needs 2 CD cycles per change (mutation not detected in 1st cycle; async task triggers 2nd). OnPush optimization doesn't help because the 2nd async CD always fires.
          <div class="code-block">// Template-Driven: Always 2 cycles
User types → ngModelChange → Mutate same property (0x3003 still 0x3003)
→ 1st CD misses mutation → Async task → 2nd CD catches it

// OnPush doesn't help; extra CD still happens</div>
          <strong>Solution:</strong> Switch to Reactive Forms. Immutability + 1 CD cycle per change is much faster.
          <div class="code-block">// Reactive: Always 1 cycle
User types → setValue → NEW FormControl instance (0x1001 → 0x2002)
→ 1st CD detects reference change → Done

// Performance gain: 50% fewer CD cycles</div>
          For truly large forms, break into sub-forms (parent-child component structure).
        </div>
      </div>

      <div class="problem-item">
        <strong>P4: Custom input component (star rating, color picker) doesn't work with Reactive Forms.</strong>
        <div class="solution">
          <strong>Problem:</strong> FormControl can't sync with custom component. No bridge between form logic and your component's UI.
          <div class="code-block">// Doesn't work:
<app-star-rating [formcontrol]="rating"></app-star-rating>
// FormControl can't read/write star rating value</div>
          <strong>Solution:</strong> Implement ControlValueAccessor (CVA). It's the bridge protocol that lets Angular treat your component like native &lt;input&gt;.
          <div class="code-block">import { Component, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-star-rating',
  template: \`<div class="stars">
    <span *ngfor="let i of [1,2,3,4,5]" (click)="selectRating(i)" [class.filled]="rating >= i">★</span>
  </div>\`,
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() =&gt; StarRatingComponent)
  }]
})
export class StarRatingComponent implements ControlValueAccessor {
  rating = 0;
  disabled = false;
  onChange = (val: number) =&gt; {};
  onTouched = () =&gt; {};

  // 1. FormControl → Component: Set value programmatically
  writeValue(value: number) {
    this.rating = value || 0;
  }

  // 2. Component → FormControl: Notify form of changes
  registerOnChange(fn: (val: number) =&gt; void) {
    this.onChange = fn;
  }

  // 3. Track touched state (blur/leave)
  registerOnTouched(fn: () =&gt; void) {
    this.onTouched = fn;
  }

  // 4. Handle disable state
  setDisabledState(isDisabled: boolean) {
    this.disabled = isDisabled;
  }

  selectRating(newRating: number) {
    if (this.disabled) return;
    this.rating = newRating;
    this.onChange(newRating);   // Notify form
    this.onTouched();           // Mark touched
  }
}</div>
          Now use it like native input:
          <div class="code-block"><form [formgroup]="form">
  <app-star-rating formcontrolname="rating"></app-star-rating>
  <div *ngif="form.get('rating')?.errors?.['required']">
    Rating required
  </div>
</form></div>
          <strong>Critical Details:</strong>
          <div class="list-item" style="margin-top: 8px; background: none; border: none; padding: 0;">
            • <code>useExisting</code> (reuses component instance) NOT <code>useClass</code> (creates new instance, breaks callbacks)
          </div>
          <div class="list-item" style="margin-top: 8px; background: none; border: none; padding: 0;">
            • Call <code>this.onChange(newValue)</code> on user interaction so form detects change
          </div>
          <div class="list-item" style="margin-top: 8px; background: none; border: none; padding: 0;">
            • Call <code>this.onTouched()</code> when user leaves component (marks FormControl touched)
          </div>
          <div class="list-item" style="margin-top: 8px; background: none; border: none; padding: 0;">
            • Check <code>this.disabled</code> to prevent interaction when FormControl disabled
          </div>
        </div>
      </div>
    </div>

    <!-- SECTION 6: FULL COMPREHENSIVE EXAMPLE -->
    <div class="section">
      <div class="section-title">
        <span class="section-num">6</span>Full Comprehensive Example
      </div>
      <div class="intro">
        Product review form: Reactive FormGroup + FormArray (dynamic reviews) + custom StarRatingComponent (CVA).
      </div>

      <div class="subsection-title">6.1 Component</div>
      <div class="code-block">import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';

@Component({
  selector: 'app-review-form',
  templateUrl: './review-form.html'
})
export class ReviewFormComponent implements OnInit {
  reviewForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.reviewForm = this.fb.group({
      productName: ['', [Validators.required, Validators.minLength(3)]],
      reviews: this.fb.array([this.createReviewControl()])
    });
  }

  ngOnInit() {
    // Synchronous observable (Reactive advantage)
    this.reviewForm.valueChanges
      .pipe(debounceTime(500))
      .subscribe(val =&gt; this.autoSave(val));
  }

  createReviewControl() {
    return this.fb.group({
      title: ['', Validators.required],
      rating: [0, Validators.required],
      comment: ['', Validators.minLength(10)]
    });
  }

  get reviews() {
    return this.reviewForm.get('reviews') as FormArray;
  }

  addReview() {
    this.reviews.push(this.createReviewControl());
  }

  removeReview(i: number) {
    this.reviews.removeAt(i);
  }

  submitForm() {
    if (this.reviewForm.valid) {
      console.log(this.reviewForm.value);
    } else {
      this.reviewForm.markAllAsTouched();
    }
  }

  autoSave(val: any) {
    console.log('Auto-saving:', val);
    // this.api.save(val);
  }
}</div>

      <div class="subsection-title">6.2 Template</div>
      <div class="code-block"><form [formgroup]="reviewForm" (ngsubmit)="submitForm()">
  <label>Product Name:</label>
  <input formcontrolname="productName">

  <div formarrayname="reviews">
    <div *ngfor="let review of reviews.controls; let i = index" [formgroupname]="i">
      <input formcontrolname="title">
      <app-star-rating formcontrolname="rating"></app-star-rating>
      <textarea formcontrolname="comment"></textarea>
      <button type="button" (click)="removeReview(i)">Remove</button>
    </div>
  </div>

  <button type="button" (click)="addReview()">Add Review</button>
  <button type="submit" [disabled]="!reviewForm.valid">Submit</button>
</form></div>

      <div class="subsection-title">6.3 Custom CVA Component</div>
      <div class="code-block">import { Component } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-star-rating',
  template: \`
    <div class="stars">
      <span *ngfor="let i of [1,2,3,4,5]" (click)="setValue(i)" [class.filled]="rating >= i">★</span>
    </div>
  \`,
  styles: [\`.star { cursor: pointer; } .filled { color: gold; }\`],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: StarRatingComponent
  }]
})
export class StarRatingComponent implements ControlValueAccessor {
  rating = 0;
  onChange: (val: number) =&gt; void = () =&gt; {};
  onTouched: () =&gt; void = () =&gt; {};

  // CVA: Write from FormControl to DOM
  writeValue(value: number) {
    this.rating = value || 0;
  }

  // CVA: Register callback for DOM → FormControl
  registerOnChange(fn: (val: number) =&gt; void) {
    this.onChange = fn;
  }

  // CVA: Track touched
  registerOnTouched(fn: () =&gt; void) {
    this.onTouched = fn;
  }

  // CVA: Enable/disable
  setDisabledState(disabled: boolean) {}

  setValue(newRating: number) {
    this.rating = newRating;
    this.onChange(newRating);
    this.onTouched();
  }
}</div>

      <div class="subsection-title">6.4 Key Takeaways</div>
      <div class="list-item">FormArray enables dynamic fields. Template-Driven can't do this.</div>
      <div class="list-item">CVA bridges custom components to FormControl. Reactive-only feature.</div>
      <div class="list-item">valueChanges observable is synchronous (1 CD cycle benefit).</div>
      <div class="list-item">Validation logic in TypeScript, not template. More reusable.</div>
    </div>

  </div>
</div>`;
