import { AfterViewInit, Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CSS } from '../_css-part2';
import { HTML } from './part2-gap-fillers.content';

/**
 * Angular DI: Part 2 — Gap Fillers
 * Ported from di-cookbook-guide-part2.html — markup and styles kept as-is.
 * ShadowDom encapsulation keeps the doc's CSS scoped to this page.
 */
@Component({
  selector: 'app-di-part2-gap-fillers',
  imports: [RouterLink],
  templateUrl: './part2-gap-fillers.html',
  styleUrl: './part2-gap-fillers.scss',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class DiPart2 implements AfterViewInit {
  readonly base = '/services-di';
  readonly crumb = '08 · Services & DI';
  readonly title = 'Angular DI: Part 2 — Gap Fillers';

  @ViewChild('port') private port!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    //- raw innerHTML: local trusted doc, kept byte-for-byte with its own <style>
    this.port.nativeElement.innerHTML = `<style>${CSS}</style>` + HTML;
  }
}
