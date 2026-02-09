import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-slate-50 pt-24 pb-20 dark:bg-slate-950">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <Rollie variant="full" size={180} className="mx-auto" />
        <h1 className="mt-8 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          Try the learning path
        </h1>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          Get a quick taste of the AWS Cloud Engineering curriculum. You&apos;ll start with
          the basics and run your first exercise with Rollie.
        </p>
        <Link
          href="/courses/intro"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-amber-500 px-8 py-4 text-base font-semibold text-slate-950 transition-colors hover:bg-amber-400"
        >
          Start demo — Introduction to AWS
        </Link>
        <p className="mt-6">
          <Link href="/" className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
            ← Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
