import type { Dictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { fillText } from "@/shared/lib/formatters";

const MINUTES_IN_HOUR = 60;
const MINUTES_IN_DAY = 24 * MINUTES_IN_HOUR;

// 90 → «ожидание 1 ч 30 мин», 2880 → «ожидание 2 дня»
export const waitLabel = (
  wait: number,
  { wait: template, waitDays, waitHours, waitMinutes }: Dictionary,
  locale: Locale,
) => {
  const days = Math.floor(wait / MINUTES_IN_DAY);
  const parts = [
    { count: days, text: waitDays[new Intl.PluralRules(locale).select(days)] ?? waitDays.other },
    { count: Math.floor((wait % MINUTES_IN_DAY) / MINUTES_IN_HOUR), text: waitHours },
    { count: wait % MINUTES_IN_HOUR, text: waitMinutes },
  ];

  return fillText(template, {
    time: parts
      .filter(({ count }) => count > 0)
      .map(({ count, text }) => fillText(text, { count: String(count) }))
      .join(" "),
  });
};
