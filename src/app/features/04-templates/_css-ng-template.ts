//- Styles lifted verbatim from ng-template.html; injected into each page's shadow root.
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
  max-width: 900px;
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
  margin-bottom: 30px;
}
.section-title {
  font-size: 26px;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 14px;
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
.key-idea {
  background: #f8f9ff;
  border-left: 4px solid #667eea;
  padding: 16px;
  border-radius: 8px;
  line-height: 1.8;
  font-size: 15px;
  color: #333;
}
.key-idea li {
  margin-left: 20px;
  margin-bottom: 8px;
}
.example-block {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 15px;
  margin: 11px 0;
  border-left: 4px solid #667eea;
}
.example-title {
  font-weight: 600;
  color: #667eea;
  margin-bottom: 8px;
  font-size: 15px;
}
.code {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 14px;
  border-radius: 6px;
  font-family: 'Monaco', 'Courier New', monospace;
  font-size: 12px;
  overflow-x: auto;
  margin: 10px 0;
  line-height: 1.6;
  white-space: pre-wrap;
  word-wrap: break-word;
}
.code-label {
  font-size: 12px;
  color: #999;
  margin-bottom: 6px;
  font-weight: 600;
}
.success {
  background: #e8f5e9;
  border-left: 4px solid #51cf66;
  padding: 13px;
  border-radius: 6px;
  margin: 12px 0;
  color: #555;
  font-size: 14px;
}
.success li {
  margin-left: 20px;
  margin-bottom: 6px;
}
.warning {
  background: #fff3e0;
  border-left: 4px solid #ff6b35;
  padding: 13px;
  border-radius: 6px;
  margin: 12px 0;
  color: #555;
  font-size: 14px;
}
.drill-section {
  background: #f0f4ff;
  padding: 16px;
  border-radius: 12px;
  margin: 12px 0;
}
.drill-q {
  background: white;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 9px;
  cursor: pointer;
  border-left: 4px solid #667eea;
  transition: all 0.3s;
}
.drill-q:hover {
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}
.drill-q p {
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
  font-size: 14px;
}
.drill-answer {
  background: #fff9e6;
  padding: 11px;
  border-radius: 6px;
  color: #555;
  font-size: 13px;
  display: none;
  margin-top: 8px;
  border-left: 3px solid #ffc107;
  padding-left: 13px;
}
.drill-q.open .drill-answer {
  display: block;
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
  padding: 13px;
  text-align: left;
  font-weight: 600;
}
.reference-table td {
  padding: 12px 13px;
  border-bottom: 1px solid #e0e0e0;
}
.reference-table tr:hover {
  background: #f8f9ff;
}
.more-info {
  background: #f0f4ff;
  border-left: 4px solid #667eea;
  padding: 14px;
  border-radius: 6px;
  margin-top: 20px;
  font-size: 14px;
  color: #555;
}
.more-info a {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
}
.more-info a:hover {
  text-decoration: underline;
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
}
`;
