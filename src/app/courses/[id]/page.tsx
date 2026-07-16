"use client";

import React, { use } from "react";
import Link from "next/link";
import { useCourses } from "@/context/course-context";
import { useToast } from "@/context/toast-context";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function CourseDetailsPage({ params }: PageProps) {
  const { id } = use(params);
  const { courses } = useCourses();
  const { showToast } = useToast();

  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Course Not Found</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">The course you are looking for does not exist or has been deleted.</p>
        <Link href="/explore" className="inline-block mt-6 rounded-full bg-blue-600 px-6 py-2 text-sm font-semibold text-white">
          Back to Explore
        </Link>
      </div>
    );
  }

  // Get up to 3 related courses from the same category
  const relatedCourses = courses
    .filter((c) => c.category === course.category && c.id !== course.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 space-y-12">
      {/* Course Header Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Info Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="inline-block rounded-full bg-blue-100 dark:bg-blue-900/35 px-3.5 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
            {course.category}
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-zinc-950 dark:text-zinc-50">
            {course.title}
          </h1>
          <p className="text-base text-zinc-650 dark:text-zinc-400 leading-relaxed">
            {course.shortDescription}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-zinc-200/50 dark:border-zinc-800/50">
            <div>
              <span className="block text-[10px] text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider">Rating</span>
              <span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">★ {course.rating || "5.0"}</span>
            </div>
            <div>
              <span className="block text-[10px] text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider">Students Enrolled</span>
              <span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">{course.studentsCount || "0"}</span>
            </div>
            <div>
              <span className="block text-[10px] text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider">Duration</span>
              <span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">{course.duration || "12 hours"}</span>
            </div>
            <div>
              <span className="block text-[10px] text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider">Lessons</span>
              <span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">{course.lessonsCount || "10"} Lessons</span>
            </div>
          </div>
        </div>

        {/* Pricing / CTA Card */}
        <div className="rounded-2xl border border-zinc-200/50 bg-white p-6 shadow-xl dark:border-zinc-800/50 dark:bg-zinc-900 space-y-6">
          <div className="relative h-48 w-full bg-zinc-100 rounded-xl overflow-hidden mb-4">
            <img src={course.imageUrl} alt={course.title} className="h-full w-full object-cover" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Total Price</span>
            <span className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">${course.price}</span>
          </div>
          <button
            onClick={() => showToast(`Enrollment in "${course.title}" is starting!`, "success")}
            className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-lg hover:bg-blue-700 transition-colors"
          >
            Enroll in Course
          </button>
          <p className="text-[10px] text-center text-zinc-500 dark:text-zinc-400">
            30-day money-back guarantee • Lifetime access
          </p>
        </div>
      </div>

      {/* Course Full Description */}
      <div className="border-t border-zinc-200/50 dark:border-zinc-800/50 pt-8 max-w-4xl space-y-4">
        <h2 className="text-xl font-extrabold text-zinc-900 dark:text-zinc-50">Course Description</h2>
        <div className="text-sm text-zinc-650 dark:text-zinc-400 space-y-4 leading-relaxed">
          <p>{course.fullDescription}</p>
          <p>
            This course includes downloadable resource materials, interactive quiz checkpoints, and code repositories to help you build along with the instructor step by step. Learn the fundamentals as well as real-world challenges encountered by advanced teams.
          </p>
        </div>
      </div>

      {/* Related Courses Section */}
      {relatedCourses.length > 0 && (
        <div className="border-t border-zinc-200/50 dark:border-zinc-800/50 pt-8 space-y-6">
          <h2 className="text-xl font-extrabold text-zinc-900 dark:text-zinc-50">Related Courses</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedCourses.map((c) => (
              <div
                key={c.id}
                className="flex flex-col h-full rounded-2xl border border-zinc-200/50 bg-white hover:shadow-lg transition-shadow overflow-hidden dark:border-zinc-800/50 dark:bg-zinc-900"
              >
                <div className="h-36 w-full relative bg-zinc-100">
                  <img src={c.imageUrl} alt={c.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide mb-1">
                    {c.category}
                  </span>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-150 line-clamp-1 mb-2">
                    {c.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mb-4">
                    {c.shortDescription}
                  </p>
                  <div className="mt-auto pt-2 border-t border-zinc-100 dark:border-zinc-800/50 flex items-center justify-between">
                    <span className="text-xs font-extrabold text-zinc-900 dark:text-zinc-250">
                      ${c.price}
                    </span>
                    <Link
                      href={`/courses/${c.id}`}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
