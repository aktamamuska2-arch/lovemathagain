import type { NextConfig } from "next";

// GitHub Pages serves the site from /lovemathagain; Vercel and local dev serve from /.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  allowedDevOrigins: [
    "*.run.app",
    "ais-dev-2fupck3bcl4preuo5ahajf-907762031901.asia-northeast1.run.app",
    "ais-pre-2fupck3bcl4preuo5ahajf-907762031901.asia-northeast1.run.app",
    "localhost",
    "127.0.0.1",
  ],
};

export default nextConfig;
