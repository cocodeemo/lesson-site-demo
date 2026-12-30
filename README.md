# lesson-site-demo

最小教学 / 科普文章网站模板：**Next.js App Router + 静态导出**，课程内容数据驱动，`[slug]` 动态路由统一渲染，支持 KaTeX 公式、内联 SVG 图解和交互测验。

- 暖纸色主题、圆形序号小节、图注卡片、总结卡、测验、深色「下一课」卡片
- 无 UI 框架、无外链字体，依赖只有 `next` / `react` / `katex`
- `npm run build` 导出纯静态文件到 `out/`，可直接放 Nginx、Cloudflare Pages、GitHub Pages

## 快速开始

环境要求：Node.js 18.18+（实测 Node 22）。

```bash
# 安装依赖
npm install

# 开发预览（默认端口 3100）
npm run dev
# 打开 http://localhost:3100/ai-llm

# 构建静态站点，产物在 out/
npm run build

# 本地预览构建产物
npm start
```

## 目录结构

```
app/
  layout.js                         全站顶栏与全局样式入口
  page.js                           根路径重定向到 /ai-llm
  globals.css                       全部样式（暖纸色主题）
  ai-llm/page.js                    课程目录页（按卷列出课程）
  ai-llm/lessons/[slug]/page.js     课程详情页，generateStaticParams 生成静态页
content/
  lessons.js                        课程数据（所有内容都在这里）
components/
  Figures.jsx                       内联 SVG 图解，按 key 注册到 figureMap
  Quiz.jsx                          客户端测验组件（选中 / 提交 / 判分 / 讲解）
lib/
  math.js                           行内 $...$ 的 KaTeX 渲染与 **粗体** 解析
```

## 如何新增一课

只需要改两个地方：`content/lessons.js` 和（可选）`components/Figures.jsx`。

### 1. 在 `content/lessons.js` 添加课程数据

在 `lessons` 对象里加一条，字段说明：

```js
'math-03-matrix': {
  slug: 'math-03-matrix',        // 与 key 一致，决定访问地址 /ai-llm/lessons/math-03-matrix
  no: 3,                         // 课程序号
  volume: '卷一 基础数学',        // 所属卷
  title: '什么是矩阵',
  lede: '神经网络每一层都在做「把一组数字变成另一组数字」的变换……',
  sections: [                    // 正文小节，页面自动编号 1、2、3……
    {
      title: '小节标题',
      body: [
        '段落支持 **粗体** 和行内公式 $a \\cdot b = |a||b|\\cos\\theta$。',
        '每个字符串是一段。',
      ],
      figure: 'vector-basic',    // 可选，填 figureMap 里的 key
      caption: '图注说明文字',     // 可选，有 figure 时显示
    },
  ],
  recap: [                       // 总结卡片，同样支持公式和粗体
    '**要点一**：一句话总结。',
  ],
  quiz: [                        // 小测验，可多题
    {
      q: '题干',
      options: ['选项 A', '选项 B', '选项 C', '选项 D'],
      answer: 1,                 // 正确选项下标，从 0 开始
      explain: '提交后显示的讲解',
    },
  ],
  next: null,                    // 下一课的 slug，没有就填 null
},
```

### 2. 在 `volumes` 里登记

找到对应的卷，把新课的 slug 加进 `lessons` 数组，目录页才会显示：

```js
export const volumes = [
  {
    id: 'vol1',
    title: '卷一 基础数学',
    desc: '机器如何「看见」世界？',
    lessons: ['math-01-vector', 'math-02-ops', 'math-03-matrix'],
  },
];
```

### 3. 把上一课的 `next` 指向新课

```js
// 上一课的 next 字段
next: 'math-03-matrix',
```

改完后执行 `npm run build`，构建通过即新增成功。

## 如何新增图解

图解是手写内联 SVG（矢量、随主题变色），在 `components/Figures.jsx` 里加一个组件并注册：

```jsx
export function MyFigure() {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label="图解说明">
      <line x1="70" y1="300" x2="400" y2="300" stroke="var(--svg-axis)" strokeWidth="1.5" />
      <text x="100" y="320" className="svg-note">标注文字</text>
    </svg>
  );
}

// 注册到映射表，data 里 figure 字段填这个 key
export const figureMap = {
  'vector-basic': VectorBasicFigure,
  'dot-projection': DotProjectionFigure,
  'my-figure': MyFigure,
};
```

可用配色变量：`--c-a`（陶土红）、`--c-b`（墨绿）、`--c-c`（靛蓝）、`--c-proj`（琥珀）、`--svg-axis`（坐标轴）、`--svg-grid`（网格线）。文字 class 用 `svg-label` / `svg-note` / `svg-tick`。

## 公式写法

正文、图注、测验选项里都支持：

- 行内公式：`$a \cdot b = |a||b|\cos\theta$`（反斜杠在 JS 字符串里写 `\\`）
- 粗体：`**重点**`

公式由 KaTeX 在构建时渲染成 HTML，不依赖客户端 JS。

## 部署

`npm run build` 后把 `out/` 目录上传即可：

- **Nginx**：静态目录指向 `out/`，`try_files $uri $uri/ $uri/index.html =404;`
- **Cloudflare Pages / Vercel**：构建命令 `npm run build`，输出目录 `out`
- **GitHub Pages**：把 `out/` 推到 `gh-pages` 分支

## 样式规范

配色、字体、版式、动效等视觉规范见 [AGENTS.md](./AGENTS.md) 的「视觉风格」一节，所有样式集中在 `app/globals.css`。
