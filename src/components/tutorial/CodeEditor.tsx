"use client";

import { useState, useEffect } from "react";

interface CodeEditorProps {
  starterCode: string;
  onCodeChange?: (code: string) => void;
  onSubmit?: (code: string) => void;
  readOnly?: boolean;
  height?: string;
}

export function CodeEditor({
  starterCode,
  onCodeChange,
  onSubmit,
  readOnly = false,
  height = "300px",
}: CodeEditorProps) {
  const [code, setCode] = useState(starterCode);

  useEffect(() => {
    setCode(starterCode);
  }, [starterCode]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newCode = e.target.value;
    setCode(newCode);
    onCodeChange?.(newCode);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = e.currentTarget.selectionStart;
      const end = e.currentTarget.selectionEnd;
      const newCode = code.substring(0, start) + "  " + code.substring(end);
      setCode(newCode);
      onCodeChange?.(newCode);
      // Set cursor position after the inserted tabs
      setTimeout(() => {
        e.currentTarget.selectionStart = e.currentTarget.selectionEnd = start + 2;
      }, 0);
    }
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      onSubmit?.(code);
    }
  };

  return (
    <div className="relative rounded-lg border border-slate-700 bg-slate-900 overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-700 bg-slate-800/50 px-4 py-2">
        <span className="text-xs font-mono text-slate-400">JavaScript</span>
        {!readOnly && (
          <span className="text-xs text-slate-500">
            Press <kbd className="px-1.5 py-0.5 rounded bg-slate-700 text-slate-300">Ctrl+Enter</kbd>{" "}
            or <kbd className="px-1.5 py-0.5 rounded bg-slate-700 text-slate-300">Cmd+Enter</kbd> to run
          </span>
        )}
      </div>
      <textarea
        value={code}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        readOnly={readOnly}
        className="w-full resize-none bg-transparent p-4 font-mono text-sm leading-relaxed text-slate-100 focus:outline-none selection:bg-amber-500/30"
        style={{ height, minHeight: height }}
        spellCheck={false}
        placeholder="// Write your code here..."
      />
    </div>
  );
}
