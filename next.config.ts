import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // 없는 주소용 사이트 공통 404 (src/app/global-not-found.tsx). 루트 레이아웃이 둘이라 필요
  experimental: { globalNotFound: true },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
