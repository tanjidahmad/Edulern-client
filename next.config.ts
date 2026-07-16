import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async rewrites() {
    return [
      {
        source: "/items/add",
        destination: "/add-course",
      },
      {
        source: "/items/manage",
        destination: "/manage-courses",
      },
    ];
  },
};

export default nextConfig;
