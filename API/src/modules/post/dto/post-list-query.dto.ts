import type { z } from "zod";
import { localeQuerySchema } from "@/shared/i18n";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { booleanFlagSchema, createZodDto, searchSchema } from "@/shared/zod";

const POST_SORT_FIELDS = ["publishedAt", "title", "createdAt", "updatedAt"] as const;

export type PostSortField = (typeof POST_SORT_FIELDS)[number];

const postListQuerySchema = cursorQuerySchema.extend({
  search: searchSchema,
  ...localeQuerySchema.shape,
  // Сначала новые
  ...sortQueryShape(POST_SORT_FIELDS, "publishedAt", "desc"),
  isListed: booleanFlagSchema.optional(),
  isEnabled: booleanFlagSchema.optional(),
});

export type PostListQuery = z.infer<typeof postListQuerySchema>;

export class PostListQueryDto extends createZodDto(postListQuerySchema) {}
