//- Styles lifted verbatim from 2. angular-security-summary_2.html; injected into each page's shadow root.
export const CSS = `
        :host {
            --bg-primary: #ffffff;
            --bg-secondary: #f5f5f5;
            --bg-code: #f8f8f8;
            --text-primary: #1a1a1a;
            --text-secondary: #666666;
            --border-color: #e0e0e0;
            --accent-primary: #dc2626;
            --success: #10a937;
            --warning: #d97706;
            --error: #dc2626;
            --info: #0284c7;
            --code-bg: #f8f8f8;
            --code-text: #1a1a1a;
            --highlight-bg: #fef2f2;
            --highlight-text: #991b1b;
        }

        @media (prefers-color-scheme: dark) {
            :host:not([data-theme="light"]) {
                --bg-primary: #1a1a1a;
                --bg-secondary: #2d2d2d;
                --bg-code: #252525;
                --text-primary: #e8e8e8;
                --text-secondary: #b0b0b0;
                --border-color: #404040;
                --accent-primary: #f87171;
                --success: #34d399;
                --warning: #fbbf24;
                --error: #f87171;
                --info: #38bdf8;
                --code-bg: #252525;
                --code-text: #e8e8e8;
                --highlight-bg: #450a0a;
                --highlight-text: #fca5a5;
            }
        }

        :host[data-theme="dark"] {
            --bg-primary: #1a1a1a;
            --bg-secondary: #2d2d2d;
            --bg-code: #252525;
            --text-primary: #e8e8e8;
            --text-secondary: #b0b0b0;
            --border-color: #404040;
            --accent-primary: #f87171;
            --success: #34d399;
            --warning: #fbbf24;
            --error: #f87171;
            --info: #38bdf8;
            --code-bg: #252525;
            --code-text: #e8e8e8;
            --highlight-bg: #450a0a;
            --highlight-text: #fca5a5;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        :host {
            background: var(--bg-primary);
            color: var(--text-primary);
            font-family: 'Geist', -apple-system, sans-serif;
            line-height: 1.6;
            font-size: 15px;
        }

        .container { max-width: 900px; margin: 0 auto; padding: 30px 20px; }

        header {
            margin-bottom: 30px;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 20px;
        }

        h1 { font-size: 1.9em; font-weight: 700; margin-bottom: 6px; }
        .subtitle { color: var(--text-secondary); font-size: 0.95em; }

        h2 {
            font-size: 1.4em;
            font-weight: 700;
            margin-top: 35px;
            margin-bottom: 15px;
            border-left: 4px solid var(--accent-primary);
            padding-left: 12px;
        }

        h3 { font-size: 1.1em; font-weight: 600; margin-top: 20px; margin-bottom: 10px; }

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
            margin: 10px 0;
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
            margin: 12px 0;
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
            margin: 15px 0;
            padding: 12px 15px;
            background: var(--bg-secondary);
            border-radius: 6px;
            border-left: 4px solid var(--accent-primary);
        }

        .concept-title {
            font-weight: 600;
            font-size: 1em;
            margin-bottom: 8px;
        }

        .grid-2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin: 10px 0;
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
            content: "❌ DANGEROUS";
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
            content: "✅ SAFE";
            display: block;
            color: var(--success);
            font-weight: 600;
            font-size: 0.75em;
            margin-bottom: 6px;
        }

        .mindmap {
            background: var(--highlight-bg);
            color: var(--highlight-text);
            padding: 12px 15px;
            margin: 10px 0;
            border-radius: 4px;
            border-left: 3px solid var(--warning);
            font-size: 0.95em;
        }

        .mindmap strong {
            display: block;
            margin-bottom: 4px;
            font-size: 0.85em;
            text-transform: uppercase;
        }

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

        .attack {
            background: var(--highlight-bg);
            color: var(--highlight-text);
            padding: 12px 15px;
            margin: 10px 0;
            border-radius: 4px;
            border-left: 4px solid var(--error);
        }

        .attack strong {
            display: block;
            margin-bottom: 5px;
        }

        .principle {
            background: var(--highlight-bg);
            color: var(--highlight-text);
            padding: 15px 18px;
            border-radius: 8px;
            margin: 20px 0;
            border: 2px solid var(--accent-primary);
        }

        .principle strong { display: block; margin-bottom: 5px; }

        .action-items {
            background: var(--bg-secondary);
            border-left: 3px solid var(--success);
            padding: 10px 12px;
            margin: 10px 0;
            border-radius: 4px;
        }

        .action-items strong {
            display: block;
            color: var(--success);
            font-size: 0.85em;
            text-transform: uppercase;
            margin-bottom: 5px;
        }

        .action-items ul {
            margin-left: 20px;
            margin-bottom: 0;
        }

        .action-items li {
            margin-bottom: 4px;
        }

        .summary-card {
            background: var(--bg-secondary);
            border: 2px solid var(--accent-primary);
            border-radius: 8px;
            padding: 18px;
            margin: 15px 0;
        }

        .summary-card h3 {
            color: var(--accent-primary);
            margin-top: 0;
        }
    `;
