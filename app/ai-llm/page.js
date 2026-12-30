import { volumes, lessons } from '../../content/lessons';
import { renderRichText } from '../../lib/math';

export const metadata = {
  title: 'AI 大模型原理 · 课程目录',
  description: '按依赖关系排列的课程地图：数学给你语言，神经网络给你机器，Transformer 给你现在。',
};

export default function CourseHome() {
  return (
    <main className="course-home">
      <section className="hero">
        <p className="eyebrow">最小教学站模板</p>
        <h1>
          所有技术，<br />
          都是为了<em>解决问题</em>而出现的
        </h1>
        <p className="hero-sub">
          每课从一个你一眼就懂的问题出发，先给最朴素的方案，再亲手发现不足、迭代改好，
          把概念亲手「逼」出来。下面两课是模板自带的示例内容。
        </p>
      </section>

      {volumes.map((vol) => (
        <section className="volume" key={vol.id}>
          <div className="volume-head">
            <h2>{vol.title}</h2>
            <p>{vol.desc}</p>
            <span className="volume-count">{vol.lessons.length} 课</span>
          </div>
          <ol className="lesson-list">
            {vol.lessons.map((slug) => {
              const l = lessons[slug];
              return (
                <li key={slug}>
                  <a className="lesson-card" href={`/ai-llm/lessons/${slug}`}>
                    <span className="lesson-no">{String(l.no).padStart(2, '0')}</span>
                    <span className="lesson-info">
                      <strong>{l.title}</strong>
                      <span>{renderRichText(l.lede)}</span>
                    </span>
                    <span className="lesson-arrow">→</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </main>
  );
}
