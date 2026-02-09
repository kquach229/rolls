"use client";

import { useState } from "react";
import type { Lesson } from "@/data/courses/aws";
import { ExerciseRunner } from "./ExerciseRunner";
import { VideoEmbed } from "./VideoEmbed";
import { Rollie } from "@/components/mascot/Rollie";
import ReactMarkdown from "react-markdown";

interface LessonViewerProps {
  lesson: Lesson;
  onComplete?: () => void;
}

export function LessonViewer({ lesson, onComplete }: LessonViewerProps) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<Set<number>>(new Set());

  const handleExerciseComplete = () => {
    const newCompleted = new Set(completedExercises);
    newCompleted.add(currentExerciseIndex);
    setCompletedExercises(newCompleted);

    // Move to next exercise if available
    if (currentExerciseIndex < lesson.exercises.length - 1) {
      setTimeout(() => {
        setCurrentExerciseIndex(currentExerciseIndex + 1);
      }, 1000);
    } else {
      // All exercises completed
      if (onComplete) {
        setTimeout(() => {
          onComplete();
        }, 1000);
      }
    }
  };

  const currentExercise = lesson.exercises[currentExerciseIndex];
  const progress = lesson.exercises.length > 0 
    ? ((completedExercises.size + (completedExercises.has(currentExerciseIndex) ? 1 : 0)) / lesson.exercises.length) * 100 
    : 0;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <Rollie variant="head" size={56} />
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{lesson.title}</h1>
            <p className="text-slate-600 dark:text-slate-400">{lesson.description}</p>
          </div>
        </div>
        {lesson.estimatedTime && (
          <p className="text-sm text-slate-500">
            Estimated time: {lesson.estimatedTime} minutes
          </p>
        )}
      </div>

      {/* Progress Bar - only when there are exercises */}
      {lesson.exercises.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
            <span>Quiz {currentExerciseIndex + 1} of {lesson.exercises.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full bg-amber-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="prose max-w-none dark:prose-invert">
        <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900/50">
          <div className="markdown-content text-slate-700 dark:text-slate-300">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className="mb-3 mt-6 text-xl font-semibold text-slate-900 dark:text-white">{children}</h2>
                ),
                p: ({ children }) => <p className="mb-4 leading-relaxed">{children}</p>,
                code: ({ children, className }) => {
                  const isInline = !className;
                  return isInline ? (
                    <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-sm text-amber-700 dark:bg-slate-800 dark:text-amber-400">
                      {children}
                    </code>
                  ) : (
                    <code className={className}>{children}</code>
                  );
                },
                pre: ({ children }) => (
                  <pre className="mb-4 overflow-x-auto rounded-lg bg-slate-100 p-4 dark:bg-slate-800">
                    {children}
                  </pre>
                ),
                ul: ({ children }) => <ul className="mb-4 ml-6 list-disc">{children}</ul>,
                li: ({ children }) => <li className="mb-2">{children}</li>,
              }}
            >
              {lesson.content}
            </ReactMarkdown>
          </div>
        </div>
      </div>

      {/* Videos - optional */}
      {lesson.videos && lesson.videos.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Watch and learn</h2>
          {lesson.videos.map((video, idx) => (
            <VideoEmbed key={idx} video={video} />
          ))}
        </div>
      )}

      {/* Quiz - only when this lesson has exercises */}
      {currentExercise && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Check your understanding</h2>
          <ExerciseRunner exercise={currentExercise} onComplete={handleExerciseComplete} />
        </div>
      )}

      {/* Quiz navigation - only when more than one exercise */}
      {lesson.exercises.length > 1 && (
        <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
          <button
            onClick={() => setCurrentExerciseIndex(Math.max(0, currentExerciseIndex - 1))}
            disabled={currentExerciseIndex === 0}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            ← Previous
          </button>
          <span className="text-sm text-slate-500 dark:text-slate-400">
            {currentExerciseIndex + 1} / {lesson.exercises.length}
          </span>
          <button
            onClick={() =>
              setCurrentExerciseIndex(
                Math.min(lesson.exercises.length - 1, currentExerciseIndex + 1)
              )
            }
            disabled={currentExerciseIndex === lesson.exercises.length - 1}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
