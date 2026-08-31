import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-expression-syntax';
import { HTML } from './expression-syntax.content';

/**
 * Expression Syntax
 * Ported from expression-syntax.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-tpl-expression-syntax',
  imports: [RouterLink],
  templateUrl: './expression-syntax.html',
  styleUrl: './expression-syntax.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class TplExpressionSyntax implements AfterViewInit {
  readonly base = '/templates';
  readonly crumb = '04 · Templates';
  readonly title = 'Expression Syntax';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
