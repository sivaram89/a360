import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-perf-slow';
import { HTML } from './slow-computation.content';

/**
 * 5.2.3 · Slow computation
 * Ported from 3 runtime-perf-slow-computation.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-bp-slow-computation',
  imports: [RouterLink],
  templateUrl: './slow-computation.html',
  styleUrl: './slow-computation.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class BpSlowComputation implements AfterViewInit {
  readonly base = '/best-practices';
  readonly crumb = 'Best practices';
  readonly title = '5.2.3 · Slow computation';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
