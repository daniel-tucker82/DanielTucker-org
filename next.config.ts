import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    const origin = process.env.ASPYRE_METEOR_ORIGIN;
    if (!origin) return [];
    if (!/^https:\/\/[a-z0-9-]+\.vercel\.app$/.test(origin)) {
      throw new Error("Use the dedicated Meteor production project origin.");
    }
    return [
      {
        source: "/meteor",
        has: [{ type: "host" as const, value: "www\\.aspyreconsulting\\.com\\.au" }],
        destination: origin + "/meteor",
      },
      {
        source: "/meteor/:path+",
        has: [{ type: "host" as const, value: "www\\.aspyreconsulting\\.com\\.au" }],
        destination: origin + "/meteor/:path+",
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "media.licdn.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
