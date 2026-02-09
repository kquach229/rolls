import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";

const posts = [
  {
    slug: "why-aws-first",
    title: "Why we teach AWS first",
    excerpt:
      "AWS holds the largest share of the cloud market. Learning it first gives you skills that transfer and certifications that employers recognize.",
    date: "2024-01-15",
  },
  {
    slug: "iam-least-privilege",
    title: "IAM and the principle of least privilege",
    excerpt:
      "Grant only the permissions you need. We break down how to think about users, roles, and policies without opening the door to risk.",
    date: "2024-01-08",
  },
  {
    slug: "s3-vs-ebs",
    title: "When to use S3 vs EBS",
    excerpt:
      "Object storage vs block storage: use cases, trade-offs, and how to choose for your workload.",
    date: "2023-12-20",
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <Rollie variant="head" size={56} />
          <div>
            <h1 className="text-3xl font-bold text-white">Blog</h1>
            <p className="text-slate-400">Tips, concepts, and updates from rolls.dev.</p>
          </div>
        </div>

        <ul className="mt-12 space-y-8">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="block rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition-colors hover:border-amber-500/30 hover:bg-slate-800"
              >
                <time className="text-sm text-slate-500">{post.date}</time>
                <h2 className="mt-2 text-xl font-semibold text-white">{post.title}</h2>
                <p className="mt-2 text-slate-400">{post.excerpt}</p>
                <span className="mt-3 inline-block text-sm text-amber-400 hover:underline">
                  Read more →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
