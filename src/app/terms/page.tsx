import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-white">Terms of Service</h1>
        <p className="mt-2 text-slate-500">Last updated: January 2024</p>

        <div className="mt-12 space-y-8 text-slate-300">
          <section>
            <h2 className="text-xl font-semibold text-white">1. Acceptance</h2>
            <p>
              By using rolls.dev, you agree to these Terms of Service. If you do not agree,
              do not use the service.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white">2. Use of the service</h2>
            <p>
              You must use the service in compliance with applicable laws and our policies.
              You may not share accounts, scrape content, reverse engineer the platform, or use
              it to harm others. We reserve the right to suspend or terminate accounts that
              violate these terms.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white">3. Subscriptions and payments</h2>
            <p>
              Paid subscriptions are billed in advance (monthly or annually). You may cancel
              at any time; access continues until the end of the current billing period. We
              offer a 30-day money-back guarantee for first-time subscribers; refund
              requests must be sent to us within 30 days of purchase.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white">4. Intellectual property</h2>
            <p>
              The rolls.dev platform, curriculum, and content (including Rollie and other
              branding) are owned by us. You receive a limited license to access and use them
              for personal (or authorized organizational) learning. You may not copy,
              redistribute, or resell our content.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white">5. Disclaimer</h2>
            <p>
              The service is provided “as is.” We do not guarantee specific career or
              certification outcomes. Use of AWS and other third-party services is subject
              to their respective terms and policies.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white">6. Contact</h2>
            <p>
              For questions about these terms, contact us at{" "}
              <a href="mailto:hello@rolls.dev" className="text-amber-400 hover:underline">
                hello@rolls.dev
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
