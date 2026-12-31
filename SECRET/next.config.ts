import type { NextConfig } from "next";
import { env } from "./src/shared/config/env/env.config";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Рядом с корнем проекта лежит ещё один package-lock.json, без подсказки Next не знает, где папка приложения
  turbopack: { root: __dirname },
  allowedDevOrigins: ["192.168.1.145"],
  rewrites: async () => [
    {
      source: "/api/:path*",
      destination: `${env.apiOrigin}/:path*`,
    },
  ],
};

export default nextConfig;