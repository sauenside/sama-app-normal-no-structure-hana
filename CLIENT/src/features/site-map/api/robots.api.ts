import type { MetadataRoute } from "next";
import { getDefaultBusiness, getSiteOrigin } from "@/entities/business";
import { getSettings } from "@/entities/settings";

// robots.txt: искать можно везде, а где карта сайта, известно после того, как админ указал адрес сайта
export const getRobots = async (): Promise<MetadataRoute.Robots> => {
  const { defaultLocale } = await getSettings();
  const origin = getSiteOrigin(await getDefaultBusiness(defaultLocale));

  return {
    rules: { userAgent: "*", allow: "/" },
    ...(origin && { sitemap: `${origin}/sitemap.xml` }),
  };
};
