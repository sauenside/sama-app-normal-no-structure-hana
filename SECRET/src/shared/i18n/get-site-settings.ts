import { z } from "zod";
import { CURRENCIES } from "@/shared/config/currency";
import { env } from "@/shared/config/env";
import { LOCALES } from "@/shared/config/locale";
import { SETTINGS_TAG } from "./settings-tag.config";

// Настройки меняют и в обход панели, поэтому ответ живёт не дольше минуты
const REVALIDATE_SECONDS = 60;

const siteSettingsSchema = z.object({ defaultLocale: z.enum(LOCALES), currency: z.enum(CURRENCIES) });

type SiteSettings = z.infer<typeof siteSettingsSchema>;

// Пока API ни разу не ответил: страница откроется и сама покажет ошибку
const FALLBACK_SETTINGS: SiteSettings = { defaultLocale: "ru", currency: "KZT" };

// То из настроек сайта, без чего панель не показать
export const getSiteSettings = async (): Promise<SiteSettings> => {
  try {
    const response = await fetch(`${env.apiOrigin}/settings`, {
      next: { revalidate: REVALIDATE_SECONDS, tags: [SETTINGS_TAG] },
    });
    return siteSettingsSchema.parse(await response.json());
  } catch {
    return FALLBACK_SETTINGS;
  }
};
