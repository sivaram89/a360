import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-guide';
import { QUICK_SUMMARY } from '../_extra-guide';
import { HTML } from './cookbook-guide.content';

/**
 * Angular Directives: Problem-Based Cookbook
 * Ported from directives-comprehensive-guide.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-dir-cookbook-guide',
  imports: [RouterLink],
  templateUrl: './cookbook-guide.html',
  styleUrl: './cookbook-guide.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class DirCookbookGuide implements AfterViewInit {
  readonly base = '/directives';
  readonly crumb = '05 · Directives';
  readonly title = 'Angular Directives: Problem-Based Cookbook';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
    //- our own summary section, dropped in under the doc's header
    const root = this.port.nativeElement;
    const host = root.querySelector('.content') ?? root.querySelector('.container') ?? root;
    const header = host.querySelector(':scope > header, :scope > .header');
    if (header) header.insertAdjacentHTML('afterend', QUICK_SUMMARY);
    else host.insertAdjacentHTML('afterbegin', QUICK_SUMMARY);
  }
}
