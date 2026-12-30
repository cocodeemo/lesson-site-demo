'use client';

import { useState } from 'react';
import { renderRichText } from '../lib/math';

// 客户端交互组件：选中选项 → 提交判分 → 显示讲解
export default function Quiz({ questions }) {
  // 每题独立状态：{ selected: number | null, submitted: boolean }
  const [state, setState] = useState(
    questions.map(() => ({ selected: null, submitted: false }))
  );

  const pick = (qi, oi) => {
    setState((prev) =>
      prev.map((s, i) => (i === qi && !s.submitted ? { ...s, selected: oi } : s))
    );
  };

  const submit = (qi) => {
    setState((prev) =>
      prev.map((s, i) => (i === qi && s.selected !== null ? { ...s, submitted: true } : s))
    );
  };

  return (
    <section className="station quiz" id="quiz">
      <div className="station-head">
        <h2>学习小测验</h2>
      </div>
      <p className="quiz-intro">做完这一课，来检测一下核心知识点。选出你的答案后点击「提交」，即可看到正确选项与讲解。</p>

      {questions.map((q, qi) => {
        const s = state[qi];
        const correct = s.submitted && s.selected === q.answer;
        return (
          <div className="quiz-item" key={qi}>
            <div className="quiz-q">
              <span className="quiz-q-no">Q{qi + 1}</span>
              <span>{renderRichText(q.q)}</span>
            </div>
            <div className="quiz-options" role="radiogroup">
              {q.options.map((opt, oi) => {
                let cls = 'quiz-option';
                if (s.selected === oi) cls += ' selected';
                if (s.submitted) {
                  if (oi === q.answer) cls += ' is-correct';
                  else if (s.selected === oi) cls += ' is-wrong';
                }
                return (
                  <button
                    key={oi}
                    type="button"
                    role="radio"
                    aria-checked={s.selected === oi}
                    className={cls}
                    onClick={() => pick(qi, oi)}
                    disabled={s.submitted}
                  >
                    <span className="quiz-option-key">{String.fromCharCode(65 + oi)}</span>
                    <span className="quiz-option-text">{renderRichText(opt)}</span>
                  </button>
                );
              })}
            </div>
            {!s.submitted ? (
              <button
                type="button"
                className="quiz-submit"
                disabled={s.selected === null}
                onClick={() => submit(qi)}
              >
                提交答案
              </button>
            ) : (
              <div className={`quiz-result ${correct ? 'ok' : 'bad'}`}>
                <strong>{correct ? '回答正确' : `回答错误，正确答案是 ${String.fromCharCode(65 + q.answer)}`}</strong>
                <p>{renderRichText(q.explain)}</p>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
