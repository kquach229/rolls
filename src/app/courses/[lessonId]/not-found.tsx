import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <Rollie variant="full" size={160} className="mx-auto opacity-90" />
        <h1 className="mt-8 text-3xl font-bold text-white">Lesson not found</h1>
        <p className="mt-4 text-slate-400">
          The lesson you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/courses"
          className="mt-8 inline-block rounded-full bg-amber-500 px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-amber-400"
        >
          Back to AWS Cloud Engineering
        </Link>
      </div>
    </main>
  );
}
