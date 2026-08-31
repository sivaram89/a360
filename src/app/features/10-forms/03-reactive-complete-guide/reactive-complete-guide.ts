import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-guide';
import { HTML } from './reactive-complete-guide.content';

/**
 * Reactive Forms: Complete Architect Guide
 * Ported from 2 reactive-forms-complete-guide_3.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-frm-reactive-complete-guide',
  imports: [RouterLink],
  templateUrl: './reactive-complete-guide.html',
  styleUrl: './reactive-complete-guide.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class FrmCompleteGuide implements AfterViewInit {
  readonly base = '/forms';
  readonly crumb = '10 · Forms';
  readonly title = 'Reactive Forms: Complete Architect Guide';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
