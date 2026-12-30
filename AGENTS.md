# lesson-site-demo

## 定位

最小教学网站模板（Next.js App Router + 静态导出），复刻 xuanyuancode 教学页的结构：课程数据驱动 + `[slug]` 动态路由 + KaTeX 公式 + 内联 SVG 图解 + 交互测验。仅作模板参考，不是正式业务项目。

## 目录结构

- `app/layout.js`：全站顶栏与全局样式入口
- `app/page.js`：根路径重定向到 `/ai-llm`
- `app/ai-llm/page.js`：课程目录页（按卷列出课程）
- `app/ai-llm/lessons/[slug]/page.js`：课程详情页，`generateStaticParams` 生成静态页面
- `content/lessons.js`：课程数据（新增一课只改这里）
- `components/Figures.jsx`：内联 SVG 图解，按 key 映射
- `components/Quiz.jsx`：客户端测验组件（选中、提交、判分、讲解）
- `lib/math.js`：行内 `$...$` KaTeX 渲染与 `**粗体**` 解析
- `app/globals.css`：全部样式（暖纸色主题）

## 常用命令

- 安装依赖：`npm install`
- 开发预览：`npm run dev`（http://localhost:3100/ai-llm）
- 构建：`npm run build`，静态产物在 `out/`，可直接丢 Nginx 或 Cloudflare Pages

## 验证命令

```powershell
npm run build
```

构建成功且生成 `out/ai-llm/lessons/math-02-ops/index.html` 即通过。

## 约定

- 新增课程：在 `content/lessons.js` 的 `lessons` 加条目、在 `volumes[].lessons` 登记 slug；新图解在 `components/Figures.jsx` 加组件并注册到 `figureMap`。
- 不引入 UI 框架与字体 CDN，保持零额外依赖（仅 next/react/katex）。

## 视觉风格（科普 / 教学文章复用规范）

用户已认可此风格，后续做科普类文章/教学页默认沿用，实现见 `app/globals.css`。

- **配色（暖纸色主题）**：页面底 `#f6f3ec`，卡片底 `#fffdf8`，正文墨色 `#23211d`，次要文字 `#6f6a60`，描边 `#e4dfd4`，强调色陶土红 `#b4552d`（浅底 `#f7e9e1`）；正确绿 `#2f6f5e`，错误红 `#b03a3a`
- **图解配色**：`--c-a #b4552d`、`--c-b #2f6f5e`、`--c-c #5a5fa8`、`--c-proj #d9a441`，坐标轴 `#4a4a48`，网格虚线 `#e6e0d3`
- **字体**：系统无衬线（PingFang SC / Microsoft YaHei），编号、刻度、标签用等宽（JetBrains Mono / Consolas），不引外链字体
- **顶栏**：吸顶、半透明 `rgba(246,243,236,.88)` + `backdrop-filter: blur(10px)`、底部 1px 描边
- **版式**：目录页 900px 单栏；详情页 `220px 粘性侧边目录 + 正文` 两栏，≤860px 折叠单栏；正文行高 1.9
- **内容结构**：eyebrow 等宽小标签 → 大标题（关键词强调色 + 3px 下划线）→ 引导语；小节 = 32px 圆形序号 + h2；图解 = 白底圆角框 + 图注（等宽图号 + 说明）；总结卡 = 左侧 4px 强调色边框；测验 = 圆角选项卡 A/B/C/D，选中强调色、正确绿、错误红；下一课 = 墨色反白圆角卡片
- **图解做法**：内联 SVG 矢量绘制，不用位图；坐标轴带箭头 marker，网格用虚线，标注文字 11–12px
- **公式**：KaTeX 行内渲染，字号 1.05em
- **动效**：hover 上浮 2px + 轻阴影，过渡 0.15–0.2s，不引动画库
