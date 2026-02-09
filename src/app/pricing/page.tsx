import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Get started with the first chapters and see if rolls.dev is right for you.",
    features: [
      "Access to first 2 chapters",
      "Read-only after free chapters",
      "Community access",
      "Rollie hints on free content",
    ],
    cta: "Start free",
    href: "/demo",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "Full access to the AWS Cloud Engineering path. Cancel anytime.",
    features: [
      "Full course access",
      "All lessons and exercises",
      "Unlimited Rollie hints",
      "Progress tracking & certificates",
      "Email support",
    ],
    cta: "Start Pro",
    href: "/login?plan=pro",
    highlighted: true,
  },
  {
    name: "Annual",
    price: "$249",
    period: "/year",
    description: "Save 2 months. Best value for serious learners.",
    features: [
      "Everything in Pro",
      "2 months free vs monthly",
      "Lock in current price",
      "Priority support",
    ],
    cta: "Start Annual",
    href: "/login?plan=annual",
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Pricing</h1>
          <p className="mt-4 text-xl text-slate-400">
            One path. Simple pricing. No hidden fees.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-8 ${
                plan.highlighted
                  ? "border-amber-500/50 bg-slate-900/80 shadow-lg shadow-amber-500/10"
                  : "border-slate-800 bg-slate-900/50"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-slate-950">
                  Most popular
                </div>
              )}
              <h2 className="text-xl font-semibold text-white">{plan.name}</h2>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-slate-400">{plan.period}</span>
              </div>
              <p className="mt-2 text-slate-400">{plan.description}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-slate-300">
                    <svg
                      className="h-5 w-5 shrink-0 text-amber-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.href}
                className={`mt-8 block w-full rounded-full py-3 text-center font-semibold transition-colors ${
                  plan.highlighted
                    ? "bg-amber-500 text-slate-950 hover:bg-amber-400"
                    : "border border-slate-600 text-white hover:border-slate-500 hover:bg-slate-800"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-xl border border-slate-800 bg-slate-900/50 p-8 text-center">
          <Rollie variant="head" size={48} className="mx-auto" />
          <h3 className="mt-4 text-lg font-semibold text-white">30-day money-back guarantee</h3>
          <p className="mt-2 text-slate-400">
            Not satisfied? Email us within 30 days for a full refund. No questions asked.
          </p>
        </div>
      </div>
    </main>
  );
}
