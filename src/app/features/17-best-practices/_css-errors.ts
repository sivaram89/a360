//- Styles lifted verbatim from angular-error-handling-summary.html; injected into each page's shadow root.
export const CSS = `
        :host {
            --bg-primary: #ffffff;
            --bg-secondary: #f5f5f5;
            --bg-code: #f8f8f8;
            --text-primary: #1a1a1a;
            --text-secondary: #666666;
            --border-color: #e0e0e0;
            --accent-primary: #ea580c;
            --success: #10a937;
            --warning: #d97706;
            --error: #dc2626;
            --info: #0284c7;
            --code-bg: #f8f8f8;
            --code-text: #1a1a1a;
            --highlight-bg: #ffedd5;
            --highlight-text: #9a3412;
        }

        @media (prefers-color-scheme: dark) {
            :host:not([data-theme="light"]) {
                --bg-primary: #1a1a1a;
                --bg-secondary: #2d2d2d;
                --bg-code: #252525;
                --text-primary: #e8e8e8;
                --text-secondary: #b0b0b0;
                --border-color: #404040;
                --accent-primary: #fb923c;
                --success: #34d399;
                --warning: #fbbf24;
                --error: #f87171;
                --info: #38bdf8;
                --code-bg: #252525;
                --code-text: #e8e8e8;
                --highlight-bg: #431407;
                --highlight-text: #fdba74;
            }
        }

        :host[data-theme="dark"] {
            --bg-primary: #1a1a1a;
            --bg-secondary: #2d2d2d;
            --bg-code: #252525;
            --text-primary: #e8e8e8;
            --text-secondary: #b0b0b0;
            --border-color: #404040;
            --accent-primary: #fb923c;
            --success: #34d399;
            --warning: #fbbf24;
            --error: #f87171;
            --info: #38bdf8;
            --code-bg: #252525;
            --code-text: #e8e8e8;
            --highlight-bg: #431407;
            --highlight-text: #fdba74;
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
            margin-bottom: 25px;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 15px;
        }

        h1 { font-size: 1.8em; font-weight: 700; margin-bottom: 5px; }
        .subtitle { color: var(--text-secondary); font-size: 0.95em; }

        h2 {
            font-size: 1.3em;
            font-weight: 700;
            margin-top: 30px;
            margin-bottom: 12px;
            border-left: 4px solid var(--accent-primary);
            padding-left: 12px;
        }

        h3 { font-size: 1.05em; font-weight: 600; margin-top: 18px; margin-bottom: 8px; }

        p { margin-bottom: 8px; }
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
            padding: 10px 12px;
            margin: 8px 0;
            overflow-x: auto;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.85em;
            line-height: 1.5;
        }

        .code-block code {
            color: var(--code-text);
            background: transparent;
            padding: 0;
            display: block;
            white-space: pre;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin: 10px 0;
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            font-size: 0.92em;
        }

        th {
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 8px 10px;
            text-align: left;
            font-weight: 600;
        }

        td {
            border: 1px solid var(--border-color);
            padding: 8px 10px;
            vertical-align: top;
        }

        tr:nth-child(even) { background: var(--bg-primary); }

        .concept {
            margin: 12px 0;
            padding: 12px 15px;
            background: var(--bg-secondary);
            border-radius: 6px;
            border-left: 4px solid var(--accent-primary);
        }

        .grid-2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
            margin: 8px 0;
        }

        @media (max-width: 700px) {
            .grid-2 { grid-template-columns: 1fr; }
        }

        .bad, .good {
            padding: 10px;
            border-radius: 4px;
        }

        .bad {
            background: var(--bg-primary);
            border: 1px solid var(--error);
        }

        .bad::before {
            content: "❌ BAD";
            display: block;
            color: var(--error);
            font-weight: 600;
            font-size: 0.75em;
            margin-bottom: 6px;
        }

        .good {
            background: var(--bg-primary);
            border: 1px solid var(--success);
        }

        .good::before {
            content: "✅ GOOD";
            display: block;
            color: var(--success);
            font-weight: 600;
            font-size: 0.75em;
            margin-bottom: 6px;
        }

        .summary {
            background: var(--highlight-bg);
            color: var(--highlight-text);
            padding: 15px 20px;
            border-radius: 8px;
            margin: 20px 0;
            border: 2px solid var(--accent-primary);
        }

        .summary h3 {
            color: var(--highlight-text);
            margin-top: 0;
            margin-bottom: 10px;
        }

        .action-items {
            background: var(--bg-secondary);
            border-left: 4px solid var(--success);
            padding: 15px 18px;
            margin: 15px 0;
            border-radius: 6px;
        }

        .action-items h3 {
            color: var(--success);
            margin-top: 0;
            margin-bottom: 10px;
            font-size: 1.1em;
        }

        .doubt {
            margin: 12px 0;
            padding: 12px 15px;
            background: var(--bg-secondary);
            border-radius: 6px;
            border-left: 4px solid var(--info);
        }

        .doubt-q {
            font-weight: 600;
            margin-bottom: 6px;
            color: var(--info);
        }

        .qa {
            margin: 15px 0;
            padding: 12px 15px;
            background: var(--bg-secondary);
            border-radius: 6px;
            border-left: 4px solid var(--accent-primary);
        }

        .qa-q {
            font-weight: 600;
            margin-bottom: 6px;
        }

        .problem-tag {
            color: var(--warning);
            font-weight: 600;
            font-size: 0.85em;
            text-transform: uppercase;
            margin-bottom: 4px;
        }

        .solution-tag {
            color: var(--success);
            font-weight: 600;
            font-size: 0.85em;
            text-transform: uppercase;
            margin-top: 8px;
            margin-bottom: 4px;
        }

        .layer-diagram {
            background: var(--bg-code);
            border: 1px solid var(--border-color);
            border-radius: 6px;
            padding: 15px;
            margin: 10px 0;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.85em;
            line-height: 1.6;
            white-space: pre;
            overflow-x: auto;
        }
    `;
