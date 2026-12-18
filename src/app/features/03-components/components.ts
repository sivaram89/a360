import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Landing page for the Components module.
 * Shows a card per sub-topic (relative routerLinks into the child routes).
 * Each card opens a small, focused page: syntax · how it works · use cases.
 */
@Component({
  selector: 'app-components-home',
  imports: [RouterLink],
  templateUrl: './components.html',
  styleUrl: './components.scss',
})
export class ComponentsHome {
  readonly overview = {
    path: 'overview',
    label: 'Overview — all 14 at once',
    blurb: 'The full interactive rating-card demo covering every concept together.',
  };

  readonly items = [
    { no: '01', path: 'anatomy', label: 'Anatomy of a component', blurb: 'The four parts: decorator, class, template, styles.' },
    { no: '02', path: 'selectors', label: 'Selectors', blurb: 'Element, attribute, and class selectors.' },
    { no: '03', path: 'styling', label: 'Styling', blurb: 'Scoped styles, :host, encapsulation modes.' },
    { no: '04', path: 'inputs', label: 'Accepting data with inputs', blurb: 'input(), required, defaults, transform.' },
    { no: '05', path: 'outputs', label: 'Custom events with outputs', blurb: 'output(), emit, alias, observable interop.' },
    { no: '06', path: 'content-projection', label: 'Content projection', blurb: '<ng-content>, named slots, fallback.' },
    { no: '07', path: 'host-elements', label: 'Host elements', blurb: 'Bind and listen on the component’s own element.' },
    { no: '08', path: 'lifecycle', label: 'Lifecycle', blurb: 'Hooks from onInit to onDestroy + afterRender.' },
    { no: '09', path: 'queries', label: 'Queries (children)', blurb: 'viewChild / contentChild references.' },
    { no: '10', path: 'dom-apis', label: 'Using DOM APIs', blurb: 'ElementRef, Renderer2, afterNextRender.' },
    { no: '11', path: 'inheritance', label: 'Inheritance', blurb: 'Share inputs and logic via a base class.' },
    { no: '12', path: 'programmatic-rendering', label: 'Programmatic rendering', blurb: 'createComponent / NgComponentOutlet.' },
    { no: '13', path: 'advanced-config', label: 'Advanced configuration', blurb: 'OnPush, exportAs, providers, whitespace.' },
    { no: '14', path: 'angular-elements', label: 'Angular elements', blurb: 'Ship a component as a native custom element.' },
    { no: '15', path: 'abstract-class-pattern', label: 'Abstract class pattern', blurb: '12 use cases for an abstract base class — goes deeper than 11 · Inheritance.' },
    { no: '16', path: 'implements-vs-extends', label: 'Implements vs extends', blurb: 'Contract vs shared code: when each fits, with practical examples.' },
  ];
}
