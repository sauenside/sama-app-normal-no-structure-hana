import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Рядом с корнем проекта лежит ещё один package-lock.json, без подсказки Next не знает, где папка приложения
  turbopack: { root: __dirname },
  // Не сообщаем всем, на чём сделан сайт
  poweredByHeader: false,
  // Название и описание всегда в начале страницы: Telegram и другие боты дальше не читают
  htmlLimitedBots: /.*/,
  // Открыть сайт с телефона в той же сети
  allowedDevOrigins: ["192.168.1.145"],
};

export default nextConfig;
