"use client";

import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";

const footerLinks = {
  platform: [
    { label: "Courses", href: "/courses" },
    { label: "Demo", href: "/demo" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "For Teams", href: "/for-teams" },
    { label: "For Schools", href: "/for-schools" },
  ],
  support: [
    { label: "Help", href: "/help" },
    { label: "Contact", href: "/contact" },
    { label: "Community", href: "/community" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="flex items-center gap-2">
            <Rollie variant="icon" size={40} />
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              rolls<span className="text-amber-500 dark:text-amber-400">.dev</span>
            </span>
          </div>
          <div className="grid grid-cols-3 gap-8">
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Platform
              </h4>
              <ul className="space-y-2">
                {footerLinks.platform.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-slate-600 transition-colors hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Company
              </h4>
              <ul className="space-y-2">
                {footerLinks.company.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-slate-600 transition-colors hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Support
              </h4>
              <ul className="space-y-2">
                {footerLinks.support.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-slate-600 transition-colors hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 dark:border-slate-800 sm:flex-row">
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} rolls.dev</p>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="/privacy" className="transition-colors hover:text-slate-700 dark:hover:text-slate-400">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-slate-700 dark:hover:text-slate-400">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
