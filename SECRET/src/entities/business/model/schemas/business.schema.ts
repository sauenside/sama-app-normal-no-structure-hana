import { z } from "zod";
import { mediaSchema } from "@/entities/media/@x/business";
import { cursorPageSchema, type CursorPage } from "@/shared/api/schemas";
import { localizedMask, localizedShape } from "@/shared/lib/localized";
import { localizedTextShape, recordShape } from "@/shared/lib/schemas";

const linkTypeSchema = z.enum(["INSTAGRAM", "TELEGRAM", "WHATSAPP", "TIKTOK", "YOUTUBE", "FACEBOOK"]);

export type LinkType = z.infer<typeof linkTypeSchema>;

export const LINK_TYPES = linkTypeSchema.options;

const weekdaySchema = z.enum(["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"]);

export const WEEKDAYS = weekdaySchema.options;

// Филиал бизнеса: «Milady на Абая»
export const businessSchema = z.object({
  ...recordShape,
  ...localizedTextShape,
  logo: mediaSchema.nullable(),
  // Большое фото вверху сайта
  cover: mediaSchema.nullable(),
  // Первый номер — основной
  phones: z.array(z.string()),
  email: z.string().nullable(),
  links: z.array(z.object({ type: linkTypeSchema, url: z.string() })),
  ...localizedShape("address", z.string().nullable()),
  // Ссылка на карту
  mapUrl: z.string().nullable(),
  siteUrl: z.string().nullable(),
  // Минуты от начала дня; нет дня — выходной
  schedule: z.array(
    z.object({ weekday: weekdaySchema, opensAt: z.number().int(), closesAt: z.number().int() }),
  ),
  // Процент, null — не берут
  serviceCharge: z.number().int().nullable(),
  // Виден ли процент покупателям
  showServiceCharge: z.boolean(),
  wifiName: z.string().nullable(),
  wifiPassword: z.string().nullable(),
  // Филиал, чей каталог в этой админке; такой всегда один
  isDefault: z.boolean(),
  isEnabled: z.boolean(),
  position: z.number().int(),
});

export type Business = z.infer<typeof businessSchema>;

export const businessPageSchema = cursorPageSchema(businessSchema);

export type BusinessPage = CursorPage<Business>;

// Тело запроса на создание и изменение: вместо картинок — их id
const businessInputSchema = businessSchema
  .pick({
    ...localizedMask("name"),
    ...localizedMask("description"),
    phones: true,
    email: true,
    links: true,
    ...localizedMask("address"),
    mapUrl: true,
    siteUrl: true,
    schedule: true,
    serviceCharge: true,
    showServiceCharge: true,
    wifiName: true,
    wifiPassword: true,
    isDefault: true,
    isEnabled: true,
    position: true,
  })
  .extend({ logoId: z.string().nullable(), coverId: z.string().nullable() });

export type BusinessInput = z.infer<typeof businessInputSchema>;
