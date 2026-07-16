"use client";

import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

const ENROLLMENT_DATA = [
  { month: "Jan", students: 400, hours: 2400 },
  { month: "Feb", students: 700, hours: 3200 },
  { month: "Mar", students: 1200, hours: 4600 },
  { month: "Apr", students: 1600, hours: 5900 },
  { month: "May", students: 2300, hours: 8200 },
  { month: "Jun", students: 3400, hours: 12000 },
];

const CATEGORY_DATA = [
  { category: "Development", count: 8 },
  { category: "Design", count: 5 },
  { category: "Data Science", count: 6 },
  { category: "Cloud", count: 4 },
  { category: "Marketing", count: 3 },
];

export default function HomeCharts() {
  const [chartType, setChartType] = useState<"line" | "bar">("line");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="h-72 w-full flex items-center justify-center rounded-2xl border border-zinc-200/50 bg-white/50 dark:border-zinc-800/50 dark:bg-zinc-900/50 animate-pulse">
        <div className="text-zinc-400">Loading interactive analytics...</div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl border border-zinc-200/50 bg-white p-6 shadow-xl dark:border-zinc-800/50 dark:bg-zinc-900 transition-all hover:shadow-2xl">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">Interactive Learning Analytics</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Real-time statistics on learner engagements & categories</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setChartType("line")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              chartType === "line"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-850 dark:text-zinc-300 dark:hover:bg-zinc-800"
            }`}
          >
            Learner Growth
          </button>
          <button
            onClick={() => setChartType("bar")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              chartType === "bar"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-850 dark:text-zinc-300 dark:hover:bg-zinc-800"
            }`}
          >
            Course Categories
          </button>
        </div>
      </div>

      <div className="h-72 w-full">
        {chartType === "line" ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ENROLLMENT_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" className="dark:hidden" />
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" className="hidden dark:block" />
              <XAxis dataKey="month" stroke="#71717a" fontSize={11} tickLine={false} />
              <YAxis stroke="#71717a" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(9, 9, 11, 0.9)",
                  border: "none",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Area type="monotone" dataKey="students" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorStudents)" name="Active Students" />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={CATEGORY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" className="dark:hidden" />
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" className="hidden dark:block" />
              <XAxis dataKey="category" stroke="#71717a" fontSize={10} tickLine={false} />
              <YAxis stroke="#71717a" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(9, 9, 11, 0.9)",
                  border: "none",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Bar dataKey="count" fill="#0d9488" radius={[4, 4, 0, 0]} name="Courses Available" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
