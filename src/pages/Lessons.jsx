import { useMemo, useState } from "react";
import LESSONS from "../data/lessonsData";
import LessonCard from "../components/LessonCard";
import Quiz from "../components/Quiz";
import ProgressBar from "../components/ProgressBar";
import useLocalStorage from "../hooks/useLocalStorage";

export default function Lessons() {
  const [open, setOpen] = useState(null); // tanlangan lesson
  const [mode, setMode] = useState("article"); // 'article' | 'quiz' | 'result'
  const [result, setResult] = useState(null);
  const [progressMap, setProgressMap] = useLocalStorage("lessonProgress", {});

  const sorted = useMemo(() => {
    const order = { A1: 1, A2: 2, "Pre-Intermediate": 3 };
    return [...LESSONS].sort((a, b) => order[a.level] - order[b.level]);
  }, []);

  function openLesson(lesson) {
    setOpen(lesson);
    setMode("article");
    setResult(null);
  }

  function closeLesson() {
    setOpen(null);
    setMode("article");
    setResult(null);
  }

  function startQuiz() {
    setMode("quiz");
  }

  function finishQuiz({ score, total }) {
    const pct = Math.round((score / total) * 100);
    setResult({ score, total, pct });
    setMode("result");
    setProgressMap((m) => ({ ...m, [open.slug]: Math.max(pct, m[open.slug] || 0) }));
  }

  return (
    <div className="space-y-6">
      {!open && (
        <>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Darslar (A1 → Pre-Intermediate)</h1>
            <span className="badge badge-primary">20 ta mavzu</span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sorted.map((ls) => (
              <div key={ls.id} className="relative">
                <LessonCard lesson={ls} onOpen={openLesson} />
                <div className="absolute left-4 right-4 -bottom-3 bg-base-100 rounded-lg shadow p-2">
                  <div className="text-xs text-slate-500 mb-1">Progress</div>
                  <ProgressBar value={progressMap[ls.slug] || 0} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {open && mode === "article" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <button className="btn btn-ghost" onClick={closeLesson}>← Ortga</button>
            <h2 className="text-2xl font-bold">{open.titleUz}</h2>
            <span className="badge badge-outline ml-auto">{open.level}</span>
            <span className="badge badge-ghost">⏱ {open.time}</span>
          </div>

          <article className="prose max-w-none">
            {open.article.map((sec, i) => (
              <section key={i} className="mb-6">
                <h3>{sec.h}</h3>
                {sec.p.map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
              </section>
            ))}
          </article>

          <div className="flex items-center justify-between p-3 rounded-lg bg-base-200">
            <div className="text-sm text-slate-600">
              O‘qishni tugatdingizmi? Bilimingizni qisqa sinov bilan tekshiring.
            </div>
            <button className="btn btn-primary" onClick={startQuiz}>Quizni boshlash</button>
          </div>
        </div>
      )}

      {open && mode === "quiz" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <button className="btn btn-ghost" onClick={() => setMode("article")}>← Maqolaga qaytish</button>
            <h2 className="text-2xl font-bold">Quiz — {open.titleUz}</h2>
          </div>
          <Quiz quiz={open.quiz} onFinish={finishQuiz} />
        </div>
      )}

      {open && mode === "result" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <button className="btn btn-ghost" onClick={() => setMode("article")}>← Maqolaga qaytish</button>
            <h2 className="text-2xl font-bold">Natija</h2>
          </div>

          <div className="card bg-base-100 shadow">
            <div className="card-body">
              <div className="text-lg">Score: <span className="font-semibold">{result.score} / {result.total}</span></div>
              <ProgressBar value={result.pct} />
              <div className="card-actions justify-end">
                <button className="btn" onClick={() => setMode("quiz")}>Qayta ishlash</button>
                <button className="btn btn-primary" onClick={closeLesson}>Boshqa darslar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
