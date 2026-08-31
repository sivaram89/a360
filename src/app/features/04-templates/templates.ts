import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Landing page for the Templates module.
 * A card per sub-topic. Built topics link into the child routes;
 * not-yet-built ones render as disabled "soon" cards so the roadmap is visible.
 */
@Component({
  selector: 'app-templates-home',
  imports: [RouterLink],
  templateUrl: './templates.html',
  styleUrl: './templates.scss',
})
export class TemplatesHome {
  readonly items = [
    { no: '01', path: 'binding', label: 'Binding dynamic text, properties & attributes', blurb: 'Interpolation, [property], [attr.x], class & style bindings, ARIA.', done: true },
    { no: '02', path: 'event-listeners', label: 'Adding event listeners', blurb: '(click), $event, key modifiers, preventDefault, custom event plugins.', done: true },
    { no: '03', path: 'two-way', label: 'Two-way binding', blurb: '[(x)] banana-in-a-box with model() and [(ngModel)].', done: true },
    { no: '04', path: 'control-flow', label: 'Control flow', blurb: '@if / @else, @for + track, @switch, @empty.', done: true },
    { no: '05', path: '/pipes', label: 'Pipes', blurb: 'Transform values in templates: | date, | currency, custom.', done: true },
    { no: '06', path: 'ng-content', label: 'Slotting child content with ng-content', blurb: 'Content projection, named slots, fallback content.', done: true },
    { no: '07', path: 'ng-template', label: 'Create template fragments with ng-template', blurb: 'Declare reusable fragments; render with outlets.', done: true },
    { no: '08', path: 'ng-container', label: 'Grouping elements with ng-container', blurb: 'A logical wrapper that renders no DOM element.', done: true },
    { no: '09', path: 'variables', label: 'Variables in templates', blurb: '@let local variables and template reference variables.', done: true },
    { no: '10', path: 'defer', label: 'Deferred loading with @defer', blurb: 'Lazy-load sections with triggers & placeholders.', done: true },
    { no: '11', path: 'expression-syntax', label: 'Expression syntax', blurb: 'What expressions may (and may not) do; statements.', done: true },
    { no: '12', path: 'whitespace', label: 'Whitespace in templates', blurb: 'How Angular collapses whitespace; preserveWhitespaces.', done: true },
    { no: '13', path: 'mindmap', label: 'Angular concepts mind-map', blurb: 'Differentiate the patterns and pick the right one.', done: true },
  ];
}
