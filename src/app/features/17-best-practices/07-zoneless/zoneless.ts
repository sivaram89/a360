import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-perf-zoneless';
import { HTML } from './zoneless.content';

/**
 * 5.2.2 · Zoneless
 * Ported from 2 runtime-perf-zoneless.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-bp-zoneless',
  imports: [RouterLink],
  templateUrl: './zoneless.html',
  styleUrl: './zoneless.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class BpZoneless implements AfterViewInit {
  readonly base = '/best-practices';
  readonly crumb = 'Best practices';
  readonly title = '5.2.2 · Zoneless';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
