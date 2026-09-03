import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-perf-loading';
import { HTML } from './loading-performance.content';

/**
 * 5.1 · Overview & loading performance
 * Ported from 1a angular-loading-performance.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-bp-loading-performance',
  imports: [RouterLink],
  templateUrl: './loading-performance.html',
  styleUrl: './loading-performance.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class BpLoadingPerformance implements AfterViewInit {
  readonly base = '/best-practices';
  readonly crumb = 'Best practices';
  readonly title = '5.1 · Overview & loading performance';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
