import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-overview';
import { HTML } from './overview.content';

/**
 * 1 Forms - Overview
 * Ported from 1-forms-overview.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-frm-overview',
  imports: [RouterLink],
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class FrmOverview implements AfterViewInit {
  readonly base = '/forms';
  readonly crumb = '10 · Forms';
  readonly title = '1 Forms - Overview';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
