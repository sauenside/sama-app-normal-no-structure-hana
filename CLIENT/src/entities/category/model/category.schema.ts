import { z } from "zod";
import { mediaShape } from "@/shared/api/schemas";

const subcategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  // Закрытая категория видна, но заказать из неё нельзя
  isActive: z.boolean(),
  ...mediaShape,
});

export const categorySchema = subcategorySchema.extend({ children: z.array(subcategorySchema) });

export type Category = z.infer<typeof categorySchema>;
