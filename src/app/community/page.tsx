import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <Rollie variant="full" size={120} className="mx-auto" />
          <h1 className="mt-6 text-3xl font-bold text-white">Community</h1>
          <p className="mt-2 text-slate-400">
            Connect with other learners and the rolls.dev team.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          <a
            href="https://discord.gg/rollsdev"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl border border-slate-700 bg-slate-900/50 p-6 transition-colors hover:border-amber-500/40 hover:bg-slate-800"
          >
            <h2 className="font-semibold text-white">Discord</h2>
            <p className="mt-2 text-slate-400">
              Chat, ask questions, and share progress. Our team and moderators are active daily.
            </p>
          </a>

          <a
            href="https://twitter.com/rollsdev"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl border border-slate-700 bg-slate-900/50 p-6 transition-colors hover:border-amber-500/40 hover:bg-slate-800"
          >
            <h2 className="font-semibold text-white">X (Twitter)</h2>
            <p className="mt-2 text-slate-400">
              Updates, tips, and community highlights. Follow @rollsdev.
            </p>
          </a>

          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <h2 className="font-semibold text-white">Code of conduct</h2>
            <p className="mt-2 text-slate-400">
              Be respectful and inclusive. We’re here to learn and help each other. Harassment
              and spam are not tolerated.
            </p>
            <Link href="/terms" className="mt-4 inline-block text-sm text-amber-400 hover:underline">
              Full terms →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
