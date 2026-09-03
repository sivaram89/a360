import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-security';
import { HTML } from './security.content';

/**
 * 2 · Security
 * Ported from 2. angular-security-summary_2.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-bp-security',
  imports: [RouterLink],
  templateUrl: './security.html',
  styleUrl: './security.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class BpSecurity implements AfterViewInit {
  readonly base = '/best-practices';
  readonly crumb = 'Best practices';
  readonly title = '2 · Security';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
