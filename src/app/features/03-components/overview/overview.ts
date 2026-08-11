import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  Directive,
  DoCheck,
  ElementRef,
  Injectable,
  OnChanges,
  OnDestroy,
  OnInit,
  Renderer2,
  SimpleChanges,
  ViewContainerRef,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  computed,
  contentChild,
  contentChildren,
  inject,
  input,
  numberAttribute,
  output,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { outputFromObservable, toObservable } from '@angular/core/rxjs-interop';

/**
 * 03 · Components — ONE holistic task covering all 14 concepts AND their
 * sub-concepts (exhaustive pass). A reusable <app-rating-card> widget.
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
  label(): string {
    return `[${this.kind}] ${this.title()}`;
  }
}

/** The reusable child component — where most concepts live. */
@Component({
  selector: 'app-rating-card', //                         (2) element selector
  exportAs: 'ratingCard', //                              (13) advanced config → template-ref API
  changeDetection: ChangeDetectionStrategy.OnPush, //     (13) advanced config
  encapsulation: ViewEncapsulation.Emulated, //           (3)  scoped styling (default)
  preserveWhitespaces: false, //                          (13) advanced config (default)
  host: {
    //                                                    (7)  host element bindings + listeners
    class: 'rating-card',
    '[class.is-rated]': 'value() > 0',
    '[class.is-hovered]': 'hovered()',
    '[class.is-featured]': 'featured()',
    '[attr.data-kind]': 'kind',
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)',
  },
  template: `
    <header class="rc__head">
      <h3>{{ title() }}@if (featured()) { <span class="rc__flag">★ featured</span> }</h3>
      <ng-content select="[badge]"></ng-content>          <!-- (6) named projection -->
    </header>
    <p class="rc__desc"><ng-content></ng-content></p>      <!-- (6) default projection -->
    <div class="rc__stars">
      @for (s of stars(); track s) {
        <button #star class="rc__star" [class.on]="s <= value()" (click)="setRating(s)">★</button>
      }
    </div>
    <footer class="rc__foot">
      <!-- (6) projection with FALLBACK content (shown when nothing is projected) -->
      <ng-content select="[footer]">— no footer provided (fallback) —</ng-content>
      @if (reviews() > 0) { <span class="rc__reviews"> · {{ reviews() }} reviews</span> }
    </footer>
  `,
  styles: `
    :host { display:block; border:1px solid #e5e7eb; border-radius:12px; padding:1rem; background:#fff; transition:box-shadow .15s, border-color .15s; }
    :host(.is-hovered) { box-shadow:0 6px 18px rgba(124,58,237,.15); }
    :host(.is-rated) { border-color:#c4b5fd; }
    :host(.is-featured) { border-color:#f59e0b; }
    /* (3) :host-context — style based on an ancestor's class/attr */
    :host-context(body) .rc__head h3 { letter-spacing:.1px; }
    .rc__head { display:flex; justify-content:space-between; align-items:center; }
    .rc__head h3 { margin:0; font-size:1rem; }
    .rc__flag { font-size:.68rem; color:#f59e0b; font-weight:700; margin-left:.4rem; }
    .rc__desc { color:#6b7280; font-size:.85rem; margin:.4rem 0 .6rem; }
    .rc__stars { display:flex; gap:.15rem; }
    .rc__star { border:0; background:none; cursor:pointer; font-size:1.5rem; color:#d1d5db; line-height:1; padding:0; }
    .rc__star.on { color:#f59e0b; }
    .rc__foot { margin-top:.5rem; font-size:.75rem; color:#9299a5; }
  `,
})
export class RatingCard
  extends CardBase
  implements
    OnInit,
    OnChanges,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  readonly kind = 'rating'; //                            (11) implement abstract member
  readonly max = input(5); //                             (4)  input WITH a default
  readonly featured = input(false, { transform: booleanAttribute }); // (4) transform (bare attr = true)
  readonly reviews = input(0, { alias: 'reviewCount', transform: numberAttribute }); // (4) alias + transform

  readonly rated = output<number>(); //                   (5)  custom event out
  readonly rateChange = output<number>({ alias: 'ratingChange' }); // (5) aliased output

  readonly value = signal(0);
  readonly hovered = signal(false);
  // (5) outputFromObservable — bridge an RxJS/signal stream to an output.
  readonly hoverOut = outputFromObservable(toObservable(this.hovered));
  readonly stars = computed(() => Array.from({ length: this.max() }, (_, i) => i + 1));

  // (9) QUERIES — view children (rendered by THIS component) …
  readonly starEls = viewChildren<ElementRef<HTMLButtonElement>>('star');
  // … and content children (projected in by the PARENT).
  readonly projectedFooter = contentChild<ElementRef>('fref');
  readonly projectedItems = contentChildren<ElementRef>('fref');

  // (10) DOM APIs — host element + Renderer2.
  private readonly hostEl = inject(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly log = inject(DemoLog);

  // Counters so the "checked every CD" hooks log only once (avoid log spam).
  private seen = { doCheck: false, contentChecked: false, viewChecked: false };

  constructor() {
    super();
    // (8/10) afterNextRender — the modern place to touch the DOM once it exists.
    afterNextRender(() => {
      this.renderer.setAttribute(this.hostEl.nativeElement, 'data-ready', 'true');
      this.log.add(`${this.title()} · afterNextRender — set data-ready via Renderer2`);
    });
  }

  setRating(n: number): void {
    this.value.set(n);
    this.rated.emit(n); //         (5) emit output
    this.rateChange.emit(n); //    (5) emit aliased output
  }

  // (8) LIFECYCLE — full set. Order: changes → init → doCheck → contentInit →
  // contentChecked → viewInit → viewChecked → … → destroy.
  ngOnChanges(_c: SimpleChanges): void {
    this.log.add(`${this.title()} · ngOnChanges`);
  }
  ngOnInit(): void {
    this.log.add(`${this.label()} · ngOnInit`); // uses the INHERITED label()
  }
  ngDoCheck(): void {
    if (!this.seen.doCheck) {
      this.seen.doCheck = true;
      this.log.add(`${this.title()} · ngDoCheck (runs every CD — logged once)`);
    }
  }
  ngAfterContentInit(): void {
    this.log.add(
      `${this.title()} · ngAfterContentInit — projected #fref found: ${this.projectedItems().length}`,
    );
  }
  ngAfterContentChecked(): void {
    if (!this.seen.contentChecked) {
      this.seen.contentChecked = true;
      this.log.add(`${this.title()} · ngAfterContentChecked (logged once)`);
    }
  }
  ngAfterViewInit(): void {
    const width = (this.hostEl.nativeElement as HTMLElement).offsetWidth; // (10) DOM read
    this.log.add(`${this.title()} · ngAfterViewInit — ${this.starEls().length} stars, ${width}px wide`);
  }
  ngAfterViewChecked(): void {
    if (!this.seen.viewChecked) {
      this.seen.viewChecked = true;
      this.log.add(`${this.title()} · ngAfterViewChecked (logged once)`);
    }
  }
  ngOnDestroy(): void {
    this.log.add(`${this.title()} · ngOnDestroy`);
  }
}

@Component({
  selector: 'app-components-overview',
  imports: [RatingCard],
  providers: [DemoLog], //                                share one log with every card
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
})
export class ComponentsOverview {
  readonly log = inject(DemoLog);
  readonly lastRated = signal('—');

  // (12) PROGRAMMATIC RENDERING — a slot to create components into at runtime.
  private readonly slot = viewChild('slot', { read: ViewContainerRef });
  private dynCount = 0;

  onRated(title: string, n: number): void {
    this.lastRated.set(`${title}: ${n}★`);
    this.log.add(`(output) ${title} rated ${n}`);
  }
  onAliasRated(n: number): void {
    this.log.add(`(aliased output "ratingChange") → ${n}`);
  }
  onHover(title: string, h: boolean): void {
    this.log.add(`(outputFromObservable) ${title} hovered=${h}`);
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

  /** The 14 concepts + the exact syntax used in this task (now with sub-concepts). */
  readonly concepts = [
    { no: '01', name: 'Anatomy of a component', note: 'Decorator + class + template + styles.', code: `@Component({ selector, template, styleUrl, imports })\nexport class RatingCard {}` },
    { no: '02', name: 'Selectors', note: 'Element / attribute / class selectors.', code: `selector: 'app-rating-card'\n// also '[appX]' (attr) or '.appX' (class)` },
    { no: '03', name: 'Styling', note: 'Scoped styles; encapsulation modes; :host / :host-context.', code: `encapsulation: ViewEncapsulation.Emulated // None | ShadowDom\n:host(.is-rated) { }\n:host-context(body.dark) { }` },
    { no: '04', name: 'Input properties', note: 'Required, default, alias, transform.', code: `title = input.required<string>();\nfeatured = input(false, { transform: booleanAttribute });\nreviews = input(0, { alias: 'reviewCount', transform: numberAttribute });` },
    { no: '05', name: 'Custom events (outputs)', note: 'emit, alias, and outputFromObservable.', code: `rated = output<number>();\nrateChange = output<number>({ alias: 'ratingChange' });\nhoverOut = outputFromObservable(toObservable(this.hovered));` },
    { no: '06', name: 'Content projection', note: 'Default, named, fallback content, ngProjectAs.', code: `<ng-content></ng-content>\n<ng-content select="[footer]">fallback</ng-content>\n<!-- parent: <div ngProjectAs="[footer]">…</div> -->` },
    { no: '07', name: 'Host element', note: 'Bind/listen on the component’s own element.', code: `host: { '[class.is-rated]': 'value() > 0',\n        '[attr.data-kind]': 'kind',\n        '(mouseenter)': 'hovered.set(true)' }` },
    { no: '08', name: 'Lifecycle', note: 'All hooks + afterNextRender for DOM.', code: `ngOnChanges → ngOnInit → ngDoCheck →\nngAfterContentInit/Checked →\nngAfterViewInit/Checked → ngOnDestroy\nafterNextRender(() => { /* touch DOM */ });` },
    { no: '09', name: 'Queries (children)', note: 'view vs content; single/multiple; read option.', code: `starEls = viewChildren<ElementRef>('star');\nprojectedFooter = contentChild<ElementRef>('fref');\nslot = viewChild('slot', { read: ViewContainerRef });` },
    { no: '10', name: 'DOM APIs', note: 'ElementRef + Renderer2 (SSR-safe).', code: `host = inject(ElementRef);\nrenderer = inject(Renderer2);\nrenderer.setAttribute(host.nativeElement, 'data-ready', 'true');` },
    { no: '11', name: 'Inheritance', note: 'Share inputs/logic via a decorated base.', code: `@Directive() abstract class CardBase { title = input.required(); }\nclass RatingCard extends CardBase { /* super() */ }` },
    { no: '12', name: 'Programmatic rendering', note: 'ViewContainerRef.createComponent / NgComponentOutlet.', code: `ref = slot().createComponent(RatingCard);\nref.setInput('title', x);\n// template alt: <ng-container *ngComponentOutlet="Cmp" />` },
    { no: '13', name: 'Advanced configuration', note: 'OnPush, exportAs, providers/viewProviders, whitespace.', code: `changeDetection: OnPush, exportAs: 'ratingCard',\nproviders: [X], viewProviders: [Y], // Y hidden from projected content\npreserveWhitespaces: false` },
    { no: '14', name: 'Angular elements', note: 'Ship a component as a native custom element.', code: `createCustomElement(RatingCard, { injector });\ncustomElements.define('rating-card', el);` },
  ];

  readonly elementsSnippet = `import { createCustomElement } from '@angular/elements';

const el = createCustomElement(RatingCard, { injector });
customElements.define('rating-card', el);

// Now usable in ANY html, no Angular host needed:
// <rating-card title="Hi"></rating-card>`;
}
