//- Styles lifted verbatim from preserving-whitespaces.html; injected into each page's shadow root.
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
  max-width: 750px;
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
  margin-bottom: 18px;
}
.section-title {
  font-size: 16px;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 10px;
}
.intro {
  background: #f8f9ff;
  border-left: 4px solid #667eea;
  padding: 10px 12px;
  border-radius: 6px;
  font-size: 13px;
  color: #333;
  line-height: 1.5;
}
.code {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 10px;
  border-radius: 6px;
  font-family: 'Monaco', monospace;
  font-size: 12px;
  margin: 8px 0;
  line-height: 1.5;
  white-space: pre-wrap;
  word-wrap: break-word;
}
.list-item {
  background: #f5f5f5;
  padding: 8px 10px;
  border-radius: 6px;
  margin: 6px 0;
  font-size: 13px;
  line-height: 1.5;
  border-left: 3px solid #667eea;
}
`;
