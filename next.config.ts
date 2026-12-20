import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old addresses that have been renamed. Anyone with the old link lands on the new page.
  async redirects() {
    return [{ source: "/recipes/5-ingredient-fudge", destination: "/recipes/4-ingredient-fudge", permanent: true }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Phone-first: most requests are for small widths.
    deviceSizes: [390, 640, 828, 1080, 1200],
    imageSizes: [96, 160, 240, 320],
  },
};

export default nextConfig;
