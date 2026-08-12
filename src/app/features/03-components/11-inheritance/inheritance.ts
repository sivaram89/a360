import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cmp-inheritance',
  imports: [RouterLink],
  templateUrl: './inheritance.html',
  styleUrl: './inheritance.scss',
})
export class Inheritance {
  /** Pattern 3 — event handlers combine. */
  readonly patEvents = `// Base handles: keydown
// Child handles: click
// Result: Child handles BOTH`;

  /** Pattern 4 — override + super. */
  readonly patLifecycle = `override ngOnInit() {
  super.ngOnInit();  // parent first, then your logic
}`;

  /** Example 1 — inputs & outputs inherited automatically. */
  readonly exInputsBase = `@Component({ template: '' })
export class BaseButton {
  label = input('Click');
  clicked = output<void>();
}`;

  readonly exInputsChild = `@Component({
  selector: 'primary-button',
  template: '<button (click)="clicked.emit()">' +
            '{{ label() }}</button>',
})
export class PrimaryButton extends BaseButton {}`;

  /** Example 2 — services / DI, two ways. */
  readonly exDiProp = `export class Base {
  protected el = inject(ElementRef);
}
// Child inherits el — nothing to do
export class Child extends Base {}`;

  readonly exDiCtor = `export class Base {
  constructor(protected el: ElementRef) {}
}
export class Child extends Base {
  constructor(el: ElementRef) { super(el); }
}`;

  /** Example 3 — event handlers both run. */
  readonly exEvents = `@Component({ template: '' })
export class Base {
  @HostListener('keydown') onKey() { console.log('base keydown'); }
}

@Component({ selector: 'my-cmp', template: '...' })
export class Child extends Base {
  @HostListener('click') onClick() { console.log('child click'); }
}
// -> Child responds to BOTH keydown and click`;

  /** Example 4 — lifecycle override + super. */
  readonly exLifecycle = `export class Base implements OnInit {
  ngOnInit() { console.log('base init'); }
}

export class Child extends Base {
  override ngOnInit() {
    super.ngOnInit();          // run parent's setup first
    console.log('child init'); // then add your own
  }
}
// logs: "base init" then "child init"`;
}
