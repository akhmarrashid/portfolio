import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // My resume is private, I send it to people who ask. Old links to it lead to the contact page.
  redirects: async () =>
    ["/resume", "/resume.pdf"].map((source) => ({ source, destination: "/#contact", permanent: false })),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
