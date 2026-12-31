import { z } from "zod";
import { mediaSchema } from "@/entities/media/@x/promotion";
import { productRefSchema } from "@/entities/product/@x/promotion";
import { cursorPageSchema, type CursorPage } from "@/shared/api/schemas";
import { localizedMask } from "@/shared/lib/localized";
import { localizedTextShape, recordShape } from "@/shared/lib/schemas";
import { visibilityCountsSchema, visibilitySchema } from "@/shared/lib/visibility";

export const discountTypeSchema = z.enum(["NONE", "PERCENT", "AMOUNT"]);

export type DiscountType = z.infer<typeof discountTypeSchema>;

// scheduled — ещё не началась, running — идёт, ended — завершена; считает сервер по датам
export const promotionPhaseSchema = z.enum(["scheduled", "running", "ended"]);

export type PromotionPhase = z.infer<typeof promotionPhaseSchema>;

// Строка списка: без продуктов
const promotionListItemSchema = z.object({
  ...recordShape,
  slug: z.string(),
  ...localizedTextShape,
  ...visibilitySchema.shape,
  picture: mediaSchema.nullable(),
  // Цвет карточки, null — сайт выбирает сам
  color: z.string().nullable(),
  discountType: discountTypeSchema,
  // Процент или тенге, null — без скидки
  discountValue: z.number().int().nullable(),
  // null — действует сразу
  startsAt: z.string().nullable(),
  // null — без срока окончания
  endsAt: z.string().nullable(),
  phase: promotionPhaseSchema,
  position: z.number().int(),
});

export type PromotionListItem = z.infer<typeof promotionListItemSchema>;

export const promotionPageSchema = cursorPageSchema(promotionListItemSchema);

export type PromotionPage = CursorPage<PromotionListItem>;

export const promotionSchema = promotionListItemSchema.extend({
  // На что действует скидка
  products: z.array(productRefSchema),
});

export type Promotion = z.infer<typeof promotionSchema>;

// Статистика по всем акциям, без учёта фильтров
export const promotionMetricsSchema = z.object({
  total: z.number().int(),
  status: visibilityCountsSchema,
  phase: z.object({
    scheduled: z.number().int(),
    running: z.number().int(),
    ended: z.number().int(),
  }),
});

export type PromotionMetrics = z.infer<typeof promotionMetricsSchema>;

// Тело запроса на создание и изменение
const promotionInputSchema = promotionSchema
  .pick({
    slug: true,
    ...localizedMask("name"),
    ...localizedMask("description"),
    isActive: true,
    isEnabled: true,
    color: true,
    discountType: true,
    discountValue: true,
    startsAt: true,
    endsAt: true,
    position: true,
  })
  .extend({ pictureId: z.string().nullable(), productIds: z.array(z.string()) });

export type PromotionInput = z.infer<typeof promotionInputSchema>;
