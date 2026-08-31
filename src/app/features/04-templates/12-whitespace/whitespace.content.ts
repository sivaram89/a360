//- Markup lifted verbatim from preserving-whitespaces.html.
export const HTML = `<div class="container">
  <div class="header">
    <h1>Preserving Whitespaces</h1>
    <p>Control whitespace handling in templates ⎵</p>
  </div>
  <div class="content">

    <div class="intro">
      By default, Angular strips unnecessary whitespace in templates to reduce DOM nodes and improve performance. Use <span style="background: #2d2d2d; color: #f8f8f2; padding: 2px 4px; border-radius: 2px; font-family: monospace; font-size: 11px;">preserveWhitespaces: true</span> or <span style="background: #2d2d2d; color: #f8f8f2; padding: 2px 4px; border-radius: 2px; font-family: monospace; font-size: 11px;">&amp;ngsp;</span> to preserve spaces.
    </div>

    <div class="section">
      <h2 class="section-title">Key Syntax</h2>
      <div class="code">preserveWhitespaces: true</div>
    </div>

    <div class="section">
      <h2 class="section-title">Options</h2>
      <div class="list-item">
        <strong>Option 1:</strong> Set <span style="background: #2d2d2d; color: #f8f8f2; padding: 2px 4px; border-radius: 2px; font-family: monospace; font-size: 11px;">preserveWhitespaces: true</span> in @Component metadata to keep all whitespace.
      </div>
      <div class="code">@Component({
  preserveWhitespaces: true,
  template: \`...\`
})</div>
      <div class="list-item">
        <strong>Option 2:</strong> Use <span style="background: #2d2d2d; color: #f8f8f2; padding: 2px 4px; border-radius: 2px; font-family: monospace; font-size: 11px;">&amp;ngsp;</span> entity to insert a preserved space in specific places.
      </div>
      <div class="code">&lt;p&gt;Hello&amp;ngsp;&amp;ngsp;world&lt;/p&gt;</div>
    </div>

  </div>
</div>`;
