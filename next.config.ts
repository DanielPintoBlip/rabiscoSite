
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Fail the build on type errors instead of silently ignoring them.
    ignoreBuildErrors: false,
  },
  // Static HTML export ('out/' folder) for GitHub Pages hosting.
  output: "export",
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    // GitHub Pages is static-only and cannot run the Next.js image optimizer.
    unoptimized: true,
  },
};

export default nextConfig;
