"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface Course {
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

interface CourseContextType {
  courses: Course[];
  loading: boolean;
  error: string | null;
  refreshCourses: () => Promise<void>;
  addCourse: (course: Omit<Course, "id" | "createdAt" | "studentsCount" | "rating" | "lessonsCount" | "duration">) => Promise<boolean>;
  deleteCourse: (id: string) => Promise<boolean>;
}

export const CourseContext = createContext<CourseContextType | undefined>(undefined);

const API_BASE_URL = "https://server-site-green-three.vercel.app";

export const CourseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshCourses = async () => {
    try {
      setLoading(true);
      setError(null);
      // Fetch with high limit to get all courses for context-level lists (e.g. details, manage)
      const res = await fetch(`${API_BASE_URL}/courses?limit=1000`);
      if (!res.ok) {
        throw new Error("Failed to fetch courses from the backend.");
      }
      const json = await res.json();
      if (json.success && json.data && Array.isArray(json.data.courses)) {
        setCourses(json.data.courses);
      } else {
        throw new Error(json.message || "Failed to load courses.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshCourses();
  }, []);

  const addCourse = async (newCourse: Omit<Course, "id" | "createdAt" | "studentsCount" | "rating" | "lessonsCount" | "duration">) => {
    try {
      setError(null);
      const res = await fetch(`${API_BASE_URL}/courses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Keep it ready to accept auth header
          "Authorization": "Bearer placeholder-token",
        },
        body: JSON.stringify(newCourse),
      });

      if (!res.ok) {
        throw new Error("Failed to add course to the backend.");
      }

      const json = await res.json();
      if (json.success) {
        await refreshCourses();
        return true;
      } else {
        throw new Error(json.message || "Failed to create course.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred while creating course.");
      return false;
    }
  };

  const deleteCourse = async (id: string) => {
    try {
      setError(null);
      const res = await fetch(`${API_BASE_URL}/courses/${id}`, {
        method: "DELETE",
        headers: {
          // Keep it ready to accept auth header
          "Authorization": "Bearer placeholder-token",
        }
      });

      if (!res.ok) {
        throw new Error("Failed to delete course from the backend.");
      }

      const json = await res.json();
      if (json.success) {
        await refreshCourses();
        return true;
      } else {
        throw new Error(json.message || "Failed to delete course.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred while deleting course.");
      return false;
    }
  };

  return (
    <CourseContext.Provider value={{ courses, loading, error, refreshCourses, addCourse, deleteCourse }}>
      {children}
    </CourseContext.Provider>
  );
};

export const useCourses = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error("useCourses must be used within a CourseProvider");
  }
  return context;
};
