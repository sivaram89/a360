//- Styles lifted verbatim from 1. angular-style-guide-summary.html; injected into each page's shadow root.
export const CSS = `
        :host {
            --bg-primary: #ffffff;
            --bg-secondary: #f5f5f5;
            --bg-code: #f8f8f8;
            --text-primary: #1a1a1a;
            --text-secondary: #666666;
            --border-color: #e0e0e0;
            --accent-primary: #059669;
            --success: #10a937;
            --error: #dc2626;
            --info: #0284c7;
            --code-bg: #f8f8f8;
            --code-text: #1a1a1a;
            --highlight-bg: #d1fae5;
            --highlight-text: #065f46;
        }

        @media (prefers-color-scheme: dark) {
            :host:not([data-theme="light"]) {
                --bg-primary: #1a1a1a;
                --bg-secondary: #2d2d2d;
                --bg-code: #252525;
                --text-primary: #e8e8e8;
                --text-secondary: #b0b0b0;
                --border-color: #404040;
                --accent-primary: #34d399;
                --success: #34d399;
                --error: #f87171;
                --info: #38bdf8;
                --code-bg: #252525;
                --code-text: #e8e8e8;
                --highlight-bg: #064e3b;
                --highlight-text: #6ee7b7;
            }
        }

        :host[data-theme="dark"] {
            --bg-primary: #1a1a1a;
            --bg-secondary: #2d2d2d;
            --bg-code: #252525;
            --text-primary: #e8e8e8;
            --text-secondary: #b0b0b0;
            --border-color: #404040;
            --accent-primary: #34d399;
            --success: #34d399;
            --error: #f87171;
            --info: #38bdf8;
            --code-bg: #252525;
            --code-text: #e8e8e8;
            --highlight-bg: #064e3b;
            --highlight-text: #6ee7b7;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        :host {
            background: var(--bg-primary);
            color: var(--text-primary);
            font-family: 'Geist', -apple-system, sans-serif;
            line-height: 1.6;
            font-size: 15px;
        }

        .container { max-width: 850px; margin: 0 auto; padding: 30px 20px; }

        header {
            margin-bottom: 30px;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 20px;
        }

        h1 { font-size: 1.9em; font-weight: 700; margin-bottom: 6px; }
        .subtitle { color: var(--text-secondary); font-size: 0.95em; }

        h2 {
            font-size: 1.35em;
            font-weight: 700;
            margin-top: 30px;
            margin-bottom: 12px;
            border-left: 4px solid var(--accent-primary);
            padding-left: 12px;
        }

        h3 { font-size: 1.05em; font-weight: 600; margin-top: 15px; margin-bottom: 8px; }

        p { margin-bottom: 10px; }
        ul, ol { margin-left: 20px; margin-bottom: 10px; }
        li { margin-bottom: 5px; }

        code {
            background: var(--code-bg);
            padding: 2px 6px;
            border-radius: 3px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.88em;
            color: var(--accent-primary);
        }

        .code-block {
            background: var(--code-bg);
            border: 1px solid var(--border-color);
            border-radius: 6px;
            padding: 12px;
            margin: 8px 0;
            overflow-x: auto;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.82em;
            line-height: 1.4;
        }

        .code-block code {
            color: var(--code-text);
            background: transparent;
            padding: 0;
            display: block;
            white-space: pre;
        }

        .rule {
            margin: 15px 0;
            padding: 12px 15px;
            background: var(--bg-secondary);
            border-radius: 6px;
            border-left: 4px solid var(--accent-primary);
        }

        .rule-title {
            font-weight: 600;
            font-size: 1em;
            margin-bottom: 6px;
        }

        .grid-2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin: 8px 0;
        }

        @media (max-width: 700px) {
            .grid-2 { grid-template-columns: 1fr; }
        }

        .prefer, .avoid {
            padding: 8px 10px;
            border-radius: 4px;
        }

        .prefer {
            background: var(--bg-primary);
            border: 1px solid var(--success);
        }

        .prefer::before {
            content: "✅ PREFER";
            display: block;
            color: var(--success);
            font-weight: 600;
            font-size: 0.72em;
            margin-bottom: 4px;
        }

        .avoid {
            background: var(--bg-primary);
            border: 1px solid var(--error);
        }

        .avoid::before {
            content: "❌ AVOID";
            display: block;
            color: var(--error);
            font-weight: 600;
            font-size: 0.72em;
            margin-bottom: 4px;
        }

        .why {
            background: var(--highlight-bg);
            color: var(--highlight-text);
            padding: 10px 12px;
            border-radius: 4px;
            margin: 8px 0;
            font-size: 0.9em;
        }

        .why strong { display: block; margin-bottom: 3px; font-size: 0.8em; text-transform: uppercase; }

        .doubt {
            margin: 15px 0;
            padding: 12px 15px;
            background: var(--bg-secondary);
            border-radius: 6px;
            border-left: 4px solid var(--info);
        }

        .doubt-q {
            font-weight: 600;
            margin-bottom: 8px;
            color: var(--info);
        }

        .principle {
            background: var(--highlight-bg);
            color: var(--highlight-text);
            padding: 15px 18px;
            border-radius: 8px;
            margin: 20px 0;
            border: 2px solid var(--accent-primary);
            font-size: 1em;
        }

        .principle strong { display: block; margin-bottom: 5px; }
    `;
