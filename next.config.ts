import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: deploy simples e previsível na Vercel, sem runtime.
  output: "export",
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
