import type { Product } from "@/shared/database";
import { AppError } from "@/shared/errors";
import { toTime } from "@/shared/time";

export type ProductHours = Pick<Product, "availableFrom" | "availableUntil">;

// Конец раньше начала значит через полночь: с 22:00 до 02:00
export const isOpenAt = ({ availableFrom, availableUntil }: ProductHours, minute: number) => {
  if (availableFrom === null || availableUntil === null) return true;
  return availableFrom < availableUntil
    ? minute >= availableFrom && minute < availableUntil
    : minute >= availableFrom || minute < availableUntil;
};

// Часы для витрины, null — доступен весь день
export const toAvailability = (hours: ProductHours, minute: number) =>
  hours.availableFrom === null || hours.availableUntil === null
    ? null
    : { from: toTime(hours.availableFrom), until: toTime(hours.availableUntil), isOpen: isOpenAt(hours, minute) };

export const assertHoursFit = ({ availableFrom, availableUntil }: Partial<ProductHours>) => {
  if ((availableFrom ?? null) === null && (availableUntil ?? null) === null) return;
  if ((availableFrom ?? null) === null) throw AppError.validation({ availableFrom: "expected with: availableUntil" });
  if ((availableUntil ?? null) === null) throw AppError.validation({ availableUntil: "expected with: availableFrom" });
  if (availableFrom === availableUntil) throw AppError.validation({ availableUntil: "must differ from: availableFrom" });
};
