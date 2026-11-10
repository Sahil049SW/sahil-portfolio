import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  // /hero-lab is a development-only prototype route. Naming its file
  // `page.dev.tsx` and only matching the `dev.tsx` compound extension in
  // development keeps the route, its bundle, and its static output out of
  // production entirely.
  pageExtensions:
    process.env.NODE_ENV === "development"
      ? ["dev.tsx", "tsx", "ts", "jsx", "js"]
      : ["tsx", "ts", "jsx", "js"],
};

export default nextConfig;
