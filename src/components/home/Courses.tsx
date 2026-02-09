"use client";

import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";

const topics = [
  { name: "AWS Fundamentals", desc: "Regions, console, CLI", icon: "☁️" },
  { name: "IAM", desc: "Users, roles, policies", icon: "🔐" },
  { name: "EC2 & Lambda", desc: "Compute and serverless", icon: "⚡" },
  { name: "S3 & EBS", desc: "Object and block storage", icon: "📦" },
  { name: "VPC", desc: "Networking and security", icon: "🌐" },
];

export function Courses() {
  return (
    <section className="border-b border-slate-800 bg-slate-900/30 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              One path to AWS cloud engineering
            </h2>
            <p className="mt-4 max-w-xl text-slate-400">
              From zero to job-ready. One curriculum: fundamentals, IAM, compute, storage, and
              networking.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Rollie variant="head" size={56} />
            <p className="text-sm text-slate-500">Rollie approved</p>
          </div>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map(({ name, desc, icon }) => (
            <div
              key={name}
              className="flex items-center gap-4 rounded-xl border border-slate-700 bg-slate-800/50 p-4"
            >
              <span className="text-2xl" role="img" aria-hidden>
                {icon}
              </span>
              <div>
                <p className="font-medium text-white">{name}</p>
                <p className="text-sm text-slate-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/courses"
            className="inline-flex items-center justify-center rounded-full bg-amber-500 px-8 py-3 text-base font-semibold text-slate-950 transition-colors hover:bg-amber-400"
          >
            View full curriculum
          </Link>
        </div>
      </div>
    </section>
  );
}
