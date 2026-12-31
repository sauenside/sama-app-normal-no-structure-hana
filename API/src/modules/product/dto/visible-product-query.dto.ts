import type { z } from "zod";
import { idSchema } from "@/shared/dto";
import { localeQuerySchema } from "@/shared/i18n";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { createZodDto, searchSchema } from "@/shared/zod";

const visibleProductQuerySchema = cursorQuerySchema.extend({
  ...localeQuerySchema.shape,
  search: searchSchema,
  ...sortQueryShape(["position", "price", "createdAt"], "position"),
  // Вместе с продуктами подкатегорий
  categoryId: idSchema.optional(),
  promotionId: idSchema.optional(),
});

export type VisibleProductQuery = z.infer<typeof visibleProductQuerySchema>;

export class VisibleProductQueryDto extends createZodDto(visibleProductQuerySchema) {}
