import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // SCSS: permite "@use "abstracts" as *;" em qualquer arquivo, sem caminho relativo
  sassOptions: {
    loadPaths: [path.join(process.cwd(), "app/styles")],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
