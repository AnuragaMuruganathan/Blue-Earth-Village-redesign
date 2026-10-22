import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Kept lean for Vercel: every format × width × quality is a separate optimised image that gets stored.
  // Source photos are at most 2000px wide, so larger breakpoints would only re-serve the same pixels.
  images: {
    qualities: [75],
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [96, 256, 384],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      { source: "/services-3", destination: "/yin-ytt", permanent: true },
      { source: "/post/:slug", destination: "/blog/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
