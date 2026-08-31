import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-mindmap';
import { HTML } from './mindmap.content';

/**
 * Angular Concepts Mind-Map
 * Ported from angular-concepts-mindmap.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-tpl-mindmap',
  imports: [RouterLink],
  templateUrl: './mindmap.html',
  styleUrl: './mindmap.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class TplMindmap implements AfterViewInit {
  readonly base = '/templates';
  readonly crumb = '04 · Templates';
  readonly title = 'Angular Concepts Mind-Map';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
