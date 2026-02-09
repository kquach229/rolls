import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";

export default function ForTeamsPage() {
  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">rolls.dev for Teams</h1>
          <p className="mt-4 text-xl text-slate-400">
            Upskill your engineering team on AWS—one path, one price.
          </p>
        </div>

        <div className="mt-16 space-y-8 text-slate-300">
          <section>
            <h2 className="text-xl font-semibold text-white">Why teams choose us</h2>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Single curriculum: everyone learns the same AWS cloud engineering path</li>
              <li>Progress visibility: see who’s on track and who needs support</li>
              <li>No scheduling: learn async, so it doesn’t block delivery</li>
              <li>Affordable: one subscription per seat, cancel anytime</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">What’s included</h2>
            <p>
              Full access to the AWS Cloud Engineering course for every seat: fundamentals, IAM,
              EC2, Lambda, S3, EBS, VPC, and more. Rollie hints, exercises, and progress
              tracking included.
            </p>
          </section>

          <section className="rounded-xl border border-slate-800 bg-slate-900/50 p-8">
            <Rollie variant="head" size={56} className="mx-auto" />
            <h3 className="mt-4 text-lg font-semibold text-white">Get in touch</h3>
            <p className="mt-2 text-slate-400">
              We’ll set you up with team pricing and a dedicated point of contact. No commitment
              until you’re ready.
            </p>
            <Link
              href="/contact?subject=team"
              className="mt-4 inline-block rounded-full bg-amber-500 px-6 py-3 font-semibold text-slate-950 hover:bg-amber-400"
            >
              Request team pricing
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
