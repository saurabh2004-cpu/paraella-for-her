import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
    domains: ["dpe58uykakj15.cloudfront.net", "img.youtube.com"],
  },
};

export default nextConfig;
