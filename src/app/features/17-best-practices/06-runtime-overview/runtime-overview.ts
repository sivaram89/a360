import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-perf-runtime';
import { HTML } from './runtime-overview.content';

/**
 * 5.2.1 · Runtime performance — overview
 * Ported from 1 runtime-perf-common.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-bp-runtime-overview',
  imports: [RouterLink],
  templateUrl: './runtime-overview.html',
  styleUrl: './runtime-overview.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class BpRuntimeOverview implements AfterViewInit {
  readonly base = '/best-practices';
  readonly crumb = 'Best practices';
  readonly title = '5.2.1 · Runtime performance — overview';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
