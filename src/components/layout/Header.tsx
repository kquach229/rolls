"use client";

import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-amber-950/20 dark:bg-slate-950/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-90">
          <Rollie variant="icon" size={36} />
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            rolls<span className="text-amber-500 dark:text-amber-400">.dev</span>
          </span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-6">
          <ThemeToggle />
          <Link
            href="/courses"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            Courses
          </Link>
          <Link
            href="/demo"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            Demo
          </Link>
          <Link
            href="/pricing"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            Pricing
          </Link>
          <Link
            href="/login"
            className="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
          >
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
}
