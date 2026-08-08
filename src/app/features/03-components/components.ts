import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  Directive,
  ElementRef,
  Injectable,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  ViewContainerRef,
  ViewEncapsulation,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';

/**
 * 03 · Components — ONE holistic task covering all 14 concepts.
 *
 * A reusable <app-rating-card> widget. The card and the page below it exercise:
 * anatomy, selectors, styling, inputs, outputs, projection, host element,
 * lifecycle, queries, DOM APIs, inheritance, programmatic rendering, advanced
 * config, and (as a note) Angular elements.
 */

/** Tiny signal-based log shared by the page and every card (provided at page level). */
@Injectable()
export class DemoLog {
  readonly lines = signal<string[]>([]);
  add(msg: string): void {
    this.lines.update((l) => [...l, msg]);
  }
  clear(): void {
    this.lines.set([]);
  }
}

/** (11) INHERITANCE — a decorated abstract base that subclasses extend. */
@Directive()
export abstract class CardBase {
  /** (4) INPUT declared on the base and inherited by subclasses. */
  readonly title = input.required<string>();
  abstract readonly kind: string;
  /** Shared behaviour reused by every card via inheritance. */
  label(): string {
    return `[${this.kind}] ${this.title()}`;
  }
}

/** The reusable child component — where most concepts live. */
@Component({
  selector: 'app-rating-card', //                         (2) element selector
  exportAs: 'ratingCard', //                              (13) advanced config → template-ref API
  changeDetection: ChangeDetectionStrategy.OnPush, //     (13) advanced config
  encapsulation: ViewEncapsulation.Emulated, //           (3)  scoped styling
  host: {
    //                                                    (7)  host element bindings + listeners
    class: 'rating-card',
    '[class.is-rated]': 'value() > 0',
    '[class.is-hovered]': 'hovered()',
    '[attr.data-kind]': 'kind',
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)',
  },
  template: `
    <header class="rc__head">
      <h3>{{ title() }}</h3>
      <ng-content select="[badge]"></ng-content>        <!-- (6) named projection -->
    </header>
    <p class="rc__desc"><ng-content></ng-content></p>    <!-- (6) default projection -->
    <div class="rc__stars">
      @for (s of stars(); track s) {
        <button #star class="rc__star" [class.on]="s <= value()" (click)="setRating(s)">★</button>
      }
    </div>
    <footer class="rc__foot"><ng-content select="[footer]"></ng-content></footer>
  `,
  styles: `
    :host { display:block; border:1px solid #e5e7eb; border-radius:12px; padding:1rem; background:#fff; transition:box-shadow .15s, border-color .15s; }
    :host(.is-hovered) { box-shadow:0 6px 18px rgba(124,58,237,.15); }
    :host(.is-rated) { border-color:#c4b5fd; }
    .rc__head { display:flex; justify-content:space-between; align-items:center; }
    .rc__head h3 { margin:0; font-size:1rem; }
    .rc__desc { color:#6b7280; font-size:.85rem; margin:.4rem 0 .6rem; }
    .rc__stars { display:flex; gap:.15rem; }
    .rc__star { border:0; background:none; cursor:pointer; font-size:1.5rem; color:#d1d5db; line-height:1; padding:0; }
    .rc__star.on { color:#f59e0b; }
    .rc__foot { margin-top:.5rem; font-size:.75rem; color:#9299a5; }
  `,
})
export class RatingCard
  extends CardBase
  implements OnInit, OnChanges, AfterViewInit, OnDestroy
{
  readonly kind = 'rating'; //                            (11) implement abstract member
  readonly max = input(5); //                             (4)  input WITH a default
  readonly rated = output<number>(); //                   (5)  custom event out
  readonly value = signal(0);
  readonly hovered = signal(false);
  readonly stars = computed(() => Array.from({ length: this.max() }, (_, i) => i + 1));

  // (9) QUERIES — reference the star buttons rendered in the view.
  readonly starEls = viewChildren<ElementRef<HTMLButtonElement>>('star');

  // (10) DOM APIs — the component's own host element.
  private readonly hostEl = inject(ElementRef);
  private readonly log = inject(DemoLog);

  setRating(n: number): void {
    this.value.set(n);
    this.rated.emit(n); //                                (5) emit the output
  }

  // (8) LIFECYCLE hooks — order: onChanges → onInit → afterViewInit → onDestroy.
  ngOnChanges(_c: SimpleChanges): void {
    this.log.add(`${this.title()} · ngOnChanges`);
  }
  ngOnInit(): void {
    this.log.add(`${this.label()} · ngOnInit`); // uses the INHERITED label()
  }
  ngAfterViewInit(): void {
    const width = (this.hostEl.nativeElement as HTMLElement).offsetWidth; // (10) DOM read
    this.log.add(`${this.title()} · ngAfterViewInit — ${this.starEls().length} stars, ${width}px wide`);
  }
  ngOnDestroy(): void {
    this.log.add(`${this.title()} · ngOnDestroy`);
  }
}

@Component({
  selector: 'app-components-page',
  imports: [RatingCard],
  providers: [DemoLog], //                                share one log with every card
  templateUrl: './components.html',
  styleUrl: './components.scss',
})
export class Components {
  readonly log = inject(DemoLog);
  readonly lastRated = signal('—');

  // (12) PROGRAMMATIC RENDERING — a slot to create components into at runtime.
  private readonly slot = viewChild('slot', { read: ViewContainerRef });
  private dynCount = 0;

  onRated(title: string, n: number): void {
    this.lastRated.set(`${title}: ${n}★`);
    this.log.add(`(output) ${title} rated ${n}`);
  }

  addDynamic(): void {
    const ref = this.slot()?.createComponent(RatingCard); // (12) create at runtime
    if (ref) {
      this.dynCount++;
      ref.setInput('title', `Dynamic #${this.dynCount}`); // set inputs programmatically
      ref.setInput('max', 5);
    }
  }
  clearDynamic(): void {
    this.slot()?.clear();
  }

  /** The 14 concepts + the exact syntax used in this task. */
  readonly concepts = [
    { no: '01', name: 'Anatomy of a component', note: 'Decorator + class + template + styles.', code: `@Component({ selector, template, styleUrl })\nexport class RatingCard {}` },
    { no: '02', name: 'Selectors', note: 'How Angular finds where to render it.', code: `selector: 'app-rating-card'\n// also '[attr]' or '.class' selectors` },
    { no: '03', name: 'Styling', note: 'Styles are scoped; :host targets the element.', code: `encapsulation: ViewEncapsulation.Emulated\nstyles: ':host{ } :host(.is-rated){ }'` },
    { no: '04', name: 'Input properties', note: 'Data in — required or with a default.', code: `title = input.required<string>();\nmax = input(5);` },
    { no: '05', name: 'Custom events (outputs)', note: 'Data out — the parent listens.', code: `rated = output<number>();\nthis.rated.emit(n);` },
    { no: '06', name: 'Content projection', note: 'Slots for caller-supplied markup.', code: `<ng-content></ng-content>\n<ng-content select="[footer]"></ng-content>` },
    { no: '07', name: 'Host element', note: 'Bind/listen on the component’s own element.', code: `host: { '[class.is-rated]': 'value() > 0',\n        '(mouseenter)': 'hovered.set(true)' }` },
    { no: '08', name: 'Lifecycle', note: 'Hooks: onChanges → onInit → afterViewInit → onDestroy.', code: `ngOnInit() {}\nngAfterViewInit() {}\nngOnDestroy() {}` },
    { no: '09', name: 'Queries (children)', note: 'Reference elements/components in the view.', code: `starEls = viewChildren<ElementRef>('star');\n// viewChild / contentChild too` },
    { no: '10', name: 'DOM APIs', note: 'Read/measure the real DOM after view init.', code: `host = inject(ElementRef);\nhost.nativeElement.offsetWidth;` },
    { no: '11', name: 'Inheritance', note: 'Share inputs/logic via a decorated base.', code: `@Directive() abstract class CardBase {}\nclass RatingCard extends CardBase {}` },
    { no: '12', name: 'Programmatic rendering', note: 'Create components at runtime.', code: `slot().createComponent(RatingCard);\nref.setInput('title', x); // or NgComponentOutlet` },
    { no: '13', name: 'Advanced configuration', note: 'Tune CD, export name, providers, encapsulation.', code: `changeDetection: OnPush,\nexportAs: 'ratingCard', providers: [...]` },
    { no: '14', name: 'Angular elements', note: 'Ship a component as a native custom element.', code: `createCustomElement(RatingCard, { injector });\ncustomElements.define('rating-card', el);` },
  ];

  readonly elementsSnippet = `import { createCustomElement } from '@angular/elements';

const el = createCustomElement(RatingCard, { injector });
customElements.define('rating-card', el);

// Now usable in ANY html, no Angular host needed:
// <rating-card title="Hi"></rating-card>`;
}
