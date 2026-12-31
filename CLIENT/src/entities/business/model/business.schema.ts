import { z } from "zod";
import { pictureSchema } from "@/shared/api/schemas";

const weekdaySchema = z.enum(["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"]);

export const WEEKDAYS = weekdaySchema.options;

// Филиал на языке страницы
export const businessSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  // Филиал этого сайта, остальные работают на своих серверах
  isDefault: z.boolean(),
  logo: pictureSchema.nullable(),
  // Большое фото
  cover: pictureSchema.nullable(),
  phones: z.array(z.string()),
  email: z.string().nullable(),
  links: z.array(
    z.object({
      type: z.enum(["INSTAGRAM", "TELEGRAM", "WHATSAPP", "TIKTOK", "YOUTUBE", "FACEBOOK"]),
      url: z.string(),
    }),
  ),
  address: z.string().nullable(),
  mapUrl: z.string().nullable(),
  siteUrl: z.string().nullable(),
  // Дня нет — выходной, одинаковое время — круглосуточно
  schedule: z.array(z.object({ weekday: weekdaySchema, from: z.string(), until: z.string() })),
  // null — график не указан
  isOpen: z.boolean().nullable(),
  // Обслуживание в процентах, null — не берут
  serviceCharge: z.number().int().nullable(),
  // Гостевая сеть, без пароля — открытая
  wifi: z.object({ name: z.string(), password: z.string().nullable() }).nullable(),
});

export type Business = z.infer<typeof businessSchema>;
