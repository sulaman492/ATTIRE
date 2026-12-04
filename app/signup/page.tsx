"use client";

import Link from "@/app/components/TransitionLink";
import { FormEvent, useState } from "react";
import { usePageTransition } from "@/app/components/PageTransition";

export default function SignupPage() {
  const { navigate } = usePageTransition();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/signup", {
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
        setError(data.message || "Signup failed. Please try again.");
        return;
      }

      // Backend creates the account and sets authentication cookies.
      navigate("/", { refresh: true });
    } catch (error) {
      console.error("Signup error:", error);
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
          CREATE ACCOUNT
        </h1>

        <p className="text-center text-sm text-black/60 mb-12">
          Join ATTIRE and discover your style.
        </p>

        {/* Signup Form */}
        <form onSubmit={handleSignup} className="space-y-7">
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
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
              minLength={6}
              disabled={loading}
              className="w-full bg-transparent border-b border-black py-3 text-black placeholder:text-black/40 outline-none focus:border-[#ff1a0a] transition-colors disabled:opacity-50"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm mb-2 uppercase"
            >
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
              minLength={6}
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

          {/* Create Account */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#ff1a0a] text-white py-4 mt-5 uppercase font-semibold cursor-pointer hover:opacity-85 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center mt-9 text-sm">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold underline underline-offset-4 hover:text-[#ff1a0a] transition-colors"
          >
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}