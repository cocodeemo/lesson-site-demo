import './globals.css';
import 'katex/dist/katex.min.css';

export const metadata = {
  title: 'AI 大模型原理 · 最小教学站模板',
  description: '数据驱动 + 动态路由 + KaTeX 公式 + 内联 SVG 图解 + 交互测验的最小教学网站模板',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <header className="head">
          <a className="brand" href="/ai-llm">
            <span className="brand-mark">∑</span>
            <span>最小教学站模板</span>
          </a>
          <nav className="nav">
            <a href="/ai-llm">课程目录</a>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
