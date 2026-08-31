import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-whitespace';
import { HTML } from './whitespace.content';

/**
 * Preserving Whitespaces
 * Ported from preserving-whitespaces.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-tpl-whitespace',
  imports: [RouterLink],
  templateUrl: './whitespace.html',
  styleUrl: './whitespace.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class TplWhitespace implements AfterViewInit {
  readonly base = '/templates';
  readonly crumb = '04 · Templates';
  readonly title = 'Preserving Whitespaces';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
