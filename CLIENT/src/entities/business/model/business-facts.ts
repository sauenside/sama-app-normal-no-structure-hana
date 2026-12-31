import type { Dictionary } from "@/shared/config/dictionary";
import { fillText, formatText } from "@/shared/lib/formatters";
import type { Fact } from "@/shared/ui/primitives/facts";
import { WEEKDAYS, type Business } from "./business.schema";

// Какой сейчас день недели в магазине
const toWeekday = (date: Date, timeZone: string) =>
  new Intl.DateTimeFormat("en", { weekday: "long", timeZone }).format(date).toUpperCase();

const hoursLabel = (day: Business["schedule"][number] | undefined, dictionary: Dictionary) => {
  if (!day) return dictionary.dayOff;
  if (day.from === day.until) return dictionary.aroundTheClock;
  return fillText(dictionary.hours, { from: day.from, until: day.until });
};

// Часы на сегодня: «с 08:00 до 22:00»
export const todayLabel = ({ schedule }: Business, dictionary: Dictionary, timeZone: string) => {
  const today = toWeekday(new Date(), timeZone);
  return hoursLabel(
    schedule.find(({ weekday }) => weekday === today),
    dictionary,
  );
};

// Вся неделя с понедельника, сегодняшний день выделен
export const scheduleFacts = ({ schedule }: Business, dictionary: Dictionary, timeZone: string): Fact[] => {
  const today = toWeekday(new Date(), timeZone);

  return WEEKDAYS.map((weekday) => ({
    id: weekday,
    name: dictionary.weekdays[weekday],
    value: formatText(
      hoursLabel(
        schedule.find((day) => day.weekday === weekday),
        dictionary,
      ),
    ),
    isActive: weekday === today,
  }));
};
