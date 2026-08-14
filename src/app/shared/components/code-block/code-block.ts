import { Component, computed, input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

const KEYWORDS = [
  'export', 'import', 'from', 'class', 'extends', 'implements', 'interface', 'type', 'enum',
  'const', 'let', 'var', 'function', 'return', 'new', 'override', 'public', 'private',
  'protected', 'readonly', 'static',
  'this', 'super', 'null', 'undefined', 'true', 'false', 'if', 'else', 'for', 'while', 'do',
  'switch', 'case', 'break', 'continue', 'of', 'in', 'async', 'await', 'throw', 'try', 'catch',
  'instanceof', 'typeof', 'as',
];

const RE = new RegExp(
  '(&lt;!--[\\s\\S]*?--&gt;)' +                                  // 1 html comment
    '|(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)' +                   // 2 js comment
    "|('(?:[^'\\\\]|\\\\.)*'|\"(?:[^\"\\\\]|\\\\.)*\"|`(?:[^`\\\\]|\\\\.)*`)" + // 3 string
    '|(@[A-Za-z_]\\w*)' +                                         // 4 decorator
    '|(&lt;\\/?)([A-Za-z][\\w-]*)' +                             // 5 tag-open  6 tag-name
    '|\\b(' + KEYWORDS.join('|') + ')\\b' +                      // 7 keyword
    '|\\b(\\d[\\d_]*(?:\\.\\d+)?)\\b' +                          // 8 number
    '|\\b([A-Z][A-Za-z0-9_$]*)\\b' +                            // 9 type (PascalCase)
    '|\\b([A-Za-z_$][\\w$]*)(?=\\s*\\()',                        // 10 function call
  'g',
);

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlight(src: string): string {
  return esc(src).replace(RE, (m, htmlC, jsC, str, dec, tagOpen, tagName, kw, num, type, fn) => {
    if (htmlC) return `<span class="c">${htmlC}</span>`;
    if (jsC) return `<span class="c">${jsC}</span>`;
    if (str) return `<span class="s">${str}</span>`;
    if (dec) return `<span class="d">${dec}</span>`;
    if (tagName) return `${tagOpen}<span class="t">${tagName}</span>`;
    if (kw) return `<span class="k">${kw}</span>`;
    if (num) return `<span class="n">${num}</span>`;
    if (type) return `<span class="y">${type}</span>`;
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
    :host { display: block; margin: 0.55rem 0; }
    .cb {
      margin: 0;
      background: #fafafa;
      border: 1px solid #ececec;
      border-radius: 8px;
      overflow: hidden;
    }
    .cb__lang {
      padding: 0.5rem 0.85rem 0;
      font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
      font-size: 0.72rem;
      color: #9a9ea6;
    }
    .cb__pre {
      margin: 0;
      padding: 0.4rem 0.85rem 0.7rem;
      overflow-x: auto;
    }
    .cb__pre code {
      background: none;
      padding: 0;
      font-family: "SF Mono", "Cascadia Code", "Consolas", ui-monospace, monospace;
      font-size: 0.76rem;
      line-height: 1.55;
      color: #383a42;
      white-space: pre;
    }
    .cb__pre .c { color: #7a8089; background: #eceef2; border-radius: 3px; padding: 0 0.28rem; } /* comment */
    .cb__pre .s { color: #50a14f; }                       /* string    */
    .cb__pre .k { color: #8250df; }                       /* keyword   */
    .cb__pre .f { color: #4078f2; }                       /* function  */
    .cb__pre .d { color: #4078f2; }                       /* decorator */
    .cb__pre .y { color: #c18401; }                       /* type/class*/
    .cb__pre .n { color: #986801; }                       /* number    */
    .cb__pre .t { color: #e45649; }                       /* html tag  */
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
