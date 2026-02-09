import { notFound } from "next/navigation";
import Link from "next/link";
import { getLessonById, getChapterByLessonId, awsCourse } from "@/data/courses/aws";
import { LessonViewer } from "@/components/tutorial/LessonViewer";

interface LessonPageProps {
  params: Promise<{ lessonId: string }>;
}

export async function generateStaticParams() {
  const allLessons = awsCourse.flatMap((chapter) => chapter.lessons);
  return allLessons.map((lesson) => ({
    lessonId: lesson.id,
  }));
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { lessonId } = await params;
  const lesson = getLessonById(lessonId);
  const chapter = getChapterByLessonId(lessonId);

  if (!lesson || !chapter) {
    notFound();
  }

  const chapterLessons = chapter.lessons;
  const currentIndex = chapterLessons.findIndex((l) => l.id === lessonId);
  const nextLesson =
    currentIndex < chapterLessons.length - 1 ? chapterLessons[currentIndex + 1] : null;
  const prevLesson = currentIndex > 0 ? chapterLessons[currentIndex - 1] : null;

  return (
    <main className="min-h-screen bg-slate-50 pt-24 pb-20 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav className="mb-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Link href="/courses" className="hover:text-slate-900 dark:hover:text-white">
            Courses
          </Link>
          <span>/</span>
          <span className="text-slate-700 dark:text-slate-300">{lesson.title}</span>
        </nav>

        <LessonViewer lesson={lesson} />

        <div className="mt-12 flex items-center justify-between border-t border-slate-200 pt-8 dark:border-slate-800">
          {prevLesson ? (
            <Link
              href={`/courses/${prevLesson.id}`}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {prevLesson.title}
            </Link>
          ) : (
            <div />
          )}

          <Link
            href="/courses"
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            Course Overview
          </Link>

          {nextLesson ? (
            <Link
              href={`/courses/${nextLesson.id}`}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {nextLesson.title}
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </main>
  );
}
