import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-errors';
import { HTML } from './unhandled-errors.content';

/**
 * 4 · Unhandled errors
 * Ported from angular-error-handling-summary.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-bp-unhandled-errors',
  imports: [RouterLink],
  templateUrl: './unhandled-errors.html',
  styleUrl: './unhandled-errors.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class BpUnhandledErrors implements AfterViewInit {
  readonly base = '/best-practices';
  readonly crumb = 'Best practices';
  readonly title = '4 · Unhandled errors';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
