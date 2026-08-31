//- Styles lifted verbatim from expression-syntax.html; injected into each page's shadow root.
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
  margin-bottom: 20px;
}
.section-title {
  font-size: 18px;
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
  height: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 2px;
}
.intro {
  background: #f8f9ff;
  border-left: 4px solid #667eea;
  padding: 12px;
  border-radius: 6px;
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
  line-height: 1.5;
  border-left: 3px solid #667eea;
}
.code-inline {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Monaco', monospace;
  font-size: 12px;
}
.note {
  background: #fff3e0;
  border-left: 4px solid #ff6b35;
  padding: 10px 12px;
  border-radius: 6px;
  font-size: 13px;
  color: #555;
  line-height: 1.5;
  margin: 8px 0;
}
.highlight {
  background: #e8f5e9;
  border-left: 4px solid #51cf66;
  padding: 10px 12px;
  border-radius: 6px;
  font-size: 13px;
  color: #333;
  line-height: 1.5;
  margin: 8px 0;
}
`;
