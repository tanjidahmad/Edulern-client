"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface Course {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  imageUrl: string;
  category: string;
  duration: string;
  studentsCount: number;
  rating: number;
  lessonsCount: number;
  createdAt: string;
}

export default function ExplorePage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState<number>(200);
  const [sortOption, setSortOption] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Categories list
  const categories = ["All", "Development", "Design", "Data Science", "Cloud", "Marketing"];

  // Fetch courses from backend when filters, sorting, or pagination changes
  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams({
          page: currentPage.toString(),
          limit: "4",
          search: search,
          category: selectedCategory,
          maxPrice: priceRange.toString(),
          sort: sortOption,
        });

        const res = await fetch(`https://server-site-green-three.vercel.app/courses?${queryParams.toString()}`);
        if (!res.ok) {
          throw new Error("Failed to fetch courses");
        }
        const json = await res.json();
        if (json.success && json.data) {
          setCourses(json.data.courses);
          setTotalPages(json.data.pagination.totalPages || 1);
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchCourses();
    }, 300); // Debounce to prevent rapid requests while typing

    return () => clearTimeout(delayDebounceFn);
  }, [search, selectedCategory, priceRange, sortOption, currentPage]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="text-center md:text-left space-y-2 mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
          Explore Professional Courses
        </h1>
        <p className="text-sm text-zinc-650 dark:text-zinc-400">
          Search and filter courses to build your learning path.
        </p>
      </div>

      {/* Explore Tools (Search, Filter, Sort) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {/* Search */}
        <div className="flex flex-col">
          <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400 mb-1.5 uppercase">Search</label>
          <input
            type="text"
            placeholder="Search keywords..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-lg border border-zinc-205 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-col">
          <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400 mb-1.5 uppercase">Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-lg border border-zinc-205 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Price Filter */}
        <div className="flex flex-col">
          <div className="flex justify-between text-xs font-bold text-zinc-600 dark:text-zinc-400 mb-1.5 uppercase">
            <span>Max Price</span>
            <span className="text-blue-600 dark:text-blue-400">${priceRange}</span>
          </div>
          <input
            type="range"
            min="10"
            max="200"
            step="10"
            value={priceRange}
            onChange={(e) => {
              setPriceRange(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer dark:bg-zinc-700 accent-blue-600"
          />
        </div>

        {/* Sorting */}
        <div className="flex flex-col">
          <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400 mb-1.5 uppercase">Sort By</label>
          <select
            value={sortOption}
            onChange={(e) => {
              setSortOption(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-lg border border-zinc-205 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
          >
            <option value="default">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="title">Title: A to Z</option>
          </select>
        </div>
      </div>

      {/* Courses Grid */}
      {loading ? (
        // Skeleton Loader
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col h-full rounded-2xl border border-zinc-200/50 bg-white dark:border-zinc-800/50 dark:bg-zinc-900 animate-pulse overflow-hidden">
              <div className="h-44 w-full bg-zinc-200 dark:bg-zinc-850" />
              <div className="p-5 flex flex-col flex-1 space-y-3">
                <div className="h-4 w-1/4 bg-zinc-200 dark:bg-zinc-850 rounded" />
                <div className="h-6 w-3/4 bg-zinc-200 dark:bg-zinc-850 rounded" />
                <div className="h-4 w-full bg-zinc-200 dark:bg-zinc-850 rounded" />
                <div className="h-4 w-5/6 bg-zinc-200 dark:bg-zinc-850 rounded" />
                <div className="mt-auto pt-4 flex items-center justify-between">
                  <div className="h-6 w-1/3 bg-zinc-200 dark:bg-zinc-850 rounded" />
                  <div className="h-8 w-1/4 bg-zinc-200 dark:bg-zinc-850 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : courses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="flex flex-col h-full rounded-2xl border border-zinc-200/50 bg-white hover:shadow-xl hover:border-zinc-300 dark:border-zinc-800/50 dark:bg-zinc-900 dark:hover:border-zinc-700 transition-all overflow-hidden"
            >
              <div className="relative h-44 w-full bg-zinc-100">
                <img
                  src={course.imageUrl}
                  alt={course.title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 right-3 rounded-full bg-zinc-950/80 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold uppercase text-white tracking-wider">
                  {course.category}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-150 line-clamp-1 mb-2">
                  {course.title}
                </h3>
                <p className="text-xs text-zinc-550 dark:text-zinc-400 line-clamp-2 flex-grow mb-4">
                  {course.shortDescription}
                </p>
                <div className="mt-auto pt-3 border-t border-zinc-100 dark:border-zinc-800/50 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-blue-600 dark:text-blue-400">
                    ${course.price}
                  </span>
                  <Link
                    href={`/courses/${course.id}`}
                    className="rounded-full bg-blue-600/10 hover:bg-blue-600 hover:text-white px-3 py-1.5 text-xs font-semibold text-blue-600 transition-all dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500 dark:hover:text-white"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800">
          <p className="text-sm text-zinc-500 dark:text-zinc-450">No courses match your active search and filter constraints.</p>
        </div>
      )}

      {/* Pagination Controls */}
      {!loading && totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-12">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
          >
            Previous
          </button>
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx + 1)}
              className={`h-8 w-8 text-xs font-semibold rounded-lg transition-all ${
                currentPage === idx + 1
                  ? "bg-blue-600 text-white"
                  : "border border-zinc-200 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900"
              }`}
            >
              {idx + 1}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
