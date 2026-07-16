"use client";

import React from "react";
import Link from "next/link";
import { useCourses } from "@/context/course-context";
import { useToast } from "@/context/toast-context";

export default function ManageCoursesPage() {
  const { courses, deleteCourse } = useCourses();
  const { showToast, showConfirm } = useToast();

  // Premium badge styling helper based on course category
  const getCategoryBadgeClass = (category: string) => {
    const base = "inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold border ";
    switch (category) {
      case "Development":
        return base + "text-blue-600 bg-blue-50/80 border-blue-100 dark:text-blue-400 dark:bg-blue-950/30 dark:border-blue-900/30";
      case "Design":
        return base + "text-purple-600 bg-purple-50/80 border-purple-100 dark:text-purple-400 dark:bg-purple-950/30 dark:border-purple-900/30";
      case "Data Science":
        return base + "text-teal-600 bg-teal-50/80 border-teal-100 dark:text-teal-400 dark:bg-teal-950/30 dark:border-teal-900/30";
      case "Cloud":
        return base + "text-cyan-600 bg-cyan-50/80 border-cyan-100 dark:text-cyan-400 dark:bg-cyan-950/30 dark:border-cyan-900/30";
      case "Marketing":
        return base + "text-amber-600 bg-amber-50/80 border-amber-100 dark:text-amber-400 dark:bg-amber-950/30 dark:border-amber-900/30";
      default:
        return base + "text-zinc-600 bg-zinc-50 border-zinc-200 dark:text-zinc-300 dark:bg-zinc-900/40 dark:border-zinc-800";
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="space-y-2 mb-8 text-center md:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
          Manage Courses
        </h1>
        <p className="text-sm text-zinc-650 dark:text-zinc-400">
          Manage and review all available platform offerings. Feel free to view or delete courses.
        </p>
      </div>

      {courses.length > 0 ? (
        <div className="rounded-2xl border border-zinc-200/60 bg-white/70 backdrop-blur-md shadow-xl dark:border-zinc-800/80 dark:bg-zinc-950/60 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-600 dark:text-zinc-400">
              <thead className="bg-zinc-50/50 border-b border-zinc-200/80 text-xs font-bold text-zinc-500 dark:bg-zinc-900/35 dark:border-zinc-850/80 dark:text-zinc-400 uppercase">
                <tr>
                  <th scope="col" className="px-6 py-4">Course Info</th>
                  <th scope="col" className="px-6 py-4 hidden md:table-cell">Category</th>
                  <th scope="col" className="px-6 py-4">Price</th>
                  <th scope="col" className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/50 dark:divide-zinc-800/50">
                {courses.map((course) => (
                  <tr key={course.id} className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/30 transition-colors">
                    {/* Course Info */}
                    <td className="px-6 py-4 flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg overflow-hidden bg-zinc-100 flex-shrink-0">
                        <img src={course.imageUrl} alt={course.title} className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 truncate max-w-[200px] sm:max-w-xs">
                          {course.title}
                        </h4>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate max-w-[200px] sm:max-w-xs">
                          {course.shortDescription}
                        </p>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-6 py-4 hidden md:table-cell">
                      <span className={getCategoryBadgeClass(course.category)}>
                        {course.category}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4 font-bold text-blue-600 dark:text-blue-400">
                      ${course.price}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-right space-x-2">
                      <Link
                        href={`/courses/${course.id}`}
                        className="inline-block rounded-xl border border-zinc-200/80 bg-white hover:bg-zinc-50 px-3.5 py-1.5 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-all"
                      >
                        View
                      </Link>
                      <button
                        onClick={() => {
                          showConfirm(
                            `Are you sure you want to delete "${course.title}"?`,
                            async () => {
                              const success = await deleteCourse(course.id);
                              if (success) {
                                showToast("Course deleted successfully", "success");
                              } else {
                                showToast("Failed to delete course", "error");
                              }
                            }
                          );
                        }}
                        className="rounded-xl border border-red-200/50 bg-red-50/50 hover:bg-red-500 hover:text-white hover:border-red-500 px-3.5 py-1.5 text-xs font-semibold text-red-650 transition-all dark:border-red-950/30 dark:bg-red-950/15 dark:text-red-400 dark:hover:bg-red-500 dark:hover:text-white"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800">
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">There are currently no courses on the platform.</p>
          <Link href="/add-course" className="inline-block rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-blue-700">
            Create First Course
          </Link>
        </div>
      )}
    </div>
  );
}
