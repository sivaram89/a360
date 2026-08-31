import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-image-journey';
import { HTML } from './image-journey.content';

/**
 * Image Loading Journey: From Tag to Screen
 * Ported from image-loading-journey.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-dir-image-journey',
  imports: [RouterLink],
  templateUrl: './image-journey.html',
  styleUrl: './image-journey.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class DirImageJourney implements AfterViewInit {
  readonly base = '/directives';
  readonly crumb = '05 · Directives';
  readonly title = 'Image Loading Journey: From Tag to Screen';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
