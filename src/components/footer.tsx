"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200/50 bg-white py-12 text-zinc-600 dark:border-zinc-800/50 dark:bg-zinc-950 dark:text-zinc-400">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link href="/" className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-xl font-bold text-transparent dark:from-blue-400 dark:to-indigo-400">
            EduLearn
          </Link>
          <p className="text-sm">
            Empowering students worldwide with industry-standard courses and live mentorship.
          </p>
        </div>

        <div>
          <h3 className="text-zinc-900 dark:text-zinc-200 font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/explore" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Explore Courses</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About Us</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-zinc-900 dark:text-zinc-200 font-semibold mb-4 text-sm uppercase tracking-wider">Contact Info</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: support@edulearn.com</li>
            <li>Phone: +1 (555) 019-2834</li>
            <li>Address: 100 Innovation Way, Tech Suite 400</li>
          </ul>
        </div>

        <div>
          <h3 className="text-zinc-900 dark:text-zinc-200 font-semibold mb-4 text-sm uppercase tracking-wider">Social Links</h3>
          <div className="flex gap-4">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-zinc-100 hover:bg-blue-500 hover:text-white dark:bg-zinc-900 dark:hover:bg-blue-600 transition-all text-sm font-medium">
              Twitter
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-zinc-100 hover:bg-blue-700 hover:text-white dark:bg-zinc-900 dark:hover:bg-blue-600 transition-all text-sm font-medium">
              LinkedIn
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-zinc-100 hover:bg-zinc-800 hover:text-white dark:bg-zinc-900 dark:hover:bg-zinc-700 transition-all text-sm font-medium">
              GitHub
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 mt-8 pt-8 border-t border-zinc-200/30 dark:border-zinc-800/30 text-center text-xs">
        <p>© {new Date().getFullYear()} EduLearn Inc. All rights reserved.</p>
      </div>
    </footer>
  );
}
