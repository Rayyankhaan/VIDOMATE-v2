import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/youtube/shorts", destination: "/youtube/shorts-downloader", permanent: true },
      { source: "/youtube/music", destination: "/youtube/music-downloader", permanent: true },
      { source: "/instagram/video", destination: "/instagram/video-downloader", permanent: true },
      { source: "/instagram/reels", destination: "/instagram/reels-downloader", permanent: true },
      { source: "/instagram/photo", destination: "/instagram/photo-downloader", permanent: true },
      { source: "/instagram/carousel", destination: "/instagram/carousel-downloader", permanent: true },
      { source: "/instagram/story", destination: "/instagram/story-downloader", permanent: true },
      { source: "/facebook/reels", destination: "/facebook/reels-downloader", permanent: true },
      { source: "/tiktok/downloader", destination: "/tiktok/video-downloader", permanent: true },
      { source: "/pinterest/downloader", destination: "/pinterest/video-downloader", permanent: true },
      { source: "/reddit/downloader", destination: "/reddit/video-downloader", permanent: true },
      { source: "/dailymotion/downloader", destination: "/dailymotion/video-downloader", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
        ],
      },
      {
        source: "/(llms.txt|ads.txt)",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
