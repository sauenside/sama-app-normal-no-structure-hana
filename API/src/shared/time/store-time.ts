export const MINUTES_IN_DAY = 24 * 60;

// Дни в том порядке, в котором их видит человек
export const WEEKDAYS = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"] as const;

type Weekday = (typeof WEEKDAYS)[number];

// Который час в магазине, в минутах от начала дня
export const toStoreMinute = (now: Date, timeZone: string) => {
  const time = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" }).format(now);
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

// Какой сейчас день недели в магазине
export const toStoreWeekday = (now: Date, timeZone: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone, weekday: "long" }).format(now).toUpperCase() as Weekday;

// 480 → «08:00»
export const toTime = (minute: number) =>
  [Math.floor(minute / 60), minute % 60].map((part) => String(part).padStart(2, "0")).join(":");
