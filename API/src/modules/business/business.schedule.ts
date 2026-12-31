import { z } from "zod";
import { MINUTES_IN_DAY, toStoreMinute, toStoreWeekday, toTime, WEEKDAYS } from "@/shared/time";
import { minuteSchema, uniqueListSchema } from "@/shared/zod";

const daySchema = z.strictObject({
  weekday: z.enum(WEEKDAYS),
  opensAt: minuteSchema,
  closesAt: minuteSchema,
});

type BusinessDay = z.infer<typeof daySchema>;

// Дни всегда с понедельника, в каком бы порядке их ни прислали
export const scheduleSchema = uniqueListSchema(daySchema, "weekday", WEEKDAYS.length).transform((days) =>
  WEEKDAYS.flatMap((weekday) => days.filter((day) => day.weekday === weekday)),
);

const MINUTES_IN_WEEK = MINUTES_IN_DAY * WEEKDAYS.length;

// Открыт ли филиал сейчас, null — график не указан. Время считается от начала недели:
// ночь с воскресенья на понедельник попадает и в конец прошлой недели
export const isOpenNow = (days: BusinessDay[], now: Date, timeZone: string) => {
  if (days.length === 0) return null;
  const minute = WEEKDAYS.indexOf(toStoreWeekday(now, timeZone)) * MINUTES_IN_DAY + toStoreMinute(now, timeZone);

  return days.some(({ weekday, opensAt, closesAt }) => {
    const start = WEEKDAYS.indexOf(weekday) * MINUTES_IN_DAY + opensAt;
    const length = closesAt > opensAt ? closesAt - opensAt : closesAt - opensAt + MINUTES_IN_DAY;
    return [minute, minute + MINUTES_IN_WEEK].some((moment) => moment >= start && moment < start + length);
  });
};

export const toClientSchedule = (days: BusinessDay[]) =>
  days.map(({ weekday, opensAt, closesAt }) => ({ weekday, from: toTime(opensAt), until: toTime(closesAt) }));
