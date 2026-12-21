/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["geist"],
  // Non-default qualities used with <ContentfulImage /> must be whitelisted (Next 16).
  images: {
    qualities: [75, 85, 100],
  },
  // First-party path for Vercel Web Analytics (see src/components/Analytics.tsx).
  async rewrites() {
    return [
      { source: "/m/s.js", destination: "/_vercel/insights/script.js" },
      { source: "/m/:path*", destination: "/_vercel/insights/:path*" },
    ];
  },
};

export default nextConfig;
