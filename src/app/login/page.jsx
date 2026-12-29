"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Register() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    router.push("/login");
  }
  const inputClass =
    "nexora-control w-full rounded-xl px-4 py-3 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-violet-400/30";

  return (
    <main className="nexora-ambient flex min-h-screen items-center justify-center px-4 py-10">

      <div className="nexora-panel w-full max-w-md animate-fade-up rounded-3xl p-8">

        <h1 className="text-center text-4xl font-bold">
          Nex<span className="text-violet-500">ora</span>
        </h1>

        <h2 className="mt-7 text-2xl font-bold">
          Create an account
        </h2>

        <p className="mt-2 text-gray-400">
          Start your journey with Nexora.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">

          <input
            required
            type="text"
            placeholder="Full name"
            className={inputClass}
          />

          <input
            required
            type="email"
            placeholder="Email address"
            className={inputClass}
          />

          <input
            required
            type="password"
            minLength={6}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />

          <input
            required
            type="password"
            minLength={6}
            placeholder="Confirm password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className={inputClass}
          />

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-xl bg-violet-600 py-3 font-semibold transition-all duration-300 hover:scale-[1.03] hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-500/30"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Already registered?{" "}
          <Link href="/login" className="text-violet-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}