import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";

const faqs = [
  {
    q: "How do I reset my password?",
    a: "Go to the login page and click “Forgot password.” We’ll send a reset link to your email.",
  },
  {
    q: "How do I cancel my subscription?",
    a: "In your account settings, open Billing and click Cancel subscription. You’ll keep access until the end of your billing period.",
  },
  {
    q: "My code isn’t running correctly in an exercise. What should I do?",
    a: "Check the exercise hints (Rollie can help). Make sure your output matches what’s asked—e.g. exact text or numbers. If it still fails, contact support with the lesson and exercise name.",
  },
  {
    q: "Do you offer refunds?",
    a: "Yes. We offer a 30-day money-back guarantee. Email us within 30 days of purchase for a full refund.",
  },
];

export default function HelpPage() {
  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <Rollie variant="head" size={56} />
          <div>
            <h1 className="text-3xl font-bold text-white">Help</h1>
            <p className="text-slate-400">Answers to common questions.</p>
          </div>
        </div>

        <ul className="mt-12 space-y-6">
          {faqs.map(({ q, a }) => (
            <li
              key={q}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <h2 className="font-semibold text-white">{q}</h2>
              <p className="mt-2 text-slate-400">{a}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="font-semibold text-white">Still need help?</h2>
          <p className="mt-2 text-slate-400">
            <Link href="/contact" className="text-amber-400 hover:underline">
              Contact us
            </Link>{" "}
            and we’ll get back to you as soon as we can.
          </p>
        </div>
      </div>
    </main>
  );
}
