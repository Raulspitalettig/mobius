import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    formats: ["image/webp"],
    qualities: [70, 82],
    deviceSizes: [420, 640, 828, 1080, 1440],
    imageSizes: [160, 256, 340],
  },
  async headers() {
    return [
      {
        source: "/:pasta(video|sequencia)/:arquivo*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }],
      },
    ];
  },
};

export default config;
