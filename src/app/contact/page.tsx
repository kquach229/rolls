"use client";

import { useState } from "react";
import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <div className="text-center">
          <Rollie variant="head" size={64} className="mx-auto" />
          <h1 className="mt-6 text-3xl font-bold text-white">Contact us</h1>
          <p className="mt-2 text-slate-400">
            Questions, feedback, or team/school inquiries? We’d love to hear from you.
          </p>
        </div>

        {submitted ? (
          <div className="mt-12 rounded-xl border border-green-500/30 bg-green-950/20 p-8 text-center">
            <p className="font-semibold text-green-400">Message sent!</p>
            <p className="mt-2 text-slate-400">
              We’ll get back to you as soon as we can, usually within 1–2 business days.
            </p>
          </div>
        ) : (
          <form
            className="mt-12 space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-slate-300">
                Subject
              </label>
              <select
                id="subject"
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              >
                <option value="general">General question</option>
                <option value="team">Team / business</option>
                <option value="school">School / education</option>
                <option value="support">Account or billing</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                placeholder="How can we help?"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-amber-500 py-3 font-semibold text-slate-950 hover:bg-amber-400"
            >
              Send message
            </button>
          </form>
        )}

        <p className="mt-8 text-center text-sm text-slate-500">
          You can also email us directly at{" "}
          <a href="mailto:hello@rolls.dev" className="text-amber-400 hover:underline">
            hello@rolls.dev
          </a>
          .
        </p>
      </div>
    </main>
  );
}
