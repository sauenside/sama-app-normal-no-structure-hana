const MINUTES_IN_HOUR = 60;

// Минуты от начала дня → время для поля: 480 → «08:00», null → пусто
export const toTimeInput = (minute: number | null) =>
  minute === null
    ? ""
    : [Math.floor(minute / MINUTES_IN_HOUR), minute % MINUTES_IN_HOUR]
        .map((part) => String(part).padStart(2, "0"))
        .join(":");

// Время из поля → минуты от начала дня, пусто → null
export const fromTimeInput = (value: string) => {
  if (!value) return null;
  const [hours, minutes] = value.split(":").map(Number);
  return hours * MINUTES_IN_HOUR + minutes;
};
