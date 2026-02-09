"use client";

import { Rollie } from "@/components/mascot/Rollie";

export function MascotSection() {
  return (
    <section className="border-b border-slate-800 bg-slate-900/30 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          <div className="flex-shrink-0">
            <Rollie variant="full" size={220} />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Meet Rollie, your cloud buddy
            </h2>
            <p className="mt-4 text-xl text-slate-400">
              An AI assistant that uses the Socratic method to deepen your understanding—not hand
              out answers. Rollie helps you think like a cloud engineer.
            </p>
            <div className="mt-8 rounded-xl border border-slate-700 bg-slate-800/50 p-6 text-left">
              <p className="text-sm text-slate-500">Student:</p>
              <p className="mt-1 text-slate-300">
                &quot;I don&apos;t get when to use S3 vs EBS for storage.&quot;
              </p>
              <div className="mt-4 flex items-center gap-3">
                <Rollie variant="head" size={48} />
                <div>
                  <p className="text-sm font-medium text-amber-400">Rollie</p>
                  <p className="text-slate-400">
                    &quot;Think about it: does your workload need a filesystem attached to one
                    instance, or object storage that many services can access? Which one scales
                    with objects and HTTP?&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
