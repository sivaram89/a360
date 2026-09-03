import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-style-guide';
import { HTML } from './style-guide.content';

/**
 * 1 · Style guide
 * Ported from 1. angular-style-guide-summary.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-bp-style-guide',
  imports: [RouterLink],
  templateUrl: './style-guide.html',
  styleUrl: './style-guide.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class BpStyleGuide implements AfterViewInit {
  readonly base = '/best-practices';
  readonly crumb = 'Best practices';
  readonly title = '1 · Style guide';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
