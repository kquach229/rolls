"use client";

const items = [
  {
    title: "Avoid tutorial hell",
    subtitle: "by building real cloud concepts",
    icon: "☁️",
  },
  {
    title: "Stay motivated",
    subtitle: "with a game-like curriculum",
    icon: "🎮",
  },
  {
    title: "Build portfolio projects",
    subtitle: "to prove your AWS skills",
    icon: "📁",
  },
  {
    title: "Delve deeper",
    subtitle: "into IAM, EC2, S3, Lambda, VPC",
    icon: "📚",
  },
  {
    title: "Learn flexibly online",
    subtitle: "without interrupting your life",
    icon: "🌐",
  },
  {
    title: "For a fraction of the cost",
    subtitle: "of bootcamps and cert prep",
    icon: "💰",
  },
];

export function ValueProps() {
  return (
    <section className="border-b border-slate-200 bg-slate-100 py-20 dark:border-slate-800 dark:bg-slate-950 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
            Built for beginners
          </h2>
          <p className="mt-4 text-xl text-slate-600 dark:text-slate-400">
            Clear lessons and quizzes—no coding required. Perfect for the AWS Cloud Practitioner exam.
          </p>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ title, subtitle, icon }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-amber-500/30 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:bg-slate-900/80"
            >
              <span className="text-3xl" role="img" aria-hidden>
                {icon}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
              <p className="mt-1 text-slate-600 dark:text-slate-400">{subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
