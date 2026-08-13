import { Component, computed, input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

const KEYWORDS = [
  'export', 'import', 'from', 'class', 'extends', 'implements', 'interface', 'type', 'enum',
  'const', 'let', 'var', 'function', 'return', 'new', 'override', 'public', 'private',
  'protected', 'readonly', 'static', 'void', 'string', 'number', 'boolean', 'any', 'unknown',
  'this', 'super', 'null', 'undefined', 'true', 'false', 'if', 'else', 'for', 'while', 'do',
  'switch', 'case', 'break', 'continue', 'of', 'in', 'async', 'await', 'throw', 'try', 'catch',
  'instanceof', 'typeof', 'as',
];

const RE = new RegExp(
  '(&lt;!--[\\s\\S]*?--&gt;)' +                                  // 1 html comment
    '|(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)' +                   // 2 js comment
    "|('(?:[^'\\\\]|\\\\.)*'|\"(?:[^\"\\\\]|\\\\.)*\"|`(?:[^`\\\\]|\\\\.)*`)" + // 3 string
    '|(&lt;\\/?)([A-Za-z][\\w-]*)' +                             // 4 tag-open  5 tag-name
    '|\\b(' + KEYWORDS.join('|') + ')\\b' +                      // 6 keyword
    '|\\b([A-Za-z_$][\\w$]*)(?=\\s*\\()',                        // 7 function call
  'g',
);

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlight(src: string): string {
  return esc(src).replace(RE, (m, htmlC, jsC, str, tagOpen, tagName, kw, fn) => {
    if (htmlC) return `<span class="c">${htmlC}</span>`;
    if (jsC) return `<span class="c">${jsC}</span>`;
    if (str) return `<span class="s">${str}</span>`;
    if (tagName) return `${tagOpen}<span class="t">${tagName}</span>`;
    if (kw) return `<span class="k">${kw}</span>`;
    if (fn) return `<span class="f">${fn}</span>`;
    return m;
  });
}

@Component({
  selector: 'code-block',
  template: `
    <figure class="cb">
      <figcaption class="cb__lang">{{ lang() }}</figcaption>
      <pre class="cb__pre"><code [innerHTML]="html()"></code></pre>
    </figure>
  `,
  styles: [
    `
    :host { display: block; margin: 0.9rem 0; }
    .cb {
      margin: 0;
      background: #fbfbfd;
      border: 1px solid #e7e5ee;
      border-radius: 10px;
      overflow: hidden;
    }
    .cb__lang {
      padding: 0.5rem 0.95rem 0.15rem;
      font-family: system-ui, sans-serif;
      font-size: 0.72rem;
      color: #9299a6;
    }
    .cb__pre {
      margin: 0;
      padding: 0.4rem 0.95rem 0.95rem;
      overflow-x: auto;
    }
    .cb__pre code {
      background: none;
      padding: 0;
      font-family: "Cascadia Code", "Consolas", "SF Mono", ui-monospace, monospace;
      font-size: 0.82rem;
      line-height: 1.65;
      color: #24292f;
      white-space: pre;
    }
    .cb__pre .c { color: #9aa1ad; font-style: italic; }  /* comment */
    .cb__pre .s { color: #16803c; }                       /* string */
    .cb__pre .k { color: #7c3aed; }                       /* keyword */
    .cb__pre .f { color: #2563eb; }                       /* function */
    .cb__pre .t { color: #d1242f; }                       /* html tag */
    `,
  ],
})
export class CodeBlock {
  readonly code = input.required<string>();
  readonly lang = input<string>('ts');

  constructor(private readonly san: DomSanitizer) {}

  readonly html = computed<SafeHtml>(() =>
    this.san.bypassSecurityTrustHtml(highlight(this.code())),
  );
}
