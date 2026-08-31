import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-ng-container';
import { HTML } from './ng-container.content';

/**
 * ng-container
 * Ported from ng-container.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-tpl-ng-container',
  imports: [RouterLink],
  templateUrl: './ng-container.html',
  styleUrl: './ng-container.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class TplNgContainer implements AfterViewInit {
  readonly base = '/templates';
  readonly crumb = '04 · Templates';
  readonly title = 'ng-container';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
