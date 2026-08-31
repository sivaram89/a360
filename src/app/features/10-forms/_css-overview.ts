//- Styles lifted verbatim from 1-forms-overview.html; injected into each page's shadow root.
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
  max-width: 1000px;
  margin: 0 auto;
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
}
.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px;
  text-align: center;
}
.header h1 {
  font-size: 42px;
  margin-bottom: 8px;
  font-weight: 700;
}
.header p {
  font-size: 16px;
  opacity: 0.9;
}
.content {
  padding: 40px;
}
.section {
  margin-bottom: 36px;
}
.section-num {
  display: inline-block;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  text-align: center;
  line-height: 32px;
  font-weight: 700;
  margin-right: 10px;
  font-size: 16px;
}
.section-title {
  font-size: 26px;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
}
.subsection-title {
  font-size: 16px;
  font-weight: 700;
  color: #667eea;
  margin: 18px 0 12px 0;
}
.cheatsheet {
  background: linear-gradient(135deg, #f0f4ff 0%, #fafbff 100%);
  border: 2px solid #667eea;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;
}
.cheatsheet-item {
  background: white;
  padding: 10px 12px;
  border-radius: 6px;
  margin-bottom: 8px;
  border-left: 3px solid #667eea;
  font-size: 13px;
  line-height: 1.5;
}
.cheatsheet-item code {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 2px 4px;
  border-radius: 2px;
  font-size: 11px;
  font-family: 'Monaco', monospace;
}
.tldr {
  background: linear-gradient(135deg, #f3e5f5 0%, #fce4ec 100%);
  border-left: 5px solid #ab47bc;
  padding: 18px;
  border-radius: 8px;
  margin-bottom: 28px;
  font-size: 14px;
  line-height: 1.6;
  color: #333;
}
.tldr strong {
  color: #ab47bc;
  display: block;
  margin-bottom: 6px;
  font-size: 15px;
}
.intro {
  background: #f8f9ff;
  border-left: 4px solid #667eea;
  padding: 14px;
  border-radius: 8px;
  font-size: 14px;
  color: #333;
  line-height: 1.6;
  margin-bottom: 16px;
}
.list-item {
  background: #f5f5f5;
  padding: 10px 12px;
  border-radius: 6px;
  margin: 8px 0;
  font-size: 13px;
  line-height: 1.6;
  border-left: 3px solid #667eea;
}
.code-block {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 14px;
  border-radius: 6px;
  font-family: 'Monaco', monospace;
  font-size: 12px;
  margin: 10px 0;
  line-height: 1.5;
  overflow-x: auto;
  white-space: pre-wrap;
  word-wrap: break-word;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin: 16px 0;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
th {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 12px;
  text-align: left;
  font-weight: 700;
  font-size: 13px;
}
td {
  padding: 10px 12px;
  border-bottom: 1px solid #e0e0e0;
  font-size: 13px;
  color: #333;
}
tr:nth-child(even) {
  background: #f9f9f9;
}
.collapsible {
  background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
  border-left: 4px solid #ff6b35;
  padding: 14px;
  border-radius: 8px;
  margin: 14px 0;
  cursor: pointer;
  font-weight: 600;
  color: #ff6b35;
  display: flex;
  justify-content: space-between;
  align-items: center;
  user-select: none;
}
.collapsible:hover {
  background: linear-gradient(135deg, #ffe0b2 0%, #ffd699 100%);
}
.collapsible-content {
  display: none;
  background: #fff9f5;
  padding: 14px;
  border-radius: 6px;
  margin: 8px 0 14px 0;
  border-left: 3px solid #ff6b35;
  font-size: 13px;
  font-weight: normal;
  line-height: 1.6;
}
.collapsible-content.show {
  display: block;
}
.drill-q {
  background: #fff3e0;
  border-left: 4px solid #ff6b35;
  padding: 12px;
  border-radius: 6px;
  margin: 10px 0;
  font-size: 13px;
}
.drill-q strong {
  color: #ff6b35;
}
.drill-ans {
  background: #e8f5e9;
  border-left: 3px solid #51cf66;
  padding: 10px;
  border-radius: 6px;
  margin: 6px 0 10px 0;
  font-size: 12px;
  color: #333;
  line-height: 1.5;
}
.problem-item {
  background: #fff8e1;
  border-left: 4px solid #ffc107;
  padding: 14px;
  border-radius: 6px;
  margin: 12px 0;
  font-size: 13px;
}
.problem-item strong {
  color: #f57f17;
  display: block;
  margin-bottom: 6px;
}
.solution {
  background: #e8f5e9;
  border-left: 3px solid #51cf66;
  padding: 10px;
  border-radius: 6px;
  margin: 6px 0 10px 0;
  font-size: 12px;
  color: #333;
}
.highlight {
  background: #e3f2fd;
  border-left: 3px solid #2196f3;
  padding: 12px;
  border-radius: 6px;
  font-size: 13px;
  margin: 10px 0;
  line-height: 1.5;
}
.highlight code {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 2px 4px;
  border-radius: 2px;
  font-size: 11px;
}
`;
