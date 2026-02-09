import { Rollie } from "@/components/mascot/Rollie";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <Rollie variant="full" size={80} />
          <div>
            <h1 className="text-3xl font-bold text-white">About rolls.dev</h1>
            <p className="text-slate-400">We teach AWS cloud engineering the smart way.</p>
          </div>
        </div>

        <div className="mt-12 space-y-8 text-slate-300">
          <section>
            <h2 className="text-xl font-semibold text-white">Our mission</h2>
            <p>
              rolls.dev exists to help people become job-ready AWS cloud engineers. We believe the
              best way to learn is by doing—with clear concepts, hands-on exercises, and a guide
              (Rollie!) who asks the right questions instead of handing out answers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">What we offer</h2>
            <p>
              One curriculum: AWS Cloud Engineering. We cover fundamentals, IAM, EC2, Lambda,
              S3, EBS, VPC, and more. No fluff, no scattered tutorials—just a single path from zero
              to confidence.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">Rollie</h2>
            <p>
              Rollie is our mascot and the spirit of how we teach. In the product, Rollie appears
              as an AI assistant that uses the Socratic method: guiding you to discover answers
              yourself. That builds real understanding, not copy-paste skills.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">Contact</h2>
            <p>
              Questions? Reach us at{" "}
              <a href="mailto:hello@rolls.dev" className="text-amber-400 hover:underline">
                hello@rolls.dev
              </a>{" "}
              or through our <a href="/contact" className="text-amber-400 hover:underline">contact page</a>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
