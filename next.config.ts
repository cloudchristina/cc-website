import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old routes kept alive so links already shared don't break.
  async redirects() {
    return [
      { source: '/writing', destination: '/blogs', permanent: true },
      { source: '/writing/:slug', destination: '/blogs/:slug', permanent: true },
      { source: '/projects', destination: '/work#projects', permanent: true },
    ]
  },
};

export default nextConfig;
