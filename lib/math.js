import katex from 'katex';
import React from 'react';

// 轻量行内公式渲染：把文本里的 $...$ 交给 KaTeX，**粗体** 转 <strong>
export function renderRichText(text) {
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((part, i) => {
    if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      const html = katex.renderToString(part.slice(1, -1), {
        throwOnError: false,
        displayMode: false,
      });
      return <span key={i} dangerouslySetInnerHTML={{ __html: html }} />;
    }
    // 处理 **粗体**
    const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
    if (boldParts.length === 1) return <React.Fragment key={i}>{part}</React.Fragment>;
    return (
      <React.Fragment key={i}>
        {boldParts.map((bp, j) => {
          if (bp.startsWith('**') && bp.endsWith('**')) {
            return <strong key={j}>{bp.slice(2, -2)}</strong>;
          }
          return <React.Fragment key={j}>{bp}</React.Fragment>;
        })}
      </React.Fragment>
    );
  });
}
