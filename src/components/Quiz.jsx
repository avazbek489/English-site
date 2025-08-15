import { useState, useMemo } from "react";
import ProgressBar from "./ProgressBar";

export default function Quiz({ quiz = [], onFinish }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  const progress = useMemo(() => ((idx) / quiz.length) * 100, [idx, quiz.length]);
  const q = quiz[idx];

  function choose(i) {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.answer) setScore((s) => s + 1);
  }

  function next() {
    if (idx + 1 < quiz.length) {
      setIdx((i) => i + 1);
      setSelected(null);
    } else {
      onFinish?.({ score, total: quiz.length });
    }
  }

  return (
    <div className="space-y-4">
      <ProgressBar value={progress} />
      <div className="p-4 rounded-lg bg-base-200">
        <div className="text-sm text-slate-500 mb-1">Question {idx + 1} / {quiz.length}</div>
        <div className="text-lg font-medium">{q.q}</div>
      </div>

      <div className="grid gap-3">
        {q.options.map((opt, i) => {
          const state =
            selected === null
              ? "btn-outline"
              : i === q.answer
              ? "btn-success"
              : selected === i
              ? "btn-error"
              : "btn-outline";

          return (
            <button
              key={i}
              className={`btn ${state} justify-start`}
              onClick={() => choose(i)}
            >
              {opt}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between">
        <div className="text-slate-600">Score: {score}</div>
        <button className="btn btn-primary" onClick={next}>
          {idx + 1 < quiz.length ? "Keyingi savol" : "Yakunlash"}
        </button>
      </div>
    </div>
  );
}
