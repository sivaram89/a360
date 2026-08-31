import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-quick-ref';
import { HTML } from './reactive-quick-ref.content';

/**
 * 3 Reactive Forms - Quick Reference
 * Ported from 1.1-reactive-forms-quick-ref.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-frm-reactive-quick-ref',
  imports: [RouterLink],
  templateUrl: './reactive-quick-ref.html',
  styleUrl: './reactive-quick-ref.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class FrmQuickRef implements AfterViewInit {
  readonly base = '/forms';
  readonly crumb = '10 · Forms';
  readonly title = '3 Reactive Forms - Quick Reference';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
