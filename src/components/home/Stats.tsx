"use client";

const stats = [
  { value: "50K+", label: "cloud engineers learning" },
  { value: "2M+", label: "lessons completed" },
  { value: "98%", label: "job readiness score" },
];

export function Stats() {
  return (
    <section className="border-b border-slate-800 bg-slate-950 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Join thousands learning AWS
          </h2>
          <p className="mt-2 text-slate-400">Be part of a growing community of cloud builders.</p>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-12 sm:gap-20">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-4xl font-bold text-amber-400 sm:text-5xl">{value}</p>
              <p className="mt-1 text-slate-400">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
