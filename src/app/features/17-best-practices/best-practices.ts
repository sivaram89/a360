import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Landing page for the Best Practices module.
 * One card per section of the source reference docs; the docs stay separate
 * (Section 1, Section 2, ...) instead of being merged into one long page.
 */
@Component({
  selector: 'app-best-practices-home',
  imports: [RouterLink],
  templateUrl: './best-practices.html',
  styleUrl: './best-practices.scss',
})
export class BestPracticesHome {
  readonly groups = [
    {
      title: 'Practices',
      items: [
        { no: '01', path: 'style-guide', label: '1 · Style guide', blurb: 'Small, minimal reference. Only the rules that matter for daily work.' },
        { no: '02', path: 'security', label: '2 · Security', blurb: 'Simple, problem-based summary. XSS attacks, sanitization, CSP, Trusted Types, CSRF, SSRF. Your doubts clarified.' },
        { no: '03', path: 'accessibility', label: '3 · Accessibility', blurb: 'Simple, practical accessibility patterns. Small and focused.' },
        { no: '04', path: 'unhandled-errors', label: '4 · Unhandled errors', blurb: 'Simple, practical error handling. When Angular handles, when you do. ErrorHandler setup, try/catch rules.' },
      ],
    },
    {
      title: '5 · Performance',
      items: [
        { no: '05', path: 'loading-performance', label: '5.1 · Overview & loading performance', blurb: 'Part 1: How quickly your app becomes visible & interactive. LCP, TTFB, bundle size optimization.' },
      ],
    },
    {
      title: '5.2 · Runtime performance',
      items: [
        { no: '06', path: 'runtime-overview', label: '5.2.1 · Runtime performance — overview', blurb: 'Overview + Zone Pollution + Chrome DevTools Profiling. Common summary + architect questions across ALL 5 runtime topics.' },
        { no: '07', path: 'zoneless', label: '5.2.2 · Zoneless', blurb: 'Angular v21+ default. Change detection driven by state, not by "something happened".' },
        { no: '08', path: 'slow-computation', label: '5.2.3 · Slow computation', blurb: 'Sometimes Angular is not the problem. Your code is.' },
        { no: '09', path: 'on-push', label: '5.2.4 · OnPush', blurb: 'The most important runtime performance concept. Multiple angles for deep understanding + tons of Q&A.' },
      ],
    },
  ];
}
