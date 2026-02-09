"use client";

import { useState } from "react";
import type { Exercise } from "@/data/courses/aws";
import { Rollie } from "@/components/mascot/Rollie";

interface ExerciseRunnerProps {
  exercise: Exercise;
  onComplete?: () => void;
}

export function ExerciseRunner({ exercise, onComplete }: ExerciseRunnerProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const isCorrect = submitted && selectedOption === exercise.correctOption;

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setSubmitted(true);
    if (selectedOption === exercise.correctOption && onComplete) {
      setTimeout(() => onComplete(), 800);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-6 dark:border-slate-700 dark:bg-slate-900/50">
        <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
          Check your understanding
        </h3>
        <p className="text-slate-700 dark:text-slate-300">{exercise.prompt}</p>
      </div>

      <div className="space-y-2">
        {exercise.options.map((option, index) => {
          const isSelected = selectedOption === index;
          const showCorrect = submitted && index === exercise.correctOption;
          const showWrong = submitted && isSelected && index !== exercise.correctOption;
          return (
            <button
              key={index}
              type="button"
              onClick={() => !submitted && setSelectedOption(index)}
              disabled={submitted}
              className={`w-full rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors disabled:cursor-default dark:border-slate-700 ${
                submitted
                  ? showCorrect
                    ? "border-green-500 bg-green-50 text-green-800 dark:bg-green-950/30 dark:text-green-200"
                    : showWrong
                      ? "border-red-500 bg-red-50 text-red-800 dark:bg-red-950/30 dark:text-red-200"
                      : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400"
                  : isSelected
                    ? "border-amber-500 bg-amber-50 text-slate-900 dark:border-amber-500 dark:bg-amber-950/30 dark:text-white"
                    : "border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800/50"
              }`}
            >
              <span className="mr-2 font-mono text-slate-500 dark:text-slate-400">
                {String.fromCharCode(65 + index)}.
              </span>
              {option}
              {showCorrect && (
                <span className="ml-2 text-green-600 dark:text-green-400">✓</span>
              )}
              {showWrong && (
                <span className="ml-2 text-red-600 dark:text-red-400">✗</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={handleSubmit}
          disabled={selectedOption === null || submitted}
          className="rounded-lg bg-amber-500 px-4 py-2 font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitted ? (isCorrect ? "Correct!" : "Try again") : "Submit"}
        </button>
        {exercise.hints && exercise.hints.length > 0 && !submitted && (
          <button
            type="button"
            onClick={() => setShowHint(!showHint)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            {showHint ? "Hide hint" : "Show hint"}
          </button>
        )}
      </div>

      {showHint && exercise.hints && exercise.hints.length > 0 && !submitted && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-50 p-4 dark:bg-amber-950/20">
          <div className="mb-2 flex items-center gap-2">
            <Rollie variant="head" size={32} />
            <span className="text-sm font-medium text-amber-700 dark:text-amber-400">Hint</span>
          </div>
          <p className="text-sm text-amber-800 dark:text-slate-300">{exercise.hints[0]}</p>
        </div>
      )}

      {submitted && exercise.explanation && (
        <div className="rounded-lg border border-green-500/30 bg-green-50 p-4 dark:bg-green-950/20">
          <div className="mb-2 flex items-center gap-2">
            <Rollie variant="head" size={32} />
            <span className="font-semibold text-green-800 dark:text-green-400">
              {isCorrect ? "Correct!" : "Explanation"}
            </span>
          </div>
          <p className="text-sm text-green-900 dark:text-slate-300">{exercise.explanation}</p>
        </div>
      )}

      {submitted && !isCorrect && (
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Review the explanation above and the lesson content, then try the next exercise or
          continue to the next lesson.
        </p>
      )}
    </div>
  );
}
