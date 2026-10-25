import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.0.112"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "wdemetroelugpdljxald.supabase.co",
        pathname: "/storage/v1/object/public/product-images/**",
      },
    ],
  },
};

export default nextConfig;
