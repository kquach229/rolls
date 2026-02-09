"use client";

const faqs = [
  {
    q: "Can I try rolls.dev for free?",
    a: "Yes! Create an account and start learning for free. You'll get full access to the first few chapters. After that, you can continue in read-only mode or subscribe for full access.",
  },
  {
    q: "Do I need prior cloud experience?",
    a: "No. We start from the basics—what AWS is, regions, the console, and CLI. If you're comfortable with basic tech concepts, you're ready.",
  },
  {
    q: "How long until I'm job-ready?",
    a: "Most students following our path need about 6–12 months part-time. It depends on your pace and how much you practice. We focus on concepts and hands-on exercises that align with real roles.",
  },
  {
    q: "What makes rolls.dev different?",
    a: "We focus entirely on AWS cloud engineering—one path, no fluff. Rollie guides you with questions instead of answers, and you build real understanding through interactive lessons.",
  },
];

export function FAQ() {
  return (
    <section className="border-b border-slate-800 bg-slate-950 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-slate-400">Got questions? We&apos;ve got answers.</p>
        </div>
        <ul className="mt-12 space-y-6">
          {faqs.map(({ q, a }) => (
            <li
              key={q}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition-colors hover:border-slate-700"
            >
              <h3 className="font-semibold text-white">{q}</h3>
              <p className="mt-2 text-slate-400">{a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
