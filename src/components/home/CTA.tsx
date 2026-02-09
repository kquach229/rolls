"use client";

import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";

export function CTA() {
  return (
    <section className="bg-slate-950 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Rollie variant="full" size={160} className="mx-auto opacity-90" />
        <h2 className="mt-8 text-3xl font-bold text-white sm:text-4xl">
          Ready to roll?
        </h2>
        <p className="mt-4 text-lg text-slate-400">
          Start the free demo and see why thousands choose rolls.dev to learn AWS cloud
          engineering.
        </p>
        <Link
          href="/demo"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-amber-500 px-10 py-4 text-lg font-semibold text-slate-950 transition-colors hover:bg-amber-400"
        >
          Try the learning path — it takes 2 minutes
        </Link>
      </div>
    </section>
  );
}
