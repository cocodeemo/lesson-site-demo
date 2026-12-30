import { notFound } from 'next/navigation';
import { lessons, lessonOrder } from '../../../../content/lessons';
import { renderRichText } from '../../../../lib/math';
import { figureMap } from '../../../../components/Figures';
import Quiz from '../../../../components/Quiz';

// 构建时为每一课生成静态页面（配合 output: 'export'）
export function generateStaticParams() {
  return lessonOrder.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const lesson = lessons[slug];
  if (!lesson) return {};
  return {
    title: `第 ${lesson.no} 课 ${lesson.title}｜最小教学站模板`,
    description: lesson.lede,
  };
}

export default async function LessonPage({ params }) {
  const { slug } = await params;
  const lesson = lessons[slug];
  if (!lesson) notFound();

  const nextLesson = lesson.next ? lessons[lesson.next] : null;
  let figNo = 0;

  return (
    <div className="lesson-layout">
      {/* 侧边栏目录：由小节标题自动生成 */}
      <aside className="lesson-sidebar">
        <p className="sidebar-title">本课目录</p>
        <ol>
          {lesson.sections.map((s, i) => (
            <li key={i}>
              <a href={`#s${i + 1}`}>
                <span>{i + 1}</span>
                {s.title}
              </a>
            </li>
          ))}
          <li>
            <a href="#quiz"><span>?</span>学习小测验</a>
          </li>
        </ol>
      </aside>

      <article className="lesson-content">
        <header className="lesson-hero">
          <a className="lesson-back" href="/ai-llm">← 返回课程目录</a>
          <p className="lesson-meta">
            <strong>第 {lesson.no} 课</strong>
            <span>{lesson.volume}</span>
          </p>
          <h1>{lesson.title}</h1>
          <p className="lesson-lede">{renderRichText(lesson.lede)}</p>
        </header>

        <div className="lesson-body">
          {lesson.sections.map((s, i) => {
            const Fig = s.figure ? figureMap[s.figure] : null;
            if (Fig) figNo += 1;
            return (
              <section className="station" id={`s${i + 1}`} key={i}>
                <div className="station-head">
                  <span className="station-no">{i + 1}</span>
                  <h2>{s.title}</h2>
                </div>
                {s.body.map((p, pi) => (
                  <p key={pi}>{renderRichText(p)}</p>
                ))}
                {Fig && (
                  <figure className="fig">
                    <div className="fig-frame"><Fig /></div>
                    <figcaption>
                      <span className="fig-no">图 {lesson.no}-{figNo}</span>
                      {s.caption}
                    </figcaption>
                  </figure>
                )}
              </section>
            );
          })}

          {/* 总结卡片 */}
          <section className="recap">
            <h3>这一课你亲手发现了</h3>
            <ul>
              {lesson.recap.map((item, i) => (
                <li key={i}>{renderRichText(item)}</li>
              ))}
            </ul>
          </section>

          {/* 交互测验（客户端组件） */}
          <Quiz questions={lesson.quiz} />

          {nextLesson ? (
            <a className="next-card" href={`/ai-llm/lessons/${nextLesson.slug}`}>
              <span className="next-label">→ 下一课，第 {nextLesson.no} 课</span>
              <strong>{nextLesson.title}</strong>
              <span>{renderRichText(nextLesson.lede)}</span>
            </a>
          ) : (
            <a className="next-card" href="/ai-llm">
              <span className="next-label">示例课程已学完</span>
              <strong>回到课程目录</strong>
            </a>
          )}
        </div>
      </article>
    </div>
  );
}
