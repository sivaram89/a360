import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-accessibility';
import { HTML } from './accessibility.content';

/**
 * 3 · Accessibility
 * Ported from 3 angular-accessibility-summary.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-bp-accessibility',
  imports: [RouterLink],
  templateUrl: './accessibility.html',
  styleUrl: './accessibility.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class BpAccessibility implements AfterViewInit {
  readonly base = '/best-practices';
  readonly crumb = 'Best practices';
  readonly title = '3 · Accessibility';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
