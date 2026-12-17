import type { NextConfig } from "next";

// Static export: `next build` writes plain HTML/CSS/JS to ./out (same hosting model as before).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
