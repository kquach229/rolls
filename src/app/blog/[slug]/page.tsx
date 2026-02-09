import Link from "next/link";
import { notFound } from "next/navigation";
import { Rollie } from "@/components/mascot/Rollie";

const posts: Record<
  string,
  { title: string; date: string; content: string }
> = {
  "why-aws-first": {
    title: "Why we teach AWS first",
    date: "2024-01-15",
    content: `
AWS holds the largest share of the public cloud market. Learning it first gives you skills that transfer and certifications that employers recognize.

We chose to focus rolls.dev entirely on AWS cloud engineering so you get one clear path: no juggling multiple clouds before you've built depth. Once you understand regions, IAM, compute, storage, and networking on AWS, moving to another provider is easier—the concepts carry over.

If you're aiming for a cloud or DevOps role, starting with AWS is a strong bet. Rollie will be with you every step of the way.
    `.trim(),
  },
  "iam-least-privilege": {
    title: "IAM and the principle of least privilege",
    date: "2024-01-08",
    content: `
Grant only the permissions you need. That's the principle of least privilege, and it's at the heart of IAM (Identity and Access Management) on AWS.

We break down how to think about users, groups, roles, and policies without opening the door to risk. Start restrictive, then add permissions when you have a clear reason. Use roles instead of long-term access keys where you can, and turn on MFA for human users.

In our IAM lessons, Rollie will guide you through building a mental model that sticks—so you're not just copying policy JSON, but understanding why each permission matters.
    `.trim(),
  },
  "s3-vs-ebs": {
    title: "When to use S3 vs EBS",
    date: "2023-12-20",
    content: `
Object storage vs block storage: use cases, trade-offs, and how to choose for your workload.

S3 is object storage: you store and retrieve objects (files) in buckets. It's highly durable, scales to huge amounts of data, and is accessed over HTTP. Use it for backups, static assets, data lakes, and when many services need to read or write the same data.

EBS is block storage: volumes attached to EC2 instances, like a hard drive. Use it when you need a filesystem, low latency, or consistent performance for a single instance. Each volume is attached to one instance at a time.

In the course we go deeper with exercises so you can confidently choose the right storage for the job.
    `.trim(),
  },
};

export async function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <nav className="mb-8 text-sm text-slate-400">
          <Link href="/blog" className="hover:text-white">
            ← Blog
          </Link>
        </nav>
        <article>
          <h1 className="text-3xl font-bold text-white">{post.title}</h1>
          <time className="mt-2 block text-slate-500">{post.date}</time>
          <div className="mt-8 whitespace-pre-line text-slate-300">{post.content}</div>
        </article>
        <div className="mt-12 flex items-center gap-4 border-t border-slate-800 pt-8">
          <Rollie variant="head" size={40} />
          <p className="text-sm text-slate-400">
            Questions? Drop us a line at{" "}
            <a href="mailto:hello@rolls.dev" className="text-amber-400 hover:underline">
              hello@rolls.dev
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
