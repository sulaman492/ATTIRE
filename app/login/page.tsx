"use client";

import Link from "@/app/components/TransitionLink";
import { FormEvent, useState } from "react";
import { usePageTransition } from "@/app/components/PageTransition";

export default function LoginPage() {
  const { navigate } = usePageTransition();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed. Please try again.");
        return;
      }

      navigate(
        data.user?.role === "ADMIN" ? "/admin" : "/",
        { refresh: true }
      );
    } catch (error) {
      console.error("Login error:", error);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#EDE4DD] text-black flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        {/* Back to Store */}
        <Link
          href="/"
          className="mb-8 inline-block text-xs uppercase tracking-widest hover:text-[#ff1a0a] transition-colors"
        >
          ← Back to store
        </Link>

        {/* Heading */}
        <h1 className="text-5xl font-bold text-center mb-4">
          WELCOME BACK
        </h1>

        <p className="text-center text-sm text-black/60 mb-12">
          Login to your ATTIRE account.
        </p>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-7">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm mb-2 uppercase"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              disabled={loading}
              className="w-full bg-transparent border-b border-black py-3 text-black placeholder:text-black/40 outline-none focus:border-[#ff1a0a] transition-colors disabled:opacity-50"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm mb-2 uppercase"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              disabled={loading}
              className="w-full bg-transparent border-b border-black py-3 text-black placeholder:text-black/40 outline-none focus:border-[#ff1a0a] transition-colors disabled:opacity-50"
            />
          </div>

          {/* Error */}
          {error && (
            <p
              role="alert"
              className="text-[#ff1a0a] text-sm"
            >
              {error}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#ff1a0a] text-white py-4 mt-5 uppercase font-semibold cursor-pointer transition-opacity hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Signup Link */}
        <p className="text-center mt-9 text-sm">
          New to ATTIRE?{" "}
          <Link
            href="/signup"
            className="font-semibold underline underline-offset-4 hover:text-[#ff1a0a] transition-colors"
          >
            Create account
          </Link>
        </p>
      </div>
    </main>
  );
}