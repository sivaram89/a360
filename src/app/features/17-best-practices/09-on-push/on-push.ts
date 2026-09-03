import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-perf-onpush';
import { HTML } from './on-push.content';

/**
 * 5.2.4 · OnPush
 * Ported from 4 runtime-perf-onpush-signals.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-bp-on-push',
  imports: [RouterLink],
  templateUrl: './on-push.html',
  styleUrl: './on-push.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class BpOnPush implements AfterViewInit {
  readonly base = '/best-practices';
  readonly crumb = 'Best practices';
  readonly title = '5.2.4 · OnPush';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
