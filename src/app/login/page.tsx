"use client";

import { useState } from "react";
import Link from "next/link";
import { Rollie } from "@/components/mascot/Rollie";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <main className="min-h-screen bg-slate-950 pt-24 pb-20">
      <div className="mx-auto max-w-md px-4 sm:px-6">
        <div className="text-center">
          <Rollie variant="head" size={72} className="mx-auto" />
          <h1 className="mt-6 text-2xl font-bold text-white">
            {isLogin ? "Sign in" : "Create account"}
          </h1>
          <p className="mt-2 text-slate-400">
            {isLogin
              ? "Welcome back. Sign in to continue learning."
              : "Create an account to save progress and unlock the full course."}
          </p>
        </div>

        <form
          className="mt-10 space-y-4"
          onSubmit={(e) => e.preventDefault()}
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
            <label htmlFor="password" className="block text-sm font-medium text-slate-300">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              placeholder="••••••••"
            />
          </div>
          {isLogin && (
            <div className="text-right">
              <Link
                href="/help"
                className="text-sm text-amber-400 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
          )}
          <button
            type="submit"
            className="w-full rounded-full bg-amber-500 py-3 font-semibold text-slate-950 hover:bg-amber-400"
          >
            {isLogin ? "Sign in" : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          {isLogin ? (
            <>
              Don&apos;t have an account?{" "}
              <button
                type="button"
                onClick={() => setIsLogin(false)}
                className="text-amber-400 hover:underline"
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setIsLogin(true)}
                className="text-amber-400 hover:underline"
              >
                Sign in
              </button>
            </>
          )}
        </p>

        <p className="mt-8 text-center text-xs text-slate-500">
          By continuing, you agree to our{" "}
          <Link href="/terms" className="text-slate-400 hover:underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-slate-400 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
