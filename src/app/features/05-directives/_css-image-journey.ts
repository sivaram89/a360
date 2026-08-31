//- Styles lifted verbatim from image-loading-journey.html; injected into each page's shadow root.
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
            --stage-1: #e3f2fd;
            --stage-2: #f3e5f5;
            --stage-3: #e8f5e9;
            --stage-4: #fff3e0;
            --stage-5: #fce4ec;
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
                --stage-1: #1a3a52;
                --stage-2: #3d2654;
                --stage-3: #1d3a1f;
                --stage-4: #4a3119;
                --stage-5: #4a1a35;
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
            --stage-1: #1a3a52;
            --stage-2: #3d2654;
            --stage-3: #1d3a1f;
            --stage-4: #4a3119;
            --stage-5: #4a1a35;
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
            max-width: 1000px;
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

        p {
            margin-bottom: 15px;
            color: var(--text-primary);
            line-height: 1.7;
        }

        .timeline {
            margin: 40px 0;
            position: relative;
        }

        .timeline::before {
            content: '';
            position: absolute;
            left: 30px;
            top: 0;
            bottom: 0;
            width: 2px;
            background: var(--accent-primary);
        }

        .stage {
            margin-bottom: 40px;
            padding-left: 100px;
            position: relative;
        }

        .stage-dot {
            position: absolute;
            left: 16px;
            top: 0;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: var(--accent-primary);
            border: 3px solid var(--bg-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: 700;
            font-size: 0.9em;
            z-index: 1;
        }

        .stage-content {
            background: var(--bg-secondary);
            padding: 20px;
            border-radius: 8px;
            border-left: 4px solid;
        }

        .stage:nth-child(1) .stage-content { border-left-color: #2196F3; background-color: var(--stage-1); }
        .stage:nth-child(2) .stage-content { border-left-color: #9C27B0; background-color: var(--stage-2); }
        .stage:nth-child(3) .stage-content { border-left-color: #4CAF50; background-color: var(--stage-3); }
        .stage:nth-child(4) .stage-content { border-left-color: #FF9800; background-color: var(--stage-4); }
        .stage:nth-child(5) .stage-content { border-left-color: #E91E63; background-color: var(--stage-5); }

        .stage-title {
            font-weight: 700;
            font-size: 1.1em;
            margin-bottom: 10px;
            color: var(--text-primary);
        }

        .stage-time {
            display: inline-block;
            background: var(--bg-primary);
            padding: 4px 10px;
            border-radius: 3px;
            font-size: 0.85em;
            color: var(--text-secondary);
            margin-bottom: 10px;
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

        .concept-box {
            background: var(--bg-secondary);
            padding: 15px 20px;
            border-radius: 6px;
            margin: 15px 0;
            border-left: 3px solid var(--accent-primary);
        }

        .impact-box {
            background: var(--bg-secondary);
            padding: 15px 20px;
            border-radius: 6px;
            margin: 15px 0;
            border-left: 3px solid var(--warning);
        }

        .optimization-tag {
            display: inline-block;
            background: var(--accent-primary);
            color: white;
            padding: 4px 10px;
            border-radius: 3px;
            font-size: 0.8em;
            font-weight: 600;
            margin: 5px 5px 5px 0;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .optimization-tag.priority { background: #2196F3; }
        .optimization-tag.srcset { background: #9C27B0; }
        .optimization-tag.lazy { background: #4CAF50; }
        .optimization-tag.placeholder { background: #FF9800; }
        .optimization-tag.dimensions { background: #E91E63; }

        .metric {
            display: inline-block;
            background: var(--bg-secondary);
            padding: 8px 15px;
            border-radius: 4px;
            margin: 5px;
            font-family: 'JetBrains Mono', monospace;
            font-weight: 600;
            color: var(--accent-primary);
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
        }

        th {
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 12px 15px;
            text-align: left;
            font-weight: 600;
            color: var(--text-primary);
        }

        td {
            border: 1px solid var(--border-color);
            padding: 12px 15px;
        }

        tr:nth-child(even) {
            background: var(--bg-primary);
        }

        .comparison {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
            margin: 20px 0;
        }

        .comparison-item {
            background: var(--bg-secondary);
            padding: 15px;
            border-radius: 6px;
            border: 1px solid var(--border-color);
        }

        .comparison-item strong {
            display: block;
            margin-bottom: 8px;
            color: var(--accent-primary);
        }

        .diagram-box {
            background: var(--bg-secondary);
            border: 2px solid var(--border-color);
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.9em;
            overflow-x: auto;
        }

        .flow-diagram {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            align-items: center;
            justify-content: space-between;
        }

        .flow-box {
            background: var(--accent-primary);
            color: white;
            padding: 10px 15px;
            border-radius: 4px;
            font-weight: 600;
            flex: 1;
            min-width: 120px;
            text-align: center;
        }

        .flow-arrow {
            color: var(--accent-primary);
            font-weight: bold;
        }

        .summary-section {
            background: var(--bg-secondary);
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            border: 1px solid var(--border-color);
        }

        ul, ol {
            margin-left: 20px;
            margin-bottom: 15px;
        }

        li {
            margin-bottom: 10px;
        }

        code {
            background: var(--code-bg);
            padding: 2px 6px;
            border-radius: 3px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.9em;
            color: var(--accent-primary);
        }

        .key-insight {
            background: var(--bg-secondary);
            padding: 15px 20px;
            border-radius: 6px;
            margin: 15px 0;
            border-left: 4px solid var(--success);
        }

        .key-insight strong {
            color: var(--success);
        }

        .gotcha {
            background: var(--bg-secondary);
            padding: 15px 20px;
            border-radius: 6px;
            margin: 15px 0;
            border-left: 4px solid var(--error);
        }

        .gotcha strong {
            color: var(--error);
        }
    `;
