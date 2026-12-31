import { z } from "zod";
import { Currency, NameAnimation } from "@/shared/database";
import { LOCALES } from "@/shared/i18n";
import { createZodDto, phoneSchema, requireAnyField } from "@/shared/zod";

const isTimeZone = (timeZone: string) => {
  try {
    return Boolean(new Intl.DateTimeFormat("en", { timeZone }));
  } catch {
    return false;
  }
};

const updateSettingsSchema = requireAnyField(
  z.strictObject({
    enabledLocales: z
      .array(z.enum(LOCALES))
      .min(1)
      .refine((locales) => new Set(locales).size === locales.length, { message: "locales must be unique" })
      .optional(),
    defaultLocale: z.enum(LOCALES).optional(),
    timeZone: z.string().max(100).refine(isTimeZone, { message: "expected time zone: Asia/Almaty" }).optional(),
    currency: z.enum(Currency).optional(),
    orderPhone: phoneSchema.nullable().optional(),
    acceptsOrders: z.boolean().optional(),
    showReviews: z.boolean().optional(),
    showPromotions: z.boolean().optional(),
    showPosts: z.boolean().optional(),
    showVacancies: z.boolean().optional(),
    nameAnimation: z.enum(NameAnimation).optional(),
  }),
);

export class UpdateSettingsDto extends createZodDto(updateSettingsSchema) {}
