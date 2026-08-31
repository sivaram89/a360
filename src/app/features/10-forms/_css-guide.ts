//- Styles lifted verbatim from 2 reactive-forms-complete-guide_3.html; injected into each page's shadow root.
export const CSS = `
    :host {
      --bg-primary: #FFFFFF;
      --bg-secondary: #F8FAFB;
      --text-primary: #0F172A;
      --text-secondary: #475569;
      --accent-blue: #1E40AF;
      --accent-green: #16A34A;
      --accent-orange: #EA8C55;
      --border-color: #E2E8F0;
      --code-bg: #1E293B;
      --code-text: #E2E8F0;
      --shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    @media (prefers-color-scheme: dark) {
      :host:not([data-theme="light"]) {
        --bg-primary: #0F172A;
        --bg-secondary: #1E293B;
        --text-primary: #F1F5F9;
        --text-secondary: #CBD5E1;
        --border-color: #334155;
        --code-bg: #0F172A;
      }
    }

    :host[data-theme="dark"] {
      --bg-primary: #0F172A;
      --bg-secondary: #1E293B;
      --text-primary: #F1F5F9;
      --text-secondary: #CBD5E1;
      --border-color: #334155;
      --code-bg: #0F172A;
    }

    * { margin: 0; padding: 0; box-sizing: border-box; }

    :host {
      background: var(--bg-primary);
      color: var(--text-primary);
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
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
      padding-bottom: 30px;
      border-bottom: 2px solid var(--border-color);
    }

    header h1 {
      font-family: "JetBrains Mono", monospace;
      font-size: 1.9rem;
      margin-bottom: 8px;
      color: var(--text-primary);
    }

    header p {
      color: var(--text-secondary);
      font-size: 0.9rem;
    }

    /* Sections */
    .section {
      margin-bottom: 50px;
    }

    .section-title {
      font-family: "JetBrains Mono", monospace;
      font-size: 1.3rem;
      color: var(--accent-blue);
      margin-bottom: 20px;
      padding-bottom: 10px;
      border-bottom: 2px solid var(--accent-blue);
    }

    /* Syntax section */
    .syntax-grid {
      display: grid;
      gap: 20px;
      margin-bottom: 30px;
    }

    .syntax-item {
      background: var(--bg-secondary);
      padding: 16px;
      border-radius: 4px;
      border-left: 3px solid var(--accent-green);
    }

    .syntax-label {
      font-family: "JetBrains Mono", monospace;
      color: var(--accent-green);
      font-weight: 600;
      font-size: 0.9rem;
      margin-bottom: 8px;
    }

    .code-block {
      background: var(--code-bg);
      color: var(--code-text);
      padding: 12px;
      border-radius: 3px;
      overflow-x: auto;
      margin: 8px 0;
      font-family: "JetBrains Mono", monospace;
      font-size: 0.8rem;
      line-height: 1.4;
    }

    /* Concepts section */
    .concept-grid {
      display: grid;
      gap: 12px;
    }

    .concept-item {
      background: var(--bg-secondary);
      padding: 12px;
      border-radius: 4px;
      border-left: 3px solid var(--accent-orange);
      font-size: 0.9rem;
      line-height: 1.5;
    }

    .concept-term {
      font-family: "JetBrains Mono", monospace;
      color: var(--accent-orange);
      font-weight: 600;
    }

    .concept-def {
      color: var(--text-secondary);
      margin-left: 8px;
    }

    /* Questions section */
    .question-card {
      background: var(--bg-secondary);
      padding: 20px;
      margin-bottom: 20px;
      border-radius: 4px;
      border-left: 4px solid var(--accent-blue);
      box-shadow: var(--shadow);
    }

    .q-number {
      display: inline-block;
      background: var(--accent-blue);
      color: white;
      padding: 4px 10px;
      border-radius: 3px;
      font-size: 0.8rem;
      font-weight: 600;
      margin-bottom: 10px;
    }

    .q-type {
      display: inline-block;
      background: var(--accent-green);
      color: white;
      padding: 3px 8px;
      border-radius: 2px;
      font-size: 0.7rem;
      margin-left: 8px;
      font-weight: 600;
    }

    .q-title {
      font-family: "JetBrains Mono", monospace;
      font-size: 1rem;
      color: var(--text-primary);
      margin-bottom: 12px;
      font-weight: 600;
    }

    .q-body {
      color: var(--text-secondary);
      margin-bottom: 12px;
      line-height: 1.6;
    }

    .q-options {
      margin: 12px 0;
      padding-left: 20px;
    }

    .q-option {
      margin: 6px 0;
      font-size: 0.9rem;
    }

    .q-option strong {
      color: var(--accent-green);
    }

    .answer-box {
      background: var(--bg-secondary);
      padding: 12px;
      border-left: 4px solid var(--accent-blue);
      margin-top: 12px;
      border-radius: 2px;
      font-size: 0.9rem;
      color: var(--text-primary);
      border: 1px solid var(--border-color);
    }

    .answer-label {
      font-weight: 700;
      color: var(--accent-blue);
      display: block;
      margin-bottom: 10px;
      font-size: 0.95rem;
      border-bottom: 2px solid var(--accent-blue);
      padding-bottom: 6px;
    }

    .scenario-box {
      background: var(--bg-secondary);
      border: 2px solid var(--accent-green);
      padding: 12px;
      margin: 12px 0;
      border-radius: 3px;
      font-size: 0.85rem;
      color: var(--text-primary);
    }

    .topic-header {
      background: var(--accent-blue);
      color: white;
      padding: 12px 16px;
      margin: 40px 0 20px 0;
      border-radius: 3px;
      font-weight: 600;
      font-size: 1rem;
    }

    ul {
      margin-left: 20px;
      margin-bottom: 8px;
    }

    li {
      margin-bottom: 6px;
    }

    footer {
      margin-top: 60px;
      padding-top: 30px;
      border-top: 2px solid var(--border-color);
      text-align: center;
      font-size: 0.8rem;
      color: var(--text-secondary);
    }
  `;
