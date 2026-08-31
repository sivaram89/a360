import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-guide';
import { HTML } from './cookbook-guide.content';

/**
 * Angular DI: Problem-Based Cookbook
 * Ported from di-cookbook-guide.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-di-cookbook-guide',
  imports: [RouterLink],
  templateUrl: './cookbook-guide.html',
  styleUrl: './cookbook-guide.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class DiCookbookGuide implements AfterViewInit {
  readonly base = '/services-di';
  readonly crumb = '08 · Services & DI';
  readonly title = 'Angular DI: Problem-Based Cookbook';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
