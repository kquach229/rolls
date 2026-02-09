import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";
import { awsCourse } from "@/data/courses/aws";

export default function CoursesPage() {
  const totalLessons = awsCourse.reduce(
    (sum, chapter) => sum + chapter.lessons.length,
    0
  );

  return (
    <main className="min-h-screen bg-slate-50 pt-24 pb-20 dark:bg-slate-950">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-8 flex items-center gap-4">
          <Rollie variant="full" size={80} />
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">AWS Cloud Practitioner path</h1>
            <p className="text-slate-600 dark:text-slate-400">
              {totalLessons} lessons to get you exam-ready. No coding required—just concepts and quizzes.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {awsCourse.map((chapter) => (
            <div
              key={chapter.id}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div className="mb-4">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{chapter.title}</h2>
                <p className="mt-1 text-slate-600 dark:text-slate-400">{chapter.description}</p>
              </div>
              <ul className="space-y-2">
                {chapter.lessons.map((lesson) => (
                  <li key={lesson.id}>
                    <Link
                      href={`/courses/${lesson.id}`}
                      className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-amber-500/40 hover:bg-amber-50/50 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-amber-500/40 dark:hover:bg-slate-800"
                    >
                      <div className="flex-1">
                        <h3 className="font-medium text-slate-900 dark:text-white">{lesson.title}</h3>
                        <p className="mt-1 text-sm text-slate-500">{lesson.description}</p>
                        {lesson.estimatedTime && (
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-600">
                            {lesson.estimatedTime} min
                            {lesson.exercises.length > 0 && (
                              <> • {lesson.exercises.length} quiz{lesson.exercises.length !== 1 ? "zes" : ""}</>
                            )}
                          </p>
                        )}
                      </div>
                      <svg
                        className="h-5 w-5 text-slate-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/courses/intro"
            className="inline-flex items-center justify-center rounded-full bg-amber-500 px-8 py-4 text-base font-semibold text-slate-950 transition-colors hover:bg-amber-400"
          >
            Start Learning →
          </Link>
        </div>
      </div>
    </main>
  );
}
