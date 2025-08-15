export default function LessonCard({ lesson, onOpen }) {
    return (
      <div className="card bg-base-100 shadow-md hover:shadow-xl transition cursor-pointer" onClick={() => onOpen(lesson)}>
        <div className="card-body">
          <div className="flex items-center justify-between">
            <h2 className="card-title">{lesson.titleUz}</h2>
            <span className="badge badge-outline">{lesson.level}</span>
          </div>
          <p className="text-sm text-slate-500">⏱ {lesson.time}</p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary btn-sm">Ochish</button>
          </div>
        </div>
      </div>
    );
  }
  