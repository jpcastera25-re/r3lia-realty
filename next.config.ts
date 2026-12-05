import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"]
  },
  async redirects() {
    return [
      { source: "/advisory", destination: "/#approach", permanent: true },
      { source: "/intelligence", destination: "/#approach", permanent: true }
    ];
  }
};

export default nextConfig;
