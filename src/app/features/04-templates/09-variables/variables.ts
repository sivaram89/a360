import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-variables';
import { HTML } from './variables.content';

/**
 * Variables in Templates
 * Ported from variables-in-templates.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-tpl-variables',
  imports: [RouterLink],
  templateUrl: './variables.html',
  styleUrl: './variables.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class TplVariables implements AfterViewInit {
  readonly base = '/templates';
  readonly crumb = '04 · Templates';
  readonly title = 'Variables in Templates';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
