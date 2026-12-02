import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
        condition: {
          path: "**/public/icons/**",
        },
      },
    },
  },
  experimental: {
    serverActions: {
      allowedOrigins: [
        "localhost:3000",
        "https://0tkw7nxr-3000.eun1.devtunnels.ms",
      ],
    },
  },
};

export default nextConfig;
