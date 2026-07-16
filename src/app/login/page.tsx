"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simple Validation
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all credentials.");
      setLoading(false);
      return;
    }

    await authClient.signIn.email(
      {
        email,
        password,
      },
      {
        onRequest: () => {
          setLoading(true);
        },
        onResponse: () => {
          setLoading(false);
        },
        onSuccess: () => {
          router.push("/");
          router.refresh();
        },
        onError: (ctx) => {
          setError(ctx.error.message || "Failed to sign in. Please check your credentials.");
        },
      }
    );
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    setError("");
    const demoEmail = "demo@example.com";
    const demoPassword = "DemoPassword123!";

    // Real authentication: attempt sign-in, if user does not exist, sign-up first then sign-in.
    await authClient.signIn.email(
      {
        email: demoEmail,
        password: demoPassword,
      },
      {
        onRequest: () => {
          setLoading(true);
        },
        onResponse: () => {
          setLoading(false);
        },
        onSuccess: () => {
          router.push("/");
          router.refresh();
        },
        onError: async (ctx) => {
          // If user not found, sign up programmatically
          if (ctx.error.message?.toLowerCase().includes("not found") || ctx.error.message?.toLowerCase().includes("invalid")) {
            await authClient.signUp.email(
              {
                email: demoEmail,
                password: demoPassword,
                name: "Demo Student",
              },
              {
                onSuccess: async () => {
                  await authClient.signIn.email(
                    {
                      email: demoEmail,
                      password: demoPassword,
                    },
                    {
                      onSuccess: () => {
                        router.push("/");
                        router.refresh();
                      },
                      onError: (err) => {
                        setError(err.error.message || "Demo login failed after creation.");
                      }
                    }
                  );
                },
                onError: (err) => {
                  setError(err.error.message || "Failed to register demo user.");
                }
              }
            );
          } else {
            setError(ctx.error.message || "Demo login failed.");
          }
        }
      }
    );
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 py-12 dark:bg-zinc-950">
      <div className="w-full max-w-md space-y-8 rounded-2xl border border-zinc-200/50 bg-white p-8 shadow-xl dark:border-zinc-800/50 dark:bg-zinc-900">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Welcome back
          </h2>
          <p className="mt-2 text-sm text-zinc-650 dark:text-zinc-400">
            Please sign in to your account
          </p>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 p-4 text-xs font-medium text-red-650 dark:bg-red-950/30 dark:text-red-400">
            ⚠️ {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-zinc-700 dark:text-zinc-350 uppercase mb-1.5">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 py-2 text-zinc-900 placeholder-zinc-400 focus:border-blue-500 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none dark:border-zinc-850 dark:bg-zinc-950 dark:text-white sm:text-sm"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-bold text-zinc-700 dark:text-zinc-350 uppercase mb-1.5">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 py-2 text-zinc-900 placeholder-zinc-400 focus:border-blue-500 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none dark:border-zinc-850 dark:bg-zinc-950 dark:text-white sm:text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="space-y-3">
            <button
              type="submit"
              disabled={loading}
              className="flex w-full justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-blue-700 disabled:opacity-50 transition-colors cursor-pointer"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>

            <button
              type="button"
              onClick={handleDemoLogin}
              disabled={loading}
              className="flex w-full justify-center rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-700 disabled:opacity-50 transition-colors cursor-pointer dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              Demo Login
            </button>
          </div>
        </form>

        <div className="text-center text-sm">
          <span className="text-zinc-600 dark:text-zinc-400">Don't have an account? </span>
          <Link href="/register" className="font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
