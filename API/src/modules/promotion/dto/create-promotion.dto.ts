import { z } from "zod";
import { DiscountType } from "@/shared/database";
import { idSchema, idSetSchema } from "@/shared/dto";
import { localizedShape } from "@/shared/i18n";
import { colorSchema, createZodDto, descriptionSchema, MONEY_MAX, nameSchema, positionSchema, slugSchema } from "@/shared/zod";

const PRODUCTS_MAX = 1000;

// Дата со смещением: «2026-12-31T18:59:00Z», null — без границы
const momentSchema = z.iso
  .datetime({ offset: true })
  .transform((value) => new Date(value))
  .nullable()
  .optional();

export const createPromotionSchema = z.strictObject({
  slug: slugSchema,
  ...localizedShape("name", nameSchema),
  ...localizedShape("description", descriptionSchema),
  pictureId: idSchema.nullable().optional(),
  color: colorSchema.nullable().optional(),
  discountType: z.enum(DiscountType).optional(),
  // Процент или сумма: точную границу по типу скидки проверяет resolveDiscount
  discountValue: z.number().int().min(1).max(MONEY_MAX).nullable().optional(),
  startsAt: momentSchema,
  endsAt: momentSchema,
  isActive: z.boolean().optional(),
  isEnabled: z.boolean().optional(),
  // Без позиции акция встаёт последней
  position: positionSchema.optional(),
  // На какие продукты действует акция
  productIds: idSetSchema(PRODUCTS_MAX).optional(),
});

export class CreatePromotionDto extends createZodDto(createPromotionSchema) {}
