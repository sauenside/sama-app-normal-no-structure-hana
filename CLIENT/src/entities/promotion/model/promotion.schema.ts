import { z } from "zod";
import { pictureSchema } from "@/shared/api/schemas";

const SHAPE = {
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  // false — акцию видно, но скидка сейчас не действует
  isActive: z.boolean(),
  picture: pictureSchema.nullable(),
  // Цвет карточки, null — сайт выбирает сам
  color: z.string().nullable(),
  // null — без срока
  endsAt: z.string().nullable(),
};

export const promotionSchema = z.discriminatedUnion("discountType", [
  z.object({ ...SHAPE, discountType: z.literal("PERCENT"), discountValue: z.number().int() }),
  z.object({ ...SHAPE, discountType: z.literal("AMOUNT"), discountValue: z.number().int() }),
  // Просто объявление, например «кофе дня»
  z.object({ ...SHAPE, discountType: z.literal("NONE"), discountValue: z.null() }),
]);

export type Promotion = z.infer<typeof promotionSchema>;
