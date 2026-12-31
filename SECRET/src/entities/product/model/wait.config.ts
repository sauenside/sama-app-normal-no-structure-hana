// В чём админ указывает ожидание, от меньшего к большему
export const WAIT_UNITS = ["MINUTE", "HOUR", "DAY"] as const;

export type WaitUnit = (typeof WAIT_UNITS)[number];

// Сколько минут в единице: в базе ожидание в минутах
export const WAIT_UNIT_MINUTES: Record<WaitUnit, number> = { MINUTE: 1, HOUR: 60, DAY: 24 * 60 };
