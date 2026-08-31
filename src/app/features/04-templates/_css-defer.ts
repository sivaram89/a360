//- Styles lifted verbatim from defer-loading.html; injected into each page's shadow root.
export const CSS = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
:host {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 25px 20px;
  min-height: 100vh;
}
.container {
  max-width: 950px;
  margin: 0 auto;
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
}
.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px 40px;
  text-align: center;
}
.header h1 {
  font-size: 42px;
  margin-bottom: 8px;
}
.header p {
  font-size: 16px;
  opacity: 0.9;
}
.content {
  padding: 32px;
}
.section {
  margin-bottom: 32px;
}
.section-title {
  font-size: 26px;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.section-title::before {
  content: '';
  display: inline-block;
  width: 4px;
  height: 28px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 2px;
}
.subsection-title {
  font-size: 18px;
  font-weight: 700;
  color: #667eea;
  margin: 20px 0 12px 0;
}
.big-picture {
  background: #f0f4ff;
  border-left: 4px solid #667eea;
  padding: 18px;
  border-radius: 8px;
  line-height: 1.8;
  font-size: 15px;
  color: #333;
  margin-bottom: 16px;
}
.big-picture li {
  margin-left: 20px;
  margin-bottom: 10px;
}
.key-idea {
  background: #f8f9ff;
  border-left: 4px solid #667eea;
  padding: 16px;
  border-radius: 8px;
  line-height: 1.8;
  font-size: 15px;
  color: #333;
  margin-bottom: 16px;
}
.example-block {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 15px;
  margin: 14px 0;
  border-left: 4px solid #667eea;
}
.example-title {
  font-weight: 600;
  color: #667eea;
  margin-bottom: 10px;
  font-size: 14px;
}
.code {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 12px;
  border-radius: 6px;
  font-family: 'Monaco', 'Courier New', monospace;
  font-size: 13px;
  overflow-x: auto;
  margin: 8px 0;
  line-height: 1.6;
  white-space: pre-wrap;
  word-wrap: break-word;
}
.reference-table {
  width: 100%;
  border-collapse: collapse;
  margin: 14px 0;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  font-size: 13px;
}
.reference-table th {
  background: #667eea;
  color: white;
  padding: 12px;
  text-align: left;
  font-weight: 600;
}
.reference-table td {
  padding: 11px 12px;
  border-bottom: 1px solid #e0e0e0;
}
.reference-table tr:hover {
  background: #f8f9ff;
}
.use-case-table {
  width: 100%;
  border-collapse: collapse;
  margin: 14px 0;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  font-size: 13px;
}
.use-case-table th {
  background: #667eea;
  color: white;
  padding: 12px;
  text-align: left;
  font-weight: 600;
}
.use-case-table td {
  padding: 11px 12px;
  border-bottom: 1px solid #e0e0e0;
}
.use-case-table tr:hover {
  background: #f8f9ff;
}
.remember {
  background: #fff3e0;
  border-left: 4px solid #ff6b35;
  padding: 14px;
  border-radius: 6px;
  margin: 14px 0;
  color: #555;
  font-size: 14px;
  line-height: 1.6;
}
.remember li {
  margin-left: 20px;
  margin-bottom: 6px;
}
.key-points {
  background: #e8f5e9;
  border-left: 4px solid #51cf66;
  padding: 14px;
  border-radius: 6px;
  margin: 14px 0;
  color: #333;
  font-size: 14px;
  line-height: 1.6;
}
.key-points li {
  margin-left: 20px;
  margin-bottom: 6px;
}
.tldr-section {
  background: #f3e5f5;
  border-left: 4px solid #ab47bc;
  padding: 16px;
  border-radius: 8px;
  margin: 14px 0;
  color: #333;
  font-size: 14px;
  line-height: 1.7;
}
.tldr-section strong {
  color: #ab47bc;
}
.drill-question {
  background: #e3f2fd;
  border-left: 4px solid #1976d2;
  padding: 14px;
  border-radius: 6px;
  margin: 12px 0;
  color: #333;
  font-size: 14px;
  line-height: 1.6;
}
.drill-question strong {
  color: #1976d2;
}
.drill-answer {
  background: white;
  border-left: 4px solid #90caf9;
  padding: 12px;
  border-radius: 6px;
  margin: 8px 0 14px 0;
  color: #555;
  font-size: 13px;
  line-height: 1.6;
}
.note {
  background: #fff9c4;
  border-left: 4px solid #fbc02d;
  padding: 12px;
  border-radius: 6px;
  margin: 12px 0;
  color: #333;
  font-size: 13px;
  line-height: 1.6;
}
@media (max-width: 768px) {
  .header {
    padding: 30px 20px;
  }
  .header h1 {
    font-size: 28px;
  }
  .content {
    padding: 24px;
  }
  .reference-table, .use-case-table {
    font-size: 12px;
  }
}
`;
