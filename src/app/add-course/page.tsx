"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useCourses } from "@/context/course-context";
import { useToast } from "@/context/toast-context";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";

export default function AddCoursePage() {
  const { data: session, isPending } = authClient.useSession();
  const { addCourse } = useCourses();
  const { showToast } = useToast();
  const router = useRouter();

  // Form State
  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [fullDescription, setFullDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState("Development");

  // Error/Success state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!title.trim()) tempErrors.title = "Title is required.";
    if (shortDescription.length < 10) tempErrors.shortDescription = "Short description must be at least 10 characters.";
    if (fullDescription.length < 20) tempErrors.fullDescription = "Full description must be at least 20 characters.";
    
    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      tempErrors.price = "Price must be a positive number.";
    }

    if (!imageUrl.trim()) {
      tempErrors.imageUrl = "Image URL is required.";
    } else if (!imageUrl.startsWith("http://") && !imageUrl.startsWith("https://")) {
      tempErrors.imageUrl = "Image URL must start with http:// or https://";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const success = await addCourse({
      title,
      shortDescription,
      fullDescription,
      price: parseFloat(price),
      imageUrl,
      category,
    });

    // Reset and redirect
    setSubmitting(false);
    if (success) {
      showToast("Course added successfully!", "success");
      router.push("/explore");
    } else {
      showToast("Failed to add course. Please try again.", "error");
    }
  };

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <div className="rounded-2xl border border-zinc-200/50 bg-white p-8 shadow-xl dark:border-zinc-800/50 dark:bg-zinc-900 space-y-6">
          <div className="text-4xl">🔒</div>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Access Protected Page</h2>
          <p className="text-sm text-zinc-550 dark:text-zinc-400">
            You must be logged in to access the Add Course form. Please register or sign in.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/login" className="rounded-full bg-blue-600 px-6 py-2 text-sm font-semibold text-white">
              Log In
            </Link>
            <Link href="/register" className="rounded-full border border-zinc-250 bg-zinc-50 px-6 py-2 text-sm font-semibold text-zinc-800">
              Register
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <div className="space-y-2 mb-8 text-center md:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
          Add New Course
        </h1>
        <p className="text-sm text-zinc-650 dark:text-zinc-400">
          Create and share a brand new learning experience with our students.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-zinc-200/50 bg-white p-8 shadow-xl dark:border-zinc-800/50 dark:bg-zinc-900 space-y-6">
        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-xs font-bold text-zinc-700 dark:text-zinc-350 uppercase mb-1.5">
            Course Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-zinc-205 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
            placeholder="e.g. Intermediate Go Programming"
          />
          {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-xs font-bold text-zinc-700 dark:text-zinc-350 uppercase mb-1.5">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-zinc-205 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
          >
            <option value="Development">Development</option>
            <option value="Design">Design</option>
            <option value="Data Science">Data Science</option>
            <option value="Cloud">Cloud</option>
            <option value="Marketing">Marketing</option>
          </select>
        </div>

        {/* Price */}
        <div>
          <label htmlFor="price" className="block text-xs font-bold text-zinc-700 dark:text-zinc-350 uppercase mb-1.5">
            Price (USD)
          </label>
          <input
            id="price"
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full rounded-lg border border-zinc-205 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
            placeholder="e.g. 49.99"
          />
          {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price}</p>}
        </div>

        {/* Image URL */}
        <div>
          <label htmlFor="imageUrl" className="block text-xs font-bold text-zinc-700 dark:text-zinc-350 uppercase mb-1.5">
            Image URL
          </label>
          <input
            id="imageUrl"
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full rounded-lg border border-zinc-205 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
            placeholder="e.g. https://images.unsplash.com/photo-..."
          />
          {errors.imageUrl && <p className="text-xs text-red-500 mt-1">{errors.imageUrl}</p>}
        </div>

        {/* Short Description */}
        <div>
          <label htmlFor="shortDescription" className="block text-xs font-bold text-zinc-700 dark:text-zinc-350 uppercase mb-1.5">
            Short Description
          </label>
          <input
            id="shortDescription"
            type="text"
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            className="w-full rounded-lg border border-zinc-205 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
            placeholder="Summarize the course in a single short sentence..."
          />
          {errors.shortDescription && <p className="text-xs text-red-500 mt-1">{errors.shortDescription}</p>}
        </div>

        {/* Full Description */}
        <div>
          <label htmlFor="fullDescription" className="block text-xs font-bold text-zinc-700 dark:text-zinc-350 uppercase mb-1.5">
            Full Description
          </label>
          <textarea
            id="fullDescription"
            rows={5}
            value={fullDescription}
            onChange={(e) => setFullDescription(e.target.value)}
            className="w-full rounded-lg border border-zinc-205 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
            placeholder="Provide a detailed roadmap, features, and syllabus details..."
          />
          {errors.fullDescription && <p className="text-xs text-red-500 mt-1">{errors.fullDescription}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white shadow-md hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {submitting ? "Adding Course..." : "Submit Course"}
        </button>
      </form>
    </div>
  );
}
