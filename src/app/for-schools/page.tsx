import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";

export default function ForSchoolsPage() {
  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">rolls.dev for Schools</h1>
          <p className="mt-4 text-xl text-slate-400">
            Bring AWS cloud engineering into your classroom or program.
          </p>
        </div>

        <div className="mt-16 space-y-8 text-slate-300">
          <section>
            <h2 className="text-xl font-semibold text-white">Built for educators</h2>
            <p>
              Use rolls.dev as a primary resource or supplement. Our single-path curriculum
              (AWS Cloud Engineering) fits bootcamps, CS courses, and career-prep programs.
              Students learn at their own pace with Rollie’s guidance and hands-on exercises.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">What you get</h2>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Bulk seats at education-friendly pricing</li>
              <li>Progress and completion visibility per student</li>
              <li>No scheduling—async learning that fits any syllabus</li>
              <li>Consistent quality: one path, no guesswork</li>
            </ul>
          </section>

          <section className="rounded-xl border border-slate-800 bg-slate-900/50 p-8">
            <Rollie variant="head" size={56} className="mx-auto" />
            <h3 className="mt-4 text-lg font-semibold text-white">Partner with us</h3>
            <p className="mt-2 text-slate-400">
              Tell us about your program and we’ll set up school pricing and support.
            </p>
            <Link
              href="/contact?subject=school"
              className="mt-4 inline-block rounded-full bg-amber-500 px-6 py-3 font-semibold text-slate-950 hover:bg-amber-400"
            >
              Request school pricing
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
