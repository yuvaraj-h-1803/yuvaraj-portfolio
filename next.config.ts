import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/resume.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value:
              "attachment; filename=\"Yuvaraj's Resume.pdf\"; filename*=UTF-8''Yuvaraj%27s%20Resume.pdf",
          },
        ],
      },
      {
        source: "/cover-letter.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value:
              "attachment; filename=\"Yuvaraj's Cover Letter.pdf\"; filename*=UTF-8''Yuvaraj%27s%20Cover%20Letter.pdf",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
