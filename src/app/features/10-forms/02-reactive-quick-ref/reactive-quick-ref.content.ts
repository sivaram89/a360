//- Markup lifted verbatim from 1.1-reactive-forms-quick-ref.html.
export const HTML = `<div class="container">
  <div class="header">
    <h1>3 Reactive Forms - Quick Reference</h1>
    <p>Model-Driven, Synchronous, Immutable Form Management 📝</p>
  </div>
  <div class="content">

    <!-- SECTION 0: TLDR -->
    <div class="section">
      <div class="tldr">
        <strong>Too Long, Didn't Read</strong>
        Reactive Forms: explicit, model-driven, synchronous. Three building blocks: FormControl (single input), FormGroup (multiple controls), FormArray (dynamic controls). Import ReactiveFormsModule, create form model in component class, bind in template with [formControl], [formGroup], formControlName. Synchronous data flow: changes emit immediately via valueChanges observable. Immutable: new instances on change. FormBuilder simplifies creation. Key operations: setValue (full), patchValue (partial), markAsTouched, markAsDirty.
      </div>
    </div>

    <!-- SECTION 1: CONTENT -->
    <div class="section">
      <div class="section-title">
        <span class="section-num">1</span>Content
      </div>

      <div class="subsection-title">1.1 What is Reactive Forms?</div>
      <div class="intro">
        Reactive Forms = explicit, model-driven approach to form management. You create form controls in the component class (not template). Form model is the source of truth. Synchronous data flow: changes emit immediately via observables. Immutable: each change creates new FormControl instance. Built on RxJS observables for reactivity.
      </div>

      <div class="subsection-title">1.2 Three Core Building Blocks</div>
      <div class="list-item">
        <strong>FormControl:</strong> Manages single input value. <code>new FormControl('initialValue', validators)</code>. Properties: value, status, touched, dirty, errors.
      </div>
      <div class="list-item">
        <strong>FormGroup:</strong> Manages multiple controls as group. <code>new FormGroup({ name: ctrl, email: ctrl })</code>. Aggregates value and status from children. Nested groups possible.
      </div>
      <div class="list-item">
        <strong>FormArray:</strong> Manages dynamic array of controls. <code>new FormArray([ctrl1, ctrl2])</code>. Add/remove controls at runtime. Best for "Add More" patterns. Unnamed controls tracked by index.
      </div>

      <div class="subsection-title">1.3 Key Characteristics</div>
      <div class="list-item"><strong>Model-Driven:</strong> Form model lives in component class, not template. Template just binds to it.</div>
      <div class="list-item"><strong>Synchronous:</strong> Changes emit immediately in same tick. No async boundaries. User types → CVA → FormControl → valueChanges emits instantly.</div>
      <div class="list-item"><strong>Immutable:</strong> Each change creates new FormControl instance (new memory address). Change detection detects instantly via reference comparison.</div>
      <div class="list-item"><strong>Observable-Based:</strong> valueChanges, statusChanges are RxJS observables. Subscribe for reactive updates. Composable with operators (debounceTime, distinctUntilChanged).</div>
      <div class="list-item"><strong>Testable:</strong> Form model is in component class. Test synchronously without fixture.whenStable().</div>

      <div class="subsection-title">1.4 Basic Flow: Create → Bind → Use</div>
      <div class="code-block">// Step 1: Create form model in component
form = new FormGroup({
  name: new FormControl(''),
  email: new FormControl('')
});

// Step 2: Bind in template
<input [formcontrol]="form.get('name')">
OR
<form [formgroup]="form">
  <input formcontrolname="name">
</form>

// Step 3: Use in component
form.value           // { name: 'Alice', email: 'a@b.com' }
form.valid           // true/false based on validators
form.valueChanges    // Observable: subscribe for changes
form.get('name').setValue('Bob')  // Update value</div>
    </div>

    <!-- SECTION 5: CHEATSHEET -->
    <div class="section">
      <div class="section-title">
        <span class="section-num">5</span>CheatSheet
      </div>
      <div class="cheatsheet">
        <div class="cheatsheet-item"><strong>Import:</strong> <code>import { FormControl, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';</code></div>
        <div class="cheatsheet-item"><strong>Import module:</strong> <code>imports: [ReactiveFormsModule]</code> in @Component</div>
        <div class="cheatsheet-item"><strong>Create FormControl:</strong> <code>new FormControl(initialValue, validators)</code></div>
        <div class="cheatsheet-item"><strong>Create FormGroup:</strong> <code>new FormGroup({ fieldName: control })</code></div>
        <div class="cheatsheet-item"><strong>Create FormArray:</strong> <code>new FormArray([control1, control2])</code></div>
        <div class="cheatsheet-item"><strong>Get value:</strong> <code>form.value</code> or <code>form.get('field').value</code></div>
        <div class="cheatsheet-item"><strong>Set value (full):</strong> <code>form.setValue({ name: 'Alice', email: 'a@b.com' })</code> (must match structure)</div>
        <div class="cheatsheet-item"><strong>Set value (partial):</strong> <code>form.patchValue({ name: 'Alice' })</code> (only specified fields)</div>
        <div class="cheatsheet-item"><strong>Bind FormGroup:</strong> <code>[formGroup]="form"</code> on <code>&lt;form&gt;</code></div>
        <div class="cheatsheet-item"><strong>Bind FormControl:</strong> <code>[formControl]="control"</code> or <code>formControlName="fieldName"</code></div>
        <div class="cheatsheet-item"><strong>Subscribe to changes:</strong> <code>form.valueChanges.subscribe(val =&gt; ...)</code></div>
        <div class="cheatsheet-item"><strong>Check status:</strong> <code>form.valid</code>, <code>form.invalid</code>, <code>form.status</code> (VALID/INVALID/PENDING/DISABLED)</div>
        <div class="cheatsheet-item"><strong>Mark state:</strong> <code>form.markAsTouched()</code>, <code>markAsDirty()</code>, <code>markAllAsTouched()</code></div>
        <div class="cheatsheet-item"><strong>Add to FormArray:</strong> <code>formArray.push(new FormControl(''))</code></div>
        <div class="cheatsheet-item"><strong>Remove from FormArray:</strong> <code>formArray.removeAt(index)</code></div>
      </div>
    </div>

    <!-- SECTION 2: DEEP CONCEPTS -->
    <div class="section">
      <div class="section-title">
        <span class="section-num">2</span>Deep Concepts
      </div>

      <div class="subsection-title">2.1 Synchronous vs Asynchronous (Why Reactive is Better)</div>
      <div class="code-block">// REACTIVE (Synchronous)
User types → input event → CVA → FormControl.setValue()
→ NEW FormControl instance created (0x1001 → 0x2002)
→ valueChanges emits IMMEDIATELY in SAME tick
→ Subscribers get new value right away
→ 1 change detection cycle

// TEMPLATE-DRIVEN (Asynchronous)
User types → ngModelChange → Component property mutates (same address)
→ 1st CD cycle misses mutation (same reference)
→ Async task breaks sync flow (setTimeout)
→ 2nd CD cycle catches mutation
→ 2 change detection cycles (slower, harder to test)</div>

      <div class="subsection-title">2.2 Immutability: New Instances on Change</div>
      <div class="code-block">// Reactive: Creates new FormControl instance
let ctrl = new FormControl('Alice');  // Memory: 0x1001
ctrl.setValue('Bob');                 // Creates NEW: 0x2002
// Reference changed: 0x1001 → 0x2002
// Change detection detects instantly (different address)

// Immutability benefit:
// 1. CD detects change via reference comparison (fast)
// 2. No need for extra CD cycle (efficient)
// 3. Subscribers get change immediately (testable)</div>

      <div class="subsection-title">2.3 Observable Streams: valueChanges Pattern</div>
      <div class="code-block">// Every change emits through valueChanges observable
form.valueChanges.subscribe(val =&gt; {
  console.log('Form changed:', val);
});

// Composable with RxJS operators
form.valueChanges
  .pipe(
    debounceTime(500),        // Wait 500ms before emitting
    distinctUntilChanged(),    // Emit only if value changed
    filter(val =&gt; val.name)    // Only if name field exists
  )
  .subscribe(val =&gt; this.autoSave(val));

// statusChanges observable (VALID/INVALID/PENDING/DISABLED)
form.statusChanges.subscribe(status =&gt; {
  console.log('Form status:', status);
});</div>

      <div class="subsection-title">2.4 setValue vs patchValue</div>
      <div class="code-block">// setValue: Full replacement (strict, must match structure)
form.setValue({ name: 'Alice', email: 'a@b.com' });
// Works: matches form structure

form.setValue({ name: 'Alice' });
// ERROR: email is required in structure

// patchValue: Partial update (loose, ignores extra fields)
form.patchValue({ name: 'Alice' });
// Works: only updates name, email unchanged

// Use case:
// - setValue: Backend API response (full data)
// - patchValue: User edits (partial updates)</div>

      <div class="subsection-title">2.5 FormBuilder: Simplifies Form Creation</div>
      <div class="code-block">// Without FormBuilder (verbose)
form = new FormGroup({
  firstName: new FormControl('', Validators.required),
  lastName: new FormControl(''),
  address: new FormGroup({
    street: new FormControl(''),
    city: new FormControl('')
  })
});

// With FormBuilder (concise)
form = this.fb.group({
  firstName: ['', Validators.required],
  lastName: [''],
  address: this.fb.group({
    street: [''],
    city: ['']
  })
});    </div>

    <!-- SECTION 3: CODE EXAMPLES -->
    <div class="section">
      <div class="section-title">
        <span class="section-num">3</span>Code Examples
      </div>

      <div class="collapsible" onclick="toggleCollapsible(event)">
        3.1 Basic FormControl &amp; FormGroup (Click to expand)
        <span>▼</span>
      </div>
      <div class="collapsible-content">
        <div class="code-block">import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-form',
  template: \`
    <form [formgroup]="form">
      <input formcontrolname="name" placeholder="Name">
      <input formcontrolname="email" placeholder="Email">
      <button type="submit" [disabled]="!form.valid">Submit</button>
      <p>Value: {{ form.value | json }}</p>
    </form>
  \`,
  imports: [ReactiveFormsModule]
})
export class ContactFormComponent {
  form = new FormGroup({
    name: new FormControl(''),
    email: new FormControl('')
  });

  onSubmit() {
    console.log('Form value:', this.form.value);
  }
}
      </div>

      <div class="collapsible" onclick="toggleCollapsible(event)">
        3.2 FormArray: Dynamic Forms (Click to expand)
        <span>▼</span>
      </div>
      <div class="collapsible-content">
        <div class="code-block">import { Component } from '@angular/core';
import { FormArray, FormControl, FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-dynamic-form',
  template: \`
    <form [formgroup]="form">
      <div formarrayname="items">
        <div *ngfor="let item of items.controls; let i = index" [formgroupname]="i">
          <input [formcontrol]="item" placeholder="Item {{ i + 1 }}">
          <button type="button" (click)="removeItem(i)">Remove</button>
        </div>
      </div>
      <button type="button" (click)="addItem()">+ Add Item</button>
      <p>Items: {{ items.value | json }}</p>
    </form>
  \`,
  imports: [ReactiveFormsModule]
})
export class DynamicFormComponent {
  form = this.fb.group({
    items: this.fb.array([new FormControl('')])
  });

  get items() {
    return this.form.get('items') as FormArray;
  }

  constructor(private fb: FormBuilder) {}

  addItem() {
    this.items.push(new FormControl(''));
  }

  removeItem(index: number) {
    this.items.removeAt(index);
  }
}
      </div>
    </div>

    <!-- SECTION 4: PROBLEMS & SOLUTIONS -->
    <div class="section">
      <div class="section-title">
        <span class="section-num">4</span>Problems &amp; Solutions
      </div>

      <div class="drill-q">
        <strong>P1: Form changes don't update component property immediately.</strong>
        <div class="drill-ans">
          Reactive Forms are synchronous. If you're seeing delays, you might be checking property instead of form.value. Use <code>form.value</code> or subscribe to <code>form.valueChanges</code>. Don't bind component properties to form; bind form to template.
        </div>
      </div>

      <div class="drill-q">
        <strong>P2: setValue() throws error "value must match structure".</strong>
        <div class="drill-ans">
          setValue is strict. Use patchValue instead if you're updating partial data. Example: <code>form.patchValue({ name: 'Alice' })</code> instead of <code>form.setValue({ name: 'Alice' })</code> if email is missing.
        </div>
      </div>

      <div class="drill-q">
        <strong>P3: FormArray controls not showing in template (structural changes).</strong>
        <div class="drill-ans">
          In zoneless apps, pushing to FormArray doesn't trigger CD. Subscribe to form.valueChanges and call <code>markForCheck()</code>:
          <div class="code-block">constructor() {
  this.form.valueChanges.subscribe(() =&gt; 
    this.cdr.markForCheck()
  );
}</div>
        </div>
      </div>

      <div class="drill-q">
        <strong>P4: Validation not showing until user types.</strong>
        <div class="drill-ans">
          Mark form as touched to show all validation errors: <code>form.markAllAsTouched()</code> on submit. Or use touched state in template: <code>*ngIf="form.get('name')?.touched &amp;&amp; form.get('name')?.errors"</code>
        </div>
      </div>
    </div>

    <!-- SECTION 6: FULL EXAMPLE -->
    <div class="section">
      <div class="section-title">
        <span class="section-num">6</span>Full Example: User Profile Form
      </div>
      <div class="code-block">import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-profile',
  template: \`
    <form [formgroup]="form" (ngsubmit)="onSubmit()">
      <input formcontrolname="name" placeholder="Name">
      <input formcontrolname="email" placeholder="Email">
      
      <button type="submit" [disabled]="!form.valid">Save</button>
      
      <!-- Show validation errors after touched -->
      <div *ngif="form.get('email')?.touched &amp;&amp; form.get('email')?.invalid">
        Email is required and must be valid
      </div>
      
      <!-- Display form state -->
      <p>Status: {{ form.status }}</p>
      <p>Value: {{ form.value | json }}</p>
    </form>
  \`,
  imports: [ReactiveFormsModule]
})
export class UserProfileComponent implements OnInit {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    // Create form model in constructor
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit() {
    // Subscribe to value changes (synchronous observable)
    this.form.valueChanges.subscribe(val =&gt; {
      console.log('Form changed:', val);
    });

    // Load data from backend
    this.loadUserData();
  }

  loadUserData() {
    // Simulate backend API response
    const userData = { name: 'Alice', email: 'alice@example.com' };
    
    // Update form (new instance created, immutable)
    this.form.patchValue(userData);
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Submitting:', this.form.value);
      // POST to API
    }
  }
}

  </div>
</div>

<script>
function toggleCollapsible(e) {
  const collapsible = e.target.closest(".collapsible");
  if (!collapsible) return;

  const content = collapsible.nextElementSibling;
  if (content && content.classList.contains("collapsible-content")) {
    content.classList.toggle("show");
    const arrow = collapsible.querySelector("span");
    if (arrow) arrow.textContent = content.classList.contains("show") ? "▲" : "▼";
  }
}
</script>


</div></div></div></div></div>`;
