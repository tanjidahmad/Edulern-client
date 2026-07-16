"use client";

import React from "react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12 space-y-12">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">
          Our Educational Vision
        </h1>
        <p className="max-w-2xl mx-auto text-base text-zinc-650 dark:text-zinc-400 leading-relaxed">
          At EduLearn, we believe that education should be accessible, modern, and aligned with practical industry needs. We build high-quality content for students globally.
        </p>
      </div>

      {/* Grid Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
        <div className="p-6 rounded-2xl border border-zinc-200/50 bg-white dark:border-zinc-800/50 dark:bg-zinc-900 space-y-3">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">Global Community</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Interact with thousands of students across 80+ countries. Participate in code challenges, peer-review sessions, and monthly hackathons.
          </p>
        </div>
        <div className="p-6 rounded-2xl border border-zinc-200/50 bg-white dark:border-zinc-800/50 dark:bg-zinc-900 space-y-3">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">Up-to-date Syllabus</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Our syllabus gets audited and refreshed every single quarter to make sure you are learning standard technologies like Next.js 16, TypeScript, Tailwind v4, and AWS.
          </p>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="rounded-2xl border border-zinc-200/50 bg-zinc-50 p-8 dark:border-zinc-800/50 dark:bg-zinc-900/50 text-center">
        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">EduLearn by the Numbers</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <span className="block text-3xl font-extrabold text-blue-600 dark:text-blue-400">80K+</span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Graduates</span>
          </div>
          <div>
            <span className="block text-3xl font-extrabold text-blue-600 dark:text-blue-400">120+</span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Instructors</span>
          </div>
          <div>
            <span className="block text-3xl font-extrabold text-blue-600 dark:text-blue-400">95%</span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Placement</span>
          </div>
          <div>
            <span className="block text-3xl font-extrabold text-blue-600 dark:text-blue-400">4.8★</span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Average Rating</span>
          </div>
        </div>
      </div>

      <div className="text-center pt-4">
        <Link href="/explore" className="rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700">
          Get Started Today
        </Link>
      </div>
    </div>
  );
}
