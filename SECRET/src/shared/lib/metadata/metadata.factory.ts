import type { Metadata } from "next";
import { commonDictionary, type CommonDictionary } from "@/shared/config/dictionary";
import { TEXT_CASE } from "@/shared/config/text-case";
import { getLocale } from "@/shared/i18n/server";
import { formatText } from "../formatters";

// Название вкладки браузера: export const generateMetadata = createPageMetadata("categories")
export const createPageMetadata = (page: keyof CommonDictionary["pages"]) => async (): Promise<Metadata> => ({
  title: formatText(commonDictionary[await getLocale()].pages[page], TEXT_CASE.title),
});