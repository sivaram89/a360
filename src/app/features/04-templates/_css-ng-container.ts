//- Styles lifted verbatim from ng-container.html; injected into each page's shadow root.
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
  max-width: 800px;
  margin: 0 auto;
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
}
.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 35px 35px;
  text-align: center;
}
.header h1 {
  font-size: 36px;
  margin-bottom: 6px;
}
.header p {
  font-size: 14px;
  opacity: 0.9;
}
.content {
  padding: 28px;
}
.section {
  margin-bottom: 24px;
}
.section-title {
  font-size: 20px;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.section-title::before {
  content: '';
  display: inline-block;
  width: 4px;
  height: 22px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 2px;
}
.intro {
  background: #f8f9ff;
  border-left: 4px solid #667eea;
  padding: 14px;
  border-radius: 8px;
  line-height: 1.6;
  font-size: 14px;
  color: #333;
}
.reference-table {
  width: 100%;
  border-collapse: collapse;
  margin: 12px 0;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  font-size: 13px;
}
.reference-table th {
  background: #667eea;
  color: white;
  padding: 11px;
  text-align: left;
  font-weight: 600;
}
.reference-table td {
  padding: 10px 11px;
  border-bottom: 1px solid #e0e0e0;
}
.reference-table tr:hover {
  background: #f8f9ff;
}
.use-case-table {
  width: 100%;
  border-collapse: collapse;
  margin: 12px 0;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  font-size: 13px;
}
.use-case-table th {
  background: #667eea;
  color: white;
  padding: 11px;
  text-align: left;
  font-weight: 600;
}
.use-case-table td {
  padding: 10px 11px;
  border-bottom: 1px solid #e0e0e0;
}
.use-case-table tr:hover {
  background: #f8f9ff;
}
.code {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 10px;
  border-radius: 5px;
  font-family: 'Monaco', monospace;
  font-size: 12px;
  margin: 6px 0;
  line-height: 1.5;
  white-space: pre-wrap;
  word-wrap: break-word;
}
.remember {
  background: #fff3e0;
  border-left: 4px solid #ff6b35;
  padding: 12px;
  border-radius: 6px;
  margin: 12px 0;
  color: #555;
  font-size: 13px;
  line-height: 1.5;
}
.remember li {
  margin-left: 16px;
  margin-bottom: 4px;
}
`;
