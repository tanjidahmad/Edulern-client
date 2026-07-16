"use client";

import React, { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setStatus("error");
      return;
    }
    // Simulate submission
    setStatus("success");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
      {/* Left Column: Get in touch info */}
      <div className="space-y-6 text-center md:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-zinc-950 dark:text-zinc-50">
          Get in Touch
        </h1>
        <p className="text-sm sm:text-base text-zinc-650 dark:text-zinc-400 leading-relaxed">
          Have a question about our courses, corporate training partnerships, or standard certifications? Drop us a message, and our support team will respond within 24 hours.
        </p>

        <div className="space-y-4 pt-6 border-t border-zinc-200/50 dark:border-zinc-800/50 text-xs sm:text-sm">
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <span className="font-bold text-blue-600 dark:text-blue-400">✉</span>
            <span>support@edulearn.com</span>
          </div>
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <span className="font-bold text-blue-600 dark:text-blue-400">📞</span>
            <span>+1 (555) 019-2834</span>
          </div>
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <span className="font-bold text-blue-600 dark:text-blue-400">📍</span>
            <span>100 Innovation Way, Tech Suite 400</span>
          </div>
        </div>
      </div>

      {/* Right Column: Contact Form */}
      <div className="rounded-2xl border border-zinc-200/50 bg-white p-8 shadow-xl dark:border-zinc-800/50 dark:bg-zinc-900">
        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mb-6">Send Message</h3>

        {status === "success" && (
          <div className="rounded-lg bg-green-50 p-4 text-xs font-medium text-green-600 dark:bg-green-950/20 dark:text-green-400 mb-6">
            🎉 Thank you for reaching out! Your message was submitted successfully.
          </div>
        )}

        {status === "error" && (
          <div className="rounded-lg bg-red-50 p-4 text-xs font-medium text-red-650 dark:bg-red-950/20 dark:text-red-400 mb-6">
            ⚠️ Please fill in all fields before submitting.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-xs font-bold text-zinc-700 dark:text-zinc-350 uppercase mb-1.5">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-zinc-205 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
              placeholder="Your Name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-bold text-zinc-700 dark:text-zinc-350 uppercase mb-1.5">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-zinc-205 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-bold text-zinc-700 dark:text-zinc-350 uppercase mb-1.5">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-lg border border-zinc-205 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
              placeholder="How can we help you?"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition-colors"
          >
            Submit Message
          </button>
        </form>
      </div>
    </div>
  );
}
