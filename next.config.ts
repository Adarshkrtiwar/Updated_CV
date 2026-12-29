import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  // Pages that existed on the previous version of the site.
  async redirects() {
    return [
      { source: "/projects", destination: "/", permanent: false },
      { source: "/skills", destination: "/about", permanent: false },
      { source: "/contact", destination: "/about", permanent: false },
    ];
  },
};

export default nextConfig;
