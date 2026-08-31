//- Styles lifted verbatim from directives-comprehensive-guide.html; injected into each page's shadow root.
export const CSS = `
        :host {
            --bg-primary: #ffffff;
            --bg-secondary: #f5f5f5;
            --bg-code: #f8f8f8;
            --text-primary: #1a1a1a;
            --text-secondary: #666666;
            --text-tertiary: #999999;
            --border-color: #e0e0e0;
            --accent-primary: #0066cc;
            --accent-hover: #0052a3;
            --success: #10a937;
            --warning: #d97706;
            --error: #dc2626;
            --code-bg: #f8f8f8;
            --code-text: #1a1a1a;
        }

        @media (prefers-color-scheme: dark) {
            :host:not([data-theme="light"]) {
                --bg-primary: #1a1a1a;
                --bg-secondary: #2d2d2d;
                --bg-code: #2a2a2a;
                --text-primary: #e8e8e8;
                --text-secondary: #b0b0b0;
                --text-tertiary: #808080;
                --border-color: #404040;
                --accent-primary: #4d94ff;
                --accent-hover: #6fa3ff;
                --success: #34d399;
                --warning: #fbbf24;
                --error: #f87171;
                --code-bg: #2a2a2a;
                --code-text: #e8e8e8;
            }
        }

        :host[data-theme="dark"] {
            --bg-primary: #1a1a1a;
            --bg-secondary: #2d2d2d;
            --bg-code: #2a2a2a;
            --text-primary: #e8e8e8;
            --text-secondary: #b0b0b0;
            --text-tertiary: #808080;
            --border-color: #404040;
            --accent-primary: #4d94ff;
            --accent-hover: #6fa3ff;
            --success: #34d399;
            --warning: #fbbf24;
            --error: #f87171;
            --code-bg: #2a2a2a;
            --code-text: #e8e8e8;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :host {
            background: var(--bg-primary);
            color: var(--text-primary);
            font-family: 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            line-height: 1.6;
            font-size: 15px;
        }

        .container {
            max-width: 900px;
            margin: 0 auto;
            padding: 40px 20px;
        }

        header {
            margin-bottom: 50px;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 30px;
        }

        h1 {
            font-size: 2.2em;
            font-weight: 700;
            margin-bottom: 10px;
            color: var(--text-primary);
        }

        .subtitle {
            color: var(--text-secondary);
            font-size: 1.05em;
            margin-bottom: 20px;
        }

        h2 {
            font-size: 1.6em;
            font-weight: 700;
            margin-top: 45px;
            margin-bottom: 25px;
            color: var(--text-primary);
            border-left: 4px solid var(--accent-primary);
            padding-left: 15px;
        }

        h3 {
            font-size: 1.2em;
            font-weight: 600;
            margin-top: 28px;
            margin-bottom: 15px;
            color: var(--text-primary);
        }

        h4 {
            font-size: 1em;
            font-weight: 600;
            margin-top: 18px;
            margin-bottom: 10px;
            color: var(--text-primary);
        }

        p {
            margin-bottom: 15px;
            color: var(--text-primary);
            line-height: 1.7;
        }

        .problem-block {
            background: var(--bg-secondary);
            border-left: 4px solid var(--warning);
            padding: 15px 20px;
            margin: 20px 0;
            border-radius: 4px;
        }

        .problem-block strong {
            color: var(--warning);
            display: block;
            margin-bottom: 8px;
            font-size: 0.95em;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .solution-block {
            background: var(--bg-secondary);
            border-left: 4px solid var(--success);
            padding: 15px 20px;
            margin: 15px 0;
            border-radius: 4px;
        }

        .solution-block strong {
            color: var(--success);
            display: block;
            margin-bottom: 8px;
            font-size: 0.95em;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .code-block {
            background: var(--code-bg);
            border: 1px solid var(--border-color);
            border-radius: 6px;
            padding: 15px;
            margin: 15px 0;
            overflow-x: auto;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.9em;
            line-height: 1.5;
        }

        .code-block code {
            color: var(--code-text);
            display: block;
            white-space: pre;
        }

        .code-label {
            display: inline-block;
            background: var(--accent-primary);
            color: white;
            padding: 4px 10px;
            font-size: 0.8em;
            font-weight: 600;
            margin-bottom: 10px;
            border-radius: 3px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .comparison-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
        }

        .comparison-table th {
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 12px 15px;
            text-align: left;
            font-weight: 600;
            color: var(--text-primary);
            font-size: 0.95em;
        }

        .comparison-table td {
            border: 1px solid var(--border-color);
            padding: 12px 15px;
            font-size: 0.95em;
        }

        .comparison-table tr:nth-child(even) {
            background: var(--bg-primary);
        }

        .question-number {
            display: inline-block;
            width: 30px;
            height: 30px;
            background: var(--accent-primary);
            color: white;
            border-radius: 50%;
            text-align: center;
            line-height: 30px;
            font-weight: 600;
            margin-right: 10px;
            font-size: 0.9em;
        }

        .question {
            margin: 30px 0;
            padding: 20px;
            background: var(--bg-secondary);
            border-radius: 6px;
            border-left: 4px solid var(--accent-primary);
        }

        .question-title {
            font-weight: 600;
            font-size: 1.05em;
            margin-bottom: 15px;
            color: var(--text-primary);
        }

        .answer-content {
            margin-top: 15px;
            padding-top: 15px;
            border-top: 1px solid var(--border-color);
        }

        .scenario {
            background: var(--bg-primary);
            padding: 15px;
            border-radius: 4px;
            margin: 12px 0;
            border: 1px solid var(--border-color);
            font-style: italic;
            color: var(--text-secondary);
        }

        .approach {
            margin: 15px 0;
            padding: 15px;
            background: var(--bg-primary);
            border: 1px solid var(--border-color);
            border-radius: 4px;
        }

        .approach-title {
            font-weight: 600;
            color: var(--accent-primary);
            margin-bottom: 8px;
            font-size: 0.95em;
        }

        .approach-desc {
            margin-bottom: 10px;
            color: var(--text-secondary);
        }

        .approach-pro {
            color: var(--success);
            font-weight: 500;
            font-size: 0.9em;
            margin: 5px 0;
        }

        .approach-con {
            color: var(--error);
            font-weight: 500;
            font-size: 0.9em;
            margin: 5px 0;
        }

        .when-to-use {
            background: var(--bg-secondary);
            padding: 12px 15px;
            border-radius: 4px;
            margin: 12px 0;
            border-left: 3px solid var(--accent-primary);
        }

        .when-to-use strong {
            color: var(--accent-primary);
        }

        .toc {
            background: var(--bg-secondary);
            padding: 20px;
            border-radius: 6px;
            margin: 20px 0;
            border: 1px solid var(--border-color);
        }

        .toc h3 {
            margin-top: 0;
        }

        .toc ul {
            list-style: none;
        }

        .toc li {
            padding: 6px 0;
            margin-left: 20px;
        }

        .toc a {
            color: var(--accent-primary);
            text-decoration: none;
        }

        .toc a:hover {
            text-decoration: underline;
        }

        .quick-ref {
            background: var(--bg-secondary);
            padding: 20px;
            border-radius: 6px;
            margin: 20px 0;
            border: 1px solid var(--border-color);
        }

        .quick-ref-item {
            margin-bottom: 15px;
            padding-bottom: 15px;
            border-bottom: 1px solid var(--border-color);
        }

        .quick-ref-item:last-child {
            border-bottom: none;
            margin-bottom: 0;
            padding-bottom: 0;
        }

        .quick-ref-title {
            font-weight: 600;
            color: var(--accent-primary);
            font-size: 0.95em;
            margin-bottom: 8px;
        }

        .key-point {
            background: var(--bg-secondary);
            padding: 12px 15px;
            border-radius: 4px;
            margin: 12px 0;
            border-left: 3px solid var(--success);
        }

        .gotcha {
            background: var(--bg-secondary);
            padding: 12px 15px;
            border-radius: 4px;
            margin: 12px 0;
            border-left: 3px solid var(--error);
        }

        .gotcha strong {
            color: var(--error);
        }

        .section-intro {
            background: var(--bg-secondary);
            padding: 15px 20px;
            border-radius: 6px;
            margin: 20px 0;
            border-left: 4px solid var(--accent-primary);
            color: var(--text-secondary);
        }

        code {
            background: var(--code-bg);
            padding: 2px 6px;
            border-radius: 3px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.9em;
            color: var(--accent-primary);
        }

        strong {
            font-weight: 600;
        }

        em {
            font-style: italic;
        }

        .flex-gap {
            display: flex;
            gap: 15px;
            margin: 15px 0;
        }

        .flex-item {
            flex: 1;
            min-width: 250px;
        }

        .summary-box {
            background: var(--bg-secondary);
            padding: 15px 20px;
            border-radius: 6px;
            margin: 20px 0;
            border: 1px solid var(--accent-primary);
        }

        .summary-box strong {
            color: var(--accent-primary);
        }

        a {
            color: var(--accent-primary);
        }

        a:hover {
            text-decoration: underline;
        }

        .inline-tag {
            display: inline-block;
            background: var(--accent-primary);
            color: white;
            padding: 2px 8px;
            border-radius: 3px;
            font-size: 0.8em;
            font-weight: 600;
            margin: 0 3px;
        }

        .breadcrumb {
            color: var(--text-tertiary);
            font-size: 0.9em;
            margin-bottom: 20px;
        }
    `;
