import { z } from "zod";
import { pictureSchema } from "@/shared/api/schemas";

const SHAPE = {
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  publishedAt: z.string(),
};

export const postListItemSchema = z.object({ ...SHAPE, cover: pictureSchema.nullable() });

export const postSchema = z.object({
  ...SHAPE,
  content: z.string().nullable(),
  // false — рассказ о вещи: в новостях его нет, открывают по QR-коду
  isListed: z.boolean(),
  pictures: z.array(pictureSchema),
});
