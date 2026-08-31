//- Styles lifted verbatim from angular-concepts-mindmap.html; injected into each page's shadow root.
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
  padding: 40px 40px;
  text-align: center;
}
.header h1 {
  font-size: 40px;
  margin-bottom: 8px;
}
.header p {
  font-size: 15px;
  opacity: 0.9;
}
.content {
  padding: 32px;
}
.concept-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 30px;
}
.concept-card {
  background: #f8f9ff;
  border: 2px solid #667eea;
  border-radius: 12px;
  padding: 18px;
}
.concept-card h3 {
  color: #667eea;
  margin-bottom: 12px;
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.concept-card p {
  color: #555;
  font-size: 13px;
  line-height: 1.6;
  margin-bottom: 10px;
}
.code-snippet {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 10px;
  border-radius: 6px;
  font-family: 'Monaco', monospace;
  font-size: 12px;
  margin-top: 8px;
  overflow-x: auto;
}
.comparison-section {
  margin-bottom: 30px;
}
.comparison-section h2 {
  font-size: 24px;
  color: #667eea;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.comparison-section h2::before {
  content: '';
  display: inline-block;
  width: 4px;
  height: 26px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 2px;
}
.vs-box {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 16px;
  align-items: center;
  margin-bottom: 16px;
  padding: 16px;
  background: #f5f5f5;
  border-radius: 10px;
}
.vs-item {
  background: white;
  padding: 14px;
  border-radius: 8px;
  border-left: 4px solid #667eea;
}
.vs-item h4 {
  color: #667eea;
  font-size: 14px;
  margin-bottom: 8px;
}
.vs-item p {
  color: #555;
  font-size: 13px;
  line-height: 1.5;
}
.vs-label {
  text-align: center;
  color: #667eea;
  font-weight: 700;
  font-size: 18px;
}
.pattern-section {
  background: linear-gradient(135deg, #f0f4ff 0%, #f9f9ff 100%);
  border: 2px solid #667eea;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 30px;
}
.pattern-section h3 {
  color: #667eea;
  margin-bottom: 14px;
  font-size: 16px;
}
.pattern-row {
  background: white;
  padding: 12px;
  border-radius: 6px;
  margin-bottom: 10px;
  border-left: 4px solid #51cf66;
}
.pattern-row strong {
  color: #51cf66;
  display: block;
  margin-bottom: 4px;
  font-size: 13px;
}
.pattern-row p {
  color: #555;
  font-size: 13px;
  line-height: 1.5;
}
.decision-tree {
  background: #fff9e6;
  border: 2px solid #ffc107;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 30px;
}
.decision-tree h3 {
  color: #ff6b35;
  margin-bottom: 14px;
  font-size: 16px;
}
.tree-item {
  background: white;
  padding: 12px;
  border-radius: 6px;
  margin-bottom: 10px;
  border-left: 4px solid #ff6b35;
}
.tree-item strong {
  color: #ff6b35;
  font-size: 13px;
  display: block;
  margin-bottom: 4px;
}
.tree-item p {
  color: #555;
  font-size: 13px;
  line-height: 1.5;
}
.section-title {
  font-size: 22px;
  font-weight: 700;
  color: #667eea;
  margin: 30px 0 16px 0;
  display: flex;
  align-items: center;
  gap: 10px;
}
.section-title::before {
  content: '';
  display: inline-block;
  width: 4px;
  height: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 2px;
}
@media (max-width: 768px) {
  .concept-grid {
    grid-template-columns: 1fr;
  }
  .vs-box {
    grid-template-columns: 1fr;
  }
  .vs-label {
    display: none;
  }
}
`;
