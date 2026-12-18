import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

/**
 * Shows one self-contained reference doc from `public/reference/` inside the app shell.
 *
 * Why an iframe and not the ShadowDom port used by the older pages: these docs carry
 * their own <script> (index, filter, theme, copy buttons). innerHTML never runs scripts,
 * so the doc has to load as a real document to keep working.
 *
 * All four inputs are bound from the route's `data` via withComponentInputBinding(),
 * so one component serves every doc route.
 */
@Component({
  selector: 'app-doc-frame',
  imports: [RouterLink],
  template: `
    <p class="crumb"><a [routerLink]="base()">{{ crumb() }}</a> › {{ title() }}</p>
    <iframe [src]="url()" [title]="title()"></iframe>
  `,
  styles: `
    :host { display: flex; flex-direction: column; height: 100vh; }
    .crumb {
      flex: none;
      margin: 0;
      padding: 0.45rem 1.1rem;
      background: #fff;
      border-bottom: 1px solid #e5e7eb;
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      font-size: 0.78rem;
      color: #4b5563;
    }
    .crumb a { color: #7c3aed; text-decoration: none; font-weight: 600; }
    .crumb a:hover { text-decoration: underline; }
    iframe { flex: 1; width: 100%; border: 0; background: #fff; }
  `,
})
export class DocFrame {
  /** Path under `public/`, e.g. 'reference/typescript/ts-03-functions.html'. */
  readonly src = input.required<string>();
  readonly base = input.required<string>();
  readonly crumb = input.required<string>();
  readonly title = input.required<string>();

  private readonly sanitizer = inject(DomSanitizer);

  //- safe to trust: `src` only ever comes from our own route table, never from user input
  protected readonly url = computed(() => this.sanitizer.bypassSecurityTrustResourceUrl(this.src()));
}
