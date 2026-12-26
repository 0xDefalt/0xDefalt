import type { NextConfig } from "next";

const nextConfig = {
  output: "export",
  basePath: process.env.PAGES_BASE_PATH || "",
  trailingSlash: true,
  devIndicators: false,
} satisfies NextConfig;

export default nextConfig;
