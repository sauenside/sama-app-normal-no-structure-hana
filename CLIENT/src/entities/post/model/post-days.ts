import type { z } from "zod";
import type { Dictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { formatDate } from "@/shared/lib/formatters";
import type { postListItemSchema } from "./post.schema";

const DAY = 24 * 60 * 60_000;

// Новости по дням: «сегодня», «вчера», «24 декабря 2026». Порядок остаётся прежним
export const toPostDays = (
  posts: z.infer<typeof postListItemSchema>[],
  dictionary: Dictionary,
  locale: Locale,
  timeZone: string,
) => {
  const toDate = (value: number | string) => formatDate(new Date(value).toISOString(), locale, timeZone);
  const names = new Map([
    [toDate(Date.now()), dictionary.today],
    [toDate(Date.now() - DAY), dictionary.yesterday],
  ]);

  return [...Map.groupBy(posts, ({ publishedAt }) => toDate(publishedAt))].map(([date, dayPosts]) => ({
    title: names.get(date) ?? date,
    posts: dayPosts,
  }));
};
