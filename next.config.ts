import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https", // Cho phép giao thức HTTPS
        hostname: "**", // Dấu ** nghĩa là chấp nhận mọi hostname
      },
      {
        protocol: "http", // (Tùy chọn) Nếu bạn cũng muốn cho phép HTTP
        hostname: "**",
      },
    ],
    // domains: ["*"], // Thêm domain nếu hình ảnh từ URL bên ngoài
  },
};

export default nextConfig;
