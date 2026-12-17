import type { NextConfig } from "next";

// Ảnh trong public/ không có hash trong tên file: cache dài nhưng vẫn cho phép làm mới nền
// (stale-while-revalidate) để thay ảnh cùng tên không bị kẹt cache cũ quá lâu.
const assetCache = "public, max-age=2592000, stale-while-revalidate=31536000";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  poweredByHeader: false,
  images: {
    qualities: [75, 90],
    // AVIF nhỏ hơn WebP ~20% ở cùng chất lượng; trình duyệt không hỗ trợ AVIF tự nhận WebP.
    formats: ["image/avif", "image/webp"],
    // Ảnh đã tối ưu được cache 31 ngày thay vì 4 giờ mặc định -> ít lần mã hoá lại.
    minimumCacheTTL: 2678400,
  },
  partialPrefetching: true,
  async headers() {
    return ["/img/:path*", "/images/:path*", "/Tan-A-favicon-full/:path*"].map(
      (source) => ({
        source,
        headers: [{ key: "Cache-Control", value: assetCache }],
      }),
    );
  },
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
