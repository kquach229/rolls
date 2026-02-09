"use client";

import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-100 via-white to-slate-50 pt-28 pb-20 dark:border-slate-800 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 sm:pt-32 sm:pb-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(245,158,11,0.08),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(245,158,11,0.12),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16 lg:text-left">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white lg:text-6xl">
              Learn AWS cloud engineering the{" "}
              <span className="text-amber-500 dark:text-amber-400">smart way</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-600 sm:text-xl dark:text-slate-400">
              Beginner-friendly path to the AWS Cloud Practitioner exam. IAM, EC2, S3, Lambda, VPC, and more—with Rollie by your side.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
              <Link
                href="/demo"
                className="inline-flex items-center justify-center rounded-full bg-amber-500 px-8 py-4 text-base font-semibold text-slate-950 shadow-lg transition-all hover:bg-amber-400 hover:shadow-amber-500/25"
              >
                Try the learning path
              </Link>
              <span className="text-sm text-slate-500">Takes about 2 minutes</span>
            </div>
          </div>
          <div className="flex-shrink-0">
            <Rollie variant="full" size={280} className="drop-shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
