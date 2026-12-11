import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/galusfu7/**",
      },
    ],
  },
  /* config options here */
  reactCompiler: true,
};

export default nextConfig;
