import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
        <p className="mt-2 text-slate-500">Last updated: January 2024</p>

        <div className="mt-12 space-y-8 text-slate-300">
          <section>
            <h2 className="text-xl font-semibold text-white">1. Information we collect</h2>
            <p>
              We collect information you provide when you create an account (email, name if
              provided), when you use our learning platform (progress, exercise attempts), and
              when you contact us. We also collect technical data such as IP address and
              browser type for security and analytics.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white">2. How we use it</h2>
            <p>
              We use your information to provide and improve the service, to communicate with
              you (e.g. password resets, product updates), and to understand how rolls.dev is
              used so we can improve the curriculum and experience.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white">3. Data sharing</h2>
            <p>
              We do not sell your personal data. We may share data with service providers that
              help us operate (e.g. hosting, email, analytics) under strict agreements. We may
              disclose information if required by law.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white">4. Your rights</h2>
            <p>
              You can access, correct, or delete your account and associated data from your
              account settings or by contacting us. You may also request a copy of your data
              or object to certain processing where applicable by law.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white">5. Contact</h2>
            <p>
              For privacy-related questions or requests, contact us at{" "}
              <a href="mailto:privacy@rolls.dev" className="text-amber-400 hover:underline">
                privacy@rolls.dev
              </a>
              .
            </p>
          </section>
        </div>

        <p className="mt-12 text-sm text-slate-500">
          <Link href="/" className="text-amber-400 hover:underline">
            ← Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
