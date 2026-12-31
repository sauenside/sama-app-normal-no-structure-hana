import type { Locale } from "@/shared/config/locale";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { pickLocalized } from "@/shared/lib/localized";
import { postDictionary } from "../dictionary/post.dictionary";
import type { Post } from "./schemas";

// Заголовок на языке панели, а если его нет, на первом заполненном
export const displayTitle = (post: Pick<Post, "titleRu" | "titleKk" | "titleEn">, locale: Locale) =>
  formatText(pickLocalized(post, "title", locale) ?? postDictionary[locale].untitled, TEXT_CASE.name);
