import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-ng-template';
import { HTML } from './ng-template.content';

/**
 * ng-template
 * Ported from ng-template.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-tpl-ng-template',
  imports: [RouterLink],
  templateUrl: './ng-template.html',
  styleUrl: './ng-template.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class TplNgTemplate implements AfterViewInit {
  readonly base = '/templates';
  readonly crumb = '04 · Templates';
  readonly title = 'ng-template';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
