"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import HomeCharts from "@/components/home-charts";

export default function Home() {
  const [interactiveStat, setInteractiveStat] = useState("students");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const stats = {
    students: { value: "24,800+", label: "Active Graduates", description: "Learners scaling their careers with us" },
    courses: { value: "150+", label: "Expert Guided Courses", description: "Across development, design, and analytics" },
    mentors: { value: "45+", label: "Industry Instructors", description: "Mentors from Google, AWS, and Meta" },
  };

  const slides = [
    {
      badge: "🚀 Welcome to EduLearn Course Platform",
      title: "Unleash Your Potential with Industry-Led Training",
      description: "Learn development, design, cloud architecture, and marketing from real experts. Get access to modern tools and step-by-step guidance."
    },
    {
      badge: "💻 Master Modern Development Tools",
      title: "Build Production-Ready Full Stack Applications",
      description: "Dive deep into TypeScript, Next.js, and modern backends. Accelerate your software career with hands-on coding roadmaps."
    },
    {
      badge: "🎨 Create Stunning UI/UX Designs",
      title: "Design Breathtaking User Interfaces in Figma",
      description: "Learn wireframing, high-fidelity interactive prototyping, and responsive layouts. Design like a professional UI/UX designer."
    }
  ];

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(slideTimer);
  }, []);

  const faqData = [
    { q: "Are the certificates industry recognized?", a: "Yes, every course completion includes an verifiable certificate that can be shared on LinkedIn and added to your portfolio." },
    { q: "Can I learn at my own pace?", a: "Absolutely. Once purchased, you get lifetime access to the materials so you can learn whenever fits your schedule." },
    { q: "Is there support if I get stuck?", a: "Yes, our courses come with community access where you can ask questions to other learners and instructors." },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans">
      {/* 1. HERO SECTION (60-70% Screen Height) WITH SLIDER & ANIMATION */}
      <section className="relative flex flex-col justify-center items-center h-[65vh] px-6 text-center overflow-hidden border-b border-zinc-200/40 dark:border-zinc-800/40 bg-radial from-blue-50/30 to-transparent dark:from-indigo-950/20">
        <div className="max-w-4xl space-y-6 z-10 transition-all duration-700 ease-in-out transform">
          {/* Badge Slider */}
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/50 bg-white px-3 py-1 text-xs font-semibold text-zinc-900 dark:border-zinc-800/50 dark:bg-zinc-900 dark:text-zinc-50 shadow-sm animate-fade-in">
            {slides[currentSlide].badge}
          </div>

          {/* Animated Heading Slider */}
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl bg-gradient-to-r from-zinc-900 via-indigo-900 to-zinc-700 bg-clip-text text-transparent dark:from-zinc-50 dark:via-blue-400 dark:to-zinc-400 min-h-[120px] sm:min-h-[144px] flex items-center justify-center transition-opacity duration-500 animate-slide-in">
            {slides[currentSlide].title}
          </h1>

          {/* Animated Description Slider */}
          <p className="max-w-xl mx-auto text-sm sm:text-base text-zinc-650 dark:text-zinc-400 min-h-[60px] transition-opacity duration-500">
            {slides[currentSlide].description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/explore"
              className="w-full sm:w-auto rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              Explore Courses
            </Link>
            <Link
              href="/about"
              className="w-full sm:w-auto rounded-full border border-zinc-200/50 bg-white px-8 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-50 transition-all dark:border-zinc-800/50 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
            >
              Learn More
            </Link>
          </div>

          {/* Interactive Hero Element: Slider dots + manual navigation */}
          <div className="pt-4 flex justify-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentSlide === idx ? "w-8 bg-blue-600 dark:bg-blue-400" : "w-2.5 bg-zinc-300 dark:bg-zinc-700"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Highlights Selector */}
          <div className="pt-4 flex justify-center gap-4 text-xs font-medium">
            <span className="text-zinc-500 dark:text-zinc-400">Highlight Stats:</span>
            {Object.keys(stats).map((key) => (
              <button
                key={key}
                onClick={() => setInteractiveStat(key)}
                className={`cursor-pointer underline underline-offset-4 decoration-2 transition-all ${
                  interactiveStat === key ? "text-blue-600 dark:text-blue-400 font-bold" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Flow Indicator (Bouncing Arrow) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block pointer-events-none">
          <svg className="w-5 h-5 text-zinc-400" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* 2. DYNAMIC STATS PANEL (INTERACTIVE ELEMENT CONTENT) */}
      <section className="py-12 bg-white dark:bg-zinc-900/50 border-b border-zinc-200/50 dark:border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="mx-auto max-w-md rounded-2xl border border-zinc-200/50 bg-zinc-50 p-6 shadow-sm dark:border-zinc-800/50 dark:bg-zinc-900">
            <span className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">
              {stats[interactiveStat as keyof typeof stats].value}
            </span>
            <h3 className="mt-2 text-sm font-bold text-zinc-800 dark:text-zinc-200">
              {stats[interactiveStat as keyof typeof stats].label}
            </h3>
            <p className="mt-1 text-xs text-zinc-550 dark:text-zinc-400">
              {stats[interactiveStat as keyof typeof stats].description}
            </p>
          </div>
        </div>
      </section>

      {/* 3. ANALYTICS DASHBOARD (USING RECHARTS) */}
      <section className="py-16 max-w-7xl mx-auto px-6 w-full">
        <h2 className="text-2xl font-bold text-center text-zinc-950 dark:text-zinc-50 mb-8">Platform Activity</h2>
        <div className="max-w-3xl mx-auto">
          <HomeCharts />
        </div>
      </section>

      {/* 4. POPULAR CATEGORIES */}
      <section className="py-16 bg-white dark:bg-zinc-900/30 border-y border-zinc-200/50 dark:border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-center text-zinc-950 dark:text-zinc-50 mb-10">Popular Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Development", desc: "Next.js, Python, TypeScript, API Building", count: "12 courses" },
              { title: "Design", desc: "Figma UI/UX, Design Systems, Typography", count: "8 courses" },
              { title: "Data Science", desc: "Machine Learning, Analytics, Visualizations", count: "6 courses" },
              { title: "Cloud Architecture", desc: "AWS, CI/CD, Container Pipelines", count: "4 courses" },
            ].map((cat, i) => (
              <div key={i} className="p-6 rounded-2xl border border-zinc-250 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 hover:scale-[1.02] transition-transform duration-205">
                <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide">{cat.count}</span>
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-150 mt-1">{cat.title}</h3>
                <p className="text-xs text-zinc-550 dark:text-zinc-400 mt-2">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BENEFITS & PERKS */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-center text-zinc-950 dark:text-zinc-50 mb-10">Why Learn With EduLearn?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Self-Paced Structure", desc: "Learn on your own schedule. Revisit lessons any time you want." },
            { title: "Expert Instructors", desc: "Our lessons are designed and taught by experienced industry professionals." },
            { title: "Verified Credentials", desc: "Earn certificates accepted by global hiring teams." },
          ].map((benefit, i) => (
            <div key={i} className="p-6 rounded-2xl border border-zinc-200/50 bg-white dark:border-zinc-800/50 dark:bg-zinc-900/50">
              <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold mb-4 dark:bg-blue-900/30 dark:text-blue-400">
                0{i + 1}
              </div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-150">{benefit.title}</h3>
              <p className="text-xs text-zinc-650 dark:text-zinc-400 mt-2">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. GRADUATE TESTIMONIALS */}
      <section className="py-16 bg-white dark:bg-zinc-900/40 border-t border-zinc-200/50 dark:border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-center text-zinc-950 dark:text-zinc-50 mb-10">From Our Successful Students</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Sarah Connor", role: "Software Engineer at Google", text: "The Next.js production course was exactly what I needed. I landed my dream job just two months after completion!" },
              { name: "David Kim", role: "UI Designer at Stripe", text: "Figma design system modules were extremely thorough. Easy to understand, detailed exercises, and awesome mentors." },
              { name: "Aria Sterling", role: "Data Analyst at Netflix", text: "Data science concepts explained with clarity. Transitioning from finance into machine learning was made possible." },
            ].map((t, i) => (
              <div key={i} className="p-6 rounded-2xl border border-zinc-200 bg-zinc-50 dark:border-zinc-855 dark:bg-zinc-900">
                <p className="text-xs italic text-zinc-600 dark:text-zinc-350">"{t.text}"</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-150">{t.name}</h4>
                    <span className="text-[10px] text-zinc-500 dark:text-zinc-400">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-16 max-w-3xl mx-auto px-6 w-full">
        <h2 className="text-2xl font-bold text-center text-zinc-950 dark:text-zinc-50 mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqData.map((faq, idx) => (
            <div key={idx} className="rounded-2xl border border-zinc-200/50 bg-white dark:border-zinc-800/50 dark:bg-zinc-900 overflow-hidden">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full px-6 py-4 flex justify-between items-center text-left text-sm font-bold text-zinc-800 dark:text-zinc-200"
              >
                <span>{faq.q}</span>
                <span>{activeFaq === idx ? "−" : "+"}</span>
              </button>
              {activeFaq === idx && (
                <div className="px-6 pb-4 text-xs text-zinc-600 dark:text-zinc-400 border-t border-zinc-100 dark:border-zinc-800/50 pt-2">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
