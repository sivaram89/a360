//- Styles lifted verbatim from di-cookbook-guide.html; injected into each page's shadow root.
export const CSS = `
        :host {
            --bg-primary: #ffffff;
            --bg-secondary: #f5f5f5;
            --bg-code: #f8f8f8;
            --text-primary: #1a1a1a;
            --text-secondary: #666666;
            --text-tertiary: #999999;
            --border-color: #e0e0e0;
            --accent-primary: #7c3aed;
            --accent-hover: #6d28d9;
            --success: #10a937;
            --warning: #d97706;
            --error: #dc2626;
            --info: #0284c7;
            --code-bg: #f8f8f8;
            --code-text: #1a1a1a;
            --highlight-bg: #fef3c7;
            --highlight-text: #92400e;
        }

        @media (prefers-color-scheme: dark) {
            :host:not([data-theme="light"]) {
                --bg-primary: #1a1a1a;
                --bg-secondary: #2d2d2d;
                --bg-code: #252525;
                --text-primary: #e8e8e8;
                --text-secondary: #b0b0b0;
                --text-tertiary: #808080;
                --border-color: #404040;
                --accent-primary: #a78bfa;
                --accent-hover: #c4b5fd;
                --success: #34d399;
                --warning: #fbbf24;
                --error: #f87171;
                --info: #38bdf8;
                --code-bg: #252525;
                --code-text: #e8e8e8;
                --highlight-bg: #422006;
                --highlight-text: #fbbf24;
            }
        }

        :host[data-theme="dark"] {
            --bg-primary: #1a1a1a;
            --bg-secondary: #2d2d2d;
            --bg-code: #252525;
            --text-primary: #e8e8e8;
            --text-secondary: #b0b0b0;
            --text-tertiary: #808080;
            --border-color: #404040;
            --accent-primary: #a78bfa;
            --accent-hover: #c4b5fd;
            --success: #34d399;
            --warning: #fbbf24;
            --error: #f87171;
            --info: #38bdf8;
            --code-bg: #252525;
            --code-text: #e8e8e8;
            --highlight-bg: #422006;
            --highlight-text: #fbbf24;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        :host {
            background: var(--bg-primary);
            color: var(--text-primary);
            font-family: 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            line-height: 1.6;
            font-size: 15px;
        }

        .container { max-width: 950px; margin: 0 auto; padding: 40px 20px; }

        header {
            margin-bottom: 50px;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 30px;
        }

        h1 {
            font-size: 2.2em;
            font-weight: 700;
            margin-bottom: 10px;
        }

        .subtitle {
            color: var(--text-secondary);
            font-size: 1.05em;
        }

        h2 {
            font-size: 1.6em;
            font-weight: 700;
            margin-top: 45px;
            margin-bottom: 20px;
            border-left: 4px solid var(--accent-primary);
            padding-left: 15px;
        }

        h3 {
            font-size: 1.2em;
            font-weight: 600;
            margin-top: 30px;
            margin-bottom: 12px;
        }

        h4 {
            font-size: 1em;
            font-weight: 600;
            margin-top: 18px;
            margin-bottom: 10px;
        }

        p { margin-bottom: 12px; line-height: 1.7; }

        ul, ol { margin-left: 20px; margin-bottom: 15px; }
        li { margin-bottom: 8px; }

        code {
            background: var(--code-bg);
            padding: 2px 6px;
            border-radius: 3px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.9em;
            color: var(--accent-primary);
        }

        .code-block {
            background: var(--code-bg);
            border: 1px solid var(--border-color);
            border-radius: 6px;
            padding: 15px;
            margin: 12px 0;
            overflow-x: auto;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.88em;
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
            margin: 15px 0;
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            font-size: 0.95em;
        }

        th {
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 10px 12px;
            text-align: left;
            font-weight: 600;
        }

        td {
            border: 1px solid var(--border-color);
            padding: 10px 12px;
            vertical-align: top;
        }

        tr:nth-child(even) { background: var(--bg-primary); }

        .problem {
            background: var(--bg-secondary);
            border-left: 4px solid var(--warning);
            padding: 15px 18px;
            margin: 15px 0;
            border-radius: 4px;
        }

        .problem strong {
            color: var(--warning);
            display: block;
            margin-bottom: 6px;
            font-size: 0.9em;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .solution {
            background: var(--bg-secondary);
            border-left: 4px solid var(--success);
            padding: 15px 18px;
            margin: 15px 0;
            border-radius: 4px;
        }

        .solution strong {
            color: var(--success);
            display: block;
            margin-bottom: 6px;
            font-size: 0.9em;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .mindmap {
            background: var(--highlight-bg);
            color: var(--highlight-text);
            padding: 15px 18px;
            margin: 15px 0;
            border-radius: 6px;
            border-left: 4px solid var(--warning);
        }

        .mindmap strong {
            display: block;
            margin-bottom: 6px;
            font-size: 0.9em;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .question {
            margin: 25px 0;
            padding: 18px;
            background: var(--bg-secondary);
            border-radius: 6px;
            border-left: 4px solid var(--accent-primary);
        }

        .qnum {
            display: inline-block;
            background: var(--accent-primary);
            color: white;
            padding: 3px 10px;
            border-radius: 3px;
            font-weight: 600;
            font-size: 0.85em;
            margin-right: 10px;
        }

        .qtitle {
            font-weight: 600;
            font-size: 1.05em;
            margin-bottom: 12px;
        }

        .bad {
            background: var(--bg-primary);
            border: 1px solid var(--error);
            border-radius: 4px;
            padding: 15px;
            margin: 12px 0;
        }

        .bad::before {
            content: "❌ BAD PRACTICE";
            display: block;
            color: var(--error);
            font-weight: 600;
            font-size: 0.85em;
            margin-bottom: 10px;
            letter-spacing: 0.5px;
        }

        .good {
            background: var(--bg-primary);
            border: 1px solid var(--success);
            border-radius: 4px;
            padding: 15px;
            margin: 12px 0;
        }

        .good::before {
            content: "✅ GOOD PRACTICE";
            display: block;
            color: var(--success);
            font-weight: 600;
            font-size: 0.85em;
            margin-bottom: 10px;
            letter-spacing: 0.5px;
        }

        .without {
            background: var(--bg-primary);
            border: 1px dashed var(--text-tertiary);
            border-radius: 4px;
            padding: 12px;
            margin: 10px 0;
        }

        .without::before {
            content: "WITHOUT";
            display: block;
            color: var(--text-tertiary);
            font-weight: 600;
            font-size: 0.8em;
            margin-bottom: 8px;
            letter-spacing: 0.5px;
        }

        .with {
            background: var(--bg-primary);
            border: 1px solid var(--accent-primary);
            border-radius: 4px;
            padding: 12px;
            margin: 10px 0;
        }

        .with::before {
            content: "WITH";
            display: block;
            color: var(--accent-primary);
            font-weight: 600;
            font-size: 0.8em;
            margin-bottom: 8px;
            letter-spacing: 0.5px;
        }

        .key-point {
            background: var(--bg-secondary);
            padding: 12px 15px;
            border-radius: 4px;
            margin: 12px 0;
            border-left: 3px solid var(--info);
        }

        .key-point strong { color: var(--info); }

        .flow-diagram {
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            border-radius: 6px;
            padding: 20px;
            margin: 15px 0;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.85em;
            white-space: pre;
            overflow-x: auto;
        }

        .summary-card {
            background: var(--bg-secondary);
            border: 2px solid var(--accent-primary);
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
        }

        .summary-card h3 {
            color: var(--accent-primary);
            margin-top: 0;
        }

        .tag {
            display: inline-block;
            padding: 2px 8px;
            border-radius: 3px;
            font-size: 0.75em;
            font-weight: 600;
            margin-right: 5px;
            text-transform: uppercase;
        }

        .tag.basic { background: var(--info); color: white; }
        .tag.arch { background: var(--accent-primary); color: white; }
        .tag.interview { background: var(--warning); color: white; }
        .tag.remember { background: var(--success); color: white; }

        .toc {
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
        }

        .toc h3 { margin-top: 0; }

        .toc ul { list-style: none; margin-left: 0; }
        .toc li { padding: 4px 0; }
        .toc a { color: var(--accent-primary); text-decoration: none; }
        .toc a:hover { text-decoration: underline; }

        .grid-2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
            margin: 15px 0;
        }

        @media (max-width: 700px) {
            .grid-2 { grid-template-columns: 1fr; }
        }

        .highlight-line {
            background: var(--highlight-bg);
            color: var(--highlight-text);
            padding: 2px 6px;
            border-radius: 3px;
            font-weight: 600;
        }
    `;
