// 内联 SVG 图解：矢量绘制，任意分辨率清晰，配色随 CSS 变量走
export function VectorBasicFigure() {
  // 坐标系：原点 (70, 330)，每单位 40px
  const O = { x: 70, y: 330 };
  const S = 40;
  const pt = (x, y) => ({ x: O.x + x * S, y: O.y - y * S });
  const A = pt(8, 6);
  const B = pt(2, 1);
  const C = pt(1, 7);

  const arrows = [
    { p: A, label: 'A (8, 6)', color: 'var(--c-a)', labelX: A.x + 8, labelY: A.y - 6, anchor: 'start' },
    { p: B, label: 'B (2, 1)', color: 'var(--c-b)', labelX: B.x + 8, labelY: B.y + 16, anchor: 'start' },
    { p: C, label: 'C (1, 7)', color: 'var(--c-c)', labelX: C.x + 8, labelY: C.y - 6, anchor: 'start' },
  ];

  return (
    <svg viewBox="0 0 480 380" role="img" aria-label="三篇文章的词频向量">
      <defs>
        <marker id="arrow-a" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <path d="M0,0 L8,3 L0,6 Z" fill="var(--c-a)" />
        </marker>
        <marker id="arrow-b" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <path d="M0,0 L8,3 L0,6 Z" fill="var(--c-b)" />
        </marker>
        <marker id="arrow-c" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <path d="M0,0 L8,3 L0,6 Z" fill="var(--c-c)" />
        </marker>
        <marker id="axis-arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <path d="M0,0 L8,3 L0,6 Z" fill="var(--svg-axis)" />
        </marker>
      </defs>

      {/* 网格线 */}
      {Array.from({ length: 9 }, (_, i) => (
        <line key={`gx${i}`} x1={O.x + i * S} y1={O.y} x2={O.x + i * S} y2={30}
          stroke="var(--svg-grid)" strokeWidth="1" strokeDasharray="2 4" />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <line key={`gy${i}`} x1={O.x} y1={O.y - i * S} x2={450} y2={O.y - i * S}
          stroke="var(--svg-grid)" strokeWidth="1" strokeDasharray="2 4" />
      ))}

      {/* 坐标轴 */}
      <line x1={O.x} y1={O.y} x2={452} y2={O.y} stroke="var(--svg-axis)" strokeWidth="1.5" markerEnd="url(#axis-arrow)" />
      <line x1={O.x} y1={O.y} x2={O.x} y2={22} stroke="var(--svg-axis)" strokeWidth="1.5" markerEnd="url(#axis-arrow)" />
      <text x={430} y={O.y + 22} className="svg-note" textAnchor="end">AI 出现次数</text>
      <text x={O.x + 10} y={26} className="svg-note">数据出现次数</text>

      {/* 刻度 */}
      {[2, 4, 6, 8].map((v) => (
        <text key={`tx${v}`} x={O.x + v * S} y={O.y + 18} className="svg-tick" textAnchor="middle">{v}</text>
      ))}
      {[2, 4, 6].map((v) => (
        <text key={`ty${v}`} x={O.x - 10} y={O.y - v * S + 4} className="svg-tick" textAnchor="end">{v}</text>
      ))}

      {/* 三个向量 */}
      {arrows.map(({ p, label, color, labelX, labelY, anchor }) => (
        <g key={label}>
          <line x1={O.x} y1={O.y} x2={p.x} y2={p.y} stroke={color} strokeWidth="2.5"
            markerEnd={`url(#arrow-${label[0].toLowerCase()})`} />
          <text x={labelX} y={labelY} className="svg-label" textAnchor={anchor} fill={color}>{label}</text>
        </g>
      ))}

      {/* 原点 */}
      <circle cx={O.x} cy={O.y} r="3" fill="var(--svg-axis)" />
    </svg>
  );
}

export function DotProjectionFigure() {
  // 演示：a 沿 x 轴方向，b 斜向上；b 在 a 方向上的投影用虚线落到 a 上
  const O = { x: 70, y: 300 };
  const aEnd = { x: 400, y: 300 };
  const bEnd = { x: 300, y: 120 };
  const foot = { x: 300, y: 300 };

  return (
    <svg viewBox="0 0 480 360" role="img" aria-label="点积的几何意义：投影">
      <defs>
        <marker id="dp-arrow-a" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <path d="M0,0 L8,3 L0,6 Z" fill="var(--c-a)" />
        </marker>
        <marker id="dp-arrow-b" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <path d="M0,0 L8,3 L0,6 Z" fill="var(--c-b)" />
        </marker>
      </defs>

      {/* a 方向所在直线 */}
      <line x1={O.x - 20} y1={O.y} x2={460} y2={O.y} stroke="var(--svg-axis)" strokeWidth="1" strokeDasharray="4 5" />

      {/* 向量 a */}
      <line x1={O.x} y1={O.y} x2={aEnd.x} y2={aEnd.y} stroke="var(--c-a)" strokeWidth="3" markerEnd="url(#dp-arrow-a)" />
      <text x={aEnd.x - 4} y={O.y + 26} className="svg-label" fill="var(--c-a)" textAnchor="end">a</text>

      {/* 向量 b */}
      <line x1={O.x} y1={O.y} x2={bEnd.x} y2={bEnd.y} stroke="var(--c-b)" strokeWidth="3" markerEnd="url(#dp-arrow-b)" />
      <text x={bEnd.x + 10} y={bEnd.y + 4} className="svg-label" fill="var(--c-b)">b</text>

      {/* 投影虚线 */}
      <line x1={bEnd.x} y1={bEnd.y} x2={foot.x} y2={foot.y} stroke="var(--c-b)" strokeWidth="1.5" strokeDasharray="5 5" />
      {/* 直角标记 */}
      <polyline points={`${foot.x - 12},${foot.y} ${foot.x - 12},${foot.y - 12} ${foot.x},${foot.y - 12}`}
        fill="none" stroke="var(--svg-axis)" strokeWidth="1.2" />

      {/* 投影区间高亮 */}
      <line x1={O.x} y1={O.y} x2={foot.x} y2={foot.y} stroke="var(--c-proj)" strokeWidth="8" strokeLinecap="round" opacity="0.45" />
      <text x={(O.x + foot.x) / 2} y={O.y + 28} className="svg-note" textAnchor="middle" fill="var(--c-proj)">
        b 在 a 方向上的投影
      </text>

      <circle cx={O.x} cy={O.y} r="3" fill="var(--svg-axis)" />
    </svg>
  );
}

// 图 key → 组件
export const figureMap = {
  'vector-basic': VectorBasicFigure,
  'dot-projection': DotProjectionFigure,
};
